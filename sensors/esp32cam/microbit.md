<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/cam_school.json 產生（microbit），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /sensors/esp32cam/microbit/makecode.md -->
<p class="moved-note">這頁內容已整合到新的說明頁：<a href="/sensors/esp32cam/microbit/makecode.md">神攝手 ESP32CAM › micro:bit › MakeCode</a></p>

# 神攝手 學校版 × micro:bit（MakeCode 擴充）

[🔙 回到神攝手 學校版產品頁](/sensors/esp32cam/index.md)

神攝手 學校版通用 I2C 版可以接 BBC micro:bit V1／V2，用 MakeCode 擴充 **pxt-mbc-sensors v2** 的積木讀值（內部走 [MBC I2C 協議 v2](/i2c-protocol.md)）。擴充安裝、硬體注意事項（3.3 V、供電）請看 [micro:bit 總覽](/microbit.md)。

<p class="chips"><a class="chip chip-spike" href="/sensors/esp32cam/index.md">SPIKE</a><a class="chip chip-ev3" href="/sensors/esp32cam/index.md">EV3</a><a class="chip chip-arduino" href="/sensors/esp32cam/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/sensors/esp32cam/mblock.md">mBlock</a><span class="chip chip-matrix off">MATRIX</span><a class="chip chip-microbit current" href="/sensors/esp32cam/microbit.md">micro:bit</a></p>

> [!IMPORTANT]
> 擴充 v2 尚未上機驗證；積木名稱以發布版為準： <https://github.com/contactmbcrobot/pxt-mbc-sensors>

## 接線

<figure class="ref-fig"><img src="/images/figures/esp32cam/wiring-microbit.svg" alt="神攝手 學校版 × micro:bit" loading="lazy"></figure>

| 感應器 | micro:bit |
| :--- | :--- |
| SDA（RX） | P20 |
| SCL（TX） | P19 |
| VCC | **一定要外接 5 V**（GND 要和 micro:bit 共地） |
| GND | GND |

## 讀值積木

| 積木 | 傳回 | 編號 | 說明 |
| :--- | :--- | :--- | :--- |
| 神攝手 顏色 ［色相］ | -1~100 | [`01`](/sensors/esp32cam/reference.md#v01) | S1 取樣點色相 0~100（色相環 0~240 等比縮放）；−1 = 黑白灰（飽和度 < 10）；S1 沒設定 = 0 |
| 神攝手 顏色 ［飽和度］ | 0~100 | [`02`](/sensors/esp32cam/reference.md#v02) | S1 取樣點飽和度 0~100 |
| 神攝手 顏色 ［明度］ | 0~100 | [`03`](/sensors/esp32cam/reference.md#v03) | S1 取樣點明度 0~100 |
| 神攝手 動態 | 0~100 | [`04`](/sensors/esp32cam/reference.md#v04) | 全畫面動態量 0~100（畫面變化越多越大） |
| 神攝手 色塊 ［X］ | 0~100 | [`05`](/sensors/esp32cam/reference.md#v05) | 色塊中心 X 0~100，左 = 0；沒找到 = 0 |
| 神攝手 色塊 ［Y］ | 0~75 | [`06`](/sensors/esp32cam/reference.md#v06) | 色塊中心 Y 0~75，下 = 0、上 = 75；沒找到 = 0 |
| 神攝手 色塊 ［寬］ | 0~100 | [`07`](/sensors/esp32cam/reference.md#v07) | 色塊寬 W 0~100；0 = 沒找到 |
| 神攝手 色塊 ［高］ | 0~75 | [`08`](/sensors/esp32cam/reference.md#v08) | 色塊高 H 0~75；沒找到 = 0 |
| 神攝手 色塊 ［面積］ | 0~7500 | [`09`](/sensors/esp32cam/reference.md#v09) | W×H（0~7500）；沒找到 = 0 |
| 神攝手 有找到色塊？ | 0~1 | [`0A`](/sensors/esp32cam/reference.md#v0a) | 1 = 畫面裡有目標色的色塊（W > 0），0 = 沒有 |

### 其他積木（是／否、事件）

| 積木 | 相關的值 |
| :--- | :--- |
| 神攝手 顏色是黑白灰？ | [`01`](/sensors/esp32cam/reference.md#v01) |
| 當神攝手 色塊 ［找到］ | [`0A`](/sensors/esp32cam/reference.md#v0a) |

## 狀態

| bit | 名稱 | 說明 |
| :--- | :--- | :--- |
| b0 | 就緒 (`ready`) | 恆 1（相機進選單時值不更新，但仍 1） |
| b1 | 有找到色塊 (`found`) | = 值 0A |

## JavaScript 寫法

```typescript
if (!(mbc.waitReady(0x4C, 3000))) {
    basic.showIcon(IconNames.No)   // 讀不到：檢查接線與電源
}
basic.forever(function () {
    basic.showNumber(mbc.camColor(MbcCamColor.Hue))   // 色相
    basic.pause(100)
})
```

## 補充說明

- 感應器沒接好時，讀值積木回 0，是／否積木回「否」。
