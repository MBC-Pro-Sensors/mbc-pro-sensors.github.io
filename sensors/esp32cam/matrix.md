<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/cam_school.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /sensors/esp32cam/matrix/mvision.md -->
<p class="moved-note">這頁內容已整合到新的說明頁：<a href="/sensors/esp32cam/matrix/mvision.md">神攝手 ESP32CAM › MATRIX › mVision 積木</a></p>

# 神攝手 學校版 × MATRIX Mini R4

[🔙 回到神攝手 學校版產品頁](/sensors/esp32cam/index.md)

神攝手 學校版在 MATRIX 走串口，用 MATRIXblock 內建的 **mVision** 攝影機積木讀（不走 I2C）。

<p class="chips"><a class="chip chip-spike" href="/sensors/esp32cam/index.md">SPIKE</a><a class="chip chip-ev3" href="/sensors/esp32cam/index.md">EV3</a><a class="chip chip-arduino" href="/sensors/esp32cam/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/sensors/esp32cam/mblock.md">mBlock</a><span class="chip chip-matrix off current">MATRIX</span><a class="chip chip-microbit" href="/sensors/esp32cam/microbit.md">micro:bit</a></p>

## mVision 資料格

<figure class="ref-fig"><img src="/images/figures/common/packet-mvision.svg" alt="mVision packet" loading="lazy"></figure>

| 資料 | 值 | 範圍 | 說明 |
| :--- | :--- | :--- | :--- |
| 0 | [色相](/sensors/esp32cam/reference.md#v01) | -1~100 | 0~100；255 = 黑白灰（−1 不能放 uint16）；S1 取樣點色相 0~100（色相環 0~240 等比縮放）；−1 = 黑白灰（飽和度 < 10）；S1 沒設定 = 0 |
| 1 | [飽和度](/sensors/esp32cam/reference.md#v02) | 0~100 | S1 取樣點飽和度 0~100 |
| 2 | [明度](/sensors/esp32cam/reference.md#v03) | 0~100 | S1 取樣點明度 0~100 |
| 3 | [動態](/sensors/esp32cam/reference.md#v04) | 0~100 | 全畫面動態量 0~100（畫面變化越多越大） |
| 4 | [色塊 X](/sensors/esp32cam/reference.md#v05) | 0~100 | 色塊中心 X 0~100，左 = 0；沒找到 = 0 |
| 5 | [色塊 Y](/sensors/esp32cam/reference.md#v06) | 0~75 | 色塊中心 Y 0~75，下 = 0、上 = 75；沒找到 = 0 |
| 6 | [色塊寬](/sensors/esp32cam/reference.md#v07) | 0~100 | 色塊寬 W 0~100；0 = 沒找到 |
| 7 | [色塊高](/sensors/esp32cam/reference.md#v08) | 0~75 | 色塊高 H 0~75；沒找到 = 0 |
| 8 | [色塊面積](/sensors/esp32cam/reference.md#v09) | 0~7500 | W×H；W×H（0~7500）；沒找到 = 0 |
| 9 | [有找到色塊](/sensors/esp32cam/reference.md#v0a) | 0~1 | 1 = 畫面裡有目標色的色塊（W > 0），0 = 沒有 |

[0xAA][N][N 個 uint16 小端][xor]，xor = AA ^ N ^ 所有資料 byte；N ≤ 10（MATRIXblock 只宣告 CamData[10]）；學校版每 20 ms 一包
