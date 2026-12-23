<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/ps4.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/ps4/matrix/matrixblock.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/ps4/matrix/matrixblock.md">Controller PS4/PS5 › MATRIX › MATRIXblock stock blocks</a></p>

# Gamepad Receiver PS4/PS5 × MATRIX Mini R4

[🔙 Back to Gamepad Receiver PS4/PS5](/en/sensors/ps4/index.md)

The MATRIX edition of the Gamepad Receiver PS4/PS5 plugs into a Mini R4 I2C port at address `0x22` and is read with the **stock colour-sensor blocks**: no library change, R~K = seven 0~255 numbers.

<p class="chips"><a class="chip chip-spike" href="/en/sensors/ps4/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/ps4/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/ps4/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/ps4/mblock.md">mBlock</a><a class="chip chip-matrix current" href="/en/sensors/ps4/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/en/sensors/ps4/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-matrix.svg" alt="Gamepad Receiver PS4/PS5 × MATRIX Mini R4" loading="lazy"></figure>

Use the stock MATRIX 4-pin sensor cable on I2C1 or I2C2 and pick that port in the block.

## A. Stock blocks (0x22)

The "colour sensor → R / G / B / C / M / Y / K" blocks each return one 0~255 number. ⚠️ Do not use the stock H / S / V or colour-ID blocks (the host computes them from R, G, B; meaningless here); the grayscale and colour-number blocks were removed by MATRIX.

| Block | Content | Decode |
| :--- | :--- | :--- |
| R | [D-pad](/en/sensors/ps4/reference.md#v02) | R = 方向鍵 \| 形狀鍵<<4（上 1 右 2 下 4 左 8、▲16 ●32 ✕64 ■128） |
| G | [shoulder buttons](/en/sensors/ps4/reference.md#v04) | G = 肩鍵 \| 功能鍵<<4（L2 1 R2 2 L1 4 R1 8、SELECT（SHARE） 16 L3 32 R3 64 START（OPTIONS） 128） |
| K | [connected](/en/sensors/ps4/reference.md#v06) | K = 1／0 |
| B | [stick axis 1~4](/en/sensors/ps4/reference.md#v10)  1~2  | B C M Y = LX LY RX RY，0~99，50 = 中間 |
| C | [stick axis 1~4](/en/sensors/ps4/reference.md#v10)  3~4  | B C M Y = LX LY RX RY，0~99，50 = 中間 |
| M | [stick axis 1~4](/en/sensors/ps4/reference.md#v10)  5~6  | B C M Y = LX LY RX RY，0~99，50 = 中間 |
| Y | [stick axis 1~4](/en/sensors/ps4/reference.md#v10)  7~8  | B C M Y = LX LY RX RY，0~99，50 = 中間 |

```cpp
// MATRIXblock → Arduino：stock library
int r = MiniR4.I2C1.MXColor.getColor(R);   // D-pad
```
