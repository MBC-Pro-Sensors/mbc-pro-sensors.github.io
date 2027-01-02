<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: 掌控者 PS2 手把接收器（2.4G 無線，附手把） | MBC-Pro Sensors -->
<!-- description: 掌控者 PS2 是 2.4G 手把接收器，附一支無線手把，雙搖桿加 16 個按鍵，用來遙控機器人。只在台灣販售。 -->
# 掌控者 2.4G 遙控接收器 (PS2)

## 規格

<!-- specs -->

## 購買前先看：同場地用幾套

2.4 GHz 是公共頻段，跟 Wi-Fi、微波爐共用。同一個場地的套數越多，越容易互相干擾。

| 在哪裡用 | 建議 |
|---|---|
| 個人練習、家裡、小專題 | 很適合 |
| 學校社團，10 套以內 | 適合 |
| 同一個場地 12 套以上 | 改用[掌控者 PS4／PS5](/sensors/ps4/)，只認自己的手把 |

## 盒子裡有什麼

- 掌控者 PS2 接收器 1 個，接頭照您選的主機版本
- 無線手把 1 支
- 25 公分連接線 1 條

外殼不附。

## 版本和支援的軟體

每個版本的接頭和韌體都不同，請照你的主機買。

| 主機 | 支援的軟體 |
|---|---|
| SPIKE Prime、Robot Inventor（51515） | 官方 App、MBC 積木網站、Pybricks，[各 5 個新手範例](/sensors/ps2/spike-examples.md) |
| SPIKE Essential | 不支援 |
| EV3 | EV3-G、EV3 Classroom、Pybricks、clev3r，[新手範例](/sensors/ps2/ev3-examples.md) |
| Arduino、ESP32、樹莓派 | 通用 I2C 版，位址 `0x42`。[Arduino 範例](/sensors/ps2/arduino-examples.md) |
| micro:bit | 通用 I2C 版 |
| MATRIX Mini R4 | 內建的顏色感應器積木，[說明](/matrix.md) |
| mBot 等 Makeblock 主板 | mBlock 5，[積木與接法](/makeblock.md) |

<!-- ui: ask-note ps2 -->

## 接線和連線

1. SPIKE 版插 A～F 任一孔，EV3 版插 1～4 號孔
2. 通用 I2C 版：接收器 TX 接 SCL（UNO 的 A5）、RX 接 SDA（UNO 的 A4）、VCC 接 5V、GND 接 GND。[接線圖和範例](/sensors/ps2/arduino-examples.md)
3. 打開手把電源，等指示燈穩定亮著，就是連上了
4. 在程式裡讀感應器的數值，就知道按了哪些鍵

## 讀得到哪些數值

**搖桿數值：** EV3 為 `0`～`99`（`50` = 中心）；SPIKE（官方 App、Pybricks）為 `1`～`9`（`5` = 中心）。**往上推、往右推數值變大**。

| EV3 模式 | 內容 |
| :---: | :--- |
| 0 | 方向鍵狀態 |
| 1 | 方向鍵、左搖桿 X、形狀鍵（▲ ● ✕ ■）、左搖桿 Y、肩鍵（L2 R2 L1 R1）、右搖桿 X、功能鍵（SELECT L3 R3 START）、右搖桿 Y |
| 2 | 左搖桿 X、左搖桿 Y、右搖桿 X、右搖桿 Y |

## 通用 I2C 暫存器

位址 `0x42`。與 [PS4/PS5 接收器](/sensors/ps4/index.md) 使用同一張暫存器表，主機程式可以共用。共通規則請看 [MBC 通用 I2C 協議](/i2c-protocol.md)。

不會寫程式就看 [Arduino 範例](/sensors/ps2/arduino-examples.md)，每個都能直接複製上傳，每一行都有中文說明。

**讀法：** 寫 `[編號]` → 等 2 ms → 讀 2×k byte，就是從這個編號起連續 k 個值（每個值 int16、低位元組在前，k ≤ 16）；沒有的編號回 `-32768`。一次讀多個值保證是同一瞬間。

| 編號 | 值 | 內容 |
| :---: | :--- | :--- |
| `0x01` | 十六鍵 | 16 個鍵合成一個數（1 = 按下）：b0 SELECT、b1 L3、b2 R3、b3 START、b4 上、b5 右、b6 下、b7 左、b8 L2、b9 R2、b10 L1、b11 R1、b12 ▲、b13 ●、b14 ✕、b15 ■；沒連線 = 0。注意：當成 int16 讀時只按 ■ = `-32768`（跟「空號」一樣），請轉成 `uint16_t` 再判斷 |
| `0x02` | 方向鍵 | `0`～`15`：上 1、右 2、下 4、左 8（同時按相加） |
| `0x03` | 形狀鍵 | `0`～`15`：▲ 1、● 2、✕ 4、■ 8 |
| `0x04` | 肩鍵 | `0`～`15`：L2 1、R2 2、L1 4、R1 8 |
| `0x05` | 功能鍵 | `0`～`15`：SELECT 1、L3 2、R3 4、START 8 |
| `0x06` | 已連線 | 1 = 手把已連線、0 = 沒有（沒連線時按鍵全是 0、搖桿 0） |
| `0x07` | 電量 | PS2 手把沒有電量，恆 `0` |
| `0x08`、`0x09` | L2、R2 類比 | `0`～`255`（DualShock 2 類比模式才有壓力值；沒有壓力值時按下 = 255、放開 = 0） |
| `0x0A` | 系統鍵 | PS2 手把沒有，恆 `0` |
| `0x0B` | 手把類型 | 0 = 沒有手把、1 = 數位模式、2 = 類比模式 |
| `0x10`～`0x13` | 搖桿 LX、LY、RX、RY | `-100`～`+100`，0 = 中心，右／上為正（中心 ±7 以內當成中心）；手把 ANALOG 燈要亮搖桿才有數值 |

命令 `E5`（震動）、`E6`（燈條）PS2 收到會回 ACK 但不做（PS2 手把沒有燈條、震動已關掉）。`F0` 裝置 ID：低 byte `0x42`、高 byte `1`（= PS2）；`F1`～`F5`、`F8` 換位址、`EF` 重開機見 [MBC 通用 I2C 協議](/i2c-protocol.md)。Arduino 怎麼讀、每個值的完整說明在 [Arduino IDE 說明頁](/sensors/ps2/arduino/ide.md)。

## 範例檔案下載

| 主機 | 檔案 |
| :--- | :--- |
| SPIKE（Pybricks 4.1） | [全部下載（.zip）](/examples/ps2/ps2_pybricks_spike_v4.x.zip)・[函式庫 MBC_sensors.py](/examples/ps2/pybricks/MBC_sensors.py)・[新手範例](/sensors/ps2/spike-examples.md) |
| SPIKE（Pybricks 3.6.1，不再更新） | 舊版檔案在[下載專區](/downloads.md)的「舊版（不再更新）」 |
| EV3／SPIKE App／Pybricks 積木用法 | [指令說明（PDF）](/examples/ps2/PS2_Controller_Command_Guide_ZH.pdf) |
| mBot 等（MakeBlock） | [積木擴展與手把遙控範例](/makeblock.md) |

## 出貨、付款和保固

- **販售地區**：只在台灣販售
- **出貨**：確認訂單後 3～5 個工作天出貨，台灣運費 NT$150，離島另計
- **付款**：請來信詢問，[聯絡我們](/contact.md)
- **保固**：6 個月。壞掉了看[支援與報修](/support.md)
