<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/tof2.json 產生（microbit），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /sensors/tof2/microbit/makecode.md -->
<p class="moved-note">這頁內容已整合到新的說明頁：<a href="/sensors/tof2/microbit/makecode.md">測距者 2 路 › micro:bit › MakeCode</a></p>

# 測距者 2 路 × micro:bit（MakeCode 擴充）

[🔙 回到測距者 2 路產品頁](/sensors/tof2/index.md)

測距者 2 路通用 I2C 版可以接 BBC micro:bit V1／V2，用 MakeCode 擴充 **pxt-mbc-sensors v2** 的積木讀值（內部走 [MBC I2C 協議 v2](/i2c-protocol.md)）。擴充安裝、硬體注意事項（3.3 V、供電）請看 [micro:bit 總覽](/microbit.md)。

<p class="chips"><a class="chip chip-spike" href="/sensors/tof2/index.md">SPIKE</a><a class="chip chip-ev3" href="/sensors/tof2/index.md">EV3</a><a class="chip chip-arduino" href="/sensors/tof2/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/sensors/tof2/mblock.md">mBlock</a><a class="chip chip-matrix" href="/sensors/tof2/matrix.md">MATRIX</a><a class="chip chip-microbit current" href="/sensors/tof2/microbit.md">micro:bit</a></p>

> [!IMPORTANT]
> 擴充 v2 尚未上機驗證；積木名稱以發布版為準： <https://github.com/contactmbcrobot/pxt-mbc-sensors>

## 接線

<figure class="ref-fig"><img src="/images/figures/tof2/wiring-microbit.svg" alt="測距者 2 路 × micro:bit" loading="lazy"></figure>

| 感應器 | micro:bit |
| :--- | :--- |
| SDA（RX） | P20 |
| SCL（TX） | P19 |
| VCC | micro:bit 3V（電池供電時建議外接 5 V） |
| GND | GND |

## 讀值積木

| 積木 | 傳回 | 編號 | 說明 |
| :--- | :--- | :--- | :--- |
| 測距者 2 路 ［左］ 距離（［公分］） | 0~120 cm | [`01`](/sensors/tof2/reference.md#v01) | 左邊那顆的距離 0~120 cm（站在車後往前看，左 = 第 0 顆），120 = 前面沒東西／那顆失效 |
| 測距者 2 路 ［右］ 距離（［公分］） | 0~120 cm | [`02`](/sensors/tof2/reference.md#v02) | 右邊那顆的距離 0~120 cm（右 = 第 1 顆），120 = 前面沒東西／那顆失效 |
| 測距者 2 路 較近距離（公分） | 0~120 cm | [`03`](/sensors/tof2/reference.md#v03) | 左右兩顆取較近的 0~120 cm |
| 測距者 2 路 ［左］ 距離（［公釐］） | 0~1200 mm | [`04`](/sensors/tof2/reference.md#v04) | 左邊那顆的距離 0~1200 mm，1200 = 前面沒東西／那顆失效 |
| 測距者 2 路 ［右］ 距離（［公釐］） | 0~1200 mm | [`05`](/sensors/tof2/reference.md#v05) | 右邊那顆的距離 0~1200 mm，1200 = 前面沒東西／那顆失效 |
| 測距者 2 路 平均距離（公釐） | 0~1200 mm | [`08`](/sensors/tof2/reference.md#v08) | (左 mm + 右 mm) / 2，0~1200；跟 EV3 模式 3、SPIKE 模式 6 第 3 個值一致 |

### 其他積木（是／否、事件）

| 積木 | 相關的值 |
| :--- | :--- |
| 當測距者 2 路 距離小於 10 公分 | [`03`](/sensors/tof2/reference.md#v03) |

## 狀態

| bit | 名稱 | 說明 |
| :--- | :--- | :--- |
| b0 | 就緒 (`ready`) | 2 顆都初始化完、快照開始更新後恆 1 |
| b1 | 任一顆失效 (`fault`) | 初始化失敗、I2C 讀失敗或 200 ms 沒更新，任一顆就是 1（= 07 ≠ 0 或 06 ≠ 3） |

## JavaScript 寫法

```typescript
if (!(mbc.waitReady(0x29, 3000))) {
    basic.showIcon(IconNames.No)   // 讀不到：檢查接線與電源
}
basic.forever(function () {
    basic.showNumber(mbc.tof2Distance(MbcTofSide.Left, MbcDistUnit.Cm))   // 左距離 cm
    basic.pause(100)
})
```

## 補充說明

- 感應器沒接好時，讀值積木回 0，是／否積木回「否」。
