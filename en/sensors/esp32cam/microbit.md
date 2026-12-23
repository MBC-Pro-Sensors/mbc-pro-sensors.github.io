<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/cam_school.json 產生（microbit），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/esp32cam/microbit/makecode.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/esp32cam/microbit/makecode.md">SharpShot Vision › micro:bit › MakeCode</a></p>

# Vision Sensor (School Edition) × micro:bit (MakeCode extension)

[🔙 Back to Vision Sensor (School Edition)](/en/sensors/esp32cam/index.md)

The universal I2C edition of the Vision Sensor (School Edition) works with BBC micro:bit V1 / V2 through the MakeCode extension **pxt-mbc-sensors v2** (which speaks [MBC I2C protocol v2](/en/i2c-protocol.md)). Installation and hardware notes (3.3 V, power): [micro:bit overview](/en/microbit.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/esp32cam/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/esp32cam/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/esp32cam/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/en/sensors/esp32cam/mblock.md">mBlock</a><span class="chip chip-matrix off">MATRIX</span><a class="chip chip-microbit current" href="/en/sensors/esp32cam/microbit.md">micro:bit</a></p>

> [!IMPORTANT]
> Extension v2 is not yet verified on hardware; block names follow the published release: <https://github.com/contactmbcrobot/pxt-mbc-sensors>

## Wiring

<figure class="ref-fig"><img src="/images/figures/esp32cam/wiring-microbit.svg" alt="Vision Sensor (School Edition) × micro:bit" loading="lazy"></figure>

| Sensor | micro:bit |
| :--- | :--- |
| SDA（RX） | P20 |
| SCL（TX） | P19 |
| VCC | **must use external 5 V** (share GND with the micro:bit) |
| GND | GND |

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| camera colour [hue] | -1~100 | [`01`](/en/sensors/esp32cam/reference.md#v01) | hue of sample point S1, 0~100 (hue ring 0~240 scaled); −1 = black/white/grey (saturation < 10); 0 when S1 is not set |
| camera colour [saturation] | 0~100 | [`02`](/en/sensors/esp32cam/reference.md#v02) | saturation of sample point S1, 0~100 |
| camera colour [brightness] | 0~100 | [`03`](/en/sensors/esp32cam/reference.md#v03) | brightness (HSV value) of sample point S1, 0~100 |
| camera motion | 0~100 | [`04`](/en/sensors/esp32cam/reference.md#v04) | whole-frame motion 0~100 (more change = larger) |
| camera blob [X] | 0~100 | [`05`](/en/sensors/esp32cam/reference.md#v05) | blob centre X 0~100, left = 0; 0 when not found |
| camera blob [Y] | 0~75 | [`06`](/en/sensors/esp32cam/reference.md#v06) | blob centre Y 0~75, bottom = 0, top = 75; 0 when not found |
| camera blob [width] | 0~100 | [`07`](/en/sensors/esp32cam/reference.md#v07) | blob width W 0~100; 0 = not found |
| camera blob [height] | 0~75 | [`08`](/en/sensors/esp32cam/reference.md#v08) | blob height H 0~75; 0 when not found |
| camera blob [area] | 0~7500 | [`09`](/en/sensors/esp32cam/reference.md#v09) | W×H (0~7500); 0 when not found |
| camera blob is found | 0~1 | [`0A`](/en/sensors/esp32cam/reference.md#v0a) | 1 = a blob of the target colour is in view (W > 0), 0 = none |

### More blocks (yes / no, events)

| Block | Related value |
| :--- | :--- |
| camera colour is black / white / grey | [`01`](/en/sensors/esp32cam/reference.md#v01) |
| on camera blob [found] | [`0A`](/en/sensors/esp32cam/reference.md#v0a) |

## Status

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | always 1 (values freeze while the camera menu is open) |
| b1 | blob found (`found`) | same as value 0A |

## JavaScript

```typescript
if (!(mbc.waitReady(0x4C, 3000))) {
    basic.showIcon(IconNames.No)   // nothing answers: check wiring and power
}
basic.forever(function () {
    basic.showNumber(mbc.camColor(MbcCamColor.Hue))   // hue
    basic.pause(100)
})
```

## Notes

- When no sensor answers, value blocks return 0 and yes / no blocks return false.
