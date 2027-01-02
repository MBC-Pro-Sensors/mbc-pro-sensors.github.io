<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 產生，請勿手改 -->
# 指令參考索引：產品 × 平台

<!-- ui: entry val -->

點產品，看它有哪些值、哪個主機讀得到；點主機，直接到那一組的讀值和寫法。

| 產品 | I2C | SPIKE | EV3 | Arduino I2C | mBlock | MATRIX | micro:bit |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| [循行者 8 路 (Line8)](/sensors/line8/reference.md) | `0x16` | [SPIKE](/sensors/line8/spike/index.md#val) | [EV3](/sensors/line8/ev3/index.md#val) | [Arduino I2C](/sensors/line8/arduino/index.md#val) | [mBlock](/sensors/line8/mblock/index.md#val) | [MATRIX](/sensors/line8/matrix/index.md#val) | [micro:bit](/sensors/line8/microbit/index.md#val) |
| [循行者 16 路 (Line16)](/sensors/line16/reference.md) | `0x16` | [SPIKE](/sensors/line16/spike/index.md#val) | [EV3](/sensors/line16/ev3/index.md#val) | [Arduino I2C](/sensors/line16/arduino/index.md#val) | [mBlock](/sensors/line16/mblock/index.md#val) | [MATRIX](/sensors/line16/matrix/index.md#val) | [micro:bit](/sensors/line16/microbit/index.md#val) |
| [測距者 2 路 (TOF2)](/sensors/tof2/reference.md) | `0x29` | [SPIKE](/sensors/tof2/spike/index.md#val) | [EV3](/sensors/tof2/ev3/index.md#val) | [Arduino I2C](/sensors/tof2/arduino/index.md#val) | [mBlock](/sensors/tof2/mblock/index.md#val) | [MATRIX](/sensors/tof2/matrix/index.md#val) | [micro:bit](/sensors/tof2/microbit/index.md#val) |
| [測距者 8 路 (TOF8)](/sensors/tof8/reference.md) | `0x29` | [SPIKE](/sensors/tof8/spike/index.md#val) | [EV3](/sensors/tof8/ev3/index.md#val) | [Arduino I2C](/sensors/tof8/arduino/index.md#val) | [mBlock](/sensors/tof8/mblock/index.md#val) | [MATRIX](/sensors/tof8/matrix/index.md#val) | [micro:bit](/sensors/tof8/microbit/index.md#val) |
| [掌控者 PS2 (PS2)](/sensors/ps2/reference.md) | `0x42` | [SPIKE](/sensors/ps2/spike/index.md#val) | [EV3](/sensors/ps2/ev3/index.md#val) | [Arduino I2C](/sensors/ps2/arduino/index.md#val) | [mBlock](/sensors/ps2/mblock/index.md#val) | [MATRIX](/sensors/ps2/matrix/index.md#val) | [micro:bit](/sensors/ps2/microbit/index.md#val) |
| [掌控者 PS4/PS5](/sensors/ps4/reference.md) | `0x42` | [SPIKE](/sensors/ps4/spike/index.md#val) | [EV3](/sensors/ps4/ev3/index.md#val) | [Arduino I2C](/sensors/ps4/arduino/index.md#val) | [mBlock](/sensors/ps4/mblock/index.md#val) | [MATRIX](/sensors/ps4/matrix/index.md#val) | [micro:bit](/sensors/ps4/microbit/index.md#val) |
| [神攝手](/sensors/unicam/reference.md) | — | [SPIKE](/sensors/unicam/spike/index.md#val) | [EV3](/sensors/unicam/ev3/index.md#val) | [Arduino I2C](/sensors/unicam/arduino/index.md#val) | [mBlock](/sensors/unicam/mblock/index.md#val) | [MATRIX](/sensors/unicam/matrix/index.md#val) | [micro:bit](/sensors/unicam/microbit/index.md#val) |
| [MBC EXP6 六路馬達擴充器（適用 SPIKE™）](/sensors/exp6/index.md) | — | [SPIKE](/sensors/exp6/spike/index.md#val) | — | — | — | — | — |
| [陀螺儀 IMU 九軸](/sensors/imu/reference.md) | `0x6A` | — | [EV3](/sensors/imu/ev3/index.md#val) | [Arduino I2C](/sensors/imu/arduino/index.md#val) | [mBlock](/sensors/imu/mblock/index.md#val) | [MATRIX](/sensors/imu/matrix/index.md#val) | [micro:bit](/sensors/imu/microbit/index.md#val) |
| [MBC Servo4 舵機擴充器（適用 SPIKE™）](/sensors/servo6/index.md) | — | [SPIKE](/sensors/servo6/spike-pybricks.md) | — | — | — | — | — |
| [遠距離顏色感應器 OV3660](/sensors/ov3660/index.md) | — | — | — | — | — | — | — |

## 共用規則

- [通用 I2C 協議 v2](/i2c-protocol.md)
- [mBlock 擴展](/makeblock.md)
- [協定純文字版（給 AI）](/llms-protocol.txt)

## 已產生指令參考的產品

- [IMU 陀螺儀](/sensors/imu/reference.md)：14 個值、12 個命令
- [循行者 16 路](/sensors/line16/reference.md)：9 個值、7 個命令
- [循行者 8 路](/sensors/line8/reference.md)：9 個值、7 個命令
- [掌控者 PS2](/sensors/ps2/reference.md)：12 個值、2 個命令
- [掌控者 PS4／PS5 接收器](/sensors/ps4/reference.md)：12 個值、2 個命令
- [測距者 2 路](/sensors/tof2/reference.md)：8 個值、0 個命令
- [測距者 8 路](/sensors/tof8/reference.md)：11 個值、0 個命令
