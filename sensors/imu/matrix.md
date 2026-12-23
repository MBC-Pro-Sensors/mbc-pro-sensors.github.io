<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/imu.json 產生（matrix），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /sensors/imu/matrix/matrixblock.md -->
<p class="moved-note">這頁內容已整合到新的說明頁：<a href="/sensors/imu/matrix/matrixblock.md">陀螺儀 IMU 九軸 › MATRIX › MATRIXblock 原廠積木</a></p>

# IMU 陀螺儀 × MATRIX Mini R4

[🔙 回到IMU 陀螺儀產品頁](/sensors/imu/index.md)

IMU 陀螺儀 MATRIX 版接在 Mini R4 的 I2C 孔，位址 `0x22`，用 **原廠顏色感應器積木** 讀：不用換函式庫，R~K 七個 0~255 的數。

<p class="chips"><span class="chip chip-spike off">SPIKE</span><a class="chip chip-ev3" href="/sensors/imu/index.md">EV3</a><a class="chip chip-arduino" href="/sensors/imu/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock" href="/sensors/imu/mblock.md">mBlock</a><a class="chip chip-matrix current" href="/sensors/imu/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/sensors/imu/microbit.md">micro:bit</a></p>

## 接線

<figure class="ref-fig"><img src="/images/figures/imu/wiring-matrix.svg" alt="IMU 陀螺儀 × MATRIX Mini R4" loading="lazy"></figure>

用 MATRIX 原廠 4 pin 感應器線接 I2C1 或 I2C2，積木裡選對應的孔。

## A. 原廠積木（0x22）

積木「顏色感應器 → R／G／B／C／M／Y／K」各讀 1 個 0~255 的數。⚠️ 不要用原廠的 H／S／V、顏色辨識積木（那是主機拿 R、G、B 自己算的，對本產品沒有意義）；灰階、顏色編號積木已被 MATRIX 拿掉。

| 積木 | 內容 | 解法 |
| :--- | :--- | :--- |
| R | [陀螺 3D 航向](/sensors/imu/reference.md#v01) 第 1~2 路 | R = (航向+32768) 低 byte、G = 高 byte（R4 版：低在前）；主機 hi×256+lo−32768 |
| G | [陀螺 3D 航向](/sensors/imu/reference.md#v01) 第 3~4 路 | R = (航向+32768) 低 byte、G = 高 byte（R4 版：低在前）；主機 hi×256+lo−32768 |
| B | [融合航向](/sensors/imu/reference.md#v02) 第 1~2 路 | B = 低 byte、C = 高 byte |
| C | [融合航向](/sensors/imu/reference.md#v02) 第 3~4 路 | B = 低 byte、C = 高 byte |
| M | [陀螺 1D 航向](/sensors/imu/reference.md#v03) 第 1~2 路 | M = 低 byte、Y = 高 byte；K（10）= 0 |
| Y | [陀螺 1D 航向](/sensors/imu/reference.md#v03) 第 3~4 路 | M = 低 byte、Y = 高 byte；K（10）= 0 |

```cpp
// MATRIXblock → Arduino：原廠函式庫
int r = MiniR4.I2C1.MXColor.getColor(R);   // 陀螺 3D 航向 第 1~2 路
```
