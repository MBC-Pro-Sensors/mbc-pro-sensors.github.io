<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/cam_wro.json 產生（microbit），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/esp32cam/microbit/makecode.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/esp32cam/microbit/makecode.md">SharpShot Vision › micro:bit › MakeCode</a></p>

# Vision Sensor (WRO Edition, HUE12) × micro:bit (MakeCode extension)

[🔙 Back to Vision Sensor (WRO Edition, HUE12)](/en/sensors/esp32cam/index.md)

The universal I2C edition of the Vision Sensor (WRO Edition, HUE12) works with BBC micro:bit V1 / V2 through the MakeCode extension **pxt-mbc-sensors v2** (which speaks [MBC I2C protocol v2](/en/i2c-protocol.md)). Installation and hardware notes (3.3 V, power): [micro:bit overview](/en/microbit.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/esp32cam/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/esp32cam/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/esp32cam/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/esp32cam/mblock.md">mBlock</a><span class="chip chip-matrix off">MATRIX</span><a class="chip chip-microbit current" href="/en/sensors/esp32cam/microbit.md">micro:bit</a></p>

> [!IMPORTANT]
> Extension v2 is not yet verified on hardware; block names follow the published release: <https://github.com/contactmbcrobot/pxt-mbc-sensors>

## Wiring

<figure class="ref-fig"><img src="/images/figures/esp32cam/wiring-microbit.svg" alt="Vision Sensor (WRO Edition, HUE12) × micro:bit" loading="lazy"></figure>

| Sensor | micro:bit |
| :--- | :--- |
| SDA（RX） | P20 |
| SCL（TX） | P19 |
| VCC | **must use external 5 V** (share GND with the micro:bit) |
| GND | GND |

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| camera spot [1~12] colour code | 0~255 | [`10~1B`](/en/sensors/esp32cam/reference-wro.md#v10) | 10~1B = colour code of spots S1~S12: 0~239 colour (hue 0~255 scaled to 0~239), 240~245 white (saturation < 30, lower = larger), 246~250 black (value < 30, darker = larger), 255 = spot not enabled |
| camera spot [1~12] vividness | 0~255 | [`20~2B`](/en/sensors/esp32cam/reference-wro.md#v20) | 20~2B = vividness (saturation) of spots S1~S12, 0~255: black = 1, white/colour = actual saturation; 0 when the spot is not enabled |

### More blocks (yes / no, events)

| Block | Related value |
| :--- | :--- |
| camera spot [1~12] is [colour] | [`10~1B`](/en/sensors/esp32cam/reference-wro.md#v10) |

## Status

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | always 1; b1 = 0 (the WRO edition has no 'blob found') |

## JavaScript

```typescript
if (!(mbc.waitReady(0x4C, 3000))) {
    basic.showIcon(IconNames.No)   // nothing answers: check wiring and power
}
basic.forever(function () {
    basic.showNumber(mbc.camSpotColor(1))   // spot 1~12 colour code
    basic.pause(100)
})
```

## Notes

- When no sensor answers, value blocks return 0 and yes / no blocks return false.
