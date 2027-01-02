<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: Controller PS4/PS5 Bluetooth Gamepad Receiver for Robots | MBC-Pro Sensors -->
<!-- description: The Controller PS4/PS5 is a gamepad receiver that lets you drive a robot with a PS4 or PS5 gamepad. It only listens to the gamepad you pair, and resets to zero after 0.3 s without a signal. Gamepad not included. -->
# Controller PS4/PS5 Bluetooth Receiver

## Specifications

<!-- specs -->

## PS2 or PS4/PS5 receiver

| | PS2 receiver | PS4/PS5 receiver |
|---|---|---|
| Gamepad | PS2 2.4G wireless gamepad | PS4 and PS5 gamepads |
| Many teams at once | May interfere | Only listens to its own gamepad |
| Reconnects at power-on | No | Yes, pair once and it remembers |
| Stops when the signal drops | — | Within 0.3 s |
| Range | About 10 to 15 m | Stable across a venue, 100 m measured in the open |
| Analog triggers | No | Yes |

## In the box

- 1 Controller PS4/PS5 receiver, with the connector for the edition you choose
- 1 connection cable, 25 cm

The gamepad is not included. Use your own PS4 or PS5 gamepad. A case is not included.

## Editions and software

Each edition has its own connector and firmware. Order the one for your hub.

| Host | Software |
|---|---|
| SPIKE Prime and Robot Inventor (51515) | Official app, MBC blocks site and Pybricks, [beginner examples](/en/sensors/ps4/spike-examples.md) |
| SPIKE Essential | Not supported |
| EV3 | EV3-G, EV3 Classroom, Pybricks and clev3r, [beginner examples](/en/sensors/ps4/ev3-examples.md) |
| Arduino, ESP32 and Raspberry Pi | Universal I2C edition, address `0x42`. [Arduino examples](/en/sensors/ps4/arduino-examples.md) |
| micro:bit | Universal I2C edition, needs an external 5 V supply |
| MATRIX Mini R4 | Built-in color sensor blocks, [how it works](/en/matrix.md) |
| mBot and other Makeblock boards | mBlock 5, [blocks and wiring](/en/makeblock.md) |

<!-- ui: ask-note ps4 -->

## Wiring and pairing

1. Plug the SPIKE edition into any port from A to F, or the EV3 edition into port 1 to 4, and switch the hub on. Universal I2C edition: receiver TX to SCL (A5 on the UNO), RX to SDA (A4 on the UNO), VCC to 5V, GND to GND. [Wiring diagram and examples](/en/sensors/ps4/arduino-examples.md)
2. The first time, or to change gamepads, press the Reset button on the receiver. You have 30 seconds to pair
3. Within those 30 seconds, put the gamepad into pairing mode. On a PS4 gamepad hold SHARE and PS, on a PS5 gamepad hold Create and PS, until the light bar flashes quickly
4. The receiver remembers the first gamepad that connects and stops searching. From then on, just switch the gamepad on

At a competition, pair at your own table, so that no other gamepad is in pairing mode during those 30 seconds. If you paired the wrong one, press Reset and start again.

## Readings

**Stick values:** EV3 `0` to `99` (`50` = center); SPIKE (official app, Pybricks) `1` to `9` (`5` = center). **Pushing up or right increases the value**.

### EV3 Modes

| Mode | Content |
| :---: | :--- |
| 0 | D-pad state |
| 1 | D-pad, left stick X, shape buttons (▲ ● ✕ ■), left stick Y, shoulder buttons (L2 R2 L1 R1), right stick X, function buttons (SHARE L3 R3 OPTIONS), right stick Y |
| 2 | Left stick X, left stick Y, right stick X, right stick Y |

## Universal I2C registers

Address `0x42`. See the [MBC Universal I2C Protocol](/en/i2c-protocol.md) for shared rules and Arduino helpers.

New to coding? Start with the [Arduino Examples](/en/sensors/ps4/arduino-examples.md). You can copy and upload each one as it is, and every line has a comment.

> [!NOTE]
> The receiver has built-in level shifting and connects directly to 5 V boards like the Arduino UNO. **Wait 2 ms** after writing the register number before reading.

**How to read:** write `[ID]` → wait 2 ms → read 2×k bytes: k values starting at that ID (each value is an int16, low byte first, k ≤ 16). Unknown IDs return `-32768`. Values read in one go are from the same instant.

| ID | Value | Content |
| :---: | :--- | :--- |
| `0x01` | 16 buttons | All 16 buttons in one number (1 = pressed): b0 SHARE, b1 L3, b2 R3, b3 OPTIONS, b4 up, b5 right, b6 down, b7 left, b8 L2, b9 R2, b10 L1, b11 R1, b12 ▲, b13 ●, b14 ✕, b15 ■; 0 when not connected. Note: Read as int16, ■ alone is `-32768` (same as "no value"): cast to `uint16_t` before testing |
| `0x02` | D-pad | `0` to `15`: up 1, right 2, down 4, left 8 (added when pressed together) |
| `0x03` | Shape buttons | `0` to `15`: ▲ 1, ● 2, ✕ 4, ■ 8 |
| `0x04` | Shoulder buttons | `0` to `15`: L2 1, R2 2, L1 4, R1 8 |
| `0x05` | Function buttons | `0` to `15`: SHARE 1, L3 2, R3 4, OPTIONS 8 |
| `0x06` | Connected | 1 = gamepad connected with data in the last 300 ms, 0 = not (while disconnected, buttons, sticks and triggers read 0) |
| `0x07` | Battery | `0` to `100` |
| `0x08`, `0x09` | L2, R2 analog triggers | `0` to `255` (how far pressed) |
| `0x0A` | System buttons | b0 = PS button, b1 = Capture button (PS5: Mute) |
| `0x0B` | Gamepad type | 0 = none, 3 = PS4 gamepad, 4 = PS5 or other Bluetooth gamepad |
| `0x10` to `0x13` | Sticks LX, LY, RX, RY | `-100` to `+100`, 0 = center, **right / up positive**, dead zone applied |

| Command | Parameters | What it does |
| :---: | :--- | :--- |
| `E5` | [strength `0` to `255`] | Rumble for 200 ms; `0` = stop |
| `E6` | [R][G][B], `0` to `255` each | Light bar color, exactly 3 bytes; remembered while disconnected and applied on connect; default blue |

`F0` device ID: low byte `0x42`, high byte `2` (= PS4; the PS2 receiver reports `1`). For `F1`–`F5`, `F8` (change address) and `EF` (restart) see the [MBC Universal I2C Protocol](/en/i2c-protocol.md). How to read it from Arduino, and every value in detail: [Arduino IDE guide](/en/sensors/ps4/arduino/ide.md).

```cpp
// Uses mbcReadMany() / mbcWrite() from the MBC Universal I2C Protocol page (they wait 2 ms after the ID)
int16_t v[5];
if (mbcReadMany(0x42, 0x01, 5, v)) {   // 0x01 16 buttons, 0x02 D-pad, 0x03 shape, 0x04 shoulder, 0x05 function
  uint16_t btn = (uint16_t)v[0];
  bool cross = btn & (1 << 14);         // ✕ button (b14)
  bool up = v[1] & 1;                   // D-pad: up = 1
}
int16_t s[4];
mbcReadMany(0x42, 0x10, 4, s);          // sticks LX, LY, RX, RY: -100 ~ +100

uint8_t red[3] = {255, 0, 0};
mbcWrite(0x42, 0xE6, red, 3);           // light bar red (exactly 3 bytes)
```

## Example files

| Hub | Files |
| :--- | :--- |
| SPIKE App | [ps4_demo_spike_prime_v3.4.3.llsp3](/examples/ps4/spike/ps4_demo_spike_prime_v3.4.3.llsp3) |
| Robot Inventor | [ps4_demo_robot_inventor_v10.5.0.lms](/examples/ps4/spike/ps4_demo_robot_inventor_v10.5.0.lms) |
| SPIKE (Pybricks 4.1) | [Download all (.zip)](/examples/ps4/ps4_pybricks_spike_v4.x.zip) · [Library MBC_sensors.py](/examples/ps4/pybricks/MBC_sensors.py) · [Beginner examples](/en/sensors/ps4/spike-examples.md) |
| SPIKE (Pybricks 3.6.1, no longer updated) | Old files are under "Legacy (no longer updated)" on the [Downloads page](/en/downloads.md) |
| mBot etc. (MakeBlock) | [Block extension and controller example](/en/makeblock.md) |

## Shipping, payment and warranty

- **Shipping**: quoted for each order, [tell us your country](/en/where-to-buy.md)
- **Payment**: please email us, [contact page](/en/contact.md)
- **Warranty**: 6 months. If something breaks, see [support and repair](/en/support.md)
