// SPIKE 片段：Pybricks PUPDevice.read(mode) 原生讀法＋ MBC 函式庫方法（SPIKE欄位定案）
import { L, T, valueName } from '../../gen-lib.mjs';

export function available(product) { return !!(product.hosts && product.hosts.spike); }

const PY = 'python';

// 各產品 Pybricks 函式庫：模組名、類別名、值 key → 方法（沒有的值就只給原生讀法）
export const LIB = {
  line8: { module: 'MBC_line8_obj_Lib', cls: 'MBC_LINE8', obj: 'line', methods: { linePos: 'pos8()', linePosFine: 'pos100()', lineWidth: 'width()', groupCount: 'junction()', bitmap: 'bin_raw()', light: 'ir_calibration()' }, file: '/examples/line8/pybricks/For%20firmware%204.x/MBC_line8_obj_Lib.py' },
  line16: { module: 'MBC_line16_obj_Lib', cls: 'MBC_LINE16', obj: 'line', methods: { linePos: 'pos16()', linePosFine: 'pos100()', lineWidth: 'width()', groupCount: 'junction()', bitmap: 'bin_raw()', light: 'ir_calibration()' }, file: '/examples/line16/pybricks/For%20firmware%204.x/MBC_line16_obj_Lib.py' },
  // 2026-10-22 H7 定稿（函式庫 v2 新方法：模式 3／6／8）
  tof2: { module: 'MBC_laser2_obj_Lib', cls: 'MBC_LASER2', obj: 'laser', methods: { leftCm: 'left()', rightCm: 'right()', nearCm: 'min_distance()', leftMm: 'left_mm()', rightMm: 'right_mm()', avgMm: 'average_mm()', initOk: 'is_ok(1)', fault: 'is_ok(1)' }, file: '/examples/tof2/pybricks/For%20firmware%204.x/MBC_laser2_obj_Lib.py' },
  tof8: { module: 'MBC_laser8_obj_Lib', cls: 'MBC_LASER8', obj: 'laser', methods: { nearCm: 'min_distance()', nearDir: 'min_direction()', farCm: 'max_distance()', farDir: 'max_direction()', nearMm: 'nearest_mm()', frontMm: 'front_mm()', frontCm: 'front_mm() // 10', distCm: 'distances()', initOk: 'is_ok(1)', fault: 'is_ok(1)' }, file: '/examples/tof8/pybricks/For%20firmware%204.x/MBC_laser8_obj_Lib.py' },
  ps2: { module: 'MBC_gamepad_Lib', cls: 'MBC_GAMEPAD', obj: 'pad', pre: 'pad.update()', methods: { buttons16: 'buttons_psx()', dpad: "pressed('UP')", shape: "pressed('TRIANGLE')", shoulder: "pressed('L1')", func: "pressed('START')", connected: 'connected()', battery: 'battery()', padType: 'kind()', stick: "stick('LX')" }, file: '/examples/ps2/pybricks/MBC_gamepad_Lib.py' },
  ps4: { module: 'MBC_gamepad_Lib', cls: 'MBC_GAMEPAD', obj: 'pad', pre: 'pad.update()', methods: { buttons16: 'buttons_psx()', dpad: "pressed('UP')", shapeKeys: "pressed('TRIANGLE')", shoulderKeys: "pressed('L1')", funcKeys: "pressed('START')", connected: 'connected()', battery: 'battery()', padType: 'kind()', stick: "stick('LX')" }, file: '/examples/ps4/pybricks/MBC_gamepad_Lib.py' },
  cam_school: { module: 'MBC_cam_school_Lib', cls: 'MBC_CAM_SCHOOL', obj: 'cam', methods: { hue: 'hue()', saturation: 'saturation()', value: 'brightness()', motion: 'motion()', blobX: 'blob_x()', blobY: 'blob_y()', blobW: 'blob_w()', blobH: 'blob_h()', blobArea: 'area()', found: 'found()' }, file: '/examples/esp32cam/pybricks/MBC_cam_school_Lib.py' },
  cam_wro: { module: 'MBC_hue12_Lib', cls: 'HUE12Sensor', obj: 'cam', pre: 'cam.update()', methods: { spotColor: 'get_slot(1)[1]', spotVivid: 'get_slot(1)[2]' }, file: '/examples/esp32cam/pybricks/MBC_hue12_Lib.py' },
};

function head(lang) {
  return `from pybricks.iodevices import PUPDevice\nfrom pybricks.parameters import Port\n\ndev = PUPDevice(Port.A)   # ${T(lang, '感應器插 A 孔', 'sensor on port A')}`;
}

function nativeLine(v, e, lang) {
  const off = e.offset ? ` - ${e.offset}` : '';
  const name = valueName(v, lang);
  // bits: [shift, width]：值在這個 int16 的哪幾個位元（掌控者模式 9 v0 = 方向 | 形狀<<4；v6 十六鍵 int16 要轉回 0~65535）
  if (e.v != null && e.bits) {
    const [s, wd] = e.bits;
    const mask = wd >= 16 ? '0xFFFF' : wd === 1 ? '1' : '0x' + ((1 << wd) - 1).toString(16).toUpperCase().padStart(2, '0');
    const pick = s ? `(w >> ${s}) & ${mask}` : `w & ${mask}`;
    const why = wd >= 16 ? T(lang, 'int16 轉回 0~65535；按住 ■ 時讀到負數', 'int16 back to 0~65535; negative while ■ is held') : T(lang, `bit ${s}${wd > 1 ? `~${s + wd - 1}` : ''}`, `bit${wd > 1 ? 's' : ''} ${s}${wd > 1 ? `~${s + wd - 1}` : ''}`);
    return `w = dev.read(${e.mode})[${e.v}]\n${v.key} = ${pick}${off}   # ${name}${T(lang, `（${why}）`, ` (${why})`)}`;
  }
  if (e.v != null && e.part) {
    const w = `w = dev.read(${e.mode})[${e.v}]`;
    // 同一個 byte 放兩組 4-bit（例：掌控者方向鍵＝低 nibble、形狀鍵＝高 nibble）要再遮掉另一半
    const nib = /^低 nibble/.test(e.note || '') ? 'lo' : /^高 nibble/.test(e.note || '') ? 'hi' : null;
    const sh = (e.part === 'lo' ? 0 : 8) + (nib === 'hi' ? 4 : 0);
    const pick = nib ? (sh ? `((w >> ${sh}) & 0x0F)` : '(w & 0x0F)') : e.part === 'lo' ? '(w & 0xFF)' : '((w >> 8) & 0xFF)';
    const part = nib ? T(lang, `${e.part === 'lo' ? '低' : '高'} byte 的${nib === 'lo' ? '低' : '高'} 4 位元`, `${nib === 'lo' ? 'low' : 'high'} 4 bits of the ${e.part} byte`) : T(lang, e.part === 'lo' ? '低 byte' : '高 byte', e.part + ' byte');
    return `${w}\n${v.key} = ${pick}${off}   # ${name}（${part}）`;
  }
  if (e.v != null && e.count) {
    const rd = `words = dev.read(${e.mode})[${e.v}:${e.v + e.count}]`;
    // 每個 int16 四路 4-bit（循行者 16 路光值）
    if (/四路 4-bit/.test(e.note || '')) return `${rd}\n${v.key} = []\nfor w in words:\n    for k in range(4):\n        ${v.key}.append((w >> (4 * k)) & 0x0F)   # ${T(lang, '低位元在前', 'low bits first')}`;
    // 每個 int16 兩路（lo／hi byte）
    if (/兩路|兩顆/.test(e.note || '')) return `${rd}\n${v.key} = []\nfor w in words:\n    ${v.key}.append(w & 0xFF)          # ${T(lang, '奇數路', 'odd channel')}\n    ${v.key}.append((w >> 8) & 0xFF)   # ${T(lang, '偶數路', 'even channel')}`;
    // 每個 int16 一個值（掌控者搖桿 LX LY RX RY）
    const order = /LX.*LY.*RX.*RY/.test(e.note || '') ? '[LX, LY, RX, RY]' : T(lang, '每個 int16 一個值', 'one int16 per value');
    return `${v.key} = list(dev.read(${e.mode})[${e.v}:${e.v + e.count}])   # ${order}`;
  }
  if (e.v != null) return `${v.key} = dev.read(${e.mode})[${e.v}]${off}   # ${name}`;
  if (e.byte != null && /nibble/.test(e.format || '')) return `raw = dev.read(${e.mode})[${e.byte}:${e.byte + 4}]   # ${name}：${T(lang, '每 byte 兩路 4-bit', 'two 4-bit channels per byte')}`;
  if (e.byte != null) return `${v.key} = dev.read(${e.mode})[${e.byte}]${off}   # ${name}`;
  return `${v.key} = dev.read(${e.mode})   # ${name}`;
}

export function value(product, v, lang) {
  if (!v.spike || !v.spike.length) {
    return { text: T(lang, 'SPIKE 模式沒有送這個值（已鎖住的模式不再改）。需要時改用 Arduino I2C／mBlock。', 'Not sent in any SPIKE mode (locked modes stay as they are). Use Arduino I2C / mBlock if you need it.') };
  }
  const lib = LIB[product.id];
  const m = lib && lib.methods[v.key];
  // 原生讀法：優先模式 9（整包）其次第一筆
  const pref = v.spike.find((e) => e.mode === 9) || v.spike[0];
  const code = `${head(lang)}\n\n${nativeLine(v, pref, lang)}`;
  const extra = [];
  if (m) {
    extra.push({ title: T(lang, 'MBC 函式庫', 'MBC library'), code: `from pybricks.parameters import Port\nfrom ${lib.module} import ${lib.cls}\n\n${lib.obj} = ${lib.cls}(Port.A)\n${lib.pre ? lib.pre + '   # ' + T(lang, '每圈先更新一次', 'refresh once per loop') + '\n' : ''}${v.key} = ${lib.obj}.${m}${v.count && !/\('/.test(m) ? '   # ' + T(lang, `list，第 1 路 = [0]`, 'list, channel 1 = [0]') : ''}`, codeLang: PY });
  }
  const locked = (product.lego && product.lego.spikeLocked) || [];
  const where = v.spike.map((e) => `${T(lang, '模式', 'mode')} ${e.mode}${e.hub ? ` (${e.hub})` : ''}${e.v != null ? ` v[${e.v}]${e.part ? ' ' + e.part : ''}` : e.byte != null ? ` byte ${e.byte}` : ''}${e.offset ? ` −${e.offset}` : ''}${locked.includes(e.mode) ? ' 🔒' : ''}`).join(T(lang, '；', '; '));
  // protocol 規則 8：ambientOnes = 資料 → 個位數放了資料，Pybricks 4.1 的 ambient() 讀不到
  const lost = v.spike.some((e) => e.ambientOnes === '資料')
    ? T(lang, '。Pybricks 4.1 起 ambient() 只剩 1 位小數，這個值的個位數讀不到：請改裝 MBC 函式庫（讀模式 9）', '. From Pybricks 4.1 ambient() keeps only one decimal, so the ones digit of this value is lost: install the MBC library (mode 9) instead') : '';
  return { code, codeLang: PY, extra, note: where + (v.spike.some((e) => e.note) ? T(lang, '。備註：', '. Note: ') + v.spike.filter((e) => e.note).map((e) => e.note).join('; ') : '') + lost };
}

// SPIKE 命令通道（方案丙，common.spikeCmd）：產品 lego.spikeCmd = true、命令 spike = true 才能送，用 MBC 函式庫 cmd()＋wait_done()
// wait_done() 預設最多等 10 秒；比較久的命令另外給（循行者 E7 掃 5 秒、PS4 重新配對最多 30 秒）
const WAIT_MS = { calibAuto: 8000, rePair: 35000 };
export const canCmd = (product, c) => !!(product.lego && product.lego.spikeCmd && c.spike);
function sampleArg(p) {
  const m = String(p.range || '').match(/^(-?\d+)~(-?\d+)$/);
  return m ? Math.round((Number(m[1]) + Number(m[2])) / 2) : 0;
}
function cmdCode(product, c, lang) {
  const lib = LIB[product.id];
  const args = (c.params || []).map((p) => `${L(p.name, lang)}${p.range ? ` ${p.range}` : ''}`);
  const sample = (c.params || []).map(sampleArg);
  const ms = WAIT_MS[c.key];
  return `from pybricks.parameters import Port
from MBC_sensors import ${lib.cls}

${lib.obj} = ${lib.cls}(Port.A)
` +
    `${lib.obj}.cmd(0x${c.id}${sample.length ? ', ' + sample.join(', ') : ''})   # ${L(c.name, lang)}${args.length ? `（${args.join(T(lang, '、', ', '))}）` : ''}
` +
    `ok = ${lib.obj}.wait_done(${ms || ''})   # ${T(lang, 'True＝做完；False＝失敗／拒絕／逾時', 'True = done; False = failed / rejected / timed out')}`;
}
export const CMD_INTRO = (lang) => T(lang, [
  '下命令要用 **MBC 函式庫**（2026-10 以後的版本）和 **2026-10 以後的感應器韌體**：`cmd(命令碼, 參數…)` 送出，`wait_done()` 等它做完（回 True＝完成；False＝失敗、拒絕或逾時）。感應器回的狀態：0 完成、1 執行中、2 失敗（例如參數超出範圍）、3 拒絕（不認得的命令，或校準中又送別的命令）。',
  '',
  '- 舊韌體呼叫 `cmd()` 會顯示「韌體太舊」，讀值照常。',
  '- 同一個命令＋同樣參數再呼叫不會重做（放在迴圈裡也只做一次），要再做一次寫 `cmd(…, again=True)`。',
  '- `wait_done()` 每次多 40～60 ms，只在校準這類「停下來做」的命令用，不要放在循線迴圈裡。',
  '- 官方 SPIKE App 3、Pybricks 內建 ColorSensor 積木送不了命令。',
].join('\n'), [
  'Commands need the **MBC library** (2026-10 or later) and **sensor firmware from 2026-10 or later**: send with `cmd(code, params…)`, then `wait_done()` waits for it (True = done; False = failed, rejected or timed out). Sensor states: 0 done, 1 busy, 2 failed (e.g. parameter out of range), 3 rejected (unknown command, or another command sent during calibration).',
  '',
  '- On older firmware `cmd()` reports "firmware too old"; readings keep working.',
  '- The same command with the same parameters is not repeated (even inside a loop); pass `cmd(…, again=True)` to run it again.',
  '- `wait_done()` costs 40–60 ms each time: use it for stop-and-do commands such as calibration, not inside a line-following loop.',
  "- The official SPIKE App 3 and Pybricks' built-in ColorSensor blocks cannot send commands.",
].join('\n'));
export function command(product, c, lang) {
  if (canCmd(product, c) && LIB[product.id]) return { code: cmdCode(product, c, lang), codeLang: PY, note: T(lang, 'Pybricks＋MBC 函式庫才送得了（官方 App、內建 ColorSensor 積木不行）；要 2026-10 以後的感應器韌體。', 'Pybricks + the MBC library only (not the official app or built-in ColorSensor blocks); needs sensor firmware from 2026-10 or later.') };
  return { text: T(lang, 'SPIKE 接頭沒有寫入命令；校準用感應器上的按鈕，設定用 Arduino I2C／mBlock。', 'The SPIKE port carries no write commands: calibrate with the button on the sensor, change settings over Arduino I2C / mBlock.') };
}

export function status(product, lang) {
  // 開了 SPIKE 命令通道的韌體（lego.spikeCmd，2026-12-19 只有循行者 8／16 路）：v1 = 協議版 2 | 0x100 = 258、v3 = 命令回覆字（共用核心 mbc_host_lump_enc.h mbcSpikeSendIdMode8）
  if (product.lego && product.lego.spikeCmd) {
    return { code: `${head(lang)}\n\nid_word, proto, fw, reply = dev.read(8)   # ${T(lang, '模式 8：[ID | hw0<<8, 協議版 258（0x0102）, 主版×100+次版, 命令回覆字]', 'mode 8: [ID | hw0<<8, protocol 258 (0x0102), major×100+minor, command reply]')}\naddr = id_word & 0xFF   # ${product.addr}\nhw0 = id_word >> 8      # ${product.hw0}\nver = proto & 0xFF      # ${T(lang, '2（協議版）；proto & 0x100 不是 0＝支援命令通道', '2 (protocol); proto & 0x100 set = command channel supported')}`, codeLang: PY, note: T(lang, 'SPIKE 沒有 F3 旗標；模式 8 回裝置 ID／版本。官方 App 讀不到模式 8。', 'SPIKE has no F3 flags; mode 8 returns ID / version. The official app cannot read mode 8.') };
  }
  return { code: `${head(lang)}\n\nid_word, proto, fw, seq = dev.read(8)   # ${T(lang, '模式 8：[ID | hw0<<8, 協議版 2, 主版×100+次版, 更新序號]', 'mode 8: [ID | hw0<<8, protocol 2, major×100+minor, counter]')}\naddr = id_word & 0xFF   # ${product.addr}\nhw0 = id_word >> 8      # ${product.hw0}`, codeLang: PY, note: T(lang, 'SPIKE 沒有 F3 旗標；模式 8 回裝置 ID／版本。官方 App 讀不到模式 8。', 'SPIKE has no F3 flags; mode 8 returns ID / version. The official app cannot read mode 8.') };
}

// ---------------------------------------------------------------- 依軟體（gen-guides.mjs 軟體頁用）
// sw = official（樂高官方 App：模式 0 教育版／玩具版 byte → 顏色感應器積木）｜ mbcblocks（MBC 積木網站：模式 9）｜ pybricks
// 讀不到回 null（軟體頁會把它列進「這個軟體讀不到」一行）
const RGB = [{ zh: '原始紅', en: 'raw red' }, { zh: '原始綠', en: 'raw green' }, { zh: '原始藍', en: 'raw blue' }];
// 教育版：byte0 = 顏色、byte1 = 反射光；玩具版（Robot Inventor）兩個對調（循行者 RI 頁：顏色 = 線寬、反射光 = 位置）
function officialBlock(hub, b, lang) {
  if (b === 0) return hub === 'toy' ? T(lang, '反射光', 'reflected light') : T(lang, '顏色', 'color');
  if (b === 1) return hub === 'toy' ? T(lang, '顏色', 'color') : T(lang, '反射光', 'reflected light');
  if (b >= 2 && b <= 7) return L(RGB[(b - 2) >> 1], lang);
  return null;
}
// protocol app 欄（掌控者 ps2／ps4.json 模式 0：lo4／hi4／x10／keyNo／raw，neg＝哪個鍵讓 App 讀到負數）：App 讀到的數怎麼拆
function appHow(product, e, i, wide, lang) {
  const neg = e.neg ? (wide
    ? T(lang, `（按住 ${e.neg} 時讀到負數，先加 65536）`, ` (negative while ${e.neg} is held: add 65536 first)`)
    : T(lang, `（按住 ${e.neg} 時讀到負數，只按 ${e.neg} = −128：先加 256 再算）`, ` (negative while ${e.neg} is held, ${e.neg} alone = −128: add 256 first)`)) : '';
  const ps4 = product.id === 'ps4';
  if (e.app === 'lo4') return T(lang, '讀到的數 ÷ 16 的餘數', 'the number mod 16') + neg;
  if (e.app === 'hi4') return T(lang, '讀到的數 ÷ 16 取整數（無條件捨去）', 'floor(the number ÷ 16)') + neg;
  if (e.app === 'raw') return T(lang, '讀到的數', 'the number it returns') + neg;
  if (e.app === 'x10') {
    const [x, y] = i ? ['RX', 'RY'] : ['LX', 'LY'];
    return T(lang, `讀到的數＝${x}×10＋${y}：÷ 10 取整數＝${x}、÷ 10 的餘數＝${y}（各 1~9，5＝中間）`, `the number = ${x}×10 + ${y}: floor(number ÷ 10) = ${x}, number mod 10 = ${y} (1~9 each, 5 = centre)`);
  }
  if (e.app === 'keyNo') {
    const [sel, st] = ps4 ? ['SHARE', 'OPTIONS'] : ['SELECT', 'START'];
    return T(lang, `讀到的數＝單鍵編號：L2 1、R2 2、L1 3、R1 4、${sel} 5、L3 6、R3 7、${st} 8，沒按 0（同時按好幾個只回編號最小的那個）`, `the number = one-button code: L2 1, R2 2, L1 3, R1 4, ${sel} 5, L3 6, R3 7, ${st} 8, none 0 (with several held, only the smallest code)`);
  }
  return null;
}
function appLabel(e, i, v, lang) {
  if (e.app === 'x10') return i ? T(lang, '右搖桿 RX、RY', 'right stick RX, RY') : T(lang, '左搖桿 LX、LY', 'left stick LX, LY');
  if (e.app === 'keyNo') return T(lang, '單鍵編號', 'one-button code');
  return null;
}
function officialRows(e, v, lang, product) {
  const f = e.format || 'u8';
  const wide = /16/.test(f) && !/查表/.test(f);
  const step = e.count && wide ? 2 : 1;
  const n = e.count || 1;
  const rows = [];
  for (let i = 0; i < n; i++) {
    const b = e.byte + i * step;
    const blk = officialBlock(e.hub, b, lang);
    if (!blk) return null; // byte 8 以後官方 App 讀不到
    let how;
    if (e.app && product) {
      how = appHow(product, e, i, wide, lang);
      const label = appLabel(e, i, v, lang) || (n > 1 ? T(lang, `第 ${i + 1} 組`, `group ${i + 1}`) : valueName(v, lang));
      rows.push([e.hub === 'toy' ? T(lang, 'Robot Inventor（玩具版）', 'Robot Inventor') : T(lang, 'SPIKE Prime（教育版）', 'SPIKE Prime'), label, `「${blk}」`, how]);
      continue;
    }
    if (b <= 1 || (wide && b % 2 === 0)) how = T(lang, '讀到的數', 'the number it returns');
    else if (/nibble/.test(f)) how = T(lang, '讀到的數：每個數字含 4 路、每路 4 bit', 'each number packs 4 channels of 4 bits');
    else if (b % 2 === 0) how = T(lang, '讀到的數 ÷ 256 取餘數', 'the number mod 256');
    else how = T(lang, '讀到的數 ÷ 256 取整數（無條件捨去）', 'floor(the number ÷ 256)');
    if (e.offset) how += T(lang, `，再減 ${e.offset}`, `, minus ${e.offset}`);
    if (/查表/.test(f)) how += T(lang, '（玩具版查表編碼，解法見上方安裝與設定）', ' (Robot Inventor look-up encoding, see setup above)');
    const label = n > 1 ? T(lang, `第 ${i + 1} 組`, `group ${i + 1}`) : valueName(v, lang);
    rows.push([e.hub === 'toy' ? T(lang, 'Robot Inventor（玩具版）', 'Robot Inventor') : T(lang, 'SPIKE Prime（教育版）', 'SPIKE Prime'), label, `「${blk}」`, how]);
  }
  return rows;
}
// 官方 App 實測跟一般規則不同的產品（上機報告為準）。回傳新的 rows。
// tof2：2026-11-03 上機（04_雷射測距\01_兩路雷射\上機報告_SPIKE官方App_20261103.md）
//   玩具版積木：原始紅／綠／藍 ÷64＝左／右／平均 cm、反射光＝左、環境光＝左（最多 100）、顏色只回 −1（不能讀距離）
//   教育版：原始藍 ÷256＝平均 cm（byte7 是 cm）
const OFFICIAL_FIX = {
  tof2(v, rows, lang) {
    const RI = T(lang, 'Robot Inventor（玩具版）', 'Robot Inventor');
    const SP = T(lang, 'SPIKE Prime（教育版）', 'SPIKE Prime');
    const edu = rows.filter((r) => r[0] === SP);
    const d64 = T(lang, '讀到的數 ÷ 64', 'the number ÷ 64');
    if (v.key === 'avgMm') {
      const cm = T(lang, '左右平均 cm', 'average distance (cm)');
      return [[SP, cm, `「${T(lang, '原始藍', 'raw blue')}」`, T(lang, '讀到的數 ÷ 256 取整數＝平均 cm（×10＝mm）', 'floor(the number ÷ 256) = average in cm (×10 = mm)')],
        [RI, cm, `「${T(lang, '原始藍', 'raw blue')}」`, T(lang, '讀到的數 ÷ 64＝平均 cm', 'the number ÷ 64 = average in cm')]];
    }
    const name = valueName(v, lang);
    if (v.key === 'leftCm') return [...edu,
      [RI, name, `「${T(lang, '反射光', 'reflected light')}」`, T(lang, '讀到的數（0～120）', 'the number it returns (0~120)')],
      [RI, name, `「${T(lang, '原始紅', 'raw red')}」`, d64],
      [RI, name, `「${T(lang, '環境光', 'ambient light')}」`, T(lang, '讀到的數（最多 100：前面沒東西時 120 會變成 100）', 'the number it returns (max 100: 120 = nothing ahead shows as 100)')]];
    if (v.key === 'rightCm') return [...edu, [RI, name, `「${T(lang, '原始綠', 'raw green')}」`, d64]];
    return rows;
  },
};
export function bySoftware(sw, product, v, lang) {
  const list = v.spike || [];
  if (!list.length) return null;
  if (sw === 'pybricks') return value(product, v, lang);
  if (sw === 'official') {
    let rows = [];
    for (const e of list.filter((x) => x.mode === 0 && x.hub)) {
      const r = officialRows(e, v, lang, product);
      if (r) rows.push(...r);
    }
    if (OFFICIAL_FIX[product.id]) rows = OFFICIAL_FIX[product.id](v, rows, lang);
    if (!rows.length) return null;
    const head = `| ${T(lang, '主機', 'Hub')} | ${T(lang, '值', 'Value')} | ${T(lang, '積木（更多感應器 → 顏色感應器）', 'Block (More Sensors → Color Sensor)')} | ${T(lang, '換算', 'Decode')} |\n| :--- | :--- | :--- | :--- |\n`;
    const notes = list.filter((x) => x.mode === 0 && x.note).map((x) => x.note);
    return { html: head + rows.map((r) => `| ${r.join(' | ')} |`).join('\n'), note: notes.length ? T(lang, '韌體備註：', 'Firmware note: ') + notes.join(T(lang, '；', '; ')) : '' };
  }
  if (sw === 'mbcblocks') {
    const e = list.find((x) => x.mode === 9);
    if (!e) return null;
    return {
      text: T(lang, `在 MBC 積木網站加入這款感應器的積木，用「${valueName(v, lang)}」積木讀；積木在主機上執行的是下面這段 Pybricks 程式（模式 9）：`, `Add this sensor's blocks on the MBC Blocks website and use the "${valueName(v, lang)}" block; on the hub it runs this Pybricks code (mode 9):`),
      code: `${head(lang)}\n\n${nativeLine(v, e, lang)}`, codeLang: PY,
    };
  }
  return null;
}
// Pybricks 用 MBC 函式庫 cmd()；官方 App、MBC 積木網站（命令積木還沒部署）送不了
export function commandBySoftware(sw, product, c, lang) { return sw === 'pybricks' && canCmd(product, c) && LIB[product.id] ? command(product, c, lang) : null; }
