<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/imu.json 產生（mblock），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /sensors/imu/mblock/mblock5.md -->
<p class="moved-note">這頁內容已整合到新的說明頁：<a href="/sensors/imu/mblock/mblock5.md">陀螺儀 IMU 九軸 › mBlock › mBlock 5</a></p>

# IMU 陀螺儀 × mBlock 5（MakeBlock 版）

[🔙 回到IMU 陀螺儀產品頁](/sensors/imu/index.md)

IMU 陀螺儀 MakeBlock 版接在 mBot、Ranger、Orion、MegaPi 的 RJ25 連接埠，用 **MBC Pro Sensors 擴展 v2** 的積木讀值。擴展安裝與各主板可用連接埠請看 [MakeBlock 積木擴展](/makeblock.md)。

<p class="chips"><span class="chip chip-spike off">SPIKE</span><a class="chip chip-ev3" href="/sensors/imu/index.md">EV3</a><a class="chip chip-arduino" href="/sensors/imu/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock current" href="/sensors/imu/mblock.md">mBlock</a><a class="chip chip-matrix" href="/sensors/imu/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/sensors/imu/microbit.md">micro:bit</a></p>

## 接線

<figure class="ref-fig"><img src="/images/figures/imu/wiring-mbot.svg" alt="IMU 陀螺儀 × mBot" loading="lazy"></figure>

感應器 → mBot 插座片 → 主板 RJ25 連接埠（S1 = 主機送、S2 = 主機收）。UART 38400 8N1。

## 讀值積木

| 積木 | 傳回 | 編號 | 說明 |
| :--- | :--- | :--- | :--- |
| IMU 陀螺儀 連接埠 ［埠］ 陀螺 3D 航向 | -32768~32767 ° | [`01`](/sensors/imu/reference.md#v01) | 四元數算出的航向，度，開機／歸零 = 0，連續累積可超過 360（int16 到 ±32767 繞回，約 91 圈） |
| IMU 陀螺儀 連接埠 ［埠］ 融合航向 | -32768~32767 ° | [`02`](/sensors/imu/reference.md#v02) | 陀螺 3D 加磁力計慢修正的航向，度，減去相對零點；可超過 360 |
| IMU 陀螺儀 連接埠 ［埠］ 陀螺 1D 航向 | -32768~32767 ° | [`03`](/sensors/imu/reference.md#v03) | 只繞轉向軸積分的航向，度，開機／歸零 = 0；可超過 360 |
| IMU 陀螺儀 連接埠 ［埠］ 磁力航向 | -32768~32767 ° | [`04`](/sensors/imu/reference.md#v04) | 磁力計傾斜補償航向，度，減去相對零點 |
| IMU 陀螺儀 連接埠 ［埠］ 轉向角速度 | -32768~32767 0.1 dps | [`05`](/sensors/imu/reference.md#v05) | 繞轉向軸（getYawAxis()）的角速度，0.1 度／秒，正負跟航向同向 |
| IMU 陀螺儀 連接埠 ［埠］ 俯仰角 | -90~+90 ° | [`06`](/sensors/imu/reference.md#v06) | 板子絲印 X 軸相對水平面的仰角：X 軸朝上 +90、朝下 −90、水平 0（用重力向量 atan2 算） |
| IMU 陀螺儀 連接埠 ［埠］ 俯仰角速度 | -32768~32767 0.1 dps | [`07`](/sensors/imu/reference.md#v07) | 繞板子絲印 X 軸的角速度，0.1 度／秒（右手定則，從 +X 端看逆時針為正）；注意這是 gyro X，不是 06 的微分 |
| IMU 陀螺儀 連接埠 ［埠］ 磁力信任度 | 0~255 | [`08`](/sensors/imu/reference.md#v08) | 融合演算法對磁力計的信任度 0~255（= 0~1 × 255） |
| IMU 陀螺儀 連接埠 ［埠］ 磁場干擾度 | 0~255 0.01° | [`09`](/sensors/imu/reference.md#v09) | 磁場干擾程度 0~255（度 × 100，上限 255） |
| IMU 陀螺儀 連接埠 ［埠］ 朝上的面 | 0~5 | [`0A`](/sensors/imu/reference.md#v0a) | 哪個軸朝上：0 +X、1 +Y、2 +Z、3 −X、4 −Y、5 −Z（實體軸） |
| IMU 陀螺儀 連接埠 ［埠］ 角速度 [軸] | -32768~32767 0.1 dps | [`10~12`](/sensors/imu/reference.md#v10) | 10 X、11 Y、12 Z 角速度，0.1 度／秒（實體軸，已套軸向號誌） |
| IMU 陀螺儀 連接埠 ［埠］ 加速度 [軸] | -32768~32767 mg | [`13~15`](/sensors/imu/reference.md#v13) | 13 X、14 Y、15 Z 加速度，mg（1000 = 1 g） |
| IMU 陀螺儀 連接埠 ［埠］ 磁力 [軸] | -32768~32767 mG | [`16~18`](/sensors/imu/reference.md#v16) | 16 X、17 Y、18 Z 磁場強度，mG（毫高斯） |

## 命令積木

| 積木 | 編號 | 說明 |
| :--- | :--- | :--- |
| IMU 陀螺儀 連接埠 ［埠］ 航向歸零 | [`E0`](/sensors/imu/reference.md#ce0) | 四個航向都歸零（zeroHeadings()）；EV3 另有原廠 WRITE 0x11 陀螺歸零 |
| IMU 陀螺儀 連接埠 ［埠］ 加速度計校準開始 | [`E1`](/sensors/imu/reference.md#ce1) | 開始加速度計校準（= v1 的 0x20=0x01）；期間 F3 b4 = 1；磁力計校準中 → 忽略（0B 狀態 3 拒絕）（執行中 F3 bit4 = 1） |
| IMU 陀螺儀 連接埠 ［埠］ 加速度計校準結束 | [`E2`](/sensors/imu/reference.md#ce2) | 結束加速度計校準並存 EEPROM（= v1 的 0x20=0x02）；通過後重新擷取安裝軸，擺正靜置後才航向歸零（不是馬上歸零）；沒在校準中 → 拒絕（0B 狀態 3）；驗證沒過 → 0B 狀態 2 失敗 |
| IMU 陀螺儀 連接埠 ［埠］ 磁力計校準開始 | [`E3`](/sensors/imu/reference.md#ce3) | 開始磁力計校準（= v1 的 0x20=0x03）；期間 F3 b5 = 1；磁力計故障時 → 忽略（0B 狀態 3）（執行中 F3 bit5 = 1） |
| IMU 陀螺儀 連接埠 ［埠］ 磁力計校準結束 | [`E4`](/sensors/imu/reference.md#ce4) | 結束磁力計校準並存 EEPROM（= v1 的 0x20=0x04）；成功後馬上航向歸零；沒在校準中 → 拒絕（0B 狀態 3）；驗證沒過 → 0B 狀態 2 失敗 |
| IMU 陀螺儀 連接埠 ［埠］ 更新全部數值 | `FD` | 一次讀整張值表進快取（FD 整包）；接下來 10 ms 內的讀值積木直接用快取，不再逐一詢問 |

## 狀態積木

擴展把 `F3` 各 bit 拆成布林積木：

| bit | 名稱 | 說明 |
| :--- | :--- | :--- |
| b0 | 就緒 (`ready`) | 恆 1 |
| b1 | 靜止 (`still`) | 1 = 感應器靜止中 |
| b2 | 已擷取安裝軸 (`axisCaptured`) | 1 = 已判定安裝方向（首次擷取後自動歸零一次） |
| b3 | 安裝過歪 (`mountTilted`) | 1 = 安裝角度偏離太多 |
| b4 | 加速度計校準中 (`accelCalibrating`) | E1 之後、E2 之前 = 1 |
| b5 | 磁力計校準中 (`magCalibrating`) | E3 之後、E4 之前 = 1 |
| b6 | 磁力融合已初始化 (`fusionInit`) | 1 = 融合航向可用 |
| b7 | 磁力自動校準已收斂 (`magAutoCalDone`) | 1 = 磁力計自動校準偏移已收斂 |

## 封包格式（給自己寫解碼器的人）

<figure class="ref-fig"><img src="/images/figures/common/packet-mblock.svg" alt="mBlock 3-byte packet" loading="lazy"></figure>

| 動作 | 格式 |
| :--- | :--- |
| 讀一個值 | 主機送 [編號] → 回 [值低][值高][編號^值低^值高] |
| 寫入命令 | 寫入命令 E0~EE：收齊參數後回 [00][00][編號] 再執行；20 ms 內沒收齊就丟棄 |
| 不認得的編號 | [00][80][編號^0x80]（= -32768） |
| 整包 FD | 送 `[FD]` → 回 `[AA][14][20 個 int16 小端][xor]`，xor = AA ^ N ^ 所有資料 byte；內容 = 本頁值表由小到大排（不含共用編號與命令）。擴展用它一次抓全部、10 ms 內的積木直接讀快取。 |
| 共用編號 | `F0` 裝置 ID、`F1` 協議版本、`F2` 韌體版本、`F3` 狀態旗標 |

<figure class="ref-fig"><img src="/images/figures/common/packet-fd.svg" alt="FD pack-all packet" loading="lazy"></figure>
