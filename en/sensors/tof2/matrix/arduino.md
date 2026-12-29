<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（tof2 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: tof2/matrix/arduino -->
# Ranger 2-Way (TOF2) × MATRIX × Arduino library

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 84 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Status: in testing

## Which edition and how to connect

Get the **MATRIX edition** of the Ranger 2-Way and connect it to any of the ports **I2C1 to I2C4** of the Mini R4 with the stock MATRIX 4-pin cable.

<figure class="ref-fig"><img src="/images/figures/tof2/wiring-matrix.svg" alt="Ranger 2-Way (TOF2) × MATRIX Mini R4" loading="lazy"></figure>

## Setup

<!-- setup: _build/guides/software/matrix-arduino.en.md + _build/guides/product/tof2/matrix-arduino.en.md {"product":"Ranger 2-Way (TOF2)","edition":"MATRIX edition","port":"I2C1","lib":"","libUrl":"","addr":"0x29","cls":"MBC_MiniR4_ToF2","obj":"tof","example":"ToF2_Read"} -->

## Shortest program

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_ToF2 tof(1);             // 1 = I2C1, or use 2, 3, 4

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
  Serial.println(tof.nearest());   // the closer side, 0 .. 120 cm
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

### Functions of the Ranger 2-Way

120 cm (1200 mm) means nothing is there, or that laser failed.

| Function | Range | Meaning |
| :--- | :--- | :--- |
| `left()` | 0 ~ 120 cm | Distance on the left |
| `right()` | 0 ~ 120 cm | Distance on the right |
| `nearest()` | 0 ~ 120 cm | The closer of the two |
| `leftMm()` `rightMm()` | 0 ~ 1200 mm | Left and right in mm |
| `leftOk()` `rightOk()` | yes / no | That laser works |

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
- Values in cm work normally.
- No mm values (`leftMm()`, `rightMm()`).

## Examples

Once the library is installed, open these from File → Examples → MBC_MiniR4_Sensors in the Arduino IDE and upload.

### Read both distances <small>ToF2_Read</small>

Prints the left, right and closest distance in the Serial Monitor.

```cpp
/*
 * ToF2_Read
 * 測距者 2 路：讀左右兩邊的距離。
 * Distance sensor with 2 lasers: read the left and right distance.
 *
 * 做什麼：每 0.1 秒讀一次感應器，把左邊、右邊和比較近的距離印到電腦上
 * 需要：MATRIX Mini R4、測距者 2 路（MATRIX 版）、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：感應器接 Mini R4 的 I2C1 埠
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200，
 *   把手放在感應器前面看數字怎麼變。120 公分 = 前面沒東西
 *
 * What it does: reads the sensor every 0.1 seconds and prints the left, right and smaller distance to the PC
 * You need: a MATRIX Mini R4, a distance sensor with 2 lasers (MATRIX edition),
 *   the original MatrixMiniR4 library and this library
 * Wiring: sensor on port I2C1 of the Mini R4
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * See the result: after uploading, open the Serial Monitor at 115200 baud,
 *   then hold your hand in front of the sensor. 120 cm = nothing there
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1；接別的埠就改成 2、3、4。
// 1 = port I2C1; use 2, 3 or 4 for another port.
MBC_MiniR4_ToF2 tof(1);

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
  // 左邊、右邊、比較近的那邊，單位是公分，0~120。
  // Left, right and the smaller of the two in cm, 0..120.
  Serial.print("left=");
  Serial.print(tof.left());
  Serial.print(" right=");
  Serial.print(tof.right());
  Serial.print(" nearest=");
  Serial.print(tof.nearest());

  // 更細的毫米值，0~1200。感應器是舊韌體時沒有，所以先檢查。
  // Finer values in mm, 0..1200. Old sensor firmware does not have them, so check first.
  if (!tof.isOldFirmware()) {
    Serial.print("   left_mm=");
    Serial.print(tof.leftMm());
    Serial.print(" right_mm=");
    Serial.print(tof.rightMm());
  }
  Serial.println();
  delay(100);
}
```

## More questions

- **Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.
- **Can I connect several sensors?** Yes, one per port. The four I2C ports hold four sensors without changing any address.
- **Is yours the "Arduino edition" (Universal I2C edition)?** That one uses different code, see the [Arduino guide](/en/sensors/tof2/arduino/ide.md).
- **The program stops for about 1 second?** That happens when a sensor is plugged or unplugged while running. Switch the power off first.
- **Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.

## Downloads

- [Arduino library for the Mini R4 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

