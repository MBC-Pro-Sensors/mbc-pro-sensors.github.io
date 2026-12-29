// MATRIX Mini R4 的 Arduino 函式庫（MBC_MiniR4_Sensors）：入口頁、說明頁的內容。gen-guides.mjs 呼叫，不單獨執行
//   ZIP 正本是 _build/downloads.json 裡的那一包，原檔照放（pack-downloads.mjs 只複製，不重包）
//   範例程式直接從 ZIP 讀出來，頁面跟下載的檔案永遠一樣
//   函式名稱、範圍以 ZIP 裡的 README.md／README_EN.md 為準；_build/tests/r4lib_check.mjs 逐一比對
//   內部資料（韌體檔名、晶片型號、核對紀錄）不能寫進來
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { ROOT, BUILD, T, table } from './gen-lib.mjs';
import { fence } from './protocol/pages/common.mjs';

const ITEM = JSON.parse(fs.readFileSync(path.join(BUILD, 'downloads.json'), 'utf8')).items.find((x) => /MBC_MiniR4_Sensors-[\d.]+\.zip$/.test(x.out));
export const ZIP = { href: '/' + ITEM.out, abs: path.join(ROOT, ITEM.out), name: path.basename(ITEM.out), version: ITEM.version };

// zip 的中央目錄 → { 檔名: Buffer }（只支援存放、deflate 兩種，夠用）
export function readZip(abs) {
  const b = fs.readFileSync(abs), out = {};
  let p = b.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  const n = b.readUInt16LE(p + 10);
  p = b.readUInt32LE(p + 16);
  for (let i = 0; i < n; i++) {
    const method = b.readUInt16LE(p + 10), size = b.readUInt32LE(p + 20), nl = b.readUInt16LE(p + 28), at = b.readUInt32LE(p + 42);
    const name = b.toString('utf8', p + 46, p + 46 + nl).replace(/\\/g, '/');
    const from = at + 30 + b.readUInt16LE(at + 26) + b.readUInt16LE(at + 28), raw = b.subarray(from, from + size);
    if (!name.endsWith('/')) out[name] = method === 8 ? zlib.inflateRawSync(raw) : Buffer.from(raw);
    p += 46 + nl + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
  return out;
}
let files = null;
const exampleCode = (dir) => {
  files ||= readZip(ZIP.abs);
  const f = files[`MBC_MiniR4_Sensors/examples/${dir}/${dir}.ino`];
  if (!f) throw new Error(`${ZIP.name} 裡沒有範例 ${dir}`);
  return f.toString('utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').trimEnd();
};
const kb = () => Math.round(fs.statSync(ZIP.abs).size / 1024);

// ---------------------------------------------------------------- 每一款的資料
// blocks／lib：入口頁比較表「拿到的數字」；tested：積木用法在 Mini R4 上的測試日期（null＝測試中）
// fns：[函式, 範圍, 說明]；old：較早出貨的感應器；cmds：[函式, 名稱, 說明, 程式]；ex：[範例資料夾, 名稱, 說明]
const LINE_EX = (n) => [
  [`Line${n}_Read`, ['讀全部數值', 'Read every value'], ['序列埠監控視窗會印出線位置、細位置、線寬、線段數和每一路光值。第一次先跑這支。', 'Prints the line position, fine position, width, segments and the light of every channel. Run this one first.']],
  ['Line_Calibrate', ['用 Mini R4 的按鈕校準', 'Calibrate with the Mini R4 buttons'], [n === 8 ? '按 UP 開始 5 秒校準。這支寫的是 16 路，8 路請照註解把類別改成 `MBC_MiniR4_Line8`。' : '按 UP 開始 5 秒校準，換場地、換高度之後做一次。', n === 8 ? 'Press UP to start the 5-second calibration. The sketch is written for 16 channels; change the class to `MBC_MiniR4_Line8` as the comment says.' : 'Press UP to start the 5-second calibration. Do it after changing the field or the sensor height.']],
  [`Line${n}_FollowLine`, ['循線小車', 'Follow a line'], ['左馬達接 M1、右馬達接 M2，按 UP 開始、按 DOWN 停止。測試中：先把車輪架空，確認方向對了再放到地上。', 'Left motor on M1, right motor on M2; press UP to start and DOWN to stop. In testing: lift the wheels first and check the directions.']],
];
const LINE = (n) => ({
  cls: `MBC_MiniR4_Line${n}`, obj: 'line', test: `Line${n}_Read`, okText: ['Line sensor OK', 'Line sensor OK'],
  print: ['Serial.println(line.finePosition());', '-100（左）～ +100（右）', '-100 (left) .. +100 (right)'],
  blocks: n === 8 ? ['線位置、細位置、線寬；光值兩路合成一格，每路 1～9', 'Line position, fine position, width; light values two channels per number, 1–9 each']
    : ['線位置、細位置、線寬；光值四路合成一格，每路 0～3', 'Line position, fine position, width; light values four channels per number, 0–3 each'],
  lib: ['線位置、細位置、線寬、每一路光值 0～100、哪幾路在線上、有沒有岔路；也能用程式校準', 'Line position, fine position, width, light of every channel 0–100, which channels see the line, forks; calibration from your program'],
  tested: '2026-11-06',
  intro: ['站在車後往前看，第 1 路在最左邊，**線在左 = 負**。循黑線或白線用感應器上的按鈕選。', 'Seen from behind the robot, channel 1 is the leftmost. **Line on the left = negative.** Choose black-line or white-line mode with the button on the sensor.'],
  fns: [
    ['position()', `-${n} ~ +${n}`, '線在哪一路，0 = 正中間', 'Where the line is, 0 = centre'],
    ['finePosition()', '-100 ~ +100', '細位置，循線用這個', 'Fine position, use this one to follow a line'],
    ['width()', `0 ~ ${n}`, '幾路在線上', 'How many channels are on the line'],
    ['light(1)', '0 ~ 100', `第 1 路的光值，黑 0、白 100；括號裡填 1～${n}`, `Light of channel 1, black 0, white 100; put 1–${n} in the brackets`],
    ['lights(values)', '0 ~ 100', `一次拿全部光值，先準備 \`uint8_t values[${n}];\``, `All light values at once, declare \`uint8_t values[${n}];\` first`],
    ['onLine(1)', ['是／否', 'yes / no'], '第 1 路是不是在線上', 'Is channel 1 on the line'],
    ['lineBits()', `0 ~ ${n === 8 ? 255 : 65535}`, '哪幾路在線上，合成一個數（bit0 = 第 1 路）', 'Which channels see the line, as one number (bit0 = channel 1)'],
    ['segments()', ['0 以上', '0 or more'], '0 = 沒看到線、1 = 一條線、2 以上 = 岔路', '0 = no line, 1 = one line, 2 or more = fork'],
    ['lineLost()', ['是／否', 'yes / no'], '沒看到線（讀取失敗也算）', 'No line seen (also when reading failed)'],
    ['channels()', String(n), '這個類別有幾路', 'Number of channels of this class'],
    ...(n === 8 ? [
      ['whiteLineMode()', ['是／否', 'yes / no'], '現在是循白線模式', 'White-line mode is on'],
      ['calibrating()', ['是／否', 'yes / no'], '正在校準', 'Calibration is running'],
      ['blackCalibrations()', ['次數', 'count'], '開機後，黑色校準命令完成幾次（不含 5 秒動態校準）', 'Black calibration commands finished since power-on, not counting the 5-second calibration'],
      ['whiteCalibrations()', ['次數', 'count'], '開機後，白色校準命令完成幾次（不含 5 秒動態校準）', 'White calibration commands finished since power-on, not counting the 5-second calibration'],
    ] : []),
  ],
  old: n === 8 ? [
    ['`isOldFirmware()` 回 `true`，就是較早出貨的感應器。', '位置、細位置、線寬都正常。', '光值是大概值，誤差在 6 以內。', '沒有 `lineBits()`、`segments()`。', '校準命令回 `false`，請用感應器上的按鈕校準。'],
    ['`isOldFirmware()` returns `true` for a sensor shipped earlier.', 'Position, fine position and width work normally.', 'Light values are approximate, within 6.', '`lineBits()` and `segments()` are not available.', 'The calibration functions return `false`; use the button on the sensor.'],
  ] : [
    ['位置、細位置、線寬、16 路光值都正常。', '`lineBits()`、`segments()` 可能回 `MBC_MINIR4_NO_DATA`。', '`calibrateDynamic()` 可能沒反應，請用感應器上的按鈕校準。'],
    ['Position, fine position, width and all 16 light values work normally.', '`lineBits()` and `segments()` may return `MBC_MINIR4_NO_DATA`.', '`calibrateDynamic()` may do nothing; use the button on the sensor.'],
  ],
  cmdIntro: ['換場地、換高度之後要校準一次。結果存在感應器裡，關機也不會不見；用感應器上的按鈕校準也可以。校準時讀值會停住。函式回 `true` = 命令送出去了，回 `false` 就看 `errorText()`。', 'Calibrate after changing the field or the sensor height. The result is saved in the sensor, even when the power is off; the button on the sensor does the same job. Readings freeze while it runs. `true` = the command was sent; if you get `false`, check `errorText()`.'],
  cmds: [
    ['calibrateDynamic()', ['5 秒動態校準（最常用）', '5-second calibration (most used)'], ['呼叫之後 5 秒內，把感應器在黑線和白色地面之間來回移動，每一路都要經過黑和白。等 6 秒再讀。', 'After the call, sweep the sensor over the black line and the white field for 5 seconds; every channel must see both. Wait 6 seconds before reading again.'],
      (l) => `if (line.calibrateDynamic()) {\n  delay(6000);                      // ${T(l, '校準時讀值會停住，等 6 秒', 'readings freeze while calibrating, wait 6 s')}\n} else {\n  Serial.println(line.errorText());\n}`],
    ['calibrateBlack()', ['只校準黑色', 'Calibrate black only'], [`先把 ${n} 路全部放在黑色上，再呼叫。`, `Put all ${n} channels over black, then call it.`], () => 'line.calibrateBlack();'],
    ['calibrateWhite()', ['只校準白色', 'Calibrate white only'], [`先把 ${n} 路全部放在白色上，再呼叫。`, `Put all ${n} channels over white, then call it.`], () => 'line.calibrateWhite();'],
  ],
  ex: LINE_EX(n),
});
const YN = ['是／否', 'yes / no'];
const TOF_OLD = (n) => [
  ['`isOldFirmware()` 回 `true`，就是較早出貨的感應器。', n === 8 ? '公分和方向都正常。' : '公分都正常。', n === 8 ? '沒有 mm（`nearestMm()`、`frontMm()`），也沒有 `laserOk()`。' : '沒有 mm（`leftMm()`、`rightMm()`）。'],
  ['`isOldFirmware()` returns `true` for a sensor shipped earlier.', n === 8 ? 'Values in cm and directions work normally.' : 'Values in cm work normally.', n === 8 ? 'No mm values (`nearestMm()`, `frontMm()`) and no `laserOk()`.' : 'No mm values (`leftMm()`, `rightMm()`).'],
];
const PAD = (ps4) => ({
  cls: ps4 ? 'MBC_MiniR4_PS4' : 'MBC_MiniR4_PS2', obj: 'pad', test: ps4 ? 'PS4_Read' : 'PS2_Read', okText: null,
  print: ['if (pad.padConnected()) Serial.println(pad.leftY());', '左搖桿上下，-100 ～ +100', 'left stick up / down, -100 .. +100'],
  blocks: ['按鍵合成兩個數，要自己拆；搖桿 0～99', 'Buttons packed into two numbers you split yourself; sticks 0–99'],
  lib: [`每個按鍵一個函式，按著就是 true；搖桿 -100～+100${ps4 ? '；還有手把電量' : ''}`, `One function per button, true while pressed; sticks -100 to +100${ps4 ? '; gamepad battery' : ''}`],
  tested: null,
  intro: ['手把沒連上接收器時，按鍵都是放開、搖桿都是 0。遙控機器人請先看 `padConnected()`，沒連上就停車。', 'While no gamepad is connected, no button is pressed and the sticks are 0. For a remote-controlled robot check `padConnected()` first and stop when it is false.'],
  fns: [
    ['padConnected()', YN, '手把有沒有連上接收器', 'Is a gamepad connected to the receiver'],
    ['leftX()` `leftY()` `rightX()` `rightY()', '-100 ~ +100', '左搖桿、右搖桿；右、上 = 正', 'Left and right stick; right and up = positive'],
    ['up()` `down()` `left()` `right()', YN, '方向鍵，按著 = `true`', 'D-pad, `true` while pressed'],
    ['triangle()` `circle()` `cross()` `square()', YN, '▲ ● ✕ ■', '▲ ● ✕ ■'],
    ['l1()` `l2()` `l3()` `r1()` `r2()` `r3()', YN, '肩鍵；L3、R3 是把搖桿往下按', 'Shoulder buttons; L3 and R3 are the sticks pressed down'],
    ['select()` `start()', YN, ps4 ? 'SHARE = `select()`、OPTIONS = `start()`' : 'SELECT、START', ps4 ? 'SHARE = `select()`, OPTIONS = `start()`' : 'SELECT, START'],
    ...(ps4 ? [
      ['battery()', '0 ~ 100 %', '手把電量', 'Gamepad battery'],
      ['pairing()` `paired()', YN, '正在配對、已經記住手把', 'Waiting to pair, a gamepad is stored'],
    ] : []),
    ['leftXRaw()` `leftYRaw()` `rightXRaw()` `rightYRaw()', '0 ~ 99', '搖桿原始值，50 = 中間', 'Raw stick values, 50 = centre'],
    ['buttons()', '0 ~ 65535', '16 個按鍵合成一個數', 'All 16 buttons as one number'],
    ['pressed(MBC_PAD_UP)', YN, '單獨問一個按鍵', 'Ask for one button'],
  ],
  old: [
    ['`errorText()` 出現 `sensor firmware is too old`，表示接收器的韌體比較早，不能用這包，請跟我們聯絡。'],
    ['If `errorText()` says `sensor firmware is too old`, the receiver has earlier firmware that this library cannot use. Please contact us.'],
  ],
  cmds: [],
  ex: [[ps4 ? 'PS4_Read' : 'PS2_Read', ['讀按鍵和搖桿', 'Read buttons and sticks'], ['按哪個鍵、搖桿推到哪，都印在序列埠監控視窗。', 'Shows which buttons are pressed and where the sticks are in the Serial Monitor.']]],
});

export const R4 = {
  line8: LINE(8),
  line16: LINE(16),
  tof2: {
    cls: 'MBC_MiniR4_ToF2', obj: 'tof', test: 'ToF2_Read', okText: null,
    print: ['Serial.println(tof.nearest());', '比較近的那一邊，0 ～ 120 cm', 'the closer side, 0 .. 120 cm'],
    blocks: ['左、右、最近的距離（cm）', 'Left, right and closest distance (cm)'],
    lib: ['左、右、最近的距離（cm、mm）；每顆雷射正不正常', 'Left, right and closest distance (cm and mm); whether each laser works'],
    tested: null,
    intro: ['讀到 120 cm（1200 mm），就是前面沒東西，或那一顆雷射故障。', '120 cm (1200 mm) means nothing is there, or that laser failed.'],
    fns: [
      ['left()', '0 ~ 120 cm', '左邊的距離', 'Distance on the left'],
      ['right()', '0 ~ 120 cm', '右邊的距離', 'Distance on the right'],
      ['nearest()', '0 ~ 120 cm', '左右比較近的那一個', 'The closer of the two'],
      ['leftMm()` `rightMm()', '0 ~ 1200 mm', '左邊、右邊，單位 mm', 'Left and right in mm'],
      ['leftOk()` `rightOk()', YN, '那一顆雷射正常', 'That laser works'],
    ],
    old: TOF_OLD(2), cmds: [],
    ex: [['ToF2_Read', ['讀左右距離', 'Read both distances'], ['序列埠監控視窗會印出左、右和最近的距離。', 'Prints the left, right and closest distance in the Serial Monitor.']]],
  },
  tof8: {
    cls: 'MBC_MiniR4_ToF8', obj: 'tof', test: 'ToF8_Read', okText: null,
    print: ['Serial.println(tof.front());', '正前方的距離，0 ～ 120 cm', 'distance in front, 0 .. 120 cm'],
    blocks: ['7 個方向的距離（cm），正前方兩顆取較近的', 'Distance in 7 directions (cm); the two front lasers give the closer one'],
    lib: ['8 顆各自的距離、最近和最空曠的方向、正前方（cm、mm）；每顆雷射正不正常', 'All 8 distances, closest and most open direction, front (cm and mm); whether each laser works'],
    tested: '2026-11-02',
    intro: ['第 1 顆是正左，第 4、5 顆是正前，第 8 顆是正右。讀到 120 cm（1200 mm），就是前面沒東西，或那一顆雷射故障。', 'Laser 1 points left, 4 and 5 front, 8 right. 120 cm (1200 mm) means nothing is there, or that laser failed.'],
    fns: [
      ['distance(1)', '0 ~ 120 cm', '第 1 顆的距離；括號裡填 1～8', 'Distance of laser 1; put 1–8 in the brackets'],
      ['front()', '0 ~ 120 cm', '正前方（第 4、5 顆平均）', 'Front (average of lasers 4 and 5)'],
      ['nearest()', '0 ~ 120 cm', '最近的東西有多遠', 'How far the closest object is'],
      ['nearestDirection()', '-8 ~ +8', '最近的東西在哪邊：負 = 左、0 = 正前、±8 = 沒看到東西', 'Where it is: negative = left, 0 = front, ±8 = nothing found'],
      ['farthest()', '0 ~ 120 cm', '最空曠的方向有多遠', 'Distance in the most open direction'],
      ['farthestDirection()', '-7 ~ +7', '最空曠的方向在哪邊', 'Where the most open direction is'],
      ['nearestMm()` `frontMm()', '0 ~ 1200 mm', '最近、正前方，單位 mm', 'Closest and front in mm'],
      ['laserOk(1)', YN, '第 1 顆雷射正常', 'Laser 1 works'],
      ['workingBits()', '0 ~ 255', '哪幾顆正常，合成一個數（bit0 = 第 1 顆）', 'Which lasers work, as one number (bit0 = laser 1)'],
    ],
    old: TOF_OLD(8), cmds: [],
    ex: [['ToF8_Read', ['讀 8 個方向的距離', 'Read all 8 distances'], ['序列埠監控視窗會印出 8 顆的距離，還有最近的東西在哪邊。', 'Prints the 8 distances and where the closest object is.']]],
  },
  imu: {
    cls: 'MBC_MiniR4_IMU', obj: 'imu', test: 'IMU_Read', okText: null,
    print: ['Serial.println(imu.heading());', '度，順時針 = 正', 'degrees, clockwise = positive'],
    blocks: ['三種航向，每種要用兩個數算出來', 'Three headings, each worked out from two numbers'],
    lib: ['四種航向、轉動速度、俯仰角，直接是度；也能用程式把航向歸零', 'Four headings, turning speed and pitch, already in degrees; reset the heading from your program'],
    tested: '2026-11-02',
    intro: ['航向的單位是度，從上往下看順時針 = 正，會一直累加（兩圈 = 720）。開機時不要動；`begin()` 會把航向歸零。', 'Headings are in degrees, clockwise seen from above = positive, and keep counting (two turns = 720). Keep the sensor still at power-on. `begin()` resets the headings.'],
    fns: [
      ['heading()', ['-32767 ~ +32767 度', '-32767 ~ +32767 deg'], '陀螺 1D 航向，在平地跑的車用這個', '1D gyro heading, best for a robot on a flat field'],
      ['heading3D()', ['-32767 ~ +32767 度', '-32767 ~ +32767 deg'], '陀螺 3D 航向，車子會傾斜時用', '3D gyro heading, for a robot that tilts'],
      ['headingFused()', ['-32767 ~ +32767 度', '-32767 ~ +32767 deg'], '3D 航向，再用磁力計慢慢修正', '3D heading slowly corrected by the compass'],
      ['headingMagnetic()', ['-32767 ~ +32767 度', '-32767 ~ +32767 deg'], '只看磁力計，馬達和鐵會影響', 'Compass only; motors and iron disturb it'],
      ['yawRate()', ['度／秒，小數一位', 'deg/s, one decimal'], '轉動速度，順時針 = 正', 'Turning speed, clockwise = positive'],
      ['pitch()', ['-90 ~ +90 度', '-90 ~ +90 deg'], '俯仰角，感應器的 X 軸朝上 = 正', 'Pitch, X arrow on the sensor pointing up = positive'],
      ['pitchRate()', ['度／秒，小數一位', 'deg/s, one decimal'], '俯仰速度：繞感應器 X 軸轉動的速度，不是 `pitch()` 變化的速度', 'Pitch speed: how fast the sensor turns around its X axis, not how fast `pitch()` changes'],
    ],
    old: [
      ['四個航向和歸零都正常。', '`yawRate()`、`pitch()`、`pitchRate()` 會一直是 0，程式分辨不出來。'],
      ['The four headings and the reset work normally.', '`yawRate()`, `pitch()` and `pitchRate()` stay 0; the program cannot tell.'],
    ],
    cmdIntro: ['航向從 0 重新開始算。`begin()` 成功時會自動做一次。', 'Start counting the heading from 0 again. `begin()` does this once by itself.'],
    cmds: [['resetHeading()', ['航向歸零', 'Reset the heading'], ['四個航向一起變成 0。歸零時感應器不要動。', 'Sets all four headings to 0. Keep the sensor still.'],
      (l) => `if (MiniR4.BTN_UP.getState()) {\n  imu.resetHeading();               // ${T(l, '按 Mini R4 的 UP 鍵歸零', 'press UP on the Mini R4 to reset')}\n}`]],
    ex: [['IMU_Read', ['讀航向、轉動速度、俯仰角', 'Read heading, turning speed and pitch'], ['轉動感應器，看序列埠監控視窗的數字怎麼變；按 UP 歸零。', 'Turn the sensor and watch the numbers in the Serial Monitor; press UP to reset.']]],
  },
  ps2: PAD(false),
  ps4: PAD(true),
};

// 每一款 I2C 感應器都有的函式
const COMMON = [
  ['begin()', '找感應器，最多等 3 秒；回 `true` = 找到這一款', 'Find the sensor, waits up to 3 seconds; `true` = this exact sensor was found'],
  ['update()', '讀一次新資料；回 `true` = 成功。資料有錯會自動重讀，最多 3 次', 'Read new data; `true` = success. Bad data is read again automatically, up to 3 times'],
  ['ok()', '最近一次 `update()` 有沒有成功', 'Did the last `update()` succeed'],
  ['errorText()', '失敗的原因（英文）', 'Why it failed'],
  ['lastError()', '失敗的原因（代碼）', 'Why it failed, as a code'],
  ['errorCount()', '失敗了幾次', 'Number of failures'],
  ['dataAge()', '上次讀到資料，到現在幾 ms', 'Milliseconds since the last good data'],
  ['isOldFirmware()', '`true` = 較早出貨的感應器，有些數值沒有', '`true` = sensor shipped earlier, some values are missing'],
  ['port()` `rawFrame()', '埠號、最近一包原始資料（除錯用）', 'Port number, the last raw packet (for debugging)'],
];
// errorText() 的訊息
const ERRORS = [
  ['no sensor on this port', '這一埠沒有感應器回應', '檢查埠號和接線；確認買的是 MATRIX 版', 'Nothing answers on this port', 'Check the port number and the cable; make sure it is the MATRIX edition'],
  ['a different sensor is connected', '接到別款感應器', '改用那一款的類別，或換成正確的埠號', 'Another sensor type is on this port', 'Use the class for that sensor, or the right port number'],
  ['sensor firmware is too old', '感應器比較早出貨，沒有這個功能', '看 [較早出貨的感應器](#較早出貨的感應器)，或跟我們聯絡', 'The sensor was shipped earlier and lacks this function', 'See [Sensors shipped earlier](#sensors-shipped-earlier), or contact us'],
  ['begin() has not succeeded', '還沒找到感應器就先讀了', '等 `begin()` 回 `true` 再叫 `update()`', 'You are reading before the sensor was found', 'Wait until `begin()` returns `true`'],
  ['port must be 1, 2, 3 or 4', '程式裡的埠號寫錯', '改成 1～4', 'Wrong port number in the program', 'Use 1 to 4'],
  ['Mini R4 I2C ports do not answer', 'Mini R4 的 I2C 埠沒有回應', '`MiniR4.begin()` 要寫在前面；再重開電源', 'The I2C ports of the Mini R4 do not answer', 'Call `MiniR4.begin()` first, then switch the power off and on'],
  ['incomplete data', '資料沒收完整', '偶爾一次沒關係；一直出現就檢查線', 'Some data is missing', 'Once in a while is fine; if it keeps coming, check the cable'],
  ['checksum error', '資料傳錯了', '同上', 'The data arrived damaged', 'Same as above'],
];

// ---------------------------------------------------------------- 共用段落
const pre = (lang) => (lang === 'en' ? '/en' : '');
const code1 = (s) => '`' + s + '`';
const nowrap = (s) => s.split(' `').length > 1 ? code1(s) : `<span class="nw">${code1(s)}</span>`;   // 手機上函式名稱不要斷在括號中間
const pick = (x, lang) => (Array.isArray(x) ? T(lang, x[0], x[1]) : x);
const dlButton = (lang) => `<p><a class="btn-download" href="${ZIP.href}" download>${T(lang, `下載 Arduino 函式庫（ZIP，${kb()} KB）`, `Download the Arduino library (ZIP, ${kb()} KB)`)}</a></p>`;
const onlyFor = (lang) => T(lang,
  '> [!IMPORTANT]\n> **這包只給「MATRIX 版感應器＋MATRIX Mini R4」用。** 它跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。',
  '> [!IMPORTANT]\n> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.');
// 測試狀態（2026-12-29 使用者決定：網頁上只寫「測試中」）。上機測完改這裡，還有 ways() 的比較表、LINE_EX 的循線範例說明
const status = (lang) => T(lang, '> [!NOTE]\n> 測試狀態：測試中', '> [!NOTE]\n> Status: in testing');
const dlNote = (lang) => T(lang, `版本 ${ZIP.version}。8 款 MATRIX 版感應器共用這一包，附 12 支範例和中英文註解，MIT 授權。`, `Version ${ZIP.version}. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.`);
const downloadList = (lang) => `- [${T(lang, 'Mini R4 的 Arduino 函式庫', 'Arduino library for the Mini R4')} ${ZIP.name}](${ZIP.href})\n- [${T(lang, '下載中心（全部產品的函式庫、韌體、型錄）', 'Download centre (libraries, firmware, catalogue for every product)')}](${pre(lang)}/downloads.md)`;
const fnTable = (rows, lang) => table([T(lang, '函式', 'Function'), T(lang, '範圍', 'Range'), T(lang, '說明', 'Meaning')], rows.map(([f, r, zh, en]) => [code1(f), pick(r, lang), T(lang, zh, en)]));
const failText = (lang, dec) => T(lang,
  `\`begin()\` 或 \`update()\` 回 \`false\`，就是這次沒拿到資料。這時數字函式都回 \`MBC_MINIR4_NO_DATA\`（-32768）${dec ? '，小數回 `NAN`' : ''}，是／否的函式回 \`false\`，不會給你舊資料。**機器人請在這時停車。**\n\n把 \`errorText()\` 印出來，就知道原因：`,
  `When \`begin()\` or \`update()\` returns \`false\`, no data arrived. Number functions then return \`MBC_MINIR4_NO_DATA\` (-32768)${dec ? ', decimals return `NAN`' : ''} and yes / no functions return \`false\`. You never get old data. **Stop the robot in that case.**\n\nPrint \`errorText()\` to see the reason:`);
const errTable = (rows, lang) => table([T(lang, '訊息', 'Message'), T(lang, '意思', 'Meaning'), T(lang, '怎麼辦', 'What to do')], rows.map((r) => [code1(r[0]), T(lang, r[1], r[3]), T(lang, r[2], r[4])]));
const examples = (list, lang) => list.flatMap(([dir, name, desc]) => [`### ${T(lang, ...name)} <small>${dir}</small>`, '', T(lang, ...desc), '', fence(exampleCode(dir), 'cpp'), '']);
const exIntro = (lang) => T(lang, '裝好函式庫之後，Arduino IDE 的「檔案 → 範例 → MBC_MiniR4_Sensors」裡就有這些範例，打開就能上傳。', 'Once the library is installed, open these from File → Examples → MBC_MiniR4_Sensors in the Arduino IDE and upload.');

export function shortest(key, lang) {
  const cam = key === 'unicam', d = cam ? { cls: 'MBC_MiniR4_SmartCam', obj: 'cam', print: ['if (cam.colorFound(1)) Serial.println(cam.colorX(1));', '第 1 個顏色在哪裡，0 ～ 159', 'where colour 1 is, 0 .. 159'] } : R4[key];
  const pad = (s, n) => s.padEnd(n);
  return [
    '#include <MatrixMiniR4.h>', '#include <MBC_MiniR4_Sensors.h>', '',
    cam ? `${d.cls} cam;` : `${pad(`${d.cls} ${d.obj}(1);`, 36)}// ${T(lang, '1 = I2C1，可以改 2、3、4', '1 = I2C1, or use 2, 3, 4')}`, '',
    'void setup() {', '  Serial.begin(115200);', '  MiniR4.begin();',
    cam ? `  while (!cam.begin(MBC_CAM_TRACK_5COLORS_AREA)) {   // ${T(lang, '跟相機上選的一樣：1-3 Standard（標準）', 'same mode as on the camera: 1-3 Standard')}`
      : `${pad(`  while (!${d.obj}.begin()) {`, 36)}// ${T(lang, '找到感應器才往下走', 'wait until the sensor is found')}`,
    `    Serial.println(${d.obj}.errorText());`, '    delay(500);', '  }', '}', '',
    'void loop() {',
    `${pad(`  if (!${d.obj}.update()) return;`, 36)}// ${T(lang, '讀新資料；失敗就不要用', 'read new data; do not use the values if it fails')}`,
    `  ${d.print[0]}   // ${T(lang, d.print[1], d.print[2])}`, '}',
  ].join('\n');
}
const three = (lang, cam) => T(lang,
  `1. \`begin()\` 要寫在 \`MiniR4.begin()\` 後面。\n2. 每次要新的數字，就先叫一次 \`update()\`。\n3. 同一支程式可以一起用 \`MiniR4\` 的馬達、按鈕和螢幕。`,
  `1. Call \`begin()\` after \`MiniR4.begin()\`.\n2. Call \`update()\` every time you want new values.\n3. The same sketch can use the \`MiniR4\` motors, buttons and screen.`);
const faq = (lang, key) => [
  T(lang, '**會影響 MATRIXblock 嗎？** 不會，這包不會改到原廠 MatrixMiniR4 的檔案。Mini R4 一次只能放一支程式，後上傳的會蓋掉前一支。', '**Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.'),
  ...(key === 'unicam' ? [
    T(lang, '**可以用程式切換相機模式嗎？** 不行，模式在相機的 MODE 選單選。換了模式，程式要叫 `setMode()` 改成一樣的。', '**Can my program change the camera mode?** No, choose it in the MODE menu on the camera, then call `setMode()` with the same mode.'),
    T(lang, '**神攝手舊版（學校版、WRO 版）能用嗎？** 不能，舊版送的資料排法不同。', '**Does it work with the legacy SharpShot Vision (school or WRO edition)?** No, those send their data in a different order.'),
  ] : [
    T(lang, '**可以接好幾個感應器嗎？** 可以，一個埠接一個，四個 I2C 埠可以接四個，不用改位址。', '**Can I connect several sensors?** Yes, one per port. The four I2C ports hold four sensors without changing any address.'),
    T(lang, `**手上的是「Arduino 版」（通用 I2C 版）？** 那要用另一套程式，看 [Arduino 的說明](/sensors/${key}/arduino/ide.md)。`, `**Is yours the "Arduino edition" (Universal I2C edition)?** That one uses different code, see the [Arduino guide](/en/sensors/${key}/arduino/ide.md).`),
    T(lang, '**程式偶爾卡住 1 秒？** 執行時拔插感應器會這樣。先關電源，再插或拔。', '**The program stops for about 1 second?** That happens when a sensor is plugged or unplugged while running. Switch the power off first.'),
  ]),
  T(lang, '**這是 MATRIX 原廠出的嗎？** 不是，這包由 MBC Robot 製作，MIT 授權。', '**Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.'),
].map((x) => `- ${x}`).join('\n');

// ---------------------------------------------------------------- 說明頁（sensors/<產品>/matrix/arduino.md）
export const setupExtra = (key) => { const d = R4[key]; return { cls: d.cls, obj: d.obj, example: d.test }; };
export function swBody({ key, lang, name, wiring, setup }) {
  const d = R4[key], out = [];
  out.push(onlyFor(lang), '', dlButton(lang), '', dlNote(lang), '', status(lang), '');
  out.push(`## ${T(lang, '要買哪個版本、怎麼接', 'Which edition and how to connect')}`, '');
  out.push(T(lang, `買 **MATRIX 版**的${name}，用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 **I2C1～I2C4** 任一個埠。`, `Get the **MATRIX edition** of the ${name} and connect it to any of the ports **I2C1 to I2C4** of the Mini R4 with the stock MATRIX 4-pin cable.`), '');
  if (wiring) out.push(wiring, '');
  out.push(`## ${T(lang, '安裝與設定', 'Setup')}`, '', setup, '');
  out.push(`## ${T(lang, '最短的程式', 'Shortest program')}`, '', fence(shortest(key, lang), 'cpp'), '', three(lang), '');
  out.push(`## ${T(lang, '讀不到資料怎麼辦', 'When reading fails')}`, '', failText(lang, key === 'imu'), '', errTable(ERRORS, lang), '');
  out.push(`## ${T(lang, '讀值', 'Reading values')}`, '', T(lang, '先叫 `update()`，回 `true` 之後再用下面的函式。', 'Call `update()` first and use these functions when it returns `true`.'), '');
  out.push(`### ${T(lang, `${name}的函式`, `Functions of the ${name}`)}`, '', T(lang, ...d.intro), '', fnTable(d.fns, lang), '');
  out.push(`### ${T(lang, '每一款都有的函式', 'Functions every sensor has')}`, '', table([T(lang, '函式', 'Function'), T(lang, '說明', 'Meaning')], COMMON.map(([f, zh, en]) => [nowrap(f), T(lang, zh, en)])), '');
  out.push(`### ${T(lang, '較早出貨的感應器', 'Sensors shipped earlier')}`, '', T(lang, '函式庫會自己處理，程式不會卡住。差別如下：', 'The library handles them and does not lock up. The differences:'), '', d.old[lang === 'en' ? 1 : 0].map((x) => `- ${x}`).join('\n'), '');
  if (d.cmds.length) {
    out.push(`## ${T(lang, '命令', 'Commands')}`, '', T(lang, ...d.cmdIntro), '');
    for (const [f, n, desc, code] of d.cmds) out.push(`### ${T(lang, ...n)} <small>${f}</small>`, '', T(lang, ...desc), '', fence(code(lang), 'cpp'), '');
  }
  out.push(`## ${T(lang, '範例', 'Examples')}`, '', exIntro(lang), '', ...examples(d.ex, lang));
  out.push(`## ${T(lang, '其他問題', 'More questions')}`, '', faq(lang, key), '');
  out.push(`## ${T(lang, '下載', 'Downloads')}`, '', downloadList(lang), '');
  return out;
}

// ---------------------------------------------------------------- 入口頁（sensors/<產品>/matrix/）：兩種用法並列
const ways = (lang, d) => table(['', T(lang, 'MATRIXblock 積木', 'MATRIXblock blocks'), T(lang, 'Arduino 函式庫', 'Arduino library')], [
  [T(lang, '適合', 'Best for'), T(lang, '用積木寫程式', 'Programming with blocks'), T(lang, '用 Arduino IDE 寫 C++', 'Writing C++ in the Arduino IDE')],
  [T(lang, '要裝什麼', 'What to install'), T(lang, '只要 MATRIXblock', 'MATRIXblock only'), T(lang, 'Arduino IDE、原廠 MatrixMiniR4 函式庫、這包 ZIP', 'Arduino IDE, the original MatrixMiniR4 library and this ZIP')],
  [T(lang, '拿到的數字', 'What you get'), T(lang, ...d.blocks), T(lang, ...d.lib)],
  [T(lang, '在 Mini R4 上測過嗎', 'Tested on a Mini R4'), d.tested ? T(lang, `實測通過（${d.tested}）`, `Yes, passed (${d.tested})`) : T(lang, '測試中', 'In testing'),
    T(lang, '測試中', 'In testing')],
]);
export function entryBody({ key, lang, name, wiring, tiles, learn }) {
  const cam = key === 'unicam';
  const d = cam ? {
    blocks: ['10 格資料，要自己用除法和餘數拆開', 'Ten numbers you split with division and remainder'],
    lib: ['叫函式就拿到顏色的位置和大小、線的偏移和角度、物體的形狀', 'Functions for the position and size of colours, line offset and angle, and object shapes'], tested: null,
  } : R4[key];
  const out = [];
  out.push(T(lang, `買 **MATRIX 版**的${name}，接到 Mini R4 上。寫程式有兩種方法，選一種就好；感應器和接線都一樣。`, `Get the **MATRIX edition** of the ${name} and plug it into the Mini R4. There are two ways to program it, pick one. The sensor and the wiring are the same.`), '');
  if (!d.tested) out.push(status(lang), '');
  out.push(`## ${T(lang, '選你用的軟體', 'Pick your software')}`, '', tiles, '', dlButton(lang), '');
  out.push(T(lang, '這包只給「MATRIX 版感應器＋MATRIX Mini R4」用，跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。', 'The library is only for MATRIX-edition sensors on the MATRIX Mini R4. It is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.')
    + '\n\n' + T(lang, `[Arduino 函式庫怎麼安裝、怎麼用](/sensors/${key}/matrix/arduino.md)`, `[How to install and use the Arduino library](/en/sensors/${key}/matrix/arduino.md)`), '');
  if (learn) out.push(learn, '');
  out.push(`## ${T(lang, '兩種用法差在哪', 'How the two differ')}`, '', ways(lang, d), '');
  out.push(`## ${T(lang, '怎麼接', 'Wiring')}`, '', cam
    ? T(lang, '相機接 Mini R4 的 **UART 埠**（接 mVision 攝影機的那一個），不是 I2C。', 'Connect the camera to the **UART port** of the Mini R4 (the mVision camera port), not I2C.')
    : T(lang, '用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 I2C 埠。程式或積木裡選的埠，要跟實際插的一樣。', 'Use the stock MATRIX 4-pin cable and an I2C port of the Mini R4. Pick the same port in your blocks or program.'), '');
  if (wiring) out.push(wiring, '');
  return out;
}
// MATRIXblock 積木頁上面連到函式庫的提示
export const blockPageNote = (key, lang) => T(lang,
  `> [!TIP]\n> **想用 Arduino 寫程式？** 有現成的函式庫可以下載：[Arduino 函式庫](/sensors/${key}/matrix/arduino.md)。`,
  `> [!TIP]\n> **Prefer to write Arduino code?** There is a library you can download: [Arduino library](/en/sensors/${key}/matrix/arduino.md).`);

// ---------------------------------------------------------------- 神攝手（不在三層導覽裡，兩頁都由這裡產生）
const CAM_MODES = [
  ['MBC_CAM_TRACK_16COLORS', '顏色追蹤 Track：1-1 Most colors（最多色）', 'Colour tracking, Track: 1-1 Most colors', 'foundColors()` `colorFound(c)` `colorGridX(c)` `colorGridY(c)', '16 色；畫面分成 8×6 格，X 1～8、Y 1～6', '16 colours on an 8×6 grid, X 1–8, Y 1–6'],
  ['MBC_CAM_TRACK_10COLORS', '顏色追蹤 Track：1-2 More colors（多色）', 'Colour tracking, Track: 1-2 More colors', 'colorFound(c)` `colorX(c)` `colorY(c)', '10 色的位置', 'Position of 10 colours'],
  ['MBC_CAM_TRACK_5COLORS_AREA', '顏色追蹤 Track：1-3 Standard（標準）', 'Colour tracking, Track: 1-3 Standard', 'colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)', '5 色，多了面積 % 和塊數', '5 colours, plus area % and number of blobs'],
  ['MBC_CAM_TRACK_3COLORS_SIZE', '顏色追蹤 Track：1-4 Detail（精細）', 'Colour tracking, Track: 1-4 Detail', 'foundColors()` `colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)` `colorWidth(c)` `colorHeight(c)', '3 色，多了寬和高', '3 colours, plus width and height'],
  ['MBC_CAM_SAMPLE_20HUE', '座標取色 Spot：2-1 Hue（色相）', 'Colour at points, Spot: 2-1 Hue', 'sampleHue(p)', '20 個點的色相碼 0～255', 'Hue code 0–255 of 20 points'],
  ['MBC_CAM_SAMPLE_10HS', '座標取色 Spot：2-2 Hue+Sat（色相＋飽和）', 'Colour at points, Spot: 2-2 Hue+Sat', 'sampleHue(p)` `sampleSaturation(p)', '10 個點，飽和 0～100', '10 points, saturation 0–100'],
  ['MBC_CAM_SAMPLE_6HSV', '座標取色 Spot：2-3 Hue+Sat+Val（再加明度）', 'Colour at points, Spot: 2-3 Hue+Sat+Val', 'sampleHue(p)` `sampleSaturation(p)` `sampleValue(p)', '6 個點，明度 0～100', '6 points, value 0–100'],
  ['MBC_CAM_COLOR_ORDER', '照順序給色號 Order', 'Colour order, Order', 'blockCount()` `blockHue(n)', '總塊數 0～32；由左到右，前 18 塊有色相碼', 'Number of blocks 0–32; hue code of the first 18 from left to right'],
  ['MBC_CAM_LINE', '循線 Line：4-1 黑線、4-2 白線、4-3 色線', 'Line following, Line: 4-1 black, 4-2 white, 4-3 colour line', 'lineNear()` `lineMiddle()` `lineFar()` `lineAngle()` `lineJunction()` `lineSeen()` `lineWidth()` `lineFarWidth()` `junctionDistance()` `lineLeftEdge()` `lineRightEdge()` `markerColor()` `markerCount()` `lineLostSide()', '偏移 -100～+100（線在左 = 負）、角度 -90～+90；路口、線寬、標記看下面', 'Offset -100 to +100 (line on the left = negative), angle -90 to +90; junctions, width and markers below'],
  ['MBC_CAM_OBJECT_LIST', '物體偵測 Object：5-1 Object list（物體清單）', 'Object detection, Object: 5-1 Object list', 'objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)', '4 個物體，第 1 個最大', '4 objects, number 1 is the largest'],
  ['MBC_CAM_OBJECT_DETAIL', '物體偵測 Object：5-2 Object detail（物體詳細）', 'Object detection, Object: 5-2 Object detail', 'objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)` `objectWidth(n)` `objectHeight(n)', '3 個物體，多了寬和高', '3 objects, plus width and height'],
];
const CAM_LINE = [
  ['lineNear()` `lineMiddle()` `lineFar()', '-100 ~ +100', '近、中、遠三段的偏移，線在左 = 負', 'Offset near, middle and far; line on the left = negative'],
  ['lineAngle()', ['-90 ~ +90 度', '-90 ~ +90 deg'], '線的角度，往右前方斜 = 正', 'Angle of the line, leaning right = positive'],
  ['lineJunction()', '0 ~ 5', '0 沒有、1 十字、2 T 字、3 左邊有路、4 右邊有路、5 線的盡頭', '0 none, 1 cross, 2 T, 3 branch left, 4 branch right, 5 end of the line'],
  ['junctionDistance()', '0 ~ 100 %', '路口多遠，0 最近、100 最遠', 'Distance to the junction, 0 near, 100 far'],
  ['lineSeen()', '0 ~ 7', '哪裡看得到線：近 1、中 2、遠 4，加起來；0 = 沒看到線。沒看到線時偏移也是 0，請先看這個', 'Where the line is visible: near 1, middle 2, far 4, added up; 0 = no line. Without a line the offsets are 0 as well, so check this first'],
  ['lineWidth()` `lineFarWidth()', '%', '近處、遠處的線寬', 'Line width near and far'],
  ['lineLeftEdge()` `lineRightEdge()', '-100 ~ +100', '近處線的左緣、右緣', 'Left and right edge of the line, near'],
  ['markerColor()', '0 ~ 16', '最近穿過的彩色標記線是哪個色號，0 = 還沒有', 'Colour of the last coloured marker crossed, 0 = none yet'],
  ['markerCount()', '0 ~ 99', '穿過幾條標記線', 'Number of markers crossed'],
  ['lineLostSide()', '0 ~ 2', '0 近處有線、1 線從左邊離開、2 從右邊離開', '0 line visible near the robot, 1 the line left on the left, 2 on the right'],
];
const CAM_COMMON = [
  ['begin(MBC_CAM_LINE)', '開始收資料，最多等 5 秒；括號裡填相機現在的模式', 'Start receiving, waits up to 5 seconds; put the current camera mode in the brackets'],
  ['update()', '回 `true` = 有 200 ms 內的新資料', '`true` = there is data from the last 200 ms'],
  ['newFrame()', '這次 `update()` 有沒有收到新的一包', 'Did this `update()` receive a new packet'],
  ['setMode(MBC_CAM_LINE)', '相機換了模式，程式也要換成一樣的', 'After changing the mode on the camera, set the same one here'],
  ['raw(0)', '10 格原始值，括號裡填 0～9，跟積木「mVision 資料 0～9」一樣', 'The ten raw numbers, put 0–9 in the brackets; same as "mVision data 0–9" in the blocks'],
  ['ok()', '最近一次 `update()` 有沒有成功', 'Did the last `update()` succeed'],
  ['errorText()', '失敗的原因（英文）', 'Why it failed'],
  ['lastError()', '失敗的原因（代碼）', 'Why it failed, as a code'],
  ['errorCount()', '收到幾包壞掉的資料', 'Number of damaged packets'],
  ['dataAge()', '上次讀到資料，到現在幾 ms', 'Milliseconds since the last good data'],
];
const CAM_ERRORS = [
  ['no sensor on this port', '沒收到相機的資料', '確認插的是 UART 埠，不是 I2C；看相機螢幕左上角的主機名稱是不是綠色', 'No data from the camera', 'Use the UART port, not I2C; the host name in the top-left corner of the camera screen should be green'],
  ...ERRORS.filter((e) => /begin\(\)|checksum/.test(e[0])).map((e) => (e[0] === 'checksum error' ? [e[0], e[1], '偶爾一次沒關係；一直出現就檢查線', e[3], 'Once in a while is fine; if it keeps coming, check the cable'] : e)),
];
// 安裝步驟跟其他產品同一份：software/matrix-arduino.<lang>.md 的「安裝」到「接線」之前
const installSteps = (lang) => {
  const s = fs.readFileSync(path.join(BUILD, `guides/software/matrix-arduino.${lang}.md`), 'utf8').replace(/\r\n/g, '\n');
  return s.slice(s.search(/^### (?:安裝|Install)/m), s.search(/^### (?:接線|Wiring)/m)).trim();
};
const CAM_EX = [
  ['SmartCam_TrackColor', ['顏色追蹤', 'Colour tracking'], ['相機先選「1-3 Standard（標準）」，並教好要找的顏色。序列埠監控視窗會印出 5 個顏色的位置和面積。', 'Choose 1-3 Standard on the camera and teach the colours first. Prints the position and area of 5 colours.']],
  ['SmartCam_AllModes', ['其他模式', 'The other modes'], ['把程式裡的 `MODE` 改成相機上選的模式，就會印出那個模式的數值。', 'Change `MODE` in the sketch to the mode chosen on the camera and it prints the values of that mode.']],
];
export function unicamPages(lang, head) {
  const name = T(lang, '神攝手', 'SharpShot Vision'), u = `${pre(lang)}/sensors/unicam/matrix`;
  const tiles = `<!-- tiles: matrix ${JSON.stringify([
    ['camera', `${u}/mvision.md`, T(lang, 'MATRIXblock 積木', 'MATRIXblock blocks'), T(lang, '用內建的 mVision 攝影機積木讀', 'Read it with the built-in mVision camera blocks')],
    ['code', `${u}/arduino.md`, T(lang, 'Arduino 函式庫', 'Arduino library'), T(lang, '用 Arduino IDE 寫 C++，每個數值都有函式', 'Write C++ in the Arduino IDE, one function per value')],
  ])} -->`;
  const index = [...head, `# ${name} × MATRIX Mini R4`, '', ...entryBody({ key: 'unicam', lang, name, tiles })];
  const a = [...head, `# ${T(lang, '神攝手 × MATRIX Mini R4：Arduino 函式庫', 'SharpShot Vision × MATRIX Mini R4: Arduino library')}`, ''];
  a.push(T(lang, '用 Arduino IDE 寫 C++，叫函式就拿到顏色的位置、線的角度、物體的形狀，不用自己拆 10 格資料。', 'Write C++ in the Arduino IDE and call a function to get the position of a colour, the angle of the line or the shape of an object. No need to split the ten numbers yourself.'), '');
  a.push(onlyFor(lang), '', dlButton(lang), '', dlNote(lang), '', status(lang), '');
  a.push(`## ${T(lang, '要買哪個版本、怎麼接', 'Which edition and how to connect')}`, '', T(lang,
    '1. 買 **MATRIX 版**的神攝手。\n2. 接 Mini R4 的 **UART 埠**（接 mVision 攝影機的那一個），**不是 I2C**。\n3. 相機螢幕左上角的主機名稱變綠色，就是連上了。\n4. 在相機的 **MODE** 選單選模式。相機不會告訴程式現在是哪個模式，所以程式裡要填一樣的。',
    '1. Get the **MATRIX edition** of the SharpShot Vision.\n2. Connect it to the **UART port** of the Mini R4 (the mVision camera port), **not I2C**.\n3. The host name in the top-left corner of the camera screen turns green when it is connected.\n4. Choose the mode in the **MODE** menu on the camera. The camera does not report its mode, so your program must name the same one.'), '');
  a.push(`## ${T(lang, '安裝', 'Install')}`, '', installSteps(lang), '');
  a.push(`## ${T(lang, '最短的程式', 'Shortest program')}`, '', fence(shortest('unicam', lang), 'cpp'), '', three(lang), '');
  a.push(`## ${T(lang, '每個模式能用的函式', 'Functions for each mode')}`, '', T(lang,
    '先叫 `update()`，回 `true` 之後再用。編號都從 1 開始。座標是 160×120 像素：X 由左到右 0～159，Y 由上到下 0～119，0 = 沒看到。',
    'Call `update()` first and use these when it returns `true`. All numbers in brackets start at 1. Coordinates are 160×120 pixels: X 0–159 from left to right, Y 0–119 from top to bottom, 0 = not seen.'), '');
  a.push(table([T(lang, '相機螢幕上的選項', 'Text on the camera screen'), T(lang, '`begin()` 裡填', 'Put in `begin()`'), T(lang, '函式', 'Functions'), T(lang, '說明', 'Meaning')], CAM_MODES.map(([m, zh, en, f, dz, de]) => [T(lang, zh, en), code1(m), code1(f), T(lang, dz, de)])), '');
  a.push(T(lang,
    '- **色相碼**：0～240 是色相（紅 0、黃 40、綠 80、青 120、藍 160、紫 200），241～248 灰到白（越大越白），249～255 黑（越大越黑）。\n- **物體形狀** `objectShape(n)`：0 其他、1 圓、2 橢圓、3 三角、4 正方、5 長方、6 五邊、7 六邊、8 星、9 梯形。\n- **物體代碼** `objectCode(n)`：色號 × 10 ＋ 形狀，0 = 沒有。\n- 現在的模式沒有的數值，會回 `MBC_MINIR4_NO_DATA`。',
    '- **Hue code**: 0–240 is the hue (red 0, yellow 40, green 80, cyan 120, blue 160, purple 200), 241–248 grey to white (larger = whiter), 249–255 black (larger = darker).\n- **Object shape** `objectShape(n)`: 0 other, 1 circle, 2 ellipse, 3 triangle, 4 square, 5 rectangle, 6 pentagon, 7 hexagon, 8 star, 9 trapezoid.\n- **Object code** `objectCode(n)`: colour × 10 + shape, 0 = none.\n- Values the current mode does not send return `MBC_MINIR4_NO_DATA`.'), '');
  a.push(`### ${T(lang, '循線模式的函式', 'Line-following functions')}`, '', fnTable(CAM_LINE, lang), '');
  a.push(`### ${T(lang, '每個模式都能用的函式', 'Functions for every mode')}`, '', table([T(lang, '函式', 'Function'), T(lang, '說明', 'Meaning')], CAM_COMMON.map(([f, zh, en]) => [nowrap(f), T(lang, zh, en)])), '');
  a.push(`## ${T(lang, '讀不到資料怎麼辦', 'When reading fails')}`, '', failText(lang), '', errTable(CAM_ERRORS, lang), '');
  a.push(`## ${T(lang, '範例', 'Examples')}`, '', exIntro(lang), '', ...examples(CAM_EX, lang));
  a.push(`## ${T(lang, '其他問題', 'More questions')}`, '', faq(lang, 'unicam'), '');
  a.push(`## ${T(lang, '下載', 'Downloads')}`, '', downloadList(lang), '');
  return { 'index.md': index.join('\n') + '\n', 'arduino.md': a.join('\n') + '\n' };
}
