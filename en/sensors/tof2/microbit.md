<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/tof2.json 產生（microbit），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/tof2/microbit/makecode.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/tof2/microbit/makecode.md">Ranger 2-Way › micro:bit › MakeCode</a></p>

# Laser Ranger 2-ch × micro:bit (MakeCode extension)

[🔙 Back to Laser Ranger 2-ch](/en/sensors/tof2/index.md)

The universal I2C edition of the Laser Ranger 2-ch works with BBC micro:bit V1 / V2 through the MakeCode extension **pxt-mbc-sensors v2** (which speaks [MBC I2C protocol v2](/en/i2c-protocol.md)). Installation and hardware notes (3.3 V, power): [micro:bit overview](/en/microbit.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/tof2/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/tof2/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/tof2/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/tof2/mblock.md">mBlock</a><a class="chip chip-matrix" href="/en/sensors/tof2/matrix.md">MATRIX</a><a class="chip chip-microbit current" href="/en/sensors/tof2/microbit.md">micro:bit</a></p>

> [!IMPORTANT]
> Extension v2 is not yet verified on hardware; block names follow the published release: <https://github.com/contactmbcrobot/pxt-mbc-sensors>

## Wiring

<figure class="ref-fig"><img src="/images/figures/tof2/wiring-microbit.svg" alt="Laser Ranger 2-ch × micro:bit" loading="lazy"></figure>

| Sensor | micro:bit |
| :--- | :--- |
| SDA（RX） | P20 |
| SCL（TX） | P19 |
| VCC | micro:bit 3V (external 5 V recommended on batteries) |
| GND | GND |

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| distance 2-ch [left] ([cm]) | 0~120 cm | [`01`](/en/sensors/tof2/reference.md#v01) | distance from the left sensor, 0~120 cm (left = sensor 0 seen from behind the robot); 120 = nothing in range / sensor failed |
| distance 2-ch [right] ([cm]) | 0~120 cm | [`02`](/en/sensors/tof2/reference.md#v02) | distance from the right sensor, 0~120 cm (right = sensor 1); 120 = nothing in range / sensor failed |
| distance 2-ch nearest (cm) | 0~120 cm | [`03`](/en/sensors/tof2/reference.md#v03) | the smaller of left and right, 0~120 cm |
| distance 2-ch [left] ([mm]) | 0~1200 mm | [`04`](/en/sensors/tof2/reference.md#v04) | left sensor distance 0~1200 mm; 1200 = nothing in range / sensor failed |
| distance 2-ch [right] ([mm]) | 0~1200 mm | [`05`](/en/sensors/tof2/reference.md#v05) | right sensor distance 0~1200 mm; 1200 = nothing in range / sensor failed |
| distance 2-ch average (mm) | 0~1200 mm | [`08`](/en/sensors/tof2/reference.md#v08) | (left mm + right mm) / 2, 0~1200; same number as EV3 mode 3 and the 3rd value of SPIKE mode 6 |

### More blocks (yes / no, events)

| Block | Related value |
| :--- | :--- |
| on distance 2-ch nearer than 10 cm | [`03`](/en/sensors/tof2/reference.md#v03) |

## Status

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | 1 once both sensors are initialised and snapshots are running |
| b1 | any sensor failed (`fault`) | 1 if any sensor failed to initialise, has an I2C error or no update for 200 ms (07 ≠ 0 or 06 ≠ 3) |

## JavaScript

```typescript
if (!(mbc.waitReady(0x29, 3000))) {
    basic.showIcon(IconNames.No)   // nothing answers: check wiring and power
}
basic.forever(function () {
    basic.showNumber(mbc.tof2Distance(MbcTofSide.Left, MbcDistUnit.Cm))   // left distance (cm)
    basic.pause(100)
})
```

## Notes

- When no sensor answers, value blocks return 0 and yes / no blocks return false.
