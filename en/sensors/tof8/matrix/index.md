<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（tof8 × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: tof8/matrix -->
# Ranger 8-Way (TOF8) × MATRIX Mini R4

Get the **MATRIX edition** of the Ranger 8-Way and plug it into the Mini R4. There are two ways to program it, pick one. The sensor and the wiring are the same.

## Pick your software

<!-- sw-grid -->

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

The library is only for MATRIX-edition sensors on the MATRIX Mini R4. It is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

[How to install and use the Arduino library](/en/sensors/tof8/matrix/arduino.md)

<!-- learn-box -->

## How the two differ

|  | MATRIXblock blocks | Arduino library |
| :--- | :--- | :--- |
| Best for | Programming with blocks | Writing C++ in the Arduino IDE |
| What to install | MATRIXblock only | Arduino IDE, the original MatrixMiniR4 library and this ZIP |
| What you get | Distance in 7 directions (cm); the two front lasers give the closer one | All 8 distances, closest and most open direction, front (cm and mm); whether each laser works |
| Tested on a Mini R4 | Yes, passed (2026-11-02) | Data format checked and compiles; not fully tested yet |

## Wiring

Use the stock MATRIX 4-pin cable and an I2C port of the Mini R4. Pick the same port in your blocks or program.

<figure class="ref-fig"><img src="/images/figures/tof8/wiring-matrix.svg" alt="Ranger 8-Way (TOF8) × MATRIX Mini R4" loading="lazy"></figure>

## More

- [Ranger 8-Way (TOF8): overview, specs and calibration](/en/sensors/tof8/index.md)
- [Download centre](/en/downloads.md)
