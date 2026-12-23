<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/cam_school.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/esp32cam/matrix/mvision.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/esp32cam/matrix/mvision.md">SharpShot Vision › MATRIX › mVision blocks</a></p>

# Vision Sensor (School Edition) × MATRIX Mini R4

[🔙 Back to Vision Sensor (School Edition)](/en/sensors/esp32cam/index.md)

On MATRIX the Vision Sensor (School Edition) talks over serial and is read with the built-in **mVision** camera blocks (not I2C).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/esp32cam/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/esp32cam/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/esp32cam/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/esp32cam/mblock.md">mBlock</a><span class="chip chip-matrix off current">MATRIX</span><a class="chip chip-microbit" href="/en/sensors/esp32cam/microbit.md">micro:bit</a></p>

## mVision data slots

<figure class="ref-fig"><img src="/images/figures/common/packet-mvision.svg" alt="mVision packet" loading="lazy"></figure>

| Slot | Value | Range | Meaning |
| :--- | :--- | :--- | :--- |
| 0 | [hue](/en/sensors/esp32cam/reference.md#v01) | -1~100 | 0~100；255 = 黑白灰（−1 不能放 uint16）；hue of sample point S1, 0~100 (hue ring 0~240 scaled); −1 = black/white/grey (saturation < 10); 0 when S1 is not set |
| 1 | [saturation](/en/sensors/esp32cam/reference.md#v02) | 0~100 | saturation of sample point S1, 0~100 |
| 2 | [brightness](/en/sensors/esp32cam/reference.md#v03) | 0~100 | brightness (HSV value) of sample point S1, 0~100 |
| 3 | [motion](/en/sensors/esp32cam/reference.md#v04) | 0~100 | whole-frame motion 0~100 (more change = larger) |
| 4 | [blob X](/en/sensors/esp32cam/reference.md#v05) | 0~100 | blob centre X 0~100, left = 0; 0 when not found |
| 5 | [blob Y](/en/sensors/esp32cam/reference.md#v06) | 0~75 | blob centre Y 0~75, bottom = 0, top = 75; 0 when not found |
| 6 | [blob width](/en/sensors/esp32cam/reference.md#v07) | 0~100 | blob width W 0~100; 0 = not found |
| 7 | [blob height](/en/sensors/esp32cam/reference.md#v08) | 0~75 | blob height H 0~75; 0 when not found |
| 8 | [blob area](/en/sensors/esp32cam/reference.md#v09) | 0~7500 | W×H；W×H (0~7500); 0 when not found |
| 9 | [blob found](/en/sensors/esp32cam/reference.md#v0a) | 0~1 | 1 = a blob of the target colour is in view (W > 0), 0 = none |

[0xAA][N][N 個 uint16 小端][xor]，xor = AA ^ N ^ 所有資料 byte；N ≤ 10（MATRIXblock 只宣告 CamData[10]）；學校版每 20 ms 一包
