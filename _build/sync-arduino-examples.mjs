// Arduino 範例同步：把 examples/<產品>/arduino/*/*.ino 的內容填進範例頁，並打包 ZIP
//
// 範例頁（sensors/<產品>/arduino-examples.md）裡寫：
//   <!-- ino: examples/line8/arduino/line8_01_hello/line8_01_hello.ino -->
//   ```cpp
//   （這裡的內容會被整段換成 .ino 原文）
//   ```
// 用法：node _build/sync-arduino-examples.mjs          全部產品：同步程式碼＋重新打包 ZIP
//       node _build/sync-arduino-examples.mjs line8    只做這一款（可以寫好幾款，用空格隔開），別款的網頁和 ZIP 不動
//       node _build/sync-arduino-examples.mjs --check  只檢查是否已同步（不一致時結束碼 1），也可以加產品名
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
// 指定產品：打錯名字就停下來，什麼都不改（結束碼 2）
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const known = fs.readdirSync(path.join(ROOT, 'examples')).filter((p) => ['arduino', 'arduino-en'].some((d) => fs.existsSync(path.join(ROOT, 'examples', p, d))));
const unknown = only.filter((p) => !known.includes(p));
if (unknown.length) {
  console.error(`沒有這個產品：${unknown.join('、')}（可以用：${known.join('、')}）`);
  process.exit(2);
}
const wanted = (p) => !only.length || only.includes(p);
// Git Bash 的 GNU tar 不會依副檔名出 zip（會打成 tar 卻叫 .zip，2026-11-09 查到 6 包）；固定用 Windows 內建的 bsdtar
const TAR = process.platform === 'win32' && fs.existsSync('C:\\Windows\\System32\\tar.exe') ? 'C:\\Windows\\System32\\tar.exe' : 'tar';
// 結尾的 ``` 必須自成一行；空的佔位框（```cpp 下一行就是 ```）也能正確配對，不會吃到下一個程式框
const MARK = /(<!-- ino: ([^ ]+\.ino) -->\r?\n)```cpp\r?\n[\s\S]*?^```[ \t]*$/gm;

const pages = [];
for (const lang of ['', 'en/']) {
  const dir = path.join(ROOT, lang, 'sensors');
  if (!fs.existsSync(dir)) continue;
  for (const p of fs.readdirSync(dir).filter(wanted)) {
    const f = path.join(dir, p, 'arduino-examples.md');
    if (fs.existsSync(f)) pages.push(f);
  }
}

let stale = 0;
for (const page of pages) {
  const src = fs.readFileSync(page, 'utf8');
  const out = src.replace(MARK, (_, head, ino) => {
    const code = fs.readFileSync(path.join(ROOT, ino), 'utf8').replace(/\r\n/g, '\n').trimEnd();
    return `${head}\`\`\`cpp\n${code}\n\`\`\``;
  });
  const lf = (t) => t.replace(/\r\n/g, '\n'); // Windows 取出的檔是 CRLF，只差換行不算沒同步
  if (lf(out) !== lf(src)) {
    stale++;
    if (CHECK) console.log('未同步：' + path.relative(ROOT, page));
    else { fs.writeFileSync(page, out); console.log('已同步：' + path.relative(ROOT, page)); }
  }
}

if (CHECK) process.exit(stale ? 1 : 0);

// 每個產品打包一個 ZIP（內含各範例資料夾，Arduino IDE 可直接開啟）
// arduino/ = 中文版、arduino-en/ = 英文版（ZIP 檔名加 _en）
for (const p of fs.readdirSync(path.join(ROOT, 'examples')).filter(wanted)) for (const [sub, suffix] of [['arduino', ''], ['arduino-en', '_en']]) {
  const dir = path.join(ROOT, 'examples', p, sub);
  if (!fs.existsSync(dir)) continue;
  // 只打包「產品_兩位數編號_名稱」格式的範例資料夾
  const sketches = fs.readdirSync(dir)
    .filter((d) => d.startsWith(p + '_') && /^\d\d_/.test(d.slice(p.length + 1)) && fs.existsSync(path.join(dir, d, d + '.ino')))
    .sort();
  if (!sketches.length) continue;
  const zip = `${p}_arduino_examples${suffix}.zip`;
  fs.rmSync(path.join(dir, zip), { force: true });
  execFileSync(TAR, ['-a', '-c', '-f', zip, ...sketches], { cwd: dir });
  console.log(`已打包：examples/${p}/${sub}/${zip}（${sketches.length} 個範例）`);
}
