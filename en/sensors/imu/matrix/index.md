<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（imu × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: imu/matrix -->
# IMU 9-Axis Gyro × MATRIX Mini R4

Get the **MATRIX edition** of the IMU 9-Axis Gyro and plug it into the Mini R4. There are two ways to program it, pick one. The sensor and the wiring are the same.

## Pick your software

<!-- sw-grid -->

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

The library is only for MATRIX-edition sensors on the MATRIX Mini R4. It is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

[How to install and use the Arduino library](/en/sensors/imu/matrix/arduino.md)

<!-- learn-box -->

## How the two differ

|  | MATRIXblock blocks | Arduino library |
| :--- | :--- | :--- |
| Best for | Programming with blocks | Writing C++ in the Arduino IDE |
| What to install | MATRIXblock only | Arduino IDE, the original MatrixMiniR4 library and this ZIP |
| What you get | Three headings, each worked out from two numbers | Four headings, turning speed and pitch, already in degrees; reset the heading from your program |
| Tested on a Mini R4 | Yes, passed (2026-11-02) | Data format checked and compiles; not fully tested yet |

## Wiring

Use the stock MATRIX 4-pin cable and an I2C port of the Mini R4. Pick the same port in your blocks or program.

<figure class="ref-fig"><img src="/images/figures/imu/wiring-matrix.svg" alt="IMU 9-Axis Gyro × MATRIX Mini R4" loading="lazy"></figure>

## More

- [IMU 9-Axis Gyro: overview, specs and calibration](/en/sensors/imu/index.md)
- [Download centre](/en/downloads.md)
