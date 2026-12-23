<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/tof8.json 產生（microbit），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/tof8/microbit/makecode.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/tof8/microbit/makecode.md">Ranger 8-Way › micro:bit › MakeCode</a></p>

# Laser Ranger 8-ch × micro:bit (MakeCode extension)

[🔙 Back to Laser Ranger 8-ch](/en/sensors/tof8/index.md)

The universal I2C edition of the Laser Ranger 8-ch works with BBC micro:bit V1 / V2 through the MakeCode extension **pxt-mbc-sensors v2** (which speaks [MBC I2C protocol v2](/en/i2c-protocol.md)). Installation and hardware notes (3.3 V, power): [micro:bit overview](/en/microbit.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/tof8/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/tof8/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/tof8/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/tof8/mblock.md">mBlock</a><a class="chip chip-matrix" href="/en/sensors/tof8/matrix.md">MATRIX</a><a class="chip chip-microbit current" href="/en/sensors/tof8/microbit.md">micro:bit</a></p>

> [!IMPORTANT]
> Extension v2 is not yet verified on hardware; block names follow the published release: <https://github.com/contactmbcrobot/pxt-mbc-sensors>

## Wiring

<figure class="ref-fig"><img src="/images/figures/tof8/wiring-microbit.svg" alt="Laser Ranger 8-ch × micro:bit" loading="lazy"></figure>

| Sensor | micro:bit |
| :--- | :--- |
| SDA（RX） | P20 |
| SCL（TX） | P19 |
| VCC | **must use external 5 V** (share GND with the micro:bit) |
| GND | GND |

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| distance 8-ch nearest ([cm]) | 0~120 cm | [`01`](/en/sensors/tof8/reference.md#v01) | smallest of the 8 distances, 0~120 cm (a failed sensor counts as 120); 120 = nothing around |
| distance 8-ch nearest direction | -8~+8 | [`02`](/en/sensors/tof8/reference.md#v02) | direction of the nearest object: −7 (left) to +7 (right), 0 = straight ahead, negative = left; ±8 = nothing around (keeps the last side) |
| distance 8-ch most open (cm) | 0~120 cm | [`03`](/en/sensors/tof8/reference.md#v03) | largest of the 8 distances, 0~120 cm (a failed sensor always reads 120 and looks 'farthest') |
| distance 8-ch most open direction | -7~+7 | [`04`](/en/sensors/tof8/reference.md#v04) | direction of the most open side: −7 to +7, 0 = straight ahead, negative = left; 0 when all 8 read 120 |
| distance 8-ch front ([cm]) | 0~120 cm | [`05`](/en/sensors/tof8/reference.md#v05) | average of sensors 4 and 5 (both facing forward), 0~120 cm; EV3 mode 3 and SPIKE mode 6 carry the same thing in mm; 0x22 'C' is min(4, 5), not the average (see 10) |
| distance 8-ch nearest ([mm]) | 0~1200 mm | [`06`](/en/sensors/tof8/reference.md#v06) | smallest of the 8 mm readings, 0~1200 (failed sensor counts as 1200); 1200 = nothing around |
| distance 8-ch front ([mm]) | 0~1200 mm | [`09`](/en/sensors/tof8/reference.md#v09) | average of sensors 4 and 5 (the two facing forward), 0~1200 mm; 1200 = nothing ahead. cm version is 05 |
| distance 8-ch sensor [1~8] ([cm]) | 0~120 cm | [`10~17`](/en/sensors/tof8/reference.md#v10) | distance of each sensor 1~8, 0~120 cm (1 = far left, 4 and 5 = front, 8 = far right, 30° apart); 120 = nothing that way / sensor failed; ids 10~17 |
| distance 8-ch sensor [1~8] ([mm]) | 0~1200 mm | [`18~1F`](/en/sensors/tof8/reference.md#v18) | distance of each sensor 1~8, 0~1200 mm; 1200 = nothing that way / sensor failed; ids 18~1F |

### More blocks (yes / no, events)

| Block | Related value |
| :--- | :--- |
| on distance 8-ch nearer than 10 cm | [`01`](/en/sensors/tof8/reference.md#v01) |

## Status

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | 1 once all 8 sensors are initialised (~2~4 s after power-on) and snapshots are running |
| b1 | any sensor failed (`fault`) | 1 if any sensor failed to initialise, has an I2C error or no update for 200 ms (08 ≠ 0 or 07 ≠ 255) |

## JavaScript

```typescript
if (!(mbc.waitReady(0x29, 5000))) {
    basic.showIcon(IconNames.No)   // nothing answers: check wiring and power
}
basic.forever(function () {
    basic.showNumber(mbc.tof8Nearest(MbcDistUnit.Cm))   // nearest distance (cm)
    basic.pause(100)
})
```

## Notes

- When no sensor answers, value blocks return 0 and yes / no blocks return false.
