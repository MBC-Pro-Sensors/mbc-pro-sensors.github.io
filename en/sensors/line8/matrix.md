<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/line8.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/line8/matrix/matrixblock.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/line8/matrix/matrixblock.md">Pathfinder 8-Way › MATRIX › MATRIXblock stock blocks</a></p>

# Line Follower 8-ch × MATRIX Mini R4

[🔙 Back to Line Follower 8-ch](/en/sensors/line8/index.md)

The MATRIX edition of the Line Follower 8-ch plugs into a Mini R4 I2C port at address `0x22` and is read with the **stock colour-sensor blocks**: no library change, R~K = seven 0~255 numbers.

<p class="chips"><a class="chip chip-spike" href="/en/sensors/line8/spike-hub.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/line8/ev3-hub.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/line8/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/line8/mblock.md">mBlock</a><a class="chip chip-matrix current" href="/en/sensors/line8/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/en/sensors/line8/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/line8/wiring-matrix.svg" alt="Line Follower 8-ch × MATRIX Mini R4" loading="lazy"></figure>

Use the stock MATRIX 4-pin sensor cable on I2C1 or I2C2 and pick that port in the block.

## A. Stock blocks (0x22)

The "colour sensor → R / G / B / C / M / Y / K" blocks each return one 0~255 number. ⚠️ Do not use the stock H / S / V or colour-ID blocks (the host computes them from R, G, B; meaningless here); the grayscale and colour-number blocks were removed by MATRIX.

| Block | Content | Decode |
| :--- | :--- | :--- |
| R | [line position](/en/sensors/line8/reference.md#v01) + 8 | subtract 8 |
| B | [fine position](/en/sensors/line8/reference.md#v02) + 100 | subtract 100 |
| G | [line width](/en/sensors/line8/reference.md#v03) |  |
| C | [channel 1~8 reflect](/en/sensors/line8/reference.md#v10)  1~2  | C~K 兩路一組 convert9×10+convert9 |
| M | [channel 1~8 reflect](/en/sensors/line8/reference.md#v10)  3~4  | C~K 兩路一組 convert9×10+convert9 |
| Y | [channel 1~8 reflect](/en/sensors/line8/reference.md#v10)  5~6  | C~K 兩路一組 convert9×10+convert9 |
| K | [channel 1~8 reflect](/en/sensors/line8/reference.md#v10)  7~8  | C~K 兩路一組 convert9×10+convert9 |

```cpp
// MATRIXblock → Arduino：stock library
int r = MiniR4.I2C1.MXColor.getColor(R);   // line position + 8
```
