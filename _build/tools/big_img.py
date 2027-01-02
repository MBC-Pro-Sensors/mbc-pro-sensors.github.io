# -*- coding: utf-8 -*-
"""產品頁「大圖版」的照片：把一張去背大圖縮成幾種寬度，手機和電腦各拿剛好的。

  py -3 _build/tools/big_img.py <來源圖> <名稱> <寬> [<寬> …]
  例：py -3 _build/tools/big_img.py line16-big.webp line16-spike 760 1200 1800

輸出：images/product/<名稱>-<寬>.webp。名稱寫進 product-pages.json 的 big.photos，寬度寫進 big.widths。
"""
import os
import sys

from PIL import Image

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'images', 'product')
src, name, widths = sys.argv[1], sys.argv[2], [int(w) for w in sys.argv[3:]]
im = Image.open(src)
im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
os.makedirs(OUT, exist_ok=True)
for w in widths:
    dst = os.path.join(OUT, f'{name}-{w}.webp')
    h = round(im.height * w / im.width)
    im.resize((w, h), Image.LANCZOS).save(dst, 'WEBP', quality=72, alpha_quality=70, method=6)
    print(os.path.basename(dst), f'{w}x{h}', f'{os.path.getsize(dst) / 1024:.0f}KB')
