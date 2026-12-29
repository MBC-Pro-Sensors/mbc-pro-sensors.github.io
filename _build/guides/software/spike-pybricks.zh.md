### 你需要

- **感應器**：{{product}}（{{edition}}）。
- **主機**：SPIKE Prime 或 Robot Inventor。
- **電腦**：Chrome 瀏覽器，打開 [code.pybricks.com](https://code.pybricks.com) 就能寫，不用安裝。
- **主機韌體**：要先換成 **Pybricks 韌體 v4.1**（code.pybricks.com 正式版是 v4.1.1；MBC SPIKE 積木網站燒的 v4.1.0 也可以）。本站範例都照 v4.1 寫。
- **函式庫**：`{{lib}}`，「第一次測試」那一步有下載按鈕。

> [!NOTE]
> Pybricks **3.6.1** 版的函式庫與範例**已不再更新**（2026 年新款 SPIKE Prime 也不能用 3.6.1）。還沒升級的主機，舊檔放在[下載專區](/downloads.md)的「舊版（不再更新）」。

### 安裝軟體

1. 用 Chrome 打開 [code.pybricks.com](https://code.pybricks.com)。
2. 主機換成 Pybricks 韌體：最簡單的方法是到 [MBC SPIKE 積木網站](https://mbc-spike-blocks.mbcrobot.workers.dev) 上方選單「**SPIKE 主機 → 安裝／更新 Pybricks 韌體**」，約 **3 分鐘**。
3. 之後想回到樂高官方 App，用 SPIKE App 就能換回樂高原廠韌體。

### 讓軟體認得感應器

Pybricks 靠一個**函式庫檔**認得感應器，{{product}} 用的是 `{{lib}}`。

{{#all}}這一個檔適用全部 MBC 感應器，之後換別款也是用它。

1. 下載 [{{lib}}]({{libUrl}})。
2. 在 code.pybricks.com 左邊檔案區按「**Import a file（匯入檔案）**」，選剛才下載的檔。
3. 左邊清單看得到 `{{lib}}` 就好了。這個檔不用打開，也不用執行。

> [!TIP]
> **檔名不要改**，也要跟你的程式放在同一個專案列表裡，不然會出現 `ImportError`。

{{#all}}舊程式用的是別的函式庫檔名？到[下載專區](/downloads.md)的「舊專案」換成新版就好，程式不用改。

### 接線

1. 用連接線把感應器插在主機的 **{{port}} 孔**（A～F 任一孔都可以）。
2. 本站的 Pybricks 範例都寫 {{port}} 孔。想換別的孔，程式裡的孔也要一起改：寫 `Port.A`～`Port.F`，或用數字 `1`～`6` 代表 A～F。
3. 接頭卡榫朝上，輕輕推進去。

### 第一次測試

先下載這兩個檔，檔名不要改：

<p class="dl-btns"><a class="btn-download" href="{{ex1Url}}" download>下載範例 1</a> <a class="btn-download-lib" href="{{libUrl}}" download>下載函式庫</a></p>

1. 感應器插 **{{port}} 孔**，主機開機，在 code.pybricks.com 連上主機。
2. 左邊檔案區按「**Import a file（匯入檔案）**」，把 `{{ex1}}` 和 `{{lib}}` 都匯入。函式庫前面匯入過，就不用再匯一次。
3. 點開 `{{ex1}}`，按 **▶**。
4. 看結果：{{ex1Does}}有照這樣動，就是接好了。

### 常見問題

- **出現 `ImportError`？** 函式庫沒有匯入到同一個專案，或檔名被改過（例如下載兩次變成 `(1)`）。把檔名改回 `{{lib}}` 再匯入一次。
- **範例跑不起來、指令不認得？** 主機韌體太舊：本站範例照 Pybricks v4.1 寫，先把主機更新到 v4.1。3.6.1 已不再更新，舊版檔案在[下載專區](/downloads.md)。
- **感應器拔線（或線鬆了）怎麼辦？** 程式不會停下來：函式庫會回傳**上一次讀到的值**，並在主控台印一次提醒（中英並列：`MBC: Port C 讀不到感應器，先回傳上一次的值 / no sensor, using the last value`）；開機時就沒接上的話回傳 `None`。要在程式裡檢查，用物件的 `sensor_ok()`：最近一次有讀到是 `True`，讀不到是 `False`（多工模式要寫 `await`）。插回去後函式庫會繼續讀；如果是開機時就沒接上、又用多工模式，要重新執行程式。
- **標「只有 Pybricks 版」的範例讀到怪數字？** 那個範例用的是感應器 2026-10 以後韌體的新模式，舊韌體讀到的會是別的數字。
- **換回官方 App 後連不上？** 主機現在是 Pybricks 韌體：用 SPIKE App 換回樂高原廠韌體。
{{#all}}- **不裝函式庫可以嗎？** 可以讀到一部分的值：「讀值」每一項的第一段程式就是不用函式庫的寫法。要下命令、讀全部的值，還是要裝。
{{#all}}- **想同時做好幾件事（多工）？** 用 `async def main()`＋`run_task`，每個呼叫前面加 `await`。函式庫會自己判斷（Pybricks 3.4 以上），`multitask` 不用填；舊寫法填 `True`／`False` 照樣能用。
