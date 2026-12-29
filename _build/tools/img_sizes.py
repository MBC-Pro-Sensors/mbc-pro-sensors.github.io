# -*- coding: utf-8 -*-
"""產品照、主機照的小尺寸版：手機和小格子用，網頁由 _build/img-sizes.mjs 自動帶 srcset。

新增或換掉 images/home/p-*.webp、h-*.webp 之後跑一次，再重建網站：
  py -3 _build/tools/img_sizes.py            # 只做缺的或原圖比較新的
  py -3 _build/tools/img_sizes.py --all      # 全部重做
輸出：images/home/s/<檔名>-<寬>.webp（原圖不動）。
"""
import glob
import os
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = os.path.join(ROOT, 'images', 'home')
OUT = os.path.join(SRC, 's')
WIDTHS = {'p': (160, 320, 480, 640), 'h': (240, 360)}  # 改這裡，img-sizes.mjs 會照資料夾裡有的檔案帶

os.makedirs(OUT, exist_ok=True)
for kind, widths in WIDTHS.items():
    for src in sorted(glob.glob(os.path.join(SRC, kind + '-*.webp'))):
        im = Image.open(src)
        im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        name = os.path.splitext(os.path.basename(src))[0]
        done = []
        for w in widths:
            dst = os.path.join(OUT, f'{name}-{w}.webp')
            if '--all' not in sys.argv and os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
                continue
            im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(dst, 'WEBP', quality=86, alpha_quality=90, method=6)
            done.append(f'{w}:{os.path.getsize(dst) / 1024:.0f}KB')
        if done:
            print(name, f'{os.path.getsize(src) / 1024:.0f}KB →', ' '.join(done))
