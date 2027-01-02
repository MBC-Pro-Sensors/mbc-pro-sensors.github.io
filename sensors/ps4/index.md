<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: 掌控者 PS4／PS5 手把接收器（藍牙） | MBC-Pro Sensors -->
<!-- description: 掌控者 PS4／PS5 是手把接收器，用 PS4 或 PS5 手把遙控機器人。只認配對的手把，0.3 秒沒收到訊號，搖桿和按鍵就歸零。不含手把。 -->
# 掌控者 PS4/PS5 藍牙遙控接收器

## 規格

<!-- specs -->

## 該選 PS2 版還是 PS4／PS5 版

| | 掌控者 PS2 | 掌控者 PS4／PS5 |
|---|---|---|
| 手把 | PS2 2.4G 無線手把 | PS4、PS5 手把 |
| 很多隊同時用 | 可能互相干擾 | 只認自己的手把 |
| 開機自動連線 | 沒有 | 有，配對一次就記住 |
| 斷線自動停車 | — | 0.3 秒 |
| 距離 | 約 10～15 公尺 | 比賽場地內穩定，空曠處實測 100 公尺 |
| 類比扳機 | 沒有 | 有 |

## 盒子裡有什麼

- 掌控者 PS4／PS5 接收器 1 個，接頭照您選的主機版本
- 25 公分連接線 1 條

不含手把，請自備 PS4 或 PS5 手把。外殼不附。

## 版本和支援的軟體

每個版本的接頭和韌體都不同，請照你的主機買。

| 主機 | 支援的軟體 |
|---|---|
| SPIKE Prime、Robot Inventor（51515） | 官方 App、MBC 積木網站、Pybricks，[各 5 個新手範例](/sensors/ps4/spike-examples.md) |
| SPIKE Essential | 不支援 |
| EV3 | EV3-G、EV3 Classroom、Pybricks、clev3r，[新手範例](/sensors/ps4/ev3-examples.md) |
| Arduino、ESP32、樹莓派 | 通用 I2C 版，位址 `0x42`。[Arduino 範例](/sensors/ps4/arduino-examples.md) |
| micro:bit | 通用 I2C 版，一定要外接 5 V 供電 |
| MATRIX Mini R4 | 內建的顏色感應器積木，[說明](/matrix.md) |
| mBot 等 Makeblock 主板 | mBlock 5，[積木與接法](/makeblock.md) |

<!-- ui: ask-note ps4 -->

## 接線和配對

1. SPIKE 版插 A～F 任一孔，EV3 版插 1～4 號孔，開機。通用 I2C 版：接收器 TX 接 SCL（UNO 的 A5）、RX 接 SDA（UNO 的 A4）、VCC 接 5V、GND 接 GND，[接線圖和範例](/sensors/ps4/arduino-examples.md)
2. 第一次用或要換手把，按一下接收器上的 Reset 鍵，會開放 30 秒讓你配對
3. 30 秒內讓手把進入配對模式。PS4 手把同時長按 SHARE 和 PS 鍵，PS5 手把同時長按建立（Create）和 PS 鍵，按到燈條快速閃爍
4. 第一支連上的手把會被記住，接收器就不再搜尋。之後打開手把會自動連線

比賽時在自己的位置配對，避免 30 秒內別隊的手把也在配對。連錯手把就再按一次 Reset 重來。

## 讀得到哪些數值

**搖桿數值：** EV3 為 `0`～`99`（`50` = 中心）；SPIKE（官方 App、Pybricks）為 `1`～`9`（`5` = 中心）。**往上推、往右推數值變大**。

### EV3 模式

| 模式 | 內容 |
| :---: | :--- |
| 0 | 方向鍵狀態 |
| 1 | 方向鍵、左搖桿 X、形狀鍵（▲ ● ✕ ■）、左搖桿 Y、肩鍵（L2 R2 L1 R1）、右搖桿 X、功能鍵（SHARE L3 R3 OPTIONS）、右搖桿 Y |
| 2 | 左搖桿 X、左搖桿 Y、右搖桿 X、右搖桿 Y |

## 通用 I2C 暫存器

位址 `0x42`。共通規則與 Arduino 函式請看 [MBC 通用 I2C 協議](/i2c-protocol.md)。

不會寫程式就看 [Arduino 範例](/sensors/ps4/arduino-examples.md)，每個都能直接複製上傳，每一行都有中文說明。

> [!NOTE]
> 接收器已內建電位轉換，可直接接 Arduino UNO 等 5 V 主機。寫完暫存器編號後要**等 2 ms 再讀**。

**讀法：** 寫 `[編號]` → 等 2 ms → 讀 2×k byte，就是從這個編號起連續 k 個值（每個值 int16、低位元組在前，k ≤ 16）；沒有的編號回 `-32768`。一次讀多個值保證是同一瞬間。

| 編號 | 值 | 內容 |
| :---: | :--- | :--- |
| `0x01` | 十六鍵 | 16 個鍵合成一個數（1 = 按下）：b0 SHARE、b1 L3、b2 R3、b3 OPTIONS、b4 上、b5 右、b6 下、b7 左、b8 L2、b9 R2、b10 L1、b11 R1、b12 ▲、b13 ●、b14 ✕、b15 ■；沒連線 = 0。注意：當成 int16 讀時只按 ■ = `-32768`（跟「空號」一樣），請轉成 `uint16_t` 再判斷 |
| `0x02` | 方向鍵 | `0`～`15`：上 1、右 2、下 4、左 8（同時按相加） |
| `0x03` | 形狀鍵 | `0`～`15`：▲ 1、● 2、✕ 4、■ 8 |
| `0x04` | 肩鍵 | `0`～`15`：L2 1、R2 2、L1 4、R1 8 |
| `0x05` | 功能鍵 | `0`～`15`：SHARE 1、L3 2、R3 4、OPTIONS 8 |
| `0x06` | 已連線 | 1 = 手把已連線且 300 ms 內有資料、0 = 沒有（沒連線時按鍵、搖桿、扳機都是 0） |
| `0x07` | 電量 | `0`～`100` |
| `0x08`、`0x09` | L2、R2 類比扳機 | `0`～`255`（壓多深） |
| `0x0A` | 系統鍵 | b0 = PS 鍵、b1 = 擷取鍵（PS5：靜音鍵） |
| `0x0B` | 手把類型 | 0 = 沒有手把、3 = PS4 手把、4 = PS5 或其他藍牙手把 |
| `0x10`～`0x13` | 搖桿 LX、LY、RX、RY | `-100`～`+100`，0 = 中心，**右／上為正**，已套用死區 |

| 命令 | 參數 | 做什麼 |
| :---: | :--- | :--- |
| `E5` | [強度 `0`～`255`] | 手把震動 200 ms；`0` = 停 |
| `E6` | [R][G][B] 各 `0`～`255` | 燈條顏色，要剛好 3 byte；沒連線時先記住，連上再套用；預設藍 |

`F0` 裝置 ID：低 byte `0x42`、高 byte `2`（= PS4；PS2 接收器是 `1`）；`F1`～`F5`、`F8` 換位址、`EF` 重開機見 [MBC 通用 I2C 協議](/i2c-protocol.md)。Arduino 怎麼讀、每個值的完整說明在 [Arduino IDE 說明頁](/sensors/ps4/arduino/ide.md)。

```cpp
// 用 MBC 通用 I2C 協議頁的 mbcReadMany()／mbcWrite()（寫完編號會等 2 ms）
int16_t v[5];
if (mbcReadMany(0x42, 0x01, 5, v)) {   // 0x01 十六鍵、0x02 方向鍵、0x03 形狀鍵、0x04 肩鍵、0x05 功能鍵
  uint16_t btn = (uint16_t)v[0];
  bool cross = btn & (1 << 14);         // ✕ 鍵（b14）
  bool up = v[1] & 1;                   // 方向鍵：上 = 1
}
int16_t s[4];
mbcReadMany(0x42, 0x10, 4, s);          // 搖桿 LX, LY, RX, RY：-100 ~ +100

uint8_t red[3] = {255, 0, 0};
mbcWrite(0x42, 0xE6, red, 3);           // 燈條改成紅色（剛好 3 byte）
```

## 範例檔案下載

| 主機 | 檔案 |
| :--- | :--- |
| SPIKE App（教育版） | [ps4_demo_spike_prime_v3.4.3.llsp3](/examples/ps4/spike/ps4_demo_spike_prime_v3.4.3.llsp3) |
| Robot Inventor | [ps4_demo_robot_inventor_v10.5.0.lms](/examples/ps4/spike/ps4_demo_robot_inventor_v10.5.0.lms) |
| SPIKE（Pybricks 4.1） | [全部下載（.zip）](/examples/ps4/ps4_pybricks_spike_v4.x.zip)・[函式庫 MBC_sensors.py](/examples/ps4/pybricks/MBC_sensors.py)・[新手範例](/sensors/ps4/spike-examples.md) |
| SPIKE（Pybricks 3.6.1，不再更新） | 舊版檔案在[下載專區](/downloads.md)的「舊版（不再更新）」 |
| mBot 等（MakeBlock） | [積木擴展與手把遙控範例](/makeblock.md) |

## 出貨、付款和保固

- **出貨**：確認訂單後 3～5 個工作天出貨，台灣運費 NT$150，離島另計
- **付款**：請來信詢問，[聯絡我們](/contact.md)
- **保固**：6 個月。壞掉了看[支援與報修](/support.md)
