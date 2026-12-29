<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（tof8 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: tof8/matrix/arduino -->
# 測距者 8 路 (TOF8) × MATRIX × Arduino 函式庫

> [!IMPORTANT]
> **這包只給「MATRIX 版感應器＋MATRIX Mini R4」用。** 它跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>下載 Arduino 函式庫（ZIP，84 KB）</a></p>

版本 1.0.0。8 款 MATRIX 版感應器共用這一包，附 12 支範例和中英文註解，MIT 授權。

> [!NOTE]
> 測試狀態：測試中

## 要買哪個版本、怎麼接

買 **MATRIX 版**的測距者 8 路，用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 **I2C1～I2C4** 任一個埠。

<figure class="ref-fig"><img src="/images/figures/tof8/wiring-matrix.svg" alt="測距者 8 路 (TOF8) × MATRIX Mini R4" loading="lazy"></figure>

## 安裝與設定

<!-- setup: _build/guides/software/matrix-arduino.zh.md + _build/guides/product/tof8/matrix-arduino.zh.md {"product":"測距者 8 路 (TOF8)","edition":"MATRIX 版","port":"I2C1","lib":"","libUrl":"","addr":"0x29","cls":"MBC_MiniR4_ToF8","obj":"tof","example":"ToF8_Read"} -->

## 最短的程式

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_ToF8 tof(1);             // 1 = I2C1，可以改 2、3、4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!tof.begin()) {            // 找到感應器才往下走
    Serial.println(tof.errorText());
    delay(500);
  }
}

void loop() {
  if (!tof.update()) return;        // 讀新資料；失敗就不要用
  Serial.println(tof.front());   // 正前方的距離，0 ～ 120 cm
}
```

1. `begin()` 要寫在 `MiniR4.begin()` 後面。
2. 每次要新的數字，就先叫一次 `update()`。
3. 同一支程式可以一起用 `MiniR4` 的馬達、按鈕和螢幕。

## 讀不到資料怎麼辦

`begin()` 或 `update()` 回 `false`，就是這次沒拿到資料。這時數字函式都回 `MBC_MINIR4_NO_DATA`（-32768），是／否的函式回 `false`，不會給你舊資料。**機器人請在這時停車。**

把 `errorText()` 印出來，就知道原因：

| 訊息 | 意思 | 怎麼辦 |
| :--- | :--- | :--- |
| `no sensor on this port` | 這一埠沒有感應器回應 | 檢查埠號和接線；確認買的是 MATRIX 版 |
| `a different sensor is connected` | 接到別款感應器 | 改用那一款的類別，或換成正確的埠號 |
| `sensor firmware is too old` | 感應器比較早出貨，沒有這個功能 | 看 [較早出貨的感應器](#較早出貨的感應器)，或跟我們聯絡 |
| `begin() has not succeeded` | 還沒找到感應器就先讀了 | 等 `begin()` 回 `true` 再叫 `update()` |
| `port must be 1, 2, 3 or 4` | 程式裡的埠號寫錯 | 改成 1～4 |
| `Mini R4 I2C ports do not answer` | Mini R4 的 I2C 埠沒有回應 | `MiniR4.begin()` 要寫在前面；再重開電源 |
| `incomplete data` | 資料沒收完整 | 偶爾一次沒關係；一直出現就檢查線 |
| `checksum error` | 資料傳錯了 | 同上 |

## 讀值

先叫 `update()`，回 `true` 之後再用下面的函式。

### 測距者 8 路的函式

第 1 顆是正左，第 4、5 顆是正前，第 8 顆是正右。讀到 120 cm（1200 mm），就是前面沒東西，或那一顆雷射故障。

| 函式 | 範圍 | 說明 |
| :--- | :--- | :--- |
| `distance(1)` | 0 ~ 120 cm | 第 1 顆的距離；括號裡填 1～8 |
| `front()` | 0 ~ 120 cm | 正前方（第 4、5 顆平均） |
| `nearest()` | 0 ~ 120 cm | 最近的東西有多遠 |
| `nearestDirection()` | -8 ~ +8 | 最近的東西在哪邊：負 = 左、0 = 正前、±8 = 沒看到東西 |
| `farthest()` | 0 ~ 120 cm | 最空曠的方向有多遠 |
| `farthestDirection()` | -7 ~ +7 | 最空曠的方向在哪邊 |
| `nearestMm()` `frontMm()` | 0 ~ 1200 mm | 最近、正前方，單位 mm |
| `laserOk(1)` | 是／否 | 第 1 顆雷射正常 |
| `workingBits()` | 0 ~ 255 | 哪幾顆正常，合成一個數（bit0 = 第 1 顆） |

### 每一款都有的函式

| 函式 | 說明 |
| :--- | :--- |
| <span class="nw">`begin()`</span> | 找感應器，最多等 3 秒；回 `true` = 找到這一款 |
| <span class="nw">`update()`</span> | 讀一次新資料；回 `true` = 成功。資料有錯會自動重讀，最多 3 次 |
| <span class="nw">`ok()`</span> | 最近一次 `update()` 有沒有成功 |
| <span class="nw">`errorText()`</span> | 失敗的原因（英文） |
| <span class="nw">`lastError()`</span> | 失敗的原因（代碼） |
| <span class="nw">`errorCount()`</span> | 失敗了幾次 |
| <span class="nw">`dataAge()`</span> | 上次讀到資料，到現在幾 ms |
| <span class="nw">`isOldFirmware()`</span> | `true` = 較早出貨的感應器，有些數值沒有 |
| `port()` `rawFrame()` | 埠號、最近一包原始資料（除錯用） |

### 較早出貨的感應器

函式庫會自己處理，程式不會卡住。差別如下：

- `isOldFirmware()` 回 `true`，就是較早出貨的感應器。
- 公分和方向都正常。
- 沒有 mm（`nearestMm()`、`frontMm()`），也沒有 `laserOk()`。

## 範例

裝好函式庫之後，Arduino IDE 的「檔案 → 範例 → MBC_MiniR4_Sensors」裡就有這些範例，打開就能上傳。

### 讀 8 個方向的距離 <small>ToF8_Read</small>

序列埠監控視窗會印出 8 顆的距離，還有最近的東西在哪邊。

```cpp
/*
 * ToF8_Read
 * 測距者 8 路：讀 8 個方向的距離，以及最近的物體在哪邊。
 * Distance sensor with 8 lasers: read 8 distances and the direction of the closest object.
 *
 * 做什麼：每 0.1 秒讀一次感應器，印出 8 個距離、最近的距離和方向、最空曠的距離和方向
 * 需要：MATRIX Mini R4、測距者 8 路（MATRIX 版）、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：感應器接 Mini R4 的 I2C1 埠
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200，
 *   把手放在感應器周圍不同的位置看數字怎麼變。120 公分 = 前面沒東西
 * 方向：第 1 顆朝正左，第 4、5 顆朝正前，第 8 顆朝正右
 *
 * What it does: reads the sensor every 0.1 seconds and prints the 8 distances, the closest distance with its direction
 *   and the most open distance with its direction
 * You need: a MATRIX Mini R4, a distance sensor with 8 lasers (MATRIX edition),
 *   the original MatrixMiniR4 library and this library
 * Wiring: sensor on port I2C1 of the Mini R4
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * See the result: after uploading, open the Serial Monitor at 115200 baud,
 *   then move your hand around the sensor. 120 cm = nothing there
 * Direction: laser 1 points left, 4 and 5 point to the front, 8 points right
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1；接別的埠就改成 2、3、4。
// 1 = port I2C1; use 2, 3 or 4 for another port.
MBC_MiniR4_ToF8 tof(1);

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 找不到感應器就印出原因，每 0.5 秒再試一次。
  // If the sensor is not found, print the reason and try again every 0.5 seconds.
  while (!tof.begin()) {
    Serial.print("Distance sensor: ");
    Serial.println(tof.errorText());
    delay(500);
  }
}

void loop() {
  // 讀一包新資料。失敗時印出原因並重來，不使用下面的數值。
  // Read new data. If it fails, print the reason and start over; the values below are not used.
  if (!tof.update()) {
    Serial.println(tof.errorText());
    delay(200);
    return;
  }
  // 8 顆雷射的距離，由左到右，單位是公分，0~120。
  // Distances of the 8 lasers from left to right in cm, 0..120.
  Serial.print("cm=");
  for (int i = 1; i <= 8; i++) {
    Serial.print(tof.distance(i));
    Serial.print(i < 8 ? "," : "");
  }
  // 最近的距離（公分）和方向：負 = 左邊，0 = 正前方，正 = 右邊，-8 或 +8 = 沒有目標。
  // Closest distance in cm and its direction: negative = left, 0 = straight ahead, positive = right, -8 or +8 =
  // nothing found.
  Serial.print("  nearest=");
  Serial.print(tof.nearest());
  Serial.print(" direction=");
  Serial.print(tof.nearestDirection());
  // 最空曠的距離（公分）和方向，-7~+7，可以用來決定往哪邊走。
  // Most open distance in cm and its direction, -7..+7; use it to decide where to drive.
  Serial.print("  open=");
  Serial.print(tof.farthest());
  Serial.print(" direction=");
  Serial.println(tof.farthestDirection());
  delay(100);
}
```

## 其他問題

- **會影響 MATRIXblock 嗎？** 不會，這包不會改到原廠 MatrixMiniR4 的檔案。Mini R4 一次只能放一支程式，後上傳的會蓋掉前一支。
- **可以接好幾個感應器嗎？** 可以，一個埠接一個，四個 I2C 埠可以接四個，不用改位址。
- **手上的是「Arduino 版」（通用 I2C 版）？** 那要用另一套程式，看 [Arduino 的說明](/sensors/tof8/arduino/ide.md)。
- **程式偶爾卡住 1 秒？** 執行時拔插感應器會這樣。先關電源，再插或拔。
- **這是 MATRIX 原廠出的嗎？** 不是，這包由 MBC Robot 製作，MIT 授權。

## 下載

- [Mini R4 的 Arduino 函式庫 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [下載中心（全部產品的函式庫、韌體、型錄）](/downloads.md)

