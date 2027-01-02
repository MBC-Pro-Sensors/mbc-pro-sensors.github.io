<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: 循行者 8 路循線感應器（SPIKE、EV3、Arduino） | MBC-Pro Sensors -->
<!-- description: 循行者 8 路是循線感應器，8 個點同時看線，線的位置直接變成 −100～+100 的數字，一鍵 5 秒校準。有 SPIKE、EV3、Arduino、mBlock、MATRIX、micro:bit 的版本。 -->
# 循行者 8 路感應器 (LineSensor8)

## 規格

<!-- specs -->

| 項目 | 規格 |
|---|---|
| 偵測點 | 8 個，白光灰度感測，看的是深淺，不分顏色 |
| 感測寬度 | 35 mm，第 1 點到第 8 點 |
| 外殼寬度 | 5.4 公分 |
| 佔幾個孔 | 1 個 |
| 離地高度 | 3～12 mm |
| I2C 位址 | `0x16`，通用 I2C 版 |

## 常見問題

### 插上去沒反應

先看插座旁的綠燈有沒有在閃。沒有閃就照順序試：

1. 檢查連接線兩端有沒有插緊
2. 換主機的另一個孔
3. 換一條連接線
4. 接到另一台主機，排除是主機的孔壞了

### 沿著線走，一直晃來晃去

最常見的原因是還沒校準，或是校準沒成功，先重新校準一次。校準過還是晃，就檢查感應器離地有沒有在 3～12 mm。

### 跟著旁邊的圖案跑掉了

校準時沒有掃到最黑的線或最白的地，就容易把圖案當成線。重新校準，再檢查場地的光線均不均勻、離地有沒有在 3～12 mm。

### 紅燈一直亮

指的是單獨的那顆紅燈，不是排成一列的 8 顆小燈。它一直亮，代表跟主機通訊失敗。檢查連接線有沒有插緊、換一個孔、換一條線。都試過、也換過主機還是亮，就[找我們](/support.md)。

### 不同 App 讀到的數值不一樣

教育版（黃色主機）和家用版（藍綠色主機）的格式不同。先確認你用的是哪一種，再看那個 App 的教學。

### 該選 8 路還是 16 路

一般地圖選 8 路，體積小，好安裝。急彎多、十字路口多，選 16 路，視野比較寬。

### 可以帶去比賽嗎

能不能使用由主辦單位決定，購買前請先問主辦單位。

### 怎麼知道是新韌體還是舊韌體

電路板上的日期看不出來。接上 SPIKE 主機，用 [Pybricks](/sensors/line8/spike-pybricks.md) 讀一次模式 8（官方 App 讀不到模式 8）：

```python
from pybricks.iodevices import PUPDevice
from pybricks.parameters import Port

print(PUPDevice(Port.A).read(8))   # 感應器插 A 孔
```

- 開頭兩個數字是 `2070, 258`：2026-10-30 起的新韌體，支援 Pybricks 下命令
- 其他數字：2026-10-30 以前的舊韌體，沒有版本號、不支援下命令，校準和讀值跟新韌體一樣

### 還是解決不了

把下面三樣傳到官方 LINE，或[填表報修](/support.md)，我們比較快找到原因：

1. 車子實際跑的短影片，或感應器燈號的影片
2. 程式截圖或專案檔
3. 主機型號，和你用哪個 App

## 盒子裡有什麼

- 循行者 8 路循線感應器 1 個，接頭照您選的主機版本
- 25 公分連接線 1 條

外殼不附，檔案免費下載，可以自己列印，看[3D 列印外殼下載](#_3d-列印外殼下載)。

## 版本與接頭

每個版本的接頭和通訊方式都不同，不能互換。接頭對不上就是版本不對，不要硬插。

| 版本 | 接頭 | 接哪些主機 |
|---|---|---|
| SPIKE 版 | LPF2 扁平插座，6 pin | SPIKE Prime、Robot Inventor（51515），不支援 SPIKE Essential |
| EV3 版 | RJ12 | EV3 |
| MakeBlock 版 | RJ25，搭配 mBot 插座片 | mBot、mBot Ranger 等 Makeblock 主板，用 mBlock 5 |
| MATRIX 版 | PH2.0，4 pin | MATRIX Mini R4 的 I2C 孔 |
| 通用 I2C 版 | 排針或 XH2.54 | Arduino、ESP32、樹莓派、micro:bit |

## 接線

1. 用附的連接線或樂高原廠線，一頭插感應器側邊的插座，一頭插主機。SPIKE 插 A～F 任一孔，EV3 插 1～4 號孔
2. 接頭有方向，卡榫朝上輕輕推進去。推不動就換個方向，不要硬插
3. 主機開機後，插座旁的綠燈亮 1 秒、滅 1 秒，一直閃，就是接好了

Arduino、mBot、MATRIX 和 micro:bit 的接法，在上面「選主機看教學」點你的主機。

## 校準，5 秒完成

每張地圖的黑線和白地深淺都不一樣，換場地就重新校準一次。

1. 按住校準鍵 0.5 秒再放開，鍵旁的綠燈會亮。不要一直按著，會一直重新開始
2. 綠燈亮的 5 秒內，把感應器在黑線和白地之間來回掃，每個點都要踩過最黑的線和最白的地
3. 掃的時候離地 3～12 mm
4. 綠燈熄滅就存好了，下次開機不用重做

<iframe src="https://www.youtube.com/embed/TKi7b20x8UY" title="循行者一鍵校準示範"></iframe>

## 燈號、按鈕和改追白線

| 燈或按鈕 | 看到什麼 | 代表什麼 |
|---|---|---|
| 插座旁的綠燈 | 亮 1 秒、滅 1 秒 | 供電和運作都正常 |
| 校準鍵旁的綠燈 | 亮 5 秒後熄滅 | 亮著是校準中，熄滅就完成了 |
| 單獨的那顆紅燈 | 一直亮 | 跟主機通訊失敗，檢查線、換孔、換線 |
| 排成一列的 8 顆紅色小燈 | 其中幾顆亮 | 那幾個點踩到黑線 |

**改追白線**：按住校準鍵再插上電，就會改追黑底上的白線。沒按著插電就是追黑線，斷電後也會恢復成追黑線。線的位置和線寬會自動改看白線，每個點的光值不會反過來。

## 讀得到哪些數值

| 數值 | 範圍 | 意思 |
|---|---|---|
| 線的位置 | −100～+100 | 0 是正中間，線在左邊是負的，在右邊是正的 |
| 線寬 | 0～8 | 有幾個點踩到線，用來判斷十字路口、丁字路口和直角 |
| 每個點的光值 | 0～100 | 100 是白，0 是黑 |
| 每個點有沒有踩到線 | 0 或 1 | 1 是踩到線 |

從車子後面往前看，最左邊是第 1 點，最右邊是第 8 點。感應器會先濾掉不連續的色塊，再算線的位置。

各主機的讀法和模式編號看[讀值參考](/sensors/line8/reference.md)。

## 3D 列印外殼下載

想把電路板保護起來？循行者 8 路的樂高外殼檔案免費下載，用自己的 3D 印表機就能印。上殼＋下殼合起來厚 1 個樂高單位（7.8 mm）。

<img src="/downloads/enclosure/line8/line8_preview.png" alt="循行者 8 路外殼組合預覽" loading="lazy" decoding="async">

1. **選版本**：選跟你**主機插座相同**的版本（SPIKE／EV3／mBot／PH2.0）。每版上殼的插座開口不同，不能混用；EV3 和 mBot 用同一個上殼；下殼所有版本都一樣，印一份就好。
2. **選檔案**：`.stl` 放進切片軟體列印；`.step` 給要修改外形的人（Fusion 360、Onshape、FreeCAD 都能開）；**工程圖 PDF** 給想自己重畫的人，每一層的座標都列出來。
3. **組裝**：電路板放進下殼、從上面蓋上上殼，左右兩端的軌道（舌頭插進凹槽）會扣住；再用板上的十字孔穿樂高十字軸，固定在你的機器人上。

| 版本 | 插座 | 檔案（列印／修改） | 工程圖 |
|---|---|---|---|
| SPIKE 版 | LPF2 扁平插座（SPIKE Prime／Robot Inventor） | [STL](/downloads/enclosure/line8/line8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line8/line8_SPIKE_lid.step) | [PDF](/downloads/enclosure/line8/line8_SPIKE_lid_drawing.pdf) |
| EV3／mBot 版 | RJ12 插座（EV3）、RJ25 插座（mBot 插座片），同一件 | [STL](/downloads/enclosure/line8/line8_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line8/line8_EV3-mBot_lid.step) | [PDF](/downloads/enclosure/line8/line8_EV3-mBot_lid_drawing.pdf) |
| PH2.0 版 | PH2.0 4Pin 插座（MATRIX Mini R4、Arduino、I2C） | [STL](/downloads/enclosure/line8/line8_PH2_lid.stl) · [STEP](/downloads/enclosure/line8/line8_PH2_lid.step) | [PDF](/downloads/enclosure/line8/line8_PH2_lid_drawing.pdf) |
| **下殼（各版本共用）** | 所有版本都一樣 | [STL](/downloads/enclosure/line8/line8_common_base.stl) · [STEP](/downloads/enclosure/line8/line8_common_base.step) | [PDF](/downloads/enclosure/line8/line8_common_base_drawing.pdf) |
| **全部打包** | STL＋STEP＋工程圖＋說明 | [ZIP](/downloads/enclosure/line8/line8_enclosure_all.zip) | |

> **列印說明**：PLA、噴嘴 0.4 mm、層高 0.2 mm、牆 3 圈、填充 20%，**不用支撐**。STL 檔是組裝方向：**上殼在切片軟體翻面（繞 X 軸轉 180°），頂面貼床**；下殼照檔案方向、底面貼床。十字孔尺寸已用 FDM 列印實測校正（公差 0.00 mm）；每台印表機誤差不同，太緊或太鬆可以用 STEP 檔微調。
>
> **需要的樂高零件**：2L 十字軸（16 mm）×2。外殼厚 1 個樂高單位，2L 軸穿過後還多出 1 個單位可以接樑；兩面都要接樂高就用 3L 十字軸。上下殼靠兩端軌道就合得住，不靠十字軸；鎖到樂高至少 1 根、建議 2 根都穿（兩端各一根才不會晃）。
>
> **線上看 3D**：[在 Onshape 開啟循行者 8 路外殼](https://cad.onshape.com/documents/63e4a63bedcc7e488a650c06)，瀏覽器就能旋轉、量尺寸，不用安裝軟體（Onshape 要先登入免費帳號）。

外殼版本：2026-12-23（左右兩端改成軌道扣合，前後緣補平、四角尖端切平；跟 2026-12-04 版的上下殼不能混用；這一版測試中，建議先印一組試裝）。

授權：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant)：標示「MBC Robot（少伯創意機器人）」即可自由使用、修改、分享，包括商業用途。

## 出貨、付款和保固

- **出貨**：確認訂單後 3～5 個工作天出貨，台灣運費 NT$150，離島另計
- **付款**：請來信詢問，[聯絡我們](/contact.md)
- **保固**：6 個月。壞掉了看[支援與報修](/support.md)
