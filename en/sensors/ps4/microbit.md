<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/ps4.json 產生（microbit），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/ps4/microbit/makecode.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/ps4/microbit/makecode.md">Controller PS4/PS5 › micro:bit › MakeCode</a></p>

# Gamepad Receiver PS4/PS5 × micro:bit (MakeCode extension)

[🔙 Back to Gamepad Receiver PS4/PS5](/en/sensors/ps4/index.md)

The universal I2C edition of the Gamepad Receiver PS4/PS5 works with BBC micro:bit V1 / V2 through the MakeCode extension **pxt-mbc-sensors v2** (which speaks [MBC I2C protocol v2](/en/i2c-protocol.md)). Installation and hardware notes (3.3 V, power): [micro:bit overview](/en/microbit.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/ps4/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/ps4/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/ps4/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/ps4/mblock.md">mBlock</a><a class="chip chip-matrix" href="/en/sensors/ps4/matrix.md">MATRIX</a><a class="chip chip-microbit current" href="/en/sensors/ps4/microbit.md">micro:bit</a></p>

> [!IMPORTANT]
> Extension v2 is not yet verified on hardware; block names follow the published release: <https://github.com/contactmbcrobot/pxt-mbc-sensors>

## Wiring

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-microbit.svg" alt="Gamepad Receiver PS4/PS5 × micro:bit" loading="lazy"></figure>

| Sensor | micro:bit |
| :--- | :--- |
| SDA（RX） | P20 |
| SCL（TX） | P19 |
| VCC | **must use external 5 V** (share GND with the micro:bit) |
| GND | GND |

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| gamepad buttons bit mask | 0~65535 bit | [`01`](/en/sensors/ps4/reference.md#v01) | all buttons in one 16-bit word (PSX layout): bit0 SELECT(SHARE), 1 L3, 2 R3, 3 START(OPTIONS), 4 up, 5 right, 6 down, 7 left, 8 L2, 9 R2, 10 L1, 11 R1, 12 triangle, 13 circle, 14 cross, 15 square; 1 = pressed; 0 when not connected |
| gamepad [d-pad] buttons (0-15) | 0~15 bit | [`02`](/en/sensors/ps4/reference.md#v02) | up 1, right 2, down 4, left 8, added when pressed together (0~15) |
| gamepad [shapes] buttons (0-15) | 0~15 bit | [`03`](/en/sensors/ps4/reference.md#v03) | triangle 1, circle 2, cross 4, square 8, added when pressed together (0~15) |
| gamepad [shoulders] buttons (0-15) | 0~15 bit | [`04`](/en/sensors/ps4/reference.md#v04) | L2 1, R2 2, L1 4, R1 8, added when pressed together (0~15) |
| gamepad [functions] buttons (0-15) | 0~15 bit | [`05`](/en/sensors/ps4/reference.md#v05) | SELECT(SHARE) 1, L3 2, R3 4, START(OPTIONS) 8, added when pressed together (0~15) |
| gamepad is connected | 0~1 | [`06`](/en/sensors/ps4/reference.md#v06) | 1 = gamepad connected and data seen within 300 ms, 0 = not connected (buttons 0, sticks centred while disconnected) |
| gamepad battery percent | 0~100 % | [`07`](/en/sensors/ps4/reference.md#v07) | gamepad battery 0~100 (always 0 on the PS2 receiver) |
| gamepad trigger [L2] analog | 0~255 | [`08`](/en/sensors/ps4/reference.md#v08) | L2 trigger depth 0~255 (0 when not connected) |
| gamepad trigger [R2] analog | 0~255 | [`09`](/en/sensors/ps4/reference.md#v09) | R2 trigger depth 0~255 (0 when not connected) |
| gamepad type | 0~4 | [`0B`](/en/sensors/ps4/reference.md#v0b) | 0 none, 1 PS2 digital, 2 PS2 analog, 3 PS4, 4 PS5 (or other) |
| gamepad joystick [left X / left Y / right X / right Y] | -100~+100 | [`10~13`](/en/sensors/ps4/reference.md#v10) | 10 LX, 11 LY, 12 RX, 13 RY: −100 to +100, 0 = centre, right/up positive; 0 when not connected |

### More blocks (yes / no, events)

| Block | Related value |
| :--- | :--- |
| gamepad button [cross] is pressed | [`01`](/en/sensors/ps4/reference.md#v01) |
| on gamepad button [cross] [pressed] | [`01`](/en/sensors/ps4/reference.md#v01) |

## Command blocks

| Block | Id | Meaning |
| :--- | :--- | :--- |
| gamepad rumble strength 200 | [`E5`](/en/sensors/ps4/reference.md#ce5) | [strength 0~255], 0 = stop; 200 ms per call (ignored by PS2) |
| gamepad light bar colour #ff0000 | [`E6`](/en/sensors/ps4/reference.md#ce6) | [R][G][B] each 0~255, exactly 3 bytes; remembered until connected; default blue (0,0,255) (ignored by PS2) |

## Status

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | always 1 |
| b1 | gamepad connected (`connected`) | same as value 06 (linkActive) |

## JavaScript

```typescript
if (!(mbc.waitReady(0x42, 3000))) {
    basic.showIcon(IconNames.No)   // nothing answers: check wiring and power
}
basic.forever(function () {
    basic.showNumber(mbc.padButtons())   // 16 buttons
    basic.pause(100)
})
```

## Notes

- When no sensor answers, value blocks return 0 and yes / no blocks return false.
