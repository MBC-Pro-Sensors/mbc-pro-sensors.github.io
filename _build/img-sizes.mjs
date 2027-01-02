// 產品照、主機照另有小尺寸（images/home/s/，由 tools/img_sizes.py 產生）：建置時自動補 srcset，
// 瀏覽器照畫面上的大小挑，手機和小格子不用下載大圖。模板照常寫 <img src="/images/home/p-….webp">。
import fs from 'node:fs';
import path from 'node:path';

// 圖外面那個標籤 → 那一格在手機、平板、電腦的寬度（CSS 像素）。改了 pages.css、docs.css 的格子寬度要一起改。
const CELL = [
  [/class="hero-pic"/, '(max-width: 760px) 320px, (max-width: 1020px) calc(100vw - 380px), 640px'],
  [/class="tile"/, '(max-width: 760px) calc(100vw - 40px), (max-width: 1248px) 56vw, 668px'],
  [/class="p"/, '(max-width: 760px) calc(50vw - 48px), (max-width: 1248px) 31vw, 336px'],
  [/class="host"/, '(max-width: 760px) calc(33vw - 21px), (max-width: 1100px) 31vw, 180px'],
  [/\bdata-key=/, '(max-width: 860px) calc(33vw - 32px), (max-width: 1100px) 22vw, 200px'],
  [/\bdata-h=/, '(max-width: 860px) calc(33vw - 32px), (max-width: 1100px) 30vw, 164px'],
  [/class="hp-pic"/, '(max-width: 860px) 174px, (max-width: 1100px) 320px, 440px'],
  [/\bdata-src=/, '(max-width: 760px) calc(25vw - 19px), 160px'],
  [/class="(?:me|im)"/, '76px'],
];

export function createImgSizes(root) {
  const dir = path.join(root, 'images', 'home', 's'), have = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).sort((a, b) => parseInt(a.match(/(\d+)\.webp$/)?.[1]) - parseInt(b.match(/(\d+)\.webp$/)?.[1]))) {
    const m = f.match(/^(.+)-(\d+)\.webp$/);
    if (m) (have[m[1]] ||= []).push(Number(m[2]));
  }
  const missing = new Set();
  const html = (h) => h.replace(/(<[a-z]+\b[^>]*>)(<img src="\/images\/home\/([ph]-[\w-]+)\.webp")(?![^>]*\bsrcset=)([^>]*\bwidth="(\d+)"[^>]*>)/g, (all, box, img, name, rest, full) => {
    const cell = CELL.find(([re]) => re.test(box));
    if (!cell) return all;
    if (!have[name]) { missing.add(name); return all; }
    const set = have[name].map((w) => `/images/home/s/${name}-${w}.webp ${w}w`).concat(`/images/home/${name}.webp ${full}w`).join(', ');
    return `${box}${img} srcset="${set}" sizes="${cell[1]}"${rest}`;
  });
  return { html, missing };
}
