<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（unicam × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
# SharpShot Vision × MATRIX Mini R4

Get the **MATRIX edition** of the SharpShot Vision and plug it into the Mini R4. There are two ways to program it, pick one. The sensor and the wiring are the same.

> [!NOTE]
> The MATRIX edition of this product has not been tested on a Mini R4 yet. Please [ask us](/en/contact.md) before you order.

## Pick your software

<!-- tiles: matrix [["camera","/en/sensors/unicam/matrix/mvision.md","MATRIXblock blocks","Read it with the built-in mVision camera blocks"],["code","/en/sensors/unicam/matrix/arduino.md","Arduino library","Write C++ in the Arduino IDE, one function per value"]] -->

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

The library is only for MATRIX-edition sensors on the MATRIX Mini R4. It is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

[How to install and use the Arduino library](/en/sensors/unicam/matrix/arduino.md)

## How the two differ

|  | MATRIXblock blocks | Arduino library |
| :--- | :--- | :--- |
| Best for | Programming with blocks | Writing C++ in the Arduino IDE |
| What to install | MATRIXblock only | Arduino IDE, the original MatrixMiniR4 library and this ZIP |
| What you get | Ten numbers you split with division and remainder | Functions for the position and size of colours, line offset and angle, and object shapes |
| Tested on a Mini R4 | Not yet | Data format checked and compiles; not fully tested yet |

## Wiring

Connect the camera to the **UART port** of the Mini R4 (the mVision camera port), not I2C.

