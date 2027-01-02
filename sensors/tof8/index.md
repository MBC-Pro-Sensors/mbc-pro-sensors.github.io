<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: 測距者 8 路雷射測距感應器，前方 180° 一次看完 | MBC-Pro Sensors -->
<!-- description: 測距者 8 路是雷射測距感應器，8 道雷射同時量前方 180°，告訴你最近的目標在哪個方向、多遠，最遠量到 120 公分。 -->
# 測距者 8 路雷射測距 (TOF8)

## 規格

<!-- specs -->

| 項目 | 規格 |
| :--- | :--- |
| 感測元件 | 8 組雷射飛行時間 (ToF) 測距單元 |
| 量測範圍 | 0～1200 mm（讀到 1200 mm／120 cm = 該方向沒有目標） |
| 偵測視角 | 前方 180°（左右各 90°） |
| 方位解析 | 17 個方位（0～16，8 = 正前方） |
| 開機時間 | 約 2～4 秒完成 8 顆初始化（期間與主機的連線會持續維持，不會斷線） |
| 故障偵測 | 自動偵測每一顆的初始化失敗、通訊錯誤與逾時，可由主機讀取 |

## 常見問題

### 讀到 120 cm 或 1200 mm

那個方向的範圍內沒有東西，是正常的。EV3 會讀到 100。

### 正前方兩道雷射的數值不一樣

兩道的角度有一點點差，數值會差一點。取平均來用，EV3 模式 0 已經自動平均。

### 有一顆一直沒有數值

讀故障位元圖，確認是哪一顆：SPIKE 用模式 9，I2C 讀 `0x34`～`0x36`。再[找我們檢修](/support.md)。

## 盒子裡有什麼

- 測距者 8 路雷射測距感應器 1 個，接頭照您選的主機版本
- 25 公分連接線 1 條

外殼不附，SPIKE 版的外殼檔案免費下載，可以自己列印，看[3D 列印外殼下載](#_3d-列印外殼下載（實驗版）)。

## 版本和支援的軟體

每個版本的接頭和韌體都不同，請照你的主機買。不確定買哪一版，先[問我們](/support.md)。

| 主機 | 支援的軟體 |
|---|---|
| SPIKE Prime、Robot Inventor（51515） | 官方 App、MBC 積木網站、Pybricks，[各 5 個新手範例](/sensors/tof8/spike-examples.md) |
| SPIKE Essential | 不支援 |
| EV3 | EV3-G、EV3 Classroom、Pybricks、clev3r，[新手範例](/sensors/tof8/ev3-examples.md) |
| Arduino、ESP32、樹莓派 | 通用 I2C 版，位址 `0x29`。[Arduino 範例](/sensors/tof8/arduino-examples.md) |
| micro:bit V1、V2 | 通用 I2C 版，一定要外接 5 V 供電 |
| MATRIX Mini R4 | 內建的顏色感應器積木，[說明](/matrix.md) |
| mBot 等 Makeblock 主板 | mBlock 5，[積木與接法](/makeblock.md) |

<!-- ui: ask-note tof8 -->

## 接線

1. SPIKE 版插 A～F 任一孔，EV3 版插 1～4 號孔，用標準連接線，插頭一次插到底
2. 通用 I2C 版接 Arduino UNO 或 Nano：VCC 接 5V、GND 接 GND、SDA 接 A4、SCL 接 A5。[接線圖和範例](/sensors/tof8/arduino-examples.md)
3. 開機後 2～4 秒，8 顆雷射會完成初始化。指示燈亮起來就能用

## 8 道雷射各看哪裡

| 通道 | 角度 | 方向 |
|---|---|---|
| 1 | −90° | 正左側 |
| 2 | −60° | 左前 60° |
| 3 | −30° | 左前 30° |
| 4 | 0° | 正前方 |
| 5 | 0° | 正前方 |
| 6 | +30° | 右前 30° |
| 7 | +60° | 右前 60° |
| 8 | +90° | 正右側 |

正前方有兩道，跟測距者 2 路一樣。原本用 2 路寫的程式可以沿用，再加上其他通道就好。

## 讀得到哪些數值

方位告訴你最近的目標在哪個方向：

| 版本 | 正前方 | 有目標時 | 120 cm 內沒有目標 |
|---|---|---|---|
| SPIKE 版 | 8 | 1～15，越小越偏左，越大越偏右 | 0 或 16，停在上次偏的那一側 |
| EV3 版 | 0 | −7～+7，負的在左，正的在右 | ±8 |
| 通用 I2C 版 | 0 | −7～+7，負的在左，正的在右 | ±8 |

讀到 0、16 或 ±8 是前方沒有目標，不是最左或最右。

### SPIKE 模式（Pybricks 用 `PUPDevice(Port.X).read(模式)` 讀取）

| 模式 | 內容 |
| :---: | :--- |
| 1 | 最近目標方位（有目標 1～15；0 或 16 = 沒有目標） |
| 2 | 最近目標距離（cm，0～120） |
| 3 | 方位、最近距離、最左那顆的距離（3 個值；最右距離讀不到，要用模式 9） |
| 9 | 完整資訊：8 顆距離（cm）、最近方位與距離、最遠方位與距離、初始化成功位元圖、故障位元圖 |

### EV3 模式

| 模式 | 內容 |
| :---: | :--- |
| 0 | 正前方距離（兩顆 0° 平均，0～100：1 格＝1.2 cm，100＝沒有目標） |
| 1 | 8 顆距離（各 0～100） |
| 2 | 最近方位（-7～+7，±8＝沒有目標）、最近距離、最遠方位、最遠距離 |

## 通用 I2C 暫存器

位址 `0x29`。共通規則與 Arduino 函式請看 [MBC 通用 I2C 協議](/i2c-protocol.md)。距離一律為 uint16、單位 mm：`1200` 是範圍內沒有目標，`0xFFFF` 是那一顆故障。

不會寫程式就看 [Arduino 範例](/sensors/tof8/arduino-examples.md)，每個都能直接複製上傳，每一行都有中文說明。

| 暫存器 | 方向 | 長度 | 內容 |
| :---: | :---: | :---: | :--- |
| `0x01` | R | 17 | 版本合併包（型號、韌體版本等，見通用協議） |
| `0x11` | R | 6 | 方位合併包（= `0x12`～`0x15`） |
| `0x12` | R | 1 | 最近目標方位 int8：有目標時 `-7`（左）~ `+7`（右），`0` = 正前方；`±8` = 8 顆都沒有目標。**先看 `0x13` < 1200 再用方位** |
| `0x13` | R | 2 | 最近距離 mm |
| `0x14` | R | 1 | 最遠目標方位 int8（8 顆都沒有目標時 = `0`） |
| `0x15` | R | 2 | 最遠距離 mm |
| `0x21` | R | 16 | 8 顆距離合併包（= `0x22`～`0x29`） |
| `0x22`～`0x29` | R | 2 | 第 0～7 顆距離 mm（第 0 顆 = 最左、第 7 顆 = 最右） |
| `0x30` | W | 1 | `0x01` = 重新開機 |
| `0x31` | R | 9 | 狀態合併包（= `0x32`～`0x37`） |
| `0x32` | R | 1 | bit0 = 就緒（8 顆初始化完成，開機約 2～4 秒）、bit1 = 有任一顆故障。**就緒前所有距離都讀到 0**，請先等 bit0 = 1 |
| `0x34` / `0x35` / `0x36` | R | 1 | 初始化成功／通訊錯誤／逾時 位元圖（bit i = 第 i 顆） |

`0x06` 款式 = `[8, 120]`（顆數、距離上限 ×10 mm），`0x07` 型號 = `LASER8`。

```cpp
// 先等就緒（開機約 2 ~ 4 秒；就緒前距離都是 0）
uint8_t flags = 0;
while (!(iicRead(0x29, 0x32, &flags, 1) && (flags & 0x01))) delay(100);

// 讀最近目標的方位與距離
uint8_t d[6];
if (iicRead(0x29, 0x11, d, 6)) {
  uint16_t dist = ((uint16_t)d[1] << 8) | d[2];   // mm，1200 = 沒有目標
  if (dist < 1200) {
    int8_t dir = (int8_t)d[0];                     // -7 左 ~ +7 右，0 = 正前方
  }
}
```

## 範例檔案下載

| 主機 | 檔案 |
| :--- | :--- |
| SPIKE（Pybricks 4.1） | [全部下載（.zip）](/examples/tof8/tof8_pybricks_spike_v4.x.zip)・[不用函式庫（積木）](/examples/tof8/pybricks/For%20firmware%204.x/tof8_block_native.py)・[函式庫範例（積木）](/examples/tof8/pybricks/For%20firmware%204.x/tof8_block_with_lib.py)・[函式庫 MBC_sensors.py](/examples/tof8/pybricks/For%20firmware%204.x/MBC_sensors.py) |
| SPIKE（Pybricks 3.6.1，不再更新） | 舊版檔案在[下載專區](/downloads.md)的「舊版（不再更新）」 |
| Arduino（通用 I2C 版） | [新手範例 6 個（含逐步說明）](/sensors/tof8/arduino-examples.md)・[全部範例（.zip）](/examples/tof8/arduino/tof8_arduino_examples.zip) |
| mBot 等（MakeBlock） | [積木擴展與避障範例](/makeblock.md) |

> 用函式庫時，把函式庫檔匯入同一個 Pybricks 專案，檔名不要改。

## 3D 列印外殼下載（實驗版）

> [!WARNING]
> **實驗版：測試中**（Experimental – still in testing）。尺寸與扣合都已用設計檔在電腦上檢查過，實物測試還沒完成。建議先印一組試裝，有問題歡迎 [回報給我們](/contact.md)。

想把電路板保護起來？測距者 8 路 SPIKE 版的樂高外殼檔案免費下載，用自己的 3D 印表機就能印。上殼＋下殼合起來厚 1 個樂高單位（7.8 mm），外形 11 × 6 個樂高單位。

<img src="/downloads/enclosure/tof8/tof8_preview.png" alt="測距者 8 路外殼組合預覽" loading="lazy" decoding="async">

1. **版本**：目前只有 **SPIKE 版**外殼（LPF2 扁平插座）；EV3、I2C 等其他出廠版本的外殼還沒做。上殼、下殼兩件都要印。
2. **選檔案**：`.stl` 放進切片軟體列印；`.step` 給要修改外形的人（Fusion 360、Onshape、FreeCAD 都能開）；**工程圖 PDF** 給想自己重畫的人，每一層的座標都列出來。
3. **組裝**：電路板放進下殼，上殼從正上方壓下，左、後、右三邊的 U 形軌道（舌頭插進凹槽）會扣住；再用板上的十字孔穿樂高十字軸，固定在你的機器人上。外緣的 45° 斜角是讓開雷射視野用的，不要擋住。

| 部位 | 說明 | 檔案（列印／修改） | 工程圖 |
|---|---|---|---|
| 上殼（SPIKE 版） | LPF2 插座開口、雷射大窗口；**翻面印** | [STL](/downloads/enclosure/tof8/tof8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_lid.step) | [PDF](/downloads/enclosure/tof8/tof8_SPIKE_lid_drawing.pdf) |
| 下殼（SPIKE 版） | 板子放這裡；照檔案方向印 | [STL](/downloads/enclosure/tof8/tof8_SPIKE_base.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_base.step) | [PDF](/downloads/enclosure/tof8/tof8_SPIKE_base_drawing.pdf) |
| **全部打包** | STL＋STEP＋工程圖＋說明 | [ZIP](/downloads/enclosure/tof8/tof8_enclosure_all.zip) | |

> **列印說明**：PLA、噴嘴 0.4 mm、層高 0.2 mm、牆 3 圈、填充 20%，**兩件都不用支撐**。STL 檔是組裝方向：**上殼在切片軟體翻面（繞 X 軸轉 180°），頂面貼床**，翻面後 45° 斜角剛好 45°、殼內沒有懸空面；下殼照檔案方向、底面貼床。十字孔尺寸已用 FDM 列印實測校正（公差 0.00 mm）；每台印表機誤差不同，太緊或太鬆可以用 STEP 檔微調。
>
> **需要的樂高零件**：2L 十字軸（16 mm，例 #32062）×2。外殼厚 1 個樂高單位，2L 軸穿過後還多出 1 個單位可以接樑；兩面都要接樂高就用 3L 十字軸（例 #4519）。上下殼靠軌道就合得住，不靠十字軸；鎖到樂高至少 1 根、建議 2 根都穿。

外殼版本：2026-12-23（實驗版，測試中）。下面的社群設計是照 MBC 2026-12-05 版改的。

授權：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant)：標示「MBC Robot（少伯創意機器人）」即可自由使用、修改、分享，包括商業用途。

### 社群設計（Community design）：巴西隊伍改版的 SPIKE 外殼

<strong>作者：Luan Veras, Team AstroGenius (Brazil)</strong>。以上面 MBC 原版外殼為基礎改版（CC BY 4.0），作者已同意分享在這裡。謝謝 Luan。

> [!NOTE]
> **這是社群設計**：由作者自己列印並實測（作者回報裝得進去、8 路都讀得到）。**目前只提供尺寸圖 PDF，沒有 STL／STEP 檔**，要照圖自己建模。**MBC 尚未自行驗證**這兩個版本。

| 版本 | 改了什麼 | 尺寸圖 |
|---|---|---|
| 上殼 Rev. A（`tof8_SPIKE_lid_v2`，2026-12-15） | 原版上殼的開窗加大，避開外圈 6 顆感測模組與焊腳；外形、軌道、十字孔不變。作者實裝回報「完全裝得進去」 | [PDF](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_lid_v2_drawing.pdf) |
| 封閉外罩 r3（`tof8_SPIKE_cover_r3`，2026-12-16） | 取代原版上殼的較高外罩，總高 23.8 mm（3 個樂高單位）；每路感應器有 Ø8 視線通道，加 Technic 銷孔與十字孔；下殼與軌道沿用原版。作者實測回報 8 路讀值正常 | [PDF](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_cover_r3_drawing.pdf) |

<img src="/downloads/enclosure/tof8/community_luan/tof8_SPIKE_lid_v2_photo.jpg" width="600" height="440" alt="社群設計：測距者 8 路 SPIKE 上殼 Rev. A 實際列印照片（作者 Luan Veras, Team AstroGenius）" loading="lazy" decoding="async">

<img src="/downloads/enclosure/tof8/community_luan/tof8_SPIKE_cover_r3_photo.jpg" alt="社群設計：測距者 8 路 SPIKE 封閉外罩 r3 實際列印照片，頂面銷孔與側面視線通道（作者 Luan Veras, Team AstroGenius）" loading="lazy" decoding="async">

照片：Luan Veras, Team AstroGenius（第一張：上殼 Rev. A；第二張：封閉外罩 r3 的頂面與側面）。

## 出貨、付款和保固

- **出貨**：確認訂單後 3～5 個工作天出貨，台灣運費 NT$150，離島另計
- **付款**：請來信詢問，[聯絡我們](/contact.md)
- **保固**：6 個月。壞掉了看[支援與報修](/support.md)
