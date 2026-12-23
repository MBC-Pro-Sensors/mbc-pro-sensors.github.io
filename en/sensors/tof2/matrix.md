<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/tof2.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/tof2/matrix/matrixblock.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/tof2/matrix/matrixblock.md">Ranger 2-Way › MATRIX › MATRIXblock stock blocks</a></p>

# Laser Ranger 2-ch × MATRIX Mini R4

[🔙 Back to Laser Ranger 2-ch](/en/sensors/tof2/index.md)

The MATRIX edition of the Laser Ranger 2-ch plugs into a Mini R4 I2C port at address `0x22` and is read with the **stock colour-sensor blocks**: no library change, R~K = seven 0~255 numbers.

<p class="chips"><a class="chip chip-spike" href="/en/sensors/tof2/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/tof2/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/tof2/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/tof2/mblock.md">mBlock</a><a class="chip chip-matrix current" href="/en/sensors/tof2/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/en/sensors/tof2/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/tof2/wiring-matrix.svg" alt="Laser Ranger 2-ch × MATRIX Mini R4" loading="lazy"></figure>

Use the stock MATRIX 4-pin sensor cable on I2C1 or I2C2 and pick that port in the block.

## A. Stock blocks (0x22)

The "colour sensor → R / G / B / C / M / Y / K" blocks each return one 0~255 number. ⚠️ Do not use the stock H / S / V or colour-ID blocks (the host computes them from R, G, B; meaningless here); the grayscale and colour-number blocks were removed by MATRIX.

| Block | Content | Decode |
| :--- | :--- | :--- |
| R | [left distance (cm)](/en/sensors/tof2/reference.md#v01) |  |
| G | [right distance (cm)](/en/sensors/tof2/reference.md#v02) |  |
| B | [nearer distance (cm)](/en/sensors/tof2/reference.md#v03) | B（命令 12 也回較近，schema 不收 12） |

```cpp
// MATRIXblock → Arduino：stock library
int r = MiniR4.I2C1.MXColor.getColor(R);   // left distance (cm)
```
