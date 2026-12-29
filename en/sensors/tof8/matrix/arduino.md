<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（tof8 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: tof8/matrix/arduino -->
# Ranger 8-Way (TOF8) × MATRIX × Arduino library

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Test status: the data format of every sensor was checked and everything compiles. The library has not been tested with every sensor on a real Mini R4 yet, and the line-following examples have not been run on a robot. If something goes wrong, please [tell us](/en/contact.md).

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
 * ToF8_Read - 測距者 8 路：8 個方向的距離、最近在哪邊 / 8-laser distance sensor: 8 distances and the closest direction
 *
 * 接線 Wiring : 感應器（MATRIX 版）接 Mini R4 的 I2C1 / plug the sensor (MATRIX edition) into port I2C1
 * 板子 Board  : Arduino UNO R4 WiFi      看結果 See : Serial Monitor 115200
 * 第 1 顆正左、第 4 和 5 顆正前、第 8 顆正右 / laser 1 = left, 4 and 5 = front, 8 = right
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_ToF8 tof(1);             // 1 = I2C1

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!tof.begin()) {
    Serial.print("Distance sensor: ");
    Serial.println(tof.errorText());
    delay(500);
  }
}

void loop() {
  if (!tof.update()) {              // 失敗就不要用下面的數值 / do not use the values if it fails
    Serial.println(tof.errorText());
    delay(200);
    return;
  }
  Serial.print("cm=");
  for (int i = 1; i <= 8; i++) {
    Serial.print(tof.distance(i));  // 0 ~ 120, 120 = 沒東西 nothing there
    Serial.print(i < 8 ? "," : "");
  }
  Serial.print("  nearest=");
  Serial.print(tof.nearest());      // cm
  Serial.print(" direction=");      // -8 ~ +8：負 = 左 left，0 = 正前 front，±8 = 沒目標 nothing found
  Serial.print(tof.nearestDirection());
  Serial.print("  open=");
  Serial.print(tof.farthest());     // cm
  Serial.print(" direction=");      // -7 ~ +7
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

