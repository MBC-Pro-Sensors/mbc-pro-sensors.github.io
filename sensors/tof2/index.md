<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: 測距者 2 路雷射測距感應器（SPIKE、EV3） | MBC-Pro Sensors -->
<!-- description: 測距者 2 路是雷射測距感應器，左右兩道雷射各量一個距離，最遠 120 公分，物體從哪一邊離開也知道。 -->
# 測距者 2 路雷射測距 (TOF2)

## 規格

<!-- specs -->

| 項目 | 規格 |
| :--- | :--- |
| 感測元件 | 2 組雷射飛行時間 (ToF) 測距單元（左、右各一） |
| 量測範圍 | 0～1200 mm（讀到 120 cm = 該側沒有目標） |
| 故障偵測 | 自動偵測每一顆的初始化失敗、通訊錯誤與逾時 |

## 常見問題

### 讀到 120 cm

那一邊的範圍內沒有東西，是正常的。EV3 會讀到 100。

### 正對著平的牆，左右讀值差一點

兩道雷射的角度有一點點差，屬於正常。只要知道有多遠，就用平均值，EV3 模式 0 已經是平均。

### 有一邊一直沒有讀值

換一條連接線、換一個孔再試。還是沒有，就[找我們檢修](/support.md)。

### 該選 2 路還是 8 路

簡單防撞、量距離、判斷左右，選 2 路。相撲對戰、要看前方 180°，選 [8 路](/sensors/tof8/)。

## 盒子裡有什麼

- 測距者 2 路雷射測距感應器 1 個，接頭照您選的主機版本
- 25 公分連接線 1 條

外殼不附。

## 版本和支援的軟體

每個版本的接頭和韌體都不同，請照你的主機買。

| 主機 | 支援的軟體 |
|---|---|
| SPIKE Prime、Robot Inventor（51515） | 官方 App、MBC 積木網站、Pybricks，[各 5 個新手範例](/sensors/tof2/spike-examples.md)。Pybricks 4.1.2 實測通過（2026-11-02） |
| SPIKE Essential | 不支援 |
| EV3 | EV3-G、EV3 Classroom、clev3r、Pybricks v4，都用實機測過（2026-11-02）。ev3dev、EV3 MicroPython v2 也支援，模式表跟原廠相同。[新手範例](/sensors/tof2/ev3-examples.md) |
| mBot 等 Makeblock 主板 | mBlock 5，[積木與接法](/makeblock.md) |
| MATRIX Mini R4 | 內建的顏色感應器積木，[說明](/matrix.md) |
| Arduino、ESP32、micro:bit | 通用 I2C 版即將推出，位址 `0x29`。[Arduino 範例](/sensors/tof2/arduino-examples.md) |

<!-- ui: ask-note tof2 -->

## 接線和安裝方向

1. 用標準連接線插 SPIKE 的 A～F 孔，或 EV3 的 1～4 號孔，插頭一次插到底
2. 通電後，感應器的指示燈亮起來就是接好了
3. 裝在車頭，雷射朝前。左右以「從感應器背後往前看」為準：左邊是 J5，右邊是 J3。面對著感應器看會剛好相反

## 判斷物體從哪一邊離開

兩道雷射左右並排，物體離開時，看哪一邊先讀不到：

- 左邊先讀不到，物體從右邊離開
- 右邊先讀不到，物體從左邊離開

目標不見時，機器人就知道該往哪一邊轉。

## 讀得到哪些數值

| 平台 | 讀到的內容 |
| :--- | :--- |
| SPIKE（Pybricks `PUPDevice(Port.X).read(3)`） | 第 1 個值 = 左距離、第 2 個值 = 右距離（cm，0～120） |
| EV3 模式 0 | 左右平均距離（0～100：1 格＝1.2 cm，100＝沒有目標） |
| EV3 模式 1 | 左距離、右距離（各 0～100，同上換算；EV3 積木＝信標頻道 1 的「方向」＝左、「近接」＝右） |

## 範例檔案下載

| 主機 | 檔案 |
| :--- | :--- |
| SPIKE（Pybricks 4.1） | [全部下載（.zip）](/examples/tof2/tof2_pybricks_spike_v4.x.zip)・[不用函式庫（積木）](/examples/tof2/pybricks/For%20firmware%204.x/tof2_block_native.py)・[函式庫範例（積木）](/examples/tof2/pybricks/For%20firmware%204.x/tof2_block_with_lib.py)・[函式庫 MBC_sensors.py](/examples/tof2/pybricks/For%20firmware%204.x/MBC_sensors.py) |
| SPIKE（Pybricks 3.6.1，不再更新） | 舊版檔案在[下載專區](/downloads.md)的「舊版（不再更新）」 |
| mBot 等（MakeBlock） | [積木擴展與範例](/makeblock.md) |

> 用函式庫時，把函式庫檔匯入同一個 Pybricks 專案，檔名不要改。

## 出貨、付款和保固

- **出貨**：確認訂單後 3～5 個工作天出貨，台灣運費 NT$150，離島另計
- **付款**：請來信詢問，[聯絡我們](/contact.md)
- **保固**：6 個月。壞掉了看[支援與報修](/support.md)
