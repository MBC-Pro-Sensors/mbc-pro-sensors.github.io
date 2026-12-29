<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（line8 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: line8/matrix/arduino -->
# 循行者 8 路 (Line8) × MATRIX × Arduino 函式庫

> [!IMPORTANT]
> **這包只給「MATRIX 版感應器＋MATRIX Mini R4」用。** 它跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>下載 Arduino 函式庫（ZIP，84 KB）</a></p>

版本 1.0.0。8 款 MATRIX 版感應器共用這一包，附 12 支範例和中英文註解，MIT 授權。

> [!NOTE]
> 測試狀態：測試中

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
| `blackCalibrations()` | 次數 | 開機後，黑色校準命令完成幾次（不含 5 秒動態校準） |
| `whiteCalibrations()` | 次數 | 開機後，白色校準命令完成幾次（不含 5 秒動態校準） |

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
 * Line8_Read
 * 循行者 8 路：讀全部數值。
 * 8-channel line sensor: read all values.
 *
 * 做什麼：每 0.1 秒讀一次感應器，把線的位置、線寬、線段數和每一路的光值印到電腦上
 * 需要：MATRIX Mini R4、循行者 8 路（MATRIX 版）、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：感應器接 Mini R4 的 I2C1 埠
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200，
 *   再把感應器在線上左右移動，看數字怎麼變
 * 方向：站在車後往前看，第 1 路在最左邊；線在左邊 = 負數，線在右邊 = 正數
 *
 * What it does: reads the sensor every 0.1 seconds and prints the line position, width, segments and the light
 *   value of every channel to the PC
 * You need: a MATRIX Mini R4, a line sensor with 8 channels (MATRIX edition),
 *   the original MatrixMiniR4 library and this library
 * Wiring: sensor on port I2C1 of the Mini R4
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * See the result: after uploading, open the Serial Monitor at 115200 baud,
 *   then move the sensor left and right over a line and watch the numbers
 * Direction: seen from behind the robot, channel 1 is the leftmost; line on the left = negative numbers,
 *   line on the right = positive numbers
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1；接別的埠就改成 2、3、4。
// 1 = port I2C1; use 2, 3 or 4 for another port.
MBC_MiniR4_Line8 line(1);

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 找不到感應器就印出原因，每 0.5 秒再試一次。
  // If the sensor is not found, print the reason and try again every 0.5 seconds.
  while (!line.begin()) {
    Serial.print("Line sensor: ");
    Serial.println(line.errorText());
    delay(500);
  }
  // 感應器是舊韌體時提醒一下：光值只是大概值，而且沒有線段數。
  // Tell the user when the sensor has old firmware: light values are approximate and there are no segments.
  if (line.isOldFirmware()) {
    Serial.println("Old sensor firmware: light values are approximate");
  }
}

void loop() {
  // 讀一包新資料。失敗時印出原因並重來，不使用下面的數值。
  // Read new data. If it fails, print the reason and start over; the values below are not used.
  if (!line.update()) {
    Serial.print("Read failed: ");
    Serial.println(line.errorText());
    delay(200);
    return;
  }

  // 線在哪一路，-8~+8：0 = 正中間，負 = 偏左，正 = 偏右。
  // Line position, -8..+8: 0 = centre, negative = left, positive = right.
  Serial.print("position=");
  Serial.print(line.position());
  // 細位置，-100~+100，循線時用這個比較順。
  // Fine position, -100..+100; smoother for line following.
  Serial.print(" fine=");
  Serial.print(line.finePosition());
  // 有幾路壓到線，0~8。
  // How many channels are on the line, 0..8.
  Serial.print(" width=");
  Serial.print(line.width());
  // 看到幾段線：0 = 沒看到線，1 = 一條線，2 以上 = 岔路。
  // Line segments: 0 = no line, 1 = one line, 2 or more = a fork.
  Serial.print(" segments=");
  Serial.print(line.segments());

  // 每一路的光值，0~100（黑 = 0，白 = 100），從最左邊的第 1 路開始印。
  // Light value of every channel, 0..100 (black = 0, white = 100), starting with channel 1 on the left.
  Serial.print(" light=");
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
 * Line_Calibrate
 * 循行者 8 路、16 路：用 Mini R4 的按鈕校準。
 * Line sensors with 8 or 16 channels: calibrate with a button of the Mini R4.
 *
 * 做什麼：按 UP 鍵開始 5 秒的動態校準，平常則一直印出每一路的光值
 * 什麼時候用：換場地或改了感應器高度之後，要重新校準一次。結果存在感應器裡，關機也不會不見
 * 需要：MATRIX Mini R4、循行者 8 路或 16 路（MATRIX 版）、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：感應器接 Mini R4 的 I2C1 埠
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 操作：按 UP 鍵，然後在 5 秒內把感應器在黑線和白底之間來回移動，
 *   每一路都要經過黑色和白色
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200。
 *   校準好之後，黑色的光值接近 0，白色接近 100
 *
 * What it does: the UP button starts the 5-second sweep calibration; otherwise the light value of every channel is
 *   printed all the time
 * When to use: calibrate again after changing the field or the height of the sensor. The result is saved inside the
 *   sensor and kept after power-off
 * You need: a MATRIX Mini R4, a line sensor with 8 or 16 channels (MATRIX edition),
 *   the original MatrixMiniR4 library and this library
 * Wiring: sensor on port I2C1 of the Mini R4
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * Use: press UP, then sweep the sensor over the black line and the white field for 5 seconds;
 *   every channel must see both black and white
 * See the result: after uploading, open the Serial Monitor at 115200 baud.
 *   After calibration black reads close to 0 and white close to 100
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1。用 8 路的話，請把類別改成 MBC_MiniR4_Line8。
// 1 = port I2C1. For the 8-channel sensor change the class to MBC_MiniR4_Line8.
MBC_MiniR4_Line16 line(1);

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 找不到感應器就印出原因，每 0.5 秒再試一次。
  // If the sensor is not found, print the reason and try again every 0.5 seconds.
  while (!line.begin()) {
    Serial.println(line.errorText());
    delay(500);
  }
  Serial.println("Press UP to calibrate");
}

void loop() {
  // 按下 UP 鍵：請感應器開始校準。回 false 表示感應器沒收到命令，或是舊韌體沒有這個命令。
  // UP button pressed: ask the sensor to calibrate. false = the sensor did not receive the command, or it has old
  // firmware without this command.
  if (MiniR4.BTN_UP.getState()) {
    if (line.calibrateDynamic()) {
      Serial.println("Calibrating: keep moving for 5 seconds");
      // 校準要 5 秒，這段時間讀值會停住，所以等 6 秒再繼續。
      // Calibration takes 5 seconds and the readings freeze meanwhile, so wait 6 seconds before going on.
      delay(6000);
      Serial.println("Done");
    } else {
      Serial.println(line.errorText());
    }
  }

  // 印出每一路的光值，方便比較校準前後的差別。
  // Print the light value of every channel to compare before and after the calibration.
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

左馬達接 M1、右馬達接 M2，按 UP 開始、按 DOWN 停止。測試中：先把車輪架空，確認方向對了再放到地上。

```cpp
/*
 * Line8_FollowLine
 * 循行者 8 路：用 Mini R4 的馬達循線。
 * 8-channel line sensor: follow a line with the Mini R4 motors.
 *
 * 狀態：測試中
 * 安全：⚠ 先把車輪架空，確認方向對了再放到地上
 * 做什麼：照線的位置調整左右輪的力量，讓車子沿著線走；沒看到線就停車
 * 需要：MATRIX Mini R4（裝 2 顆 18650 電池）、循行者 8 路（MATRIX 版）、兩顆馬達的小車、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：感應器接 I2C1，左馬達接 M1，右馬達接 M2
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 操作：按 Mini R4 的 UP 鍵開始，按 DOWN 鍵停止
 * 看結果：車子會沿著線走。沒反應時，打開序列埠監控視窗（115200）看有沒有錯誤訊息
 *
 * Status: In testing
 * Safety: ⚠ lift the wheels off the ground first, check the directions, then put the robot on the ground
 * What it does: changes the power of the two wheels according to the line position so that the robot follows
 *   the line; stops when the line is lost
 * You need: a MATRIX Mini R4 with two 18650 cells, a line sensor with 8 channels (MATRIX edition), a robot
 *   with two motors, the original MatrixMiniR4 library and this library
 * Wiring: sensor on I2C1, left motor on M1, right motor on M2
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * Use: press UP on the Mini R4 to start, DOWN to stop
 * See the result: the robot follows the line. If nothing happens, open the Serial Monitor (115200 baud) and look
 *   for an error message
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1；接別的埠就改成 2、3、4。
// 1 = port I2C1; use 2, 3 or 4 for another port.
MBC_MiniR4_Line8 line(1);

// 直走的力量，0~100。
// Forward power, 0..100.
const int SPEED = 35;
// 轉彎靈敏度：車子左右搖擺就調小，彎道轉不過就調大。
// Steering strength: make it smaller if the robot wobbles, larger if it misses the turns.
const float KP = 0.35;

// true = 正在循線，用按鈕切換。
// true = following the line; switched with the buttons.
bool running = false;

// 設定左右馬達的力量，並限制在 -100~+100，負數是倒退。
// Sets the power of both motors, limited to -100..+100; negative numbers drive backwards.
void drive(int left, int right) {
  MiniR4.M1.setPower(constrain(left, -100, 100));
  MiniR4.M2.setPower(constrain(right, -100, 100));
}

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 告訴 Mini R4 裝的是 2 顆 18650 電池。
  // Tell the Mini R4 that it runs on two 18650 cells.
  MiniR4.PWR.setBattCell(2);
  // 左右馬達是面對面裝的，一邊要反過來，兩輪才會往同一個方向轉。
  // The motors are mounted facing each other, so one side is reversed to make both wheels drive the same way.
  MiniR4.M1.setReverse(true);
  MiniR4.M2.setReverse(false);
  // 找不到感應器就印出原因，每 0.5 秒再試一次。
  // If the sensor is not found, print the reason and try again every 0.5 seconds.
  while (!line.begin()) {
    Serial.println(line.errorText());
    delay(500);
  }
}

void loop() {
  // UP 鍵開始，DOWN 鍵停止。
  // UP starts, DOWN stops.
  if (MiniR4.BTN_UP.getState()) running = true;
  if (MiniR4.BTN_DOWN.getState()) running = false;

  // 讀新資料。還沒按開始、讀取失敗、沒看到線，這三種情形都停車。
  // Read new data. Stop the robot when it is not started, when reading fails, or when the line is lost.
  bool good = line.update();
  if (!running || !good || line.lineLost()) {
    drive(0, 0);
    return;
  }

  // 線在左邊時 finePosition() 是負數，左輪變慢、右輪變快，車子就往左轉；線在右邊則相反。
  // When the line is on the left, finePosition() is negative: the left wheel slows down, the right wheel speeds
  // up, and the robot turns left. With the line on the right it is the other way round.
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

