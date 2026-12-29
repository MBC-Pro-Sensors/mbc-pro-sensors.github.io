<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（ps4 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: ps4/matrix/arduino -->
# Controller PS4/PS5 × MATRIX × Arduino library

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 84 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Status: in testing

## Which edition and how to connect

Get the **MATRIX edition** of the Controller PS4/PS5 and connect it to any of the ports **I2C1 to I2C4** of the Mini R4 with the stock MATRIX 4-pin cable.

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-matrix.svg" alt="Controller PS4/PS5 × MATRIX Mini R4" loading="lazy"></figure>

## Setup

<!-- setup: _build/guides/software/matrix-arduino.en.md + _build/guides/product/ps4/matrix-arduino.en.md {"product":"Controller PS4/PS5","edition":"MATRIX edition","port":"I2C1","lib":"","libUrl":"","addr":"0x42","cls":"MBC_MiniR4_PS4","obj":"pad","example":"PS4_Read"} -->

## Shortest program

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_PS4 pad(1);              // 1 = I2C1, or use 2, 3, 4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!pad.begin()) {            // wait until the sensor is found
    Serial.println(pad.errorText());
    delay(500);
  }
}

void loop() {
  if (!pad.update()) return;        // read new data; do not use the values if it fails
  if (pad.padConnected()) Serial.println(pad.leftY());   // left stick up / down, -100 .. +100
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

### Functions of the Controller PS4/PS5

While no gamepad is connected, no button is pressed and the sticks are 0. For a remote-controlled robot check `padConnected()` first and stop when it is false.

| Function | Range | Meaning |
| :--- | :--- | :--- |
| `padConnected()` | yes / no | Is a gamepad connected to the receiver |
| `leftX()` `leftY()` `rightX()` `rightY()` | -100 ~ +100 | Left and right stick; right and up = positive |
| `up()` `down()` `left()` `right()` | yes / no | D-pad, `true` while pressed |
| `triangle()` `circle()` `cross()` `square()` | yes / no | ▲ ● ✕ ■ |
| `l1()` `l2()` `l3()` `r1()` `r2()` `r3()` | yes / no | Shoulder buttons; L3 and R3 are the sticks pressed down |
| `select()` `start()` | yes / no | SHARE = `select()`, OPTIONS = `start()` |
| `battery()` | 0 ~ 100 % | Gamepad battery |
| `pairing()` `paired()` | yes / no | Waiting to pair, a gamepad is stored |
| `leftXRaw()` `leftYRaw()` `rightXRaw()` `rightYRaw()` | 0 ~ 99 | Raw stick values, 50 = centre |
| `buttons()` | 0 ~ 65535 | All 16 buttons as one number |
| `pressed(MBC_PAD_UP)` | yes / no | Ask for one button |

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

- If `errorText()` says `sensor firmware is too old`, the receiver has earlier firmware that this library cannot use. Please contact us.

## Examples

Once the library is installed, open these from File → Examples → MBC_MiniR4_Sensors in the Arduino IDE and upload.

### Read buttons and sticks <small>PS4_Read</small>

Shows which buttons are pressed and where the sticks are in the Serial Monitor.

```cpp
/*
 * PS4_Read
 * 掌控者 PS4：讀手把的按鍵和搖桿。
 * PS4 gamepad receiver: read the buttons and sticks.
 *
 * 做什麼：每 0.05 秒讀一次接收器，把搖桿的位置、手把電量和按著的鍵印到電腦上
 * 需要：MATRIX Mini R4、掌控者 PS4 接收器（MATRIX 版）、PS4 手把、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：接收器接 Mini R4 的 I2C1 埠
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200，
 *   推搖桿、按按鍵，看數字和文字怎麼變
 *
 * What it does: reads the receiver every 0.05 seconds and prints the stick positions, the battery level and the pressed
 *   buttons to the PC
 * You need: a MATRIX Mini R4, a PS4 gamepad receiver (MATRIX edition), a PS4 gamepad,
 *   the original MatrixMiniR4 library and this library
 * Wiring: receiver on port I2C1 of the Mini R4
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * See the result: after uploading, open the Serial Monitor at 115200 baud,
 *   then move the sticks and press buttons and watch the output
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1；接別的埠就改成 2、3、4。
// 1 = port I2C1; use 2, 3 or 4 for another port.
MBC_MiniR4_PS4 pad(1);

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 找不到接收器就印出原因，每 0.5 秒再試一次。
  // If the receiver is not found, print the reason and try again every 0.5 seconds.
  while (!pad.begin()) {
    Serial.print("Receiver: ");
    Serial.println(pad.errorText());
    delay(500);
  }
}

void loop() {
  // 讀不到接收器：印出原因並重來。用在機器人上時，這裡要停車。
  // The receiver cannot be read: print the reason and start over. On a robot, stop the motors here.
  if (!pad.update()) {
    Serial.println(pad.errorText());
    delay(200);
    return;
  }
  // 接收器正常，但手把沒連上。用在機器人上時，這裡也要停車。
  // The receiver works, but the gamepad is not linked. On a robot, stop the motors here too.
  if (!pad.padConnected()) {
    Serial.println("Gamepad not connected");
    delay(200);
    return;
  }

  // 左右搖桿，-100~+100，放開 = 0；往右、往上 = 正。
  // Both sticks, -100..+100, released = 0; right and up = positive.
  Serial.print("LX=");
  Serial.print(pad.leftX());
  Serial.print(" LY=");
  Serial.print(pad.leftY());
  Serial.print(" RX=");
  Serial.print(pad.rightX());
  Serial.print(" RY=");
  Serial.print(pad.rightY());
  // 手把電量，0~100 %。
  // Battery level of the gamepad, 0..100 %.
  Serial.print(" battery=");
  Serial.print(pad.battery());
  // 印出現在按著的每一個鍵：方向鍵、形狀鍵、肩鍵、搖桿往下按、功能鍵。
  // Print every button that is pressed now: direction, shape, shoulder, stick-press and function buttons.
  if (pad.up()) Serial.print(" UP");
  if (pad.down()) Serial.print(" DOWN");
  if (pad.left()) Serial.print(" LEFT");
  if (pad.right()) Serial.print(" RIGHT");
  if (pad.triangle()) Serial.print(" TRIANGLE");
  if (pad.circle()) Serial.print(" CIRCLE");
  if (pad.cross()) Serial.print(" CROSS");
  if (pad.square()) Serial.print(" SQUARE");
  if (pad.l1()) Serial.print(" L1");
  if (pad.r1()) Serial.print(" R1");
  if (pad.l2()) Serial.print(" L2");
  if (pad.r2()) Serial.print(" R2");
  if (pad.l3()) Serial.print(" L3");
  if (pad.r3()) Serial.print(" R3");
  if (pad.select()) Serial.print(" SELECT");
  if (pad.start()) Serial.print(" START");
  Serial.println();
  delay(50);
}
```

## More questions

- **Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.
- **Can I connect several sensors?** Yes, one per port. The four I2C ports hold four sensors without changing any address.
- **Is yours the "Arduino edition" (Universal I2C edition)?** That one uses different code, see the [Arduino guide](/en/sensors/ps4/arduino/ide.md).
- **The program stops for about 1 second?** That happens when a sensor is plugged or unplugged while running. Switch the power off first.
- **Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.

## Downloads

- [Arduino library for the Mini R4 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

