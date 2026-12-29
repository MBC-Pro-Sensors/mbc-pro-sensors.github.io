<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（line8 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: line8/matrix/arduino -->
# 循行者 8 路 (Line8) × MATRIX × Arduino 函式庫

> [!IMPORTANT]
> **這包只給「MATRIX 版感應器＋MATRIX Mini R4」用。** 它跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>下載 Arduino 函式庫（ZIP，47 KB）</a></p>

版本 1.0.0。8 款 MATRIX 版感應器共用這一包，附 12 支範例和中英文註解，MIT 授權。

> [!NOTE]
> 測試狀態：每一款的資料格式都對照過，也都能編譯；這包還沒有全部接上 Mini R4 測試，循線範例也還沒放到車上跑過。用起來有問題，請 [告訴我們](/contact.md)。

## 要買哪個版本、怎麼接

買 **MATRIX 版**的循行者 8 路，用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 **I2C1～I2C4** 任一個埠。

<figure class="ref-fig"><img src="/images/figures/line8/wiring-matrix.svg" alt="循行者 8 路 (Line8) × MATRIX Mini R4" loading="lazy"></figure>

## 安裝與設定

<!-- setup: _build/guides/software/matrix-arduino.zh.md + _build/guides/product/line8/matrix-arduino.zh.md {"product":"循行者 8 路 (Line8)","edition":"MATRIX 版","port":"I2C1","lib":"","libUrl":"","addr":"0x16","cls":"MBC_MiniR4_Line8","obj":"line","example":"Line8_Read"} -->

## 最短的程式

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_Line8 line(1);           // 1 = I2C1，可以改 2、3、4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!line.begin()) {           // 找到感應器才往下走
    Serial.println(line.errorText());
    delay(500);
  }
}

void loop() {
  if (!line.update()) return;       // 讀新資料；失敗就不要用
  Serial.println(line.finePosition());   // -100（左）～ +100（右）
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

### 循行者 8 路的函式

站在車後往前看，第 1 路在最左邊，**線在左 = 負**。循黑線或白線用感應器上的按鈕選。

| 函式 | 範圍 | 說明 |
| :--- | :--- | :--- |
| `position()` | -8 ~ +8 | 線在哪一路，0 = 正中間 |
| `finePosition()` | -100 ~ +100 | 細位置，循線用這個 |
| `width()` | 0 ~ 8 | 幾路在線上 |
| `light(1)` | 0 ~ 100 | 第 1 路的光值，黑 0、白 100；括號裡填 1～8 |
| `lights(values)` | 0 ~ 100 | 一次拿全部光值，先準備 `uint8_t values[8];` |
| `onLine(1)` | 是／否 | 第 1 路是不是在線上 |
| `lineBits()` | 0 ~ 255 | 哪幾路在線上，合成一個數（bit0 = 第 1 路） |
| `segments()` | 0 以上 | 0 = 沒看到線、1 = 一條線、2 以上 = 岔路 |
| `lineLost()` | 是／否 | 沒看到線（讀取失敗也算） |
| `channels()` | 8 | 這個類別有幾路 |
| `whiteLineMode()` | 是／否 | 現在是循白線模式 |
| `calibrating()` | 是／否 | 正在校準 |
| `blackCalibrations()` | 次數 | 開機後完成幾次黑色校準 |
| `whiteCalibrations()` | 次數 | 開機後完成幾次白色校準 |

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
- 位置、細位置、線寬都正常。
- 光值是大概值，誤差在 6 以內。
- 沒有 `lineBits()`、`segments()`。
- 校準命令回 `false`，請用感應器上的按鈕校準。

## 命令

換場地、換高度之後要校準一次。結果存在感應器裡，關機也不會不見；用感應器上的按鈕校準也可以。校準時讀值會停住。函式回 `true` = 命令送出去了，回 `false` 就看 `errorText()`。

### 5 秒動態校準（最常用） <small>calibrateDynamic()</small>

呼叫之後 5 秒內，把感應器在黑線和白色地面之間來回移動，每一路都要經過黑和白。等 6 秒再讀。

```cpp
if (line.calibrateDynamic()) {
  delay(6000);                      // 校準時讀值會停住，等 6 秒
} else {
  Serial.println(line.errorText());
}
```

### 只校準黑色 <small>calibrateBlack()</small>

先把 8 路全部放在黑色上，再呼叫。

```cpp
line.calibrateBlack();
```

### 只校準白色 <small>calibrateWhite()</small>

先把 8 路全部放在白色上，再呼叫。

```cpp
line.calibrateWhite();
```

## 範例

裝好函式庫之後，Arduino IDE 的「檔案 → 範例 → MBC_MiniR4_Sensors」裡就有這些範例，打開就能上傳。

### 讀全部數值 <small>Line8_Read</small>

序列埠監控視窗會印出線位置、細位置、線寬、線段數和每一路光值。第一次先跑這支。

```cpp
/*
 * Line8_Read - 循行者 8 路：讀全部數值 / 8-channel line sensor: read everything
 *
 * 接線 Wiring : 感應器（MATRIX 版）接 Mini R4 的 I2C1 / plug the sensor (MATRIX edition) into port I2C1
 * 板子 Board  : Arduino UNO R4 WiFi
 * 看結果 See  : 序列埠監控視窗 115200 / Serial Monitor at 115200
 *
 * 站在車後往前看，第 1 路在最左邊；線在左 = 負數。
 * Seen from behind the robot, channel 1 is the leftmost; line on the left = negative.
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_Line8 line(1);           // 1 = I2C1，可以改 2、3、4 / 1 = I2C1, or use 2, 3, 4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!line.begin()) {           // 找不到感應器就一直重試 / keep trying until the sensor is found
    Serial.print("Line sensor: ");
    Serial.println(line.errorText());
    delay(500);
  }
  if (line.isOldFirmware()) {       // 舊韌體：光值是大概值，沒有線段數 / old firmware: light values are coarse, no segments
    Serial.println("Old sensor firmware: light values are approximate");
  }
}

void loop() {
  if (!line.update()) {             // 失敗就不要用下面的數值 / do not use the values if it fails
    Serial.print("Read failed: ");
    Serial.println(line.errorText());
    delay(200);
    return;
  }

  Serial.print("position=");        // -8 ~ +8
  Serial.print(line.position());
  Serial.print(" fine=");           // -100 ~ +100
  Serial.print(line.finePosition());
  Serial.print(" width=");          // 0 ~ 8
  Serial.print(line.width());
  Serial.print(" segments=");       // 0 = 沒看到線 lost, 1 = 一條 one line, 2 以上 = 岔路 fork
  Serial.print(line.segments());

  Serial.print(" light=");          // 每一路 0 ~ 100（黑 0、白 100）/ each channel 0..100 (black 0, white 100)
  for (int ch = 1; ch <= 8; ch++) {
    Serial.print(line.light(ch));
    Serial.print(ch < 8 ? "," : "\n");
  }
  delay(100);
}
```

### 用 Mini R4 的按鈕校準 <small>Line_Calibrate</small>

按 UP 開始 5 秒校準。這支寫的是 16 路，8 路請照註解把類別改成 `MBC_MiniR4_Line8`。

```cpp
/*
 * Line_Calibrate - 循行者 8／16 路：用 Mini R4 的按鈕校準 / calibrate the line sensor with the Mini R4 buttons
 *
 * 換場地、換高度之後要校準一次，結果存在感應器裡，關機也不會不見。
 * Calibrate again after changing the field or the sensor height. It is saved inside the sensor.
 *
 * 接線 Wiring : 感應器接 I2C1 / sensor on I2C1
 * 操作 Use    : 按 UP，然後 5 秒內把感應器在黑線和白底之間來回移動，每一路都要經過黑和白
 *               press UP, then sweep the sensor over the black line and the white field for 5 seconds;
 *               every channel must see both black and white
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_Line16 line(1);          // 8 路請改成 MBC_MiniR4_Line8 / for 8 channels use MBC_MiniR4_Line8

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!line.begin()) {
    Serial.println(line.errorText());
    delay(500);
  }
  Serial.println("Press UP to calibrate");
}

void loop() {
  if (MiniR4.BTN_UP.getState()) {
    if (line.calibrateDynamic()) {
      Serial.println("Calibrating: keep moving for 5 seconds");
      delay(6000);                  // 校準中讀值會停住 / readings freeze while calibrating
      Serial.println("Done");
    } else {
      Serial.println(line.errorText());
    }
  }

  if (line.update()) {
    for (int ch = 1; ch <= line.channels(); ch++) {
      Serial.print(line.light(ch));
      Serial.print(ch < line.channels() ? "," : "\n");
    }
  }
  delay(200);
}
```

### 循線小車 <small>Line8_FollowLine</small>

左馬達接 M1、右馬達接 M2，按 UP 開始、按 DOWN 停止。這支還沒放到車上跑過：先把車輪架空，確認方向對了再放到地上。

```cpp
/*
 * Line8_FollowLine - 循行者 8 路：用 Mini R4 的馬達循線 / 8-channel line sensor: follow a line with Mini R4 motors
 *
 * ⚠ 還沒上車測試：只確認過可以編譯。先把車輪架空，確認方向對了再放到地上。
 * ⚠ NOT tested on a robot yet, only compiled. Lift the wheels first and check the directions.
 *
 * 接線 Wiring : 感應器 I2C1、左馬達 M1、右馬達 M2 / sensor I2C1, left motor M1, right motor M2
 * 板子 Board  : Arduino UNO R4 WiFi
 * 操作 Use    : 按 UP 開始、按 DOWN 停止 / press UP to start, DOWN to stop
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_Line8 line(1);

const int SPEED = 35;               // 直走的力量 0~100 / forward power 0..100
const float KP = 0.35;              // 轉彎靈敏度：左右搖擺就調小，轉不過就調大 / steering: lower if it wobbles, higher if it misses turns

bool running = false;

void drive(int left, int right) {
  MiniR4.M1.setPower(constrain(left, -100, 100));
  MiniR4.M2.setPower(constrain(right, -100, 100));
}

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  MiniR4.PWR.setBattCell(2);        // 2 顆 18650 電池 / two 18650 cells
  MiniR4.M1.setReverse(true);       // 左右馬達面對面裝，一邊要反過來 / the motors face each other, reverse one side
  MiniR4.M2.setReverse(false);
  while (!line.begin()) {
    Serial.println(line.errorText());
    delay(500);
  }
}

void loop() {
  if (MiniR4.BTN_UP.getState()) running = true;
  if (MiniR4.BTN_DOWN.getState()) running = false;

  bool good = line.update();
  if (!running || !good || line.lineLost()) {   // 沒開始、讀取失敗、沒看到線：都停車 / stop when idle, on errors, or when the line is lost
    drive(0, 0);
    return;
  }

  // 線在左邊 = 負數 → 左輪慢、右輪快 → 往左轉 / line on the left = negative -> left wheel slower -> turn left
  int turn = (int)(line.finePosition() * KP);
  drive(SPEED + turn, SPEED - turn);
}
```

## 其他問題

- **會影響 MATRIXblock 嗎？** 不會，這包不會改到原廠 MatrixMiniR4 的檔案。Mini R4 一次只能放一支程式，後上傳的會蓋掉前一支。
- **可以接好幾個感應器嗎？** 可以，一個埠接一個，四個 I2C 埠可以接四個，不用改位址。
- **手上的是「Arduino 版」（通用 I2C 版）？** 那要用另一套程式，看 [Arduino 的說明](/sensors/line8/arduino/ide.md)。
- **程式偶爾卡住 1 秒？** 執行時拔插感應器會這樣。先關電源，再插或拔。
- **這是 MATRIX 原廠出的嗎？** 不是，這包由 MBC Robot 製作，MIT 授權。

## 下載

- [Mini R4 的 Arduino 函式庫 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [下載中心（全部產品的函式庫、韌體、型錄）](/downloads.md)

