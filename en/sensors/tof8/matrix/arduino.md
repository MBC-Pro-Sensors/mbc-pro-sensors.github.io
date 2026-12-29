<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（tof8 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: tof8/matrix/arduino -->
# Ranger 8-Way (TOF8) × MATRIX × Arduino library

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 84 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Status: in testing

## Which edition and how to connect

Get the **MATRIX edition** of the Ranger 8-Way and connect it to any of the ports **I2C1 to I2C4** of the Mini R4 with the stock MATRIX 4-pin cable.

<figure class="ref-fig"><img src="/images/figures/tof8/wiring-matrix.svg" alt="Ranger 8-Way (TOF8) × MATRIX Mini R4" loading="lazy"></figure>

## Setup

<!-- setup: _build/guides/software/matrix-arduino.en.md + _build/guides/product/tof8/matrix-arduino.en.md {"product":"Ranger 8-Way (TOF8)","edition":"MATRIX edition","port":"I2C1","lib":"","libUrl":"","addr":"0x29","cls":"MBC_MiniR4_ToF8","obj":"tof","example":"ToF8_Read"} -->

## Shortest program

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_ToF8 tof(1);             // 1 = I2C1, or use 2, 3, 4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!tof.begin()) {            // wait until the sensor is found
    Serial.println(tof.errorText());
    delay(500);
  }
}

void loop() {
  if (!tof.update()) return;        // read new data; do not use the values if it fails
  Serial.println(tof.front());   // distance in front, 0 .. 120 cm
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

### Functions of the Ranger 8-Way

Laser 1 points left, 4 and 5 front, 8 right. 120 cm (1200 mm) means nothing is there, or that laser failed.

| Function | Range | Meaning |
| :--- | :--- | :--- |
| `distance(1)` | 0 ~ 120 cm | Distance of laser 1; put 1–8 in the brackets |
| `front()` | 0 ~ 120 cm | Front (average of lasers 4 and 5) |
| `nearest()` | 0 ~ 120 cm | How far the closest object is |
| `nearestDirection()` | -8 ~ +8 | Where it is: negative = left, 0 = front, ±8 = nothing found |
| `farthest()` | 0 ~ 120 cm | Distance in the most open direction |
| `farthestDirection()` | -7 ~ +7 | Where the most open direction is |
| `nearestMm()` `frontMm()` | 0 ~ 1200 mm | Closest and front in mm |
| `laserOk(1)` | yes / no | Laser 1 works |
| `workingBits()` | 0 ~ 255 | Which lasers work, as one number (bit0 = laser 1) |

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
- Values in cm and directions work normally.
- No mm values (`nearestMm()`, `frontMm()`) and no `laserOk()`.

## Examples

Once the library is installed, open these from File → Examples → MBC_MiniR4_Sensors in the Arduino IDE and upload.

### Read all 8 distances <small>ToF8_Read</small>

Prints the 8 distances and where the closest object is.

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

## More questions

- **Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.
- **Can I connect several sensors?** Yes, one per port. The four I2C ports hold four sensors without changing any address.
- **Is yours the "Arduino edition" (Universal I2C edition)?** That one uses different code, see the [Arduino guide](/en/sensors/tof8/arduino/ide.md).
- **The program stops for about 1 second?** That happens when a sensor is plugged or unplugged while running. Switch the power off first.
- **Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.

## Downloads

- [Arduino library for the Mini R4 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

