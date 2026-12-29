<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（line8 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: line8/matrix/arduino -->
# Pathfinder 8-Way (Line8) × MATRIX × Arduino library

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 84 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Status: in testing

## Which edition and how to connect

Get the **MATRIX edition** of the Pathfinder 8-Way and connect it to any of the ports **I2C1 to I2C4** of the Mini R4 with the stock MATRIX 4-pin cable.

<figure class="ref-fig"><img src="/images/figures/line8/wiring-matrix.svg" alt="Pathfinder 8-Way (Line8) × MATRIX Mini R4" loading="lazy"></figure>

## Setup

<!-- setup: _build/guides/software/matrix-arduino.en.md + _build/guides/product/line8/matrix-arduino.en.md {"product":"Pathfinder 8-Way (Line8)","edition":"MATRIX edition","port":"I2C1","lib":"","libUrl":"","addr":"0x16","cls":"MBC_MiniR4_Line8","obj":"line","example":"Line8_Read"} -->

## Shortest program

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_Line8 line(1);           // 1 = I2C1, or use 2, 3, 4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!line.begin()) {           // wait until the sensor is found
    Serial.println(line.errorText());
    delay(500);
  }
}

void loop() {
  if (!line.update()) return;       // read new data; do not use the values if it fails
  Serial.println(line.finePosition());   // -100 (left) .. +100 (right)
}
```

1. Call `begin()` after `MiniR4.begin()`.
2. Call `update()` every time you want new values.
3. The same sketch can use the `MiniR4` motors, buttons and screen.

## When reading fails

When `begin()` or `update()` returns `false`, no data arrived. Number functions then return `MBC_MINIR4_NO_DATA` (-32768) and yes / no functions return `false`. You never get old data. **Stop the robot in that case.**

Print `errorText()` to see the reason:

| Message | Meaning | What to do |
| :--- | :--- | :--- |
| `no sensor on this port` | Nothing answers on this port | Check the port number and the cable; make sure it is the MATRIX edition |
| `a different sensor is connected` | Another sensor type is on this port | Use the class for that sensor, or the right port number |
| `sensor firmware is too old` | The sensor was shipped earlier and lacks this function | See [Sensors shipped earlier](#sensors-shipped-earlier), or contact us |
| `begin() has not succeeded` | You are reading before the sensor was found | Wait until `begin()` returns `true` |
| `port must be 1, 2, 3 or 4` | Wrong port number in the program | Use 1 to 4 |
| `Mini R4 I2C ports do not answer` | The I2C ports of the Mini R4 do not answer | Call `MiniR4.begin()` first, then switch the power off and on |
| `incomplete data` | Some data is missing | Once in a while is fine; if it keeps coming, check the cable |
| `checksum error` | The data arrived damaged | Same as above |

## Reading values

Call `update()` first and use these functions when it returns `true`.

### Functions of the Pathfinder 8-Way

Seen from behind the robot, channel 1 is the leftmost. **Line on the left = negative.** Choose black-line or white-line mode with the button on the sensor.

| Function | Range | Meaning |
| :--- | :--- | :--- |
| `position()` | -8 ~ +8 | Where the line is, 0 = centre |
| `finePosition()` | -100 ~ +100 | Fine position, use this one to follow a line |
| `width()` | 0 ~ 8 | How many channels are on the line |
| `light(1)` | 0 ~ 100 | Light of channel 1, black 0, white 100; put 1–8 in the brackets |
| `lights(values)` | 0 ~ 100 | All light values at once, declare `uint8_t values[8];` first |
| `onLine(1)` | yes / no | Is channel 1 on the line |
| `lineBits()` | 0 ~ 255 | Which channels see the line, as one number (bit0 = channel 1) |
| `segments()` | 0 or more | 0 = no line, 1 = one line, 2 or more = fork |
| `lineLost()` | yes / no | No line seen (also when reading failed) |
| `channels()` | 8 | Number of channels of this class |
| `whiteLineMode()` | yes / no | White-line mode is on |
| `calibrating()` | yes / no | Calibration is running |
| `blackCalibrations()` | count | Black calibration commands finished since power-on, not counting the 5-second calibration |
| `whiteCalibrations()` | count | White calibration commands finished since power-on, not counting the 5-second calibration |

### Functions every sensor has

| Function | Meaning |
| :--- | :--- |
| <span class="nw">`begin()`</span> | Find the sensor, waits up to 3 seconds; `true` = this exact sensor was found |
| <span class="nw">`update()`</span> | Read new data; `true` = success. Bad data is read again automatically, up to 3 times |
| <span class="nw">`ok()`</span> | Did the last `update()` succeed |
| <span class="nw">`errorText()`</span> | Why it failed |
| <span class="nw">`lastError()`</span> | Why it failed, as a code |
| <span class="nw">`errorCount()`</span> | Number of failures |
| <span class="nw">`dataAge()`</span> | Milliseconds since the last good data |
| <span class="nw">`isOldFirmware()`</span> | `true` = sensor shipped earlier, some values are missing |
| `port()` `rawFrame()` | Port number, the last raw packet (for debugging) |

### Sensors shipped earlier

The library handles them and does not lock up. The differences:

- `isOldFirmware()` returns `true` for a sensor shipped earlier.
- Position, fine position and width work normally.
- Light values are approximate, within 6.
- `lineBits()` and `segments()` are not available.
- The calibration functions return `false`; use the button on the sensor.

## Commands

Calibrate after changing the field or the sensor height. The result is saved in the sensor, even when the power is off; the button on the sensor does the same job. Readings freeze while it runs. `true` = the command was sent; if you get `false`, check `errorText()`.

### 5-second calibration (most used) <small>calibrateDynamic()</small>

After the call, sweep the sensor over the black line and the white field for 5 seconds; every channel must see both. Wait 6 seconds before reading again.

```cpp
if (line.calibrateDynamic()) {
  delay(6000);                      // readings freeze while calibrating, wait 6 s
} else {
  Serial.println(line.errorText());
}
```

### Calibrate black only <small>calibrateBlack()</small>

Put all 8 channels over black, then call it.

```cpp
line.calibrateBlack();
```

### Calibrate white only <small>calibrateWhite()</small>

Put all 8 channels over white, then call it.

```cpp
line.calibrateWhite();
```

## Examples

Once the library is installed, open these from File → Examples → MBC_MiniR4_Sensors in the Arduino IDE and upload.

### Read every value <small>Line8_Read</small>

Prints the line position, fine position, width, segments and the light of every channel. Run this one first.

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

### Calibrate with the Mini R4 buttons <small>Line_Calibrate</small>

Press UP to start the 5-second calibration. The sketch is written for 16 channels; change the class to `MBC_MiniR4_Line8` as the comment says.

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

### Follow a line <small>Line8_FollowLine</small>

Left motor on M1, right motor on M2; press UP to start and DOWN to stop. In testing: lift the wheels first and check the directions.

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

## More questions

- **Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.
- **Can I connect several sensors?** Yes, one per port. The four I2C ports hold four sensors without changing any address.
- **Is yours the "Arduino edition" (Universal I2C edition)?** That one uses different code, see the [Arduino guide](/en/sensors/line8/arduino/ide.md).
- **The program stops for about 1 second?** That happens when a sensor is plugged or unplugged while running. Switch the power off first.
- **Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.

## Downloads

- [Arduino library for the Mini R4 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

