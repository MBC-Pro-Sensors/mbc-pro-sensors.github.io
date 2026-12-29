<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（line8 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: line8/matrix/arduino -->
# Pathfinder 8-Way (Line8) × MATRIX × Arduino library

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Test status: the data format of every sensor was checked and everything compiles. The library has not been tested with every sensor on a real Mini R4 yet, and the line-following examples have not been run on a robot. If something goes wrong, please [tell us](/en/contact.md).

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
| `blackCalibrations()` | count | Black calibrations completed since power-on |
| `whiteCalibrations()` | count | White calibrations completed since power-on |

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

### Calibrate with the Mini R4 buttons <small>Line_Calibrate</small>

Press UP to start the 5-second calibration. The sketch is written for 16 channels; change the class to `MBC_MiniR4_Line8` as the comment says.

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

### Follow a line <small>Line8_FollowLine</small>

Left motor on M1, right motor on M2; press UP to start and DOWN to stop. It has not been run on a robot yet: lift the wheels first and check the directions.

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

## More questions

- **Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.
- **Can I connect several sensors?** Yes, one per port. The four I2C ports hold four sensors without changing any address.
- **Is yours the "Arduino edition" (Universal I2C edition)?** That one uses different code, see the [Arduino guide](/en/sensors/line8/arduino/ide.md).
- **The program stops for about 1 second?** That happens when a sensor is plugged or unplugged while running. Switch the power off first.
- **Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.

## Downloads

- [Arduino library for the Mini R4 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

