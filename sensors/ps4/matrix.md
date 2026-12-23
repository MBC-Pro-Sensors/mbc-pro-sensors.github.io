<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/ps4.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /sensors/ps4/matrix/matrixblock.md -->
<p class="moved-note">這頁內容已整合到新的說明頁：<a href="/sensors/ps4/matrix/matrixblock.md">掌控者 PS4/PS5 › MATRIX › MATRIXblock 原廠積木</a></p>

# 掌控者 PS4／PS5 接收器 × MATRIX Mini R4

[🔙 回到掌控者 PS4／PS5 接收器產品頁](/sensors/ps4/index.md)

掌控者 PS4／PS5 接收器 MATRIX 版接在 Mini R4 的 I2C 孔，位址 `0x22`，用 **原廠顏色感應器積木** 讀：不用換函式庫，R~K 七個 0~255 的數。

<p class="chips"><a class="chip chip-spike" href="/sensors/ps4/index.md">SPIKE</a><a class="chip chip-ev3" href="/sensors/ps4/index.md">EV3</a><a class="chip chip-arduino" href="/sensors/ps4/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/sensors/ps4/mblock.md">mBlock</a><a class="chip chip-matrix current" href="/sensors/ps4/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/sensors/ps4/microbit.md">micro:bit</a></p>

## 接線

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-matrix.svg" alt="掌控者 PS4／PS5 接收器 × MATRIX Mini R4" loading="lazy"></figure>

用 MATRIX 原廠 4 pin 感應器線接 I2C1 或 I2C2，積木裡選對應的孔。

## A. 原廠積木（0x22）

積木「顏色感應器 → R／G／B／C／M／Y／K」各讀 1 個 0~255 的數。⚠️ 不要用原廠的 H／S／V、顏色辨識積木（那是主機拿 R、G、B 自己算的，對本產品沒有意義）；灰階、顏色編號積木已被 MATRIX 拿掉。

| 積木 | 內容 | 解法 |
| :--- | :--- | :--- |
| R | [方向鍵](/sensors/ps4/reference.md#v02) | R = 方向鍵 \| 形狀鍵<<4（上 1 右 2 下 4 左 8、▲16 ●32 ✕64 ■128） |
| G | [肩鍵](/sensors/ps4/reference.md#v04) | G = 肩鍵 \| 功能鍵<<4（L2 1 R2 2 L1 4 R1 8、SELECT（SHARE） 16 L3 32 R3 64 START（OPTIONS） 128） |
| K | [已連線](/sensors/ps4/reference.md#v06) | K = 1／0 |
| B | [搖桿 1~4 軸](/sensors/ps4/reference.md#v10) 第 1~2 路 | B C M Y = LX LY RX RY，0~99，50 = 中間 |
| C | [搖桿 1~4 軸](/sensors/ps4/reference.md#v10) 第 3~4 路 | B C M Y = LX LY RX RY，0~99，50 = 中間 |
| M | [搖桿 1~4 軸](/sensors/ps4/reference.md#v10) 第 5~6 路 | B C M Y = LX LY RX RY，0~99，50 = 中間 |
| Y | [搖桿 1~4 軸](/sensors/ps4/reference.md#v10) 第 7~8 路 | B C M Y = LX LY RX RY，0~99，50 = 中間 |

```cpp
// MATRIXblock → Arduino：原廠函式庫
int r = MiniR4.I2C1.MXColor.getColor(R);   // 方向鍵
```
