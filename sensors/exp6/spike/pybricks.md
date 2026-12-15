<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（exp6 × spike × pybricks），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: exp6/spike/pybricks -->
# MBC EXP6 六路馬達擴充器（適用 SPIKE™） × SPIKE × Pybricks

> [!WARNING]
> **⚠️ 需自備電池（不含電池）**：EXP6 **一定要另外接一顆鋰電池**才能用（建議 **2S 7.4 V**，接頭 **XT30**；附一條 XT60 轉 XT30 轉接線）。接在 EXP6 上的馬達和樂高感應器都靠這顆電池供電，不會從主機取電；**只接主機線、沒接電池，馬達和感應器都不會動**。

這一頁只講 **Pybricks（Python）**：在 SPIKE Prime／Robot Inventor 上用它讀MBC EXP6 六路馬達擴充器（適用 SPIKE™）的安裝步驟、每個值怎麼讀與範例。要換產品、主機或軟體，用上方的切換列。

## 安裝與設定

<!-- setup: _build/guides/software/spike-pybricks.zh.md + _build/guides/product/exp6/spike-pybricks.zh.md {"product":"MBC EXP6 六路馬達擴充器（適用 SPIKE™）","edition":"SPIKE 版","port":"A","lib":"MBC_exp6_obj_Lib.py","libUrl":"/examples/exp6/spike_beginner/pybricks/MBC_exp6_obj_Lib.py","addr":""} -->
<!-- include-fallback -->
> [!NOTE]
> 這個軟體的安裝步驟正在搬到這一頁。先看原本的說明：[MBC EXP6 六路馬達擴充器（適用 SPIKE™）：Pybricks（Python） 說明](/sensors/exp6/spike-pybricks.md)。
<!-- /include-fallback -->

## 範例

<!-- examples: sensors/exp6/spike-examples.md host=spike sw=pybricks -->

## 其他問題

- **主機認不到感應器？** 拔掉重插一次，等 2 秒；換一個孔試試。官方 App 會把它顯示成「顏色感應器」，這是正常的。
- **可以同時用官方 App 和 Pybricks 嗎？** 一次只能裝一種韌體：Pybricks 與 MBC 積木網站用 Pybricks 韌體，官方 App 用樂高原廠韌體；隨時可以用 SPIKE App 換回原廠韌體。

還有問題？到 [聯絡我們](/contact.md) 附上你用的軟體和程式截圖。

## 下載

- [MBC_EXP6_Pybricks_Lib.zip](/downloads/MBC_EXP6_Pybricks_Lib.zip)
- [Pybricks 積木範例 ex01_one_turn_block.py](/examples/exp6/spike_beginner/pybricks/ex01_one_turn_block.py)
- [Pybricks 積木範例 ex02_three_motors_block.py](/examples/exp6/spike_beginner/pybricks/ex02_three_motors_block.py)
- [Pybricks 積木範例 ex03_light_switch_block.py](/examples/exp6/spike_beginner/pybricks/ex03_light_switch_block.py)
- [Pybricks 積木範例 ex04_button_motor_block.py](/examples/exp6/spike_beginner/pybricks/ex04_button_motor_block.py)
- [Pybricks 積木範例 ex05_square_block.py](/examples/exp6/spike_beginner/pybricks/ex05_square_block.py)
- [Pybricks 積木範例 exp6_line8_pd_block.py](/examples/exp6/spike_beginner/pybricks/exp6_line8_pd_block.py)
- [下載中心（全部產品的函式庫、韌體、型錄）](/downloads.md)

## 本頁依據

- 主機與軟體清單：`_build/guides.json`
- 安裝與設定：`_build/guides/software/spike-pybricks.zh.md`、`_build/guides/product/exp6/spike-pybricks.zh.md`
- 範例：`sensors/exp6/spike-examples.md`
