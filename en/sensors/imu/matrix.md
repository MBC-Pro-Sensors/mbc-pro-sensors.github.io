<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/imu.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/imu/matrix/matrixblock.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/imu/matrix/matrixblock.md">IMU 9-Axis Gyro › MATRIX › MATRIXblock stock blocks</a></p>

# IMU Gyro Sensor × MATRIX Mini R4

[🔙 Back to IMU Gyro Sensor](/en/sensors/imu/index.md)

The MATRIX edition of the IMU Gyro Sensor plugs into a Mini R4 I2C port at address `0x22` and is read with the **stock colour-sensor blocks**: no library change, R~K = seven 0~255 numbers.

<p class="chips"><span class="chip chip-spike off">SPIKE</span><a class="chip chip-ev3" href="/en/sensors/imu/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/imu/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/imu/mblock.md">mBlock</a><a class="chip chip-matrix current" href="/en/sensors/imu/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/en/sensors/imu/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/imu/wiring-matrix.svg" alt="IMU Gyro Sensor × MATRIX Mini R4" loading="lazy"></figure>

Use the stock MATRIX 4-pin sensor cable on I2C1 or I2C2 and pick that port in the block.

## A. Stock blocks (0x22)

The "colour sensor → R / G / B / C / M / Y / K" blocks each return one 0~255 number. ⚠️ Do not use the stock H / S / V or colour-ID blocks (the host computes them from R, G, B; meaningless here); the grayscale and colour-number blocks were removed by MATRIX.

| Block | Content | Decode |
| :--- | :--- | :--- |
| R | [gyro 3D heading](/en/sensors/imu/reference.md#v01)  1~2  | R = (航向+32768) 低 byte、G = 高 byte（R4 版：低在前）；主機 hi×256+lo−32768 |
| G | [gyro 3D heading](/en/sensors/imu/reference.md#v01)  3~4  | R = (航向+32768) 低 byte、G = 高 byte（R4 版：低在前）；主機 hi×256+lo−32768 |
| B | [fused heading](/en/sensors/imu/reference.md#v02)  1~2  | B = 低 byte、C = 高 byte |
| C | [fused heading](/en/sensors/imu/reference.md#v02)  3~4  | B = 低 byte、C = 高 byte |
| M | [gyro 1D heading](/en/sensors/imu/reference.md#v03)  1~2  | M = 低 byte、Y = 高 byte；K（10）= 0 |
| Y | [gyro 1D heading](/en/sensors/imu/reference.md#v03)  3~4  | M = 低 byte、Y = 高 byte；K（10）= 0 |

```cpp
// MATRIXblock → Arduino：stock library
int r = MiniR4.I2C1.MXColor.getColor(R);   // gyro 3D heading  1~2
```
