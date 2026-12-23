<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/tof8.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/tof8/matrix/matrixblock.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/tof8/matrix/matrixblock.md">Ranger 8-Way › MATRIX › MATRIXblock stock blocks</a></p>

# Laser Ranger 8-ch × MATRIX Mini R4

[🔙 Back to Laser Ranger 8-ch](/en/sensors/tof8/index.md)

The MATRIX edition of the Laser Ranger 8-ch plugs into a Mini R4 I2C port at address `0x22` and is read with the **stock colour-sensor blocks**: no library change, R~K = seven 0~255 numbers.

<p class="chips"><a class="chip chip-spike" href="/en/sensors/tof8/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/tof8/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/tof8/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/tof8/mblock.md">mBlock</a><a class="chip chip-matrix current" href="/en/sensors/tof8/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/en/sensors/tof8/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/tof8/wiring-matrix.svg" alt="Laser Ranger 8-ch × MATRIX Mini R4" loading="lazy"></figure>

Use the stock MATRIX 4-pin sensor cable on I2C1 or I2C2 and pick that port in the block.

## A. Stock blocks (0x22)

The "colour sensor → R / G / B / C / M / Y / K" blocks each return one 0~255 number. ⚠️ Do not use the stock H / S / V or colour-ID blocks (the host computes them from R, G, B; meaningless here); the grayscale and colour-number blocks were removed by MATRIX.

| Block | Content | Decode |
| :--- | :--- | :--- |
| R | [sensor 1~8 distance (cm)](/en/sensors/tof8/reference.md#v10)  1~2  | R、G、B = 第 1、2、3 顆；C = min(第 4, 第 5 顆)（正前方取較近）；M、Y、K = 第 6、7、8 顆；全部 cm 0~120；11、12 = 0 |
| G | [sensor 1~8 distance (cm)](/en/sensors/tof8/reference.md#v10)  3~4  | R、G、B = 第 1、2、3 顆；C = min(第 4, 第 5 顆)（正前方取較近）；M、Y、K = 第 6、7、8 顆；全部 cm 0~120；11、12 = 0 |
| B | [sensor 1~8 distance (cm)](/en/sensors/tof8/reference.md#v10)  5~6  | R、G、B = 第 1、2、3 顆；C = min(第 4, 第 5 顆)（正前方取較近）；M、Y、K = 第 6、7、8 顆；全部 cm 0~120；11、12 = 0 |
| C | [sensor 1~8 distance (cm)](/en/sensors/tof8/reference.md#v10)  7~8  | R、G、B = 第 1、2、3 顆；C = min(第 4, 第 5 顆)（正前方取較近）；M、Y、K = 第 6、7、8 顆；全部 cm 0~120；11、12 = 0 |
| M | [sensor 1~8 distance (cm)](/en/sensors/tof8/reference.md#v10)  9~10  | R、G、B = 第 1、2、3 顆；C = min(第 4, 第 5 顆)（正前方取較近）；M、Y、K = 第 6、7、8 顆；全部 cm 0~120；11、12 = 0 |
| Y | [sensor 1~8 distance (cm)](/en/sensors/tof8/reference.md#v10)  11~12  | R、G、B = 第 1、2、3 顆；C = min(第 4, 第 5 顆)（正前方取較近）；M、Y、K = 第 6、7、8 顆；全部 cm 0~120；11、12 = 0 |
| K | [sensor 1~8 distance (cm)](/en/sensors/tof8/reference.md#v10)  13~14  | R、G、B = 第 1、2、3 顆；C = min(第 4, 第 5 顆)（正前方取較近）；M、Y、K = 第 6、7、8 顆；全部 cm 0~120；11、12 = 0 |

```cpp
// MATRIXblock → Arduino：stock library
int r = MiniR4.I2C1.MXColor.getColor(R);   // sensor 1~8 distance (cm)  1~2
```
