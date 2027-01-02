<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: Controller 2.4G (PS2) Gamepad Receiver for Robots | MBC-Pro Sensors -->
<!-- description: The Controller 2.4G (PS2) is a gamepad receiver with a wireless gamepad in the box: two sticks and 16 buttons to drive a robot. Sold in Taiwan only. -->
# Controller 2.4G Receiver (PS2)

## Specifications

<!-- specs -->

## Before you buy: how many sets in one venue

2.4 GHz is a public band shared with Wi-Fi and microwave ovens. The more sets in one venue, the more likely they are to interfere.

| Where you use it | Our advice |
|---|---|
| Practice, home and small projects | Works very well |
| School clubs with up to 10 sets | Works well |
| 12 or more sets in one venue | Use the [PS4/PS5 receiver](/en/sensors/ps4/) instead. It only listens to its own gamepad |

## In the box

- 1 Controller 2.4G (PS2) receiver, with the connector for the edition you choose
- 1 wireless gamepad
- 1 connection cable, 25 cm

A case is not included.

## Editions and software

Each edition has its own connector and firmware. Order the one for your hub.

| Host | Software |
|---|---|
| SPIKE Prime and Robot Inventor (51515) | Official app, MBC blocks site and Pybricks, [beginner examples](/en/sensors/ps2/spike-examples.md) |
| SPIKE Essential | Not supported |
| EV3 | EV3-G, EV3 Classroom, Pybricks and clev3r, [beginner examples](/en/sensors/ps2/ev3-examples.md) |
| Arduino, ESP32 and Raspberry Pi | Universal I2C edition, address `0x42`. [Arduino examples](/en/sensors/ps2/arduino-examples.md) |
| micro:bit | Universal I2C edition |
| MATRIX Mini R4 | Built-in color sensor blocks, [how it works](/en/matrix.md) |
| mBot and other Makeblock boards | mBlock 5, [blocks and wiring](/en/makeblock.md) |

<!-- ui: ask-note ps2 -->

## Wiring and connecting

1. Plug the SPIKE edition into any port from A to F, or the EV3 edition into port 1 to 4
2. Universal I2C edition: receiver TX to SCL (A5 on the UNO), RX to SDA (A4 on the UNO), VCC to 5V, GND to GND. [Wiring diagram and examples](/en/sensors/ps2/arduino-examples.md)
3. Switch the gamepad on. When the indicator LED stays on, it is connected
4. Read the sensor value in your program to see which buttons are pressed

## Readings

**Stick values:** EV3 `0` to `99` (`50` = center); SPIKE (official app, Pybricks) `1` to `9` (`5` = center). **Pushing up or right increases the value**.

| EV3 mode | Content |
| :---: | :--- |
| 0 | D-pad state |
| 1 | D-pad, left stick X, shape buttons (▲ ● ✕ ■), left stick Y, shoulder buttons (L2 R2 L1 R1), right stick X, function buttons (SELECT L3 R3 START), right stick Y |
| 2 | Left stick X, left stick Y, right stick X, right stick Y |

## Universal I2C registers

Address `0x42`. Same register table as the [PS4/PS5 receiver](/en/sensors/ps4/index.md), so host code can be shared. Shared rules: [MBC Universal I2C Protocol](/en/i2c-protocol.md).

New to coding? Start with the [Arduino Examples](/en/sensors/ps2/arduino-examples.md). You can copy and upload each one as it is, and every line has a comment.

**How to read:** write `[ID]` → wait 2 ms → read 2×k bytes: k values starting at that ID (each value is an int16, low byte first, k ≤ 16). Unknown IDs return `-32768`. Values read in one go are from the same instant.

| ID | Value | Content |
| :---: | :--- | :--- |
| `0x01` | 16 buttons | All 16 buttons in one number (1 = pressed): b0 SELECT, b1 L3, b2 R3, b3 START, b4 up, b5 right, b6 down, b7 left, b8 L2, b9 R2, b10 L1, b11 R1, b12 ▲, b13 ●, b14 ✕, b15 ■; 0 when not connected. Note: Read as int16, ■ alone is `-32768` (same as "no value"): cast to `uint16_t` before testing |
| `0x02` | D-pad | `0` to `15`: up 1, right 2, down 4, left 8 (added when pressed together) |
| `0x03` | Shape buttons | `0` to `15`: ▲ 1, ● 2, ✕ 4, ■ 8 |
| `0x04` | Shoulder buttons | `0` to `15`: L2 1, R2 2, L1 4, R1 8 |
| `0x05` | Function buttons | `0` to `15`: SELECT 1, L3 2, R3 4, START 8 |
| `0x06` | Connected | 1 = gamepad connected, 0 = not (while disconnected all buttons and sticks read 0) |
| `0x07` | Battery | PS2 pads report no battery: always `0` |
| `0x08`, `0x09` | L2, R2 analog | `0` to `255` (pressure only on a DualShock 2 in analog mode; otherwise pressed = 255, released = 0) |
| `0x0A` | System buttons | PS2 pads have none: always `0` |
| `0x0B` | Gamepad type | 0 = none, 1 = digital mode, 2 = analog mode |
| `0x10` to `0x13` | Sticks LX, LY, RX, RY | `-100` to `+100`, 0 = center, right / up positive (within ±7 of center reads as center); the sticks only move when the pad's ANALOG light is on |

Commands `E5` (rumble) and `E6` (light bar) are acknowledged but ignored by the PS2 receiver (PS2 pads have no light bar, and rumble is turned off). `F0` device ID: low byte `0x42`, high byte `1` (= PS2). For `F1`–`F5`, `F8` (change address) and `EF` (restart) see the [MBC Universal I2C Protocol](/en/i2c-protocol.md). How to read it from Arduino, and every value in detail: [Arduino IDE guide](/en/sensors/ps2/arduino/ide.md).

## Example files (Taiwan only)

| Hub | Files |
| :--- | :--- |
| SPIKE (Pybricks 4.1) | [Download all (.zip)](/examples/ps2/ps2_pybricks_spike_v4.x.zip) · [Library MBC_sensors.py](/examples/ps2/pybricks/MBC_sensors.py) · [Beginner examples](/en/sensors/ps2/spike-examples.md) |
| SPIKE (Pybricks 3.6.1, no longer updated) | Old files are under "Legacy (no longer updated)" on the [Downloads page](/en/downloads.md) |
| EV3 / SPIKE App / Pybricks blocks | [Command guide (PDF)](/examples/ps2/PS2_Controller_Command_Guide_EN_Taiwan_only.pdf) |
| mBot etc. (MakeBlock) | [Block extension and controller example](/en/makeblock.md) |

## Shipping, payment and warranty

- **Availability**: sold in Taiwan only
- **Payment**: please email us, [contact page](/en/contact.md)
- **Warranty**: 6 months. If something breaks, see [support and repair](/en/support.md)
