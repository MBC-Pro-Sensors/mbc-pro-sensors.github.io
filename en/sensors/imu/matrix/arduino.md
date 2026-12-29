<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（imu × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: imu/matrix/arduino -->
# IMU 9-Axis Gyro × MATRIX × Arduino library

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Test status: the data format of every sensor was checked and everything compiles. The library has not been tested with every sensor on a real Mini R4 yet, and the line-following examples have not been run on a robot. If something goes wrong, please [tell us](/en/contact.md).

## Which edition and how to connect

Get the **MATRIX edition** of the IMU 9-Axis Gyro and connect it to any of the ports **I2C1 to I2C4** of the Mini R4 with the stock MATRIX 4-pin cable.

<figure class="ref-fig"><img src="/images/figures/imu/wiring-matrix.svg" alt="IMU 9-Axis Gyro × MATRIX Mini R4" loading="lazy"></figure>

## Setup

<!-- setup: _build/guides/software/matrix-arduino.en.md + _build/guides/product/imu/matrix-arduino.en.md {"product":"IMU 9-Axis Gyro","edition":"MATRIX edition","port":"I2C1","lib":"","libUrl":"","addr":"0x6A","cls":"MBC_MiniR4_IMU","obj":"imu","example":"IMU_Read"} -->

## Shortest program

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_IMU imu(1);              // 1 = I2C1, or use 2, 3, 4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!imu.begin()) {            // wait until the sensor is found
    Serial.println(imu.errorText());
    delay(500);
  }
}

void loop() {
  if (!imu.update()) return;        // read new data; do not use the values if it fails
  Serial.println(imu.heading());   // degrees, clockwise = positive
}
```

1. Call `begin()` after `MiniR4.begin()`.
2. Call `update()` every time you want new values.
3. The same sketch can use the `MiniR4` motors, buttons and screen.

## When reading fails

When `begin()` or `update()` returns `false`, no data arrived. Number functions then return `MBC_MINIR4_NO_DATA` (-32768), decimals return `NAN` and yes / no functions return `false`. You never get old data. **Stop the robot in that case.**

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

### Functions of the IMU 9-Axis Gyro

Headings are in degrees, clockwise seen from above = positive, and keep counting (two turns = 720). Keep the sensor still at power-on. `begin()` resets the headings.

| Function | Range | Meaning |
| :--- | :--- | :--- |
| `heading()` | -32767 ~ +32767 deg | 1D gyro heading, best for a robot on a flat field |
| `heading3D()` | -32767 ~ +32767 deg | 3D gyro heading, for a robot that tilts |
| `headingFused()` | -32767 ~ +32767 deg | 3D heading slowly corrected by the compass |
| `headingMagnetic()` | -32767 ~ +32767 deg | Compass only; motors and iron disturb it |
| `yawRate()` | deg/s, one decimal | Turning speed, clockwise = positive |
| `pitch()` | -90 ~ +90 deg | Pitch, X arrow on the sensor pointing up = positive |
| `pitchRate()` | deg/s, one decimal | Pitch speed |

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

- The four headings and the reset work normally.
- `yawRate()`, `pitch()` and `pitchRate()` stay 0; the program cannot tell.

## Commands

Start counting the heading from 0 again. `begin()` does this once by itself.

### Reset the heading <small>resetHeading()</small>

Sets all four headings to 0. Keep the sensor still.

```cpp
if (MiniR4.BTN_UP.getState()) {
  imu.resetHeading();               // press UP on the Mini R4 to reset
}
```

## Examples

Once the library is installed, open these from File → Examples → MBC_MiniR4_Sensors in the Arduino IDE and upload.

### Read heading, turning speed and pitch <small>IMU_Read</small>

Turn the sensor and watch the numbers in the Serial Monitor; press UP to reset.

```cpp
/*
 * IMU_Read - 陀螺儀：讀航向、轉動速度、俯仰角 / gyro sensor: heading, turning speed, pitch
 *
 * 接線 Wiring : 感應器（MATRIX 版）接 Mini R4 的 I2C1 / plug the sensor (MATRIX edition) into port I2C1
 * 板子 Board  : Arduino UNO R4 WiFi      看結果 See : Serial Monitor 115200
 * 操作 Use    : 開機時不要動；按 UP 把航向歸零 / keep still at power-on; press UP to reset the heading
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_IMU imu(1);              // 1 = I2C1

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!imu.begin()) {            // begin() 會把航向歸零 / begin() resets the heading
    Serial.print("IMU: ");
    Serial.println(imu.errorText());
    delay(500);
  }
}

void loop() {
  if (MiniR4.BTN_UP.getState()) imu.resetHeading();

  if (!imu.update()) {              // 失敗就不要用下面的數值 / do not use the values if it fails
    Serial.println(imu.errorText());
    delay(200);
    return;
  }
  Serial.print("heading=");         // 度 degrees，順時針 = 正 clockwise = positive
  Serial.print(imu.heading());
  Serial.print(" 3D=");
  Serial.print(imu.heading3D());
  Serial.print(" fused=");
  Serial.print(imu.headingFused());
  Serial.print(" compass=");
  Serial.print(imu.headingMagnetic());
  Serial.print("  yaw_rate=");      // 度/秒 deg/s
  Serial.print(imu.yawRate(), 1);
  Serial.print(" pitch=");          // 度 degrees
  Serial.print(imu.pitch());
  Serial.print(" pitch_rate=");     // 度/秒 deg/s
  Serial.println(imu.pitchRate(), 1);
  delay(100);
}
```

## More questions

- **Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.
- **Can I connect several sensors?** Yes, one per port. The four I2C ports hold four sensors without changing any address.
- **Is yours the "Arduino edition" (Universal I2C edition)?** That one uses different code, see the [Arduino guide](/en/sensors/imu/arduino/ide.md).
- **The program stops for about 1 second?** That happens when a sensor is plugged or unplugged while running. Switch the power off first.
- **Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.

## Downloads

- [Arduino library for the Mini R4 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

