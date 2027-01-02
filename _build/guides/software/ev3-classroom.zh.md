### 你需要

- **感應器**：{{product}}（{{edition}}，RJ12 接頭）。SPIKE 版插在 EV3 上不會被認出來。
- **主機**：LEGO MINDSTORMS EV3。
- **連接線**：產品內附的標準連接線，或樂高原廠 EV3 線。
- **軟體**：LEGO MINDSTORMS **EV3 Classroom**（Scratch 積木風格，跟 SPIKE 的積木一樣）。第一次用 EV3 的人最好上手。

### 安裝軟體

1. 到 [LEGO Education 下載頁](https://education.lego.com/en-us/downloads/mindstorms-ev3/software/) 安裝 EV3 Classroom。
2. 打開範例：下載 `.lmsp` 檔 → 在 EV3 Classroom 首頁按「**開啟**」選這個檔 → 接上 EV3 → 右下角「**下載並執行**」。

### 讓軟體認得感應器

不用裝擴充、不用裝驅動程式。感應器在 EV3 上會**模擬成樂高原廠感應器**（多數產品顯示成「紅外線感應器」），直接用內建的感應器積木。

- Classroom 的積木外觀是 Scratch 風格，但讀取模式跟 EV3 官方軟體完全一樣：**Proximity／Beacon／Remote** 三種，數值範圍也相同，看下面的讀值。
- 有些產品附 MBC 自訂積木（My Blocks），已經放在範例專案裡，打開範例就能用。

> [!IMPORTANT]
> **不要在程式中途切換模式。** EV3 主機每次切換感應器模式，會卡住約 **1 秒**。程式一開始選定一種模式，整趟任務都用它。

### 接線

1. 用連接線把感應器插在 EV3 的 **{{port}} 號孔**（1～4 任一孔都可以，積木裡選同一個孔）。
2. **EV3 先開機，再插感應器。**
3. 接頭卡榫朝上，輕輕推進去。

### 第一次測試

1. 下載本頁範例 1 的 `.lmsp`，開啟後接上 EV3，按「下載並執行」。
2. {{move}}，EV3 螢幕上的數字跟著變，就是接好了。

### 常見問題

- **數字一直不變？** 拔掉感應器重插一次（EV3 要先開機再插）。
- **積木圖是英文？** EV3 Classroom 沒有繁體中文介面，本站的積木圖是英文版。
- **某些範例沒有 Classroom 版？** 標「僅 Pybricks／EV3 MicroPython／clev3r」的範例用到的模式，Classroom 的積木讀不到。
- **程式跑一跑會頓一下？** 程式裡切換了感應器模式，每次切換約 1 秒，改成只用一種模式。
