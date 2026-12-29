<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（ps4 × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: ps4/matrix -->
# Controller PS4/PS5 × MATRIX Mini R4

Get the **MATRIX edition** of the Controller PS4/PS5 and plug it into the Mini R4. There are two ways to program it, pick one. The sensor and the wiring are the same.

> [!NOTE]
> The MATRIX edition of this product has not been tested on a Mini R4 yet. Please [ask us](/en/contact.md) before you order.

## Pick your software

<!-- sw-grid -->

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

The library is only for MATRIX-edition sensors on the MATRIX Mini R4. It is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

[How to install and use the Arduino library](/en/sensors/ps4/matrix/arduino.md)

<!-- learn-box -->

## How the two differ

|  | MATRIXblock blocks | Arduino library |
| :--- | :--- | :--- |
| Best for | Programming with blocks | Writing C++ in the Arduino IDE |
| What to install | MATRIXblock only | Arduino IDE, the original MatrixMiniR4 library and this ZIP |
| What you get | Buttons packed into two numbers you split yourself; sticks 0–99 | One function per button, true while pressed; sticks -100 to +100; gamepad battery |
| Tested on a Mini R4 | Not yet | Data format checked and compiles; not fully tested yet |

## Wiring

Use the stock MATRIX 4-pin cable and an I2C port of the Mini R4. Pick the same port in your blocks or program.

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-matrix.svg" alt="Controller PS4/PS5 × MATRIX Mini R4" loading="lazy"></figure>

## More

- [Controller PS4/PS5: overview, specs and calibration](/en/sensors/ps4/index.md)
- [Download centre](/en/downloads.md)
