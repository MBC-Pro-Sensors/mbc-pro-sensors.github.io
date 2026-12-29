<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（imu × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: imu/matrix/arduino -->
# 陀螺儀 IMU 九軸 × MATRIX × Arduino 函式庫

> [!IMPORTANT]
> **這包只給「MATRIX 版感應器＋MATRIX Mini R4」用。** 它跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>下載 Arduino 函式庫（ZIP，84 KB）</a></p>

版本 1.0.0。8 款 MATRIX 版感應器共用這一包，附 12 支範例和中英文註解，MIT 授權。

> [!NOTE]
> 測試狀態：測試中

## 要買哪個版本、怎麼接

買 **MATRIX 版**的陀螺儀 IMU 九軸，用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 **I2C1～I2C4** 任一個埠。

<figure class="ref-fig"><img src="/images/figures/imu/wiring-matrix.svg" alt="陀螺儀 IMU 九軸 × MATRIX Mini R4" loading="lazy"></figure>

## 安裝與設定

<!-- setup: _build/guides/software/matrix-arduino.zh.md + _build/guides/product/imu/matrix-arduino.zh.md {"product":"陀螺儀 IMU 九軸","edition":"MATRIX 版","port":"I2C1","lib":"","libUrl":"","addr":"0x6A","cls":"MBC_MiniR4_IMU","obj":"imu","example":"IMU_Read"} -->

## 最短的程式

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_IMU imu(1);              // 1 = I2C1，可以改 2、3、4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!imu.begin()) {            // 找到感應器才往下走
    Serial.println(imu.errorText());
    delay(500);
  }
}

void loop() {
  if (!imu.update()) return;        // 讀新資料；失敗就不要用
  Serial.println(imu.heading());   // 度，順時針 = 正
}
```

1. `begin()` 要寫在 `MiniR4.begin()` 後面。
2. 每次要新的數字，就先叫一次 `update()`。
3. 同一支程式可以一起用 `MiniR4` 的馬達、按鈕和螢幕。

## 讀不到資料怎麼辦

`begin()` 或 `update()` 回 `false`，就是這次沒拿到資料。這時數字函式都回 `MBC_MINIR4_NO_DATA`（-32768），小數回 `NAN`，是／否的函式回 `false`，不會給你舊資料。**機器人請在這時停車。**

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

### 陀螺儀 IMU 九軸的函式

航向的單位是度，從上往下看順時針 = 正，會一直累加（兩圈 = 720）。開機時不要動；`begin()` 會把航向歸零。

| 函式 | 範圍 | 說明 |
| :--- | :--- | :--- |
| `heading()` | -32767 ~ +32767 度 | 陀螺 1D 航向，在平地跑的車用這個 |
| `heading3D()` | -32767 ~ +32767 度 | 陀螺 3D 航向，車子會傾斜時用 |
| `headingFused()` | -32767 ~ +32767 度 | 3D 航向，再用磁力計慢慢修正 |
| `headingMagnetic()` | -32767 ~ +32767 度 | 只看磁力計，馬達和鐵會影響 |
| `yawRate()` | 度／秒，小數一位 | 轉動速度，順時針 = 正 |
| `pitch()` | -90 ~ +90 度 | 俯仰角，感應器的 X 軸朝上 = 正 |
| `pitchRate()` | 度／秒，小數一位 | 俯仰速度：繞感應器 X 軸轉動的速度，不是 `pitch()` 變化的速度 |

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

- 四個航向和歸零都正常。
- `yawRate()`、`pitch()`、`pitchRate()` 會一直是 0，程式分辨不出來。

## 命令

航向從 0 重新開始算。`begin()` 成功時會自動做一次。

### 航向歸零 <small>resetHeading()</small>

四個航向一起變成 0。歸零時感應器不要動。

```cpp
if (MiniR4.BTN_UP.getState()) {
  imu.resetHeading();               // 按 Mini R4 的 UP 鍵歸零
}
```

## 範例

裝好函式庫之後，Arduino IDE 的「檔案 → 範例 → MBC_MiniR4_Sensors」裡就有這些範例，打開就能上傳。

### 讀航向、轉動速度、俯仰角 <small>IMU_Read</small>

轉動感應器，看序列埠監控視窗的數字怎麼變；按 UP 歸零。

```cpp
/*
 * IMU_Read
 * 陀螺儀 IMU：讀航向、轉動速度、俯仰角。
 * IMU (gyro sensor): read heading, turning speed and pitch.
 *
 * 做什麼：每 0.1 秒讀一次感應器，把全部數值印到電腦上；按 Mini R4 的 UP 鍵把航向歸零
 * 需要：MATRIX Mini R4、MBC 陀螺儀 IMU（MATRIX 版）、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：感應器接 Mini R4 的 I2C1 埠
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 操作：開機時感應器不要動
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200。
 *   heading 是航向，順時針轉會變大；yaw_rate 是轉動速度；pitch 是俯仰角
 *
 * What it does: reads the sensor every 0.1 seconds and prints all values to the PC; the UP button of the
 *   Mini R4 resets the heading to 0
 * You need: a MATRIX Mini R4, an MBC IMU (MATRIX edition),
 *   the original MatrixMiniR4 library and this library
 * Wiring: sensor on port I2C1 of the Mini R4
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * Use: keep the sensor still while the power is switched on
 * See the result: after uploading, open the Serial Monitor at 115200 baud.
 *   heading grows when you turn clockwise; yaw_rate is the turning speed; pitch is the pitch angle
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1；接別的埠就改成 2、3、4。
// 1 = port I2C1; use 2, 3 or 4 for another port.
MBC_MiniR4_IMU imu(1);

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 找感應器，找到時會把航向歸零。找不到就印出原因，每 0.5 秒再試一次。
  // Find the sensor; this also resets the heading to 0. If it is not found, print the reason and try again
  // every 0.5 seconds.
  while (!imu.begin()) {
    Serial.print("IMU: ");
    Serial.println(imu.errorText());
    delay(500);
  }
}

void loop() {
  // 按下 UP 鍵：把目前的方向當成 0 度。
  // UP button pressed: make the current direction 0 degrees.
  if (MiniR4.BTN_UP.getState()) imu.resetHeading();

  // 讀一包新資料。失敗時印出原因並重來，不使用下面的數值。
  // Read new data. If it fails, print the reason and start over; the values below are not used.
  if (!imu.update()) {
    Serial.println(imu.errorText());
    delay(200);
    return;
  }

  // 四種航向，單位是度，順時針 = 正：1D（平地用）、3D（會傾斜時用）、融合、磁力計。
  // Four headings in degrees, clockwise = positive: 1D (flat field), 3D (when tilting), fused, compass.
  Serial.print("heading=");
  Serial.print(imu.heading());
  Serial.print(" 3D=");
  Serial.print(imu.heading3D());
  Serial.print(" fused=");
  Serial.print(imu.headingFused());
  Serial.print(" compass=");
  Serial.print(imu.headingMagnetic());

  // 轉動速度，單位是度/秒，印一位小數。
  // Turning speed in degrees per second, printed with one decimal.
  Serial.print("  yaw_rate=");
  Serial.print(imu.yawRate(), 1);
  // 俯仰角，單位是度，-90~+90。
  // Pitch angle in degrees, -90..+90.
  Serial.print(" pitch=");
  Serial.print(imu.pitch());
  // 俯仰速度，單位是度/秒。
  // Pitch speed in degrees per second.
  Serial.print(" pitch_rate=");
  Serial.println(imu.pitchRate(), 1);
  delay(100);
}
```

## 其他問題

- **會影響 MATRIXblock 嗎？** 不會，這包不會改到原廠 MatrixMiniR4 的檔案。Mini R4 一次只能放一支程式，後上傳的會蓋掉前一支。
- **可以接好幾個感應器嗎？** 可以，一個埠接一個，四個 I2C 埠可以接四個，不用改位址。
- **手上的是「Arduino 版」（通用 I2C 版）？** 那要用另一套程式，看 [Arduino 的說明](/sensors/imu/arduino/ide.md)。
- **程式偶爾卡住 1 秒？** 執行時拔插感應器會這樣。先關電源，再插或拔。
- **這是 MATRIX 原廠出的嗎？** 不是，這包由 MBC Robot 製作，MIT 授權。

## 下載

- [Mini R4 的 Arduino 函式庫 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [下載中心（全部產品的函式庫、韌體、型錄）](/downloads.md)

