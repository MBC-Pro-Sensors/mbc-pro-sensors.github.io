// 產品頁「解決什麼困擾」的示意圖：每款兩張，a＝原本的困擾，b＝我們的做法。
// 圖裡不放文字（中英文共用一張），顏色照比賽桌：白墊子、黑線、純色方塊；蒂芬妮綠只標我們的產品。
const INK = '#14181b', GREY = '#cfd6d8', TEAL = '#0abab5', BODY = '#e6eaea', WHEEL = '#414b50';
const Y = '#f2c200', B = '#1e6fe8', R = '#d62828', G = '#2e9e4f';
const svg = (s, size = '588 310') => `<svg viewBox="0 0 ${size}" aria-hidden="true" focusable="false">${s}</svg>`;
const box = (x, y, s, c) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${c}"/>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line = (d, c = INK, w = 4, more = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${more}/>`;
const dash = ' stroke-dasharray="3 12"';
const at = (x, y, s, deg = 0) => `<g transform="translate(${x} ${y})${deg ? ` rotate(${deg})` : ''}">${s}</g>`;
const range = (n) => Array.from({ length: n }, (_, i) => i);
// 從上面看的小車，車頭朝上；原點在車身中心
const car = `<rect x="-72" y="-41" width="22" height="70" rx="6" fill="${WHEEL}"/><rect x="50" y="-41" width="22" height="70" rx="6" fill="${WHEEL}"/><rect x="-54" y="-61" width="108" height="122" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/><rect x="-28" y="-29" width="56" height="58" rx="6" fill="${BODY}"/>`;
const bar = (w) => `<rect x="${-w / 2}" y="-109" width="${w}" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
const arrow = (x, y, deg, c = INK) => at(x, y, line('M-12 -9L0 0L-12 9', c, 5), deg);

// 循線：同一段黑線，看 1 個點和看 8／16 個點
const track = (y) => `${box(...y, 62, Y)}${box(438, 196, 78, B)}${box(452, 26, 46, R)}${box(84, 214, 46, G)}${line('M206 330C206 250 242 200 242 118S300 20 300 -20', INK, 36)}`;
const dots = (n, gap, r, on) => range(n).map((i) => dot((i - (n - 1) / 2) * gap, -89, r, on.includes(i) ? TEAL : GREY)).join('');
const follow = (w, d, y = [60, 34]) => svg(track(y) + at(294, 207, car + bar(w) + d));

// 測距：超音波一大片（旁邊的東西反射成鬼影）／雷射一條一條
const wide = svg(`<path d="M294 150L150 18H438Z" fill="${INK}" opacity=".07"/>${[52, 88, 124].map((r) => line(`M${294 - r * .73} ${150 - r * .67}Q294 ${150 - r * 1.22} ${294 + r * .73} ${150 - r * .67}`, GREY, 5)).join('')}${box(396, 40, 54, B)}` +
  `<rect x="264" y="26" width="54" height="54" fill="none" stroke="${INK}" stroke-width="4" stroke-dasharray="8 8" opacity=".45"/>${at(294, 240, car)}`);
const two = svg(`${line('M262 142V84', TEAL, 6)}${line('M326 142V-10', TEAL, 6)}${box(206, 30, 54, Y)}<rect x="206" y="30" width="54" height="54" fill="${Y}"/>${line('M184 57H112', INK, 5)}${arrow(112, 57, 180)}${box(452, 60, 54, B)}` +
  at(294, 240, car + bar(104) + dot(-32, -89, 9, TEAL) + dot(32, -89, 9, TEAL)));
// 8 道雷射的角度照實物：兩側各到 90°，正前方兩道並排
const RAYS = [[180, 0], [150, 0], [120, 0], [90, -8], [90, 8], [60, 0], [30, 0], [0, 0]];
const ray = (i, len) => { const [deg, dx] = RAYS[i], a = deg * Math.PI / 180; return [294 + dx + Math.cos(a) * len, 202 - Math.sin(a) * len].map((v) => Math.round(v)); };
const eight = svg((() => {
  const len = [230, 230, 128, 196, 196, 230, 96, 230], hit = { 2: R, 6: Y };
  return range(8).map((i) => {
    const [x, y] = ray(i, len[i]);
    return line(`M${294 + RAYS[i][1]} 202L${x} ${y}`, i === 6 ? TEAL : '#8fdad7', i === 6 ? 8 : 4) + (hit[i] ? box(x - 24, y - 24, 48, hit[i]) : '');
  }).join('');
})() + at(294, 262, car) + `<path d="M242 214A52 52 0 0 1 346 214Z" fill="#fff" stroke="${INK}" stroke-width="4"/>${range(8).map((i) => { const [x, y] = ray(i, 32); return dot(x, y, 5, TEAL); }).join('')}`);

// 相機：看一個點／看整個畫面，每個顏色框起來
const blocks = [[86, 70, 74, R], [238, 150, 62, Y], [360, 54, 84, B], [470, 176, 58, G]];
const spot = svg(blocks.map(([x, y, s, c]) => `<g opacity=".28">${box(x, y, s, c)}</g>`).join('') + `<circle cx="269" cy="181" r="22" fill="${Y}" stroke="${INK}" stroke-width="4"/>${line('M269 310V250', INK, 26)}${line('M269 244V212', INK, 4, dash)}`);
const view = svg(blocks.map(([x, y, s, c]) => box(x, y, s, c) + `<rect x="${x - 10}" y="${y - 10}" width="${s + 20}" height="${s + 20}" fill="none" stroke="${TEAL}" stroke-width="5"/>`).join('') +
  [[34, 30, 0], [554, 30, 90], [554, 280, 180], [34, 280, 270]].map(([x, y, d]) => at(x, y, line('M0 34V0H34', INK, 5), d)).join(''));

// 神攝手五種模式的小圖，順序跟相機選單一樣：顏色追蹤、座標取色、照順序給色號、循線、物體偵測
const small = (s) => svg(s, '200 140');
export const MODES = [
  small(box(22, 24, 30, Y) + box(146, 88, 34, B) + box(76, 40, 52, R) + `<rect x="67" y="31" width="70" height="70" fill="none" stroke="${TEAL}" stroke-width="5"/>${line('M102 6V24M102 108V134M6 66H60M144 66H194', TEAL, 3, dash)}`),
  small([[R, 0, 0], [Y, 1, 0], [B, 2, 0], [G, 0, 1], [R, 1, 1], [Y, 2, 1]].map(([c, x, y]) => box(25 + x * 54, 19 + y * 54, 42, c) + dot(46 + x * 54, 40 + y * 54, 11, '#fff') + dot(46 + x * 54, 40 + y * 54, 6, TEAL)).join('')),
  small([Y, R, G, B].map((c, i) => box(17 + i * 44, 34, 34, c)).join('') + line('M20 104H176', TEAL, 6) + arrow(180, 104, 0, TEAL)),
  small(line('M70 160C70 100 130 90 130 40V-20', INK, 20) + [[116, 81], [76, 117], [36, 130]].map(([y, x]) => line(`M24 ${y}H176`, TEAL, 3, dash) + dot(x, y, 9, '#fff') + dot(x, y, 6, TEAL)).join('')),
  small(`<circle cx="42" cy="46" r="24" fill="${G}" stroke="${TEAL}" stroke-width="5"/><path d="M104 60L132 108H76Z" fill="${Y}" stroke="${TEAL}" stroke-width="5" stroke-linejoin="round"/><rect x="138" y="22" width="44" height="44" fill="${R}" stroke="${TEAL}" stroke-width="5"/>`),
];

// 手把；原點在中心
const pad = (n, c) => `<path d="M-74 -40Q-96 -40 -102 -16L-116 40Q-120 62 -100 62Q-86 62 -74 44L-58 22H58L74 44Q86 62 100 62Q120 62 116 40L102 -16Q96 -40 74 -40Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
  `<circle cx="-30" cy="8" r="15" fill="${n ? c : BODY}"/><circle cx="30" cy="8" r="15" fill="${n ? c : BODY}"/>` +
  [[-68, -22], [-68, 6], [-82, -8], [-54, -8], [68, -22], [68, 6], [82, -8], [54, -8]].map(([x, y]) => dot(x, y, 6, n ? c : GREY)).join('') +
  (n ? [[-12, -22], [12, -22], [-88, -50], [-60, -50], [60, -50], [88, -50], [-30, 8], [30, 8]].map(([x, y]) => dot(x, y, 5, x === -30 || x === 30 ? '#fff' : c)).join('') : '');
const waves = (cut) => [18, 36, 54].map((r) => line(`M${206 + r} ${100 - r}A${r * 1.4} ${r * 1.4} 0 0 1 ${206 + r} ${100 + r}`, cut ? GREY : TEAL, 5)).join('') + (cut ? line('M262 68L306 132M306 68L262 132', R, 7) : '');
const wall = `<rect x="540" y="0" width="48" height="310" fill="${WHEEL}"/>`;
const runaway = svg(wall + at(128, 104, pad(0)) + waves(true) + line('M96 236H398M96 286H398', GREY, 14) + at(470, 261, `<g transform="scale(.62)">${car}</g>`, 90) + line('M520 206L536 188M530 222L552 214', R, 6));
const halt = svg(wall + at(128, 104, pad(0)) + waves(true) + line('M96 236H224M96 286H224', GREY, 14) + at(290, 261, `<g transform="scale(.62)">${car}</g>`, 90) + line('M362 214V308', TEAL, 12) + line('M392 261H518', GREY, 4, dash));

// 遙控：幾個按鍵／雙搖桿加 16 鍵
const remote = svg(`${at(294, 155, `<rect x="-62" y="-112" width="124" height="224" rx="26" fill="#fff" stroke="${INK}" stroke-width="4"/>${[[-26, -46], [26, -46], [-26, 14], [26, 14]].map(([x, y]) => `<rect x="${x - 18}" y="${y - 22}" width="36" height="44" rx="6" fill="${GREY}"/>`).join('')}${dot(0, 76, 12, GREY)}`)}`);
const gamepad = svg(at(294, 150, `<g transform="scale(1.9)">${pad(1, TEAL)}</g>`));

// 擴充：六個孔都滿了／一個孔變六個孔
const motor = (x, y, on) => dot(x, y, 21, on ? TEAL : WHEEL) + dot(x, y, 8, '#fff');
const hub = (x) => `<rect x="${x}" y="70" width="150" height="170" rx="14" fill="${Y}"/><rect x="${x + 42}" y="108" width="66" height="66" rx="8" fill="#fff"/>${[0, 1, 2].map((i) => `<rect x="${x - 6}" y="${88 + i * 50}" width="20" height="30" rx="3" fill="${INK}"/><rect x="${x + 136}" y="${88 + i * 50}" width="20" height="30" rx="3" fill="${INK}"/>`).join('')}`;
const full = svg([0, 1, 2].map((i) => line(`M219 ${103 + i * 50}C170 ${103 + i * 50} 170 ${60 + i * 94} 124 ${60 + i * 94}`, INK, 6) + motor(110, 60 + i * 94) + line(`M369 ${103 + i * 50}C418 ${103 + i * 50} 418 ${60 + i * 94} 464 ${60 + i * 94}`, INK, 6) + motor(478, 60 + i * 94)).join('') + hub(219) + at(550, 155, `<circle r="21" fill="#fff" stroke="${R}" stroke-width="5" stroke-dasharray="7 7"/>`));
const expand = svg(line('M196 153H296', TEAL, 9) + range(6).map((i) => line(`M388 ${100 + i * 21}C440 ${100 + i * 21} 440 ${32 + i * 49} 492 ${32 + i * 49}`, INK, 5) + motor(506, 32 + i * 49, true)).join('') + hub(46) +
  `<rect x="296" y="84" width="100" height="138" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>${range(6).map((i) => `<rect x="380" y="${93 + i * 21}" width="16" height="14" fill="${INK}"/>`).join('')}<rect x="318" y="126" width="36" height="54" rx="4" fill="${TEAL}"/>`);

// 角度：走方形，越走越偏／每一圈都對準
const square = 'M150 262V58H438V262Z';
const drift = svg(line(square, GREY, 10, ' stroke-dasharray="2 18"') + line('M150 262L158 62L432 82L418 268L204 238L222 96L372 122', INK, 10) + at(372, 122, `<g transform="scale(.42)">${car}</g>`, 98));
const exact = svg(line(square, INK, 10) + [[150, 58], [438, 58], [438, 262]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#fff" stroke="${TEAL}" stroke-width="8"/>`).join('') + at(150, 230, `<g transform="scale(.42)">${car}</g>`));

export const ART = {
  line8: [follow(36, dots(1, 0, 8, [])), follow(224, dots(8, 26, 8, [1, 2]))],
  line16: [follow(36, dots(1, 0, 8, []), [36, 20]), follow(352, dots(16, 20.5, 6.5, [4, 5, 6]), [36, 20])],
  tof2: [wide, two],
  tof8: [wide, eight],
  unicam: [spot, view],
  ps4: [runaway, halt],
  ps2: [remote, gamepad],
  exp6: [full, expand],
  imu: [drift, exact],
};
