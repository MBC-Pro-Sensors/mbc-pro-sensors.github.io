<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# 🧩 Pybricks 積木擴充（MBC Sensor blocks）

Chrome 擴充：讓 Pybricks Code（code.pybricks.com）的積木模式多出 MBC EXP6 與 MBC Sensor 兩個分類，循行者、測距者、掌控者、神攝手和 EXP6 六路馬達擴充器都能像原廠感應器一樣拖積木寫程式，左邊的檔案清單還能分資料夾收納。

> [!IMPORTANT]
> **非官方擴充**：本擴充由 MBC Robot（少伯創意機器人有限公司）製作，不是 Pybricks 團隊或樂高集團製作、背書或支援的產品（Unofficial, not affiliated with Pybricks or LEGO.）。擴充的問題請用擴充裡的「回報 MBC」按鈕或寄信給 MBC Robot（contactmbcrobot@gmail.com），**不要回報給 Pybricks 團隊**。LEGO®、SPIKE™、MINDSTORMS® 是樂高集團的商標。

<div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.3); border-radius: 12px; padding: 22px; margin: 20px 0;">
<p style="margin-top: 0;"><b>MBC Sensor blocks for Pybricks Code v0.11.1</b>（2026-11-29）：Google Chrome（Windows、macOS、Linux），不需要帳號，不需要安裝其他軟體。</p>
<a href="/downloads/MBC_Pybricks_Blocks_v0.11.1.zip" style="display: inline-block; background: #0b7fab; color: white; text-decoration: none; padding: 10px 22px; border-radius: 30px; font-weight: bold;">⬇️ 下載 MBC_Pybricks_Blocks_v0.11.1.zip（305 KB）</a>
<p style="margin-bottom: 0; font-size: 0.9em;">MD5：<code>f1d5ee354a87b71a2dc49c2adf02a17a</code></p>
</div>

v0.11.0 起，Pybricks Code 右上角多了「**回報 MBC**」按鈕，遇到擴充的問題可以直接附截圖回報給 MBC Robot（見[回報問題給 MBC](#report)）。

---

## 你需要
- 電腦裝 **Google Chrome**（Windows、macOS、Linux 都可以）。
- 會用 Pybricks Code 的積木模式（「Code with blocks」檔）。
- 不需要帳號，不需要安裝其他軟體。

## 安裝（約 3 分鐘，每台電腦做一次）
1. **下載**：按上面的按鈕下載 `MBC_Pybricks_Blocks_v0.11.1.zip`。
2. **解壓縮**：Windows 在 zip 上按右鍵 →「解壓縮全部」；macOS 直接點兩下 zip。
   把解壓出來的資料夾放在**不會刪掉的地方**（例如「文件\MBC_Pybricks_Blocks」）。資料夾刪掉或搬走，擴充就會失效。

   ![解壓縮後的 MBC_Pybricks_Blocks 資料夾](/images/pybricks-blocks/install1-unzip.webp)
3. **打開擴充功能頁**：在 Chrome 網址列輸入 `chrome://extensions`，按 Enter。
4. **開啟開發人員模式**：把右上角「開發人員模式」切到開。

   ![chrome://extensions 右上角開啟開發人員模式](/images/pybricks-blocks/install2-devmode-zh.webp)
5. **載入**：按左上角「載入未封裝項目」，選第 2 步的資料夾（要選到**裡面有 manifest.json 的那一層**），按「選取資料夾」。

   ![按「載入未封裝項目」選擇解壓的資料夾](/images/pybricks-blocks/install3-load-zh.webp)
6. 清單裡出現「MBC Sensor blocks for Pybricks Code　0.11.1」就裝好了。

   ![擴充清單出現 MBC Sensor blocks for Pybricks Code 卡片](/images/pybricks-blocks/install4-card-zh.webp)
7. **打開 Pybricks Code**：到 <https://code.pybricks.com>（已經開著的分頁要重新整理），新增一個「Code with blocks」積木檔。
   左邊分類 Setup／Output／Input 下面會多出兩個有 MBC ROBOT 標誌的分類：
   - **MBC EXP6**：跟 Output 同色（藍色）。
   - **MBC Sensor**：跟 Input 同色（淺藍色）。

   ![Pybricks Code 積木模式多出 MBC EXP6 與 MBC Sensor 分類](/images/pybricks-blocks/categories.webp)
8. **先備份**：裝好或更新版本後，第一次打開 Pybricks Code，右下角會跳「先備份你的 Pybricks 程式」。
   - 按「**立刻備份**」：你全部的程式會存成 `pybricks-backup-日期_時間.zip`，放在 Chrome 的「下載」資料夾。看到「備份好了」再按「**已備份，繼續**」。
   - 按「**稍後**」：不會動任何檔案，但 MBC 函式庫也不會自動加入，下次開頁面會再問。

   ![右下角的備份提示](/images/pybricks-blocks/backup-prompt.webp)
   ![備份好了](/images/pybricks-blocks/backup-done.webp)

> 已經把 Pybricks Code 安裝成 App（桌面上的「Pybricks Code」圖示）也可以用：App 視窗會跟著同一個 Chrome 載入擴充，不用另外設定。

## 怎麼用
跟原廠感應器一樣：先把「設定（set up）」積木拖到 Setup 下面、選好埠，再到 program 下面用讀值或命令積木。

### MBC Sensor 分類
| 產品 | 主機 |
|---|---|
| 循行者 8 路／16 路 | SPIKE Prime、51515、EV3 |
| 測距者 2 路／8 路 | SPIKE Prime、51515、EV3 |
| 掌控者 PS2／PS4 遙控接收器 | SPIKE Prime、51515、EV3 |
| 神攝手通用版 UniCam | SPIKE Prime、51515 |
| 神攝手 WRO 版 HUE12 | SPIKE Prime、51515、EV3 |
| 共用：下命令、等到完成 | SPIKE Prime、51515 |

### MBC EXP6 分類（SPIKE Prime、51515）
1. **EXP6 本身**：設定積木選 EXP6 插在主機哪一孔（A～F），接著是連線、電池電壓、馬達讀值，以及馬達功率、持續轉、轉幾度、轉到角度、停止、雙馬達驅動等。
2. **MBC 感應器插在 EXP6 擴充孔**：例如「line8 = exp6 擴充孔 1 接循行者 8 路」。這裡只有設定積木；**讀值請用 MBC Sensor 分類裡同一種積木**，變數選這裡建立的名字就好。
3. **原廠感應器插在 EXP6 擴充孔**：顏色感應器（色碼、反射光、紅綠藍、色相、飽和度、明度）、超音波感應器（距離 mm）、力量感應器（0～100）。插上就能讀，不用設定。

> [!WARNING]
> **同步程式要用「等待（保持連線）」**：EXP6 大約 0.5 秒沒收到資料會自動停馬達。程式只有一個 program 時，要等待請用 MBC EXP6 分類裡的「等待 … 毫秒（保持連線）」，不要用一般的 wait。用了 Tasks（多工）時，函式庫會在背景自動保持連線，用哪個等待都可以。

## 第一次用到 MBC 積木時：一鍵加入函式庫
程式要用到 MBC 的函式庫檔，才能在主機上執行。擴充會看你的程式用了哪些積木，只列出需要的檔，例如：
- 循行者、測距者、掌控者、HUE12 → `MBC_sensors.py`
- 神攝手通用版 → `MBC_UniCam.py`
- EXP6 → `MBC_exp6_obj_Lib.py`；插 MBC 感應器時再加 `MBC_exp6_mbc_common.py` 和對應的產品檔（`MBC_exp6_line.py` 等）

右下角會跳出提示：
- **檔案還沒有**：按「**一鍵加入 MBC 函式庫**」，檔案就會放進你的 Pybricks 檔案清單。
- **檔案是舊的官方版**：按「**更新**」。
- **檔案你自己改過**：預設「**保留我的**」，不會被蓋掉。要換成擴充附的版本，按「備份後換成擴充版」，舊檔會先另存成 `檔名_backup_日期時間.py`。

![右下角列出需要的 MBC 函式庫檔，一鍵加入](/images/pybricks-blocks/library-prompt.webp)

## 檔案清單資料夾
程式一多，左邊的檔案清單就會變成一長串。擴充在檔案清單上面加了一排按鈕，讓你把檔案分到資料夾裡、展開或收合。資料夾只是**顯示的分法**，檔案內容和檔名都不會改。

- **新增資料夾**：按「**新資料夾 New folder**」，輸入名稱，按 Enter。
- **多層資料夾**：滑鼠移到資料夾標題上，會出現「＋」（新增子資料夾）、鉛筆（改名）、垃圾桶（刪除）。資料夾裡可以再開子資料夾，例如「第一關 → 任務 A」。
- **移動檔案**：把檔案**拖到**資料夾標題上；或在檔案上**按右鍵**，選要放進哪個資料夾。拖到「未分類」或右鍵選「未分類」就移回來。
- **移動資料夾**：資料夾也可以拖到別的資料夾，或按右鍵選位置；選「最上層」就移回最外層。資料夾不能移進自己或自己的子資料夾（會出現紅框）。
- **收合／展開**：點資料夾標題就能收合或展開。上排的「**全部收合**」「**全部展開**」一次處理全部資料夾。重新整理頁面、下次再打開 Pybricks Code，都會記得收合狀態。
- **刪除資料夾**：裡面的檔案和子資料夾會移到上一層（最外層的檔案回到「未分類」），**檔案不會被刪除**。
- **未分類**：還沒放進資料夾的檔案，都在清單最下面的「未分類」。

![檔案清單的多層資料夾](/images/pybricks-blocks/folders.webp)

![在檔案上按右鍵選要放進哪個資料夾](/images/pybricks-blocks/folder-menu.webp)

### 換電腦：匯出、匯入資料夾設定
資料夾的分法存在**這台電腦的這個瀏覽器**裡，**不在** Pybricks「Back up all files」的備份 zip 裡。要換電腦或換瀏覽器時：

1. **舊電腦**：按上排的「**匯出**」（往下的箭頭），會下載一個 `pybricks-folders-日期_時間.json`。
2. **新電腦**：先裝好擴充，按「**匯入**」（往上的箭頭）選這個 json，看到「會取代目前的資料夾分法」按確定。
3. **再還原程式**：用 Pybricks 的「Import a file」把備份 zip 匯回去。檔案會照檔名自動回到原本的資料夾（匯入後 14 天內有效）。

匯入完會跳出結果：對上幾個檔、幾個沒對上（已略過）。匯入只會改資料夾分法，檔案本身不會變動。

### 資料夾的限制
- 資料夾設定只存在這台電腦的這個瀏覽器。清除瀏覽資料、換電腦都會不見，記得用「匯出」留一份。
- 用 Pybricks「Duplicate」複製出來的檔，會放在「未分類」。
- 鍵盤上下鍵還是照 Pybricks 原本的順序移動（會經過收合起來的檔案），用滑鼠操作不受影響。
- 沒有裝擴充的電腦，看到的是 Pybricks 原本的檔案清單（沒有資料夾），檔案一樣都在。

<h2 id="report">回報問題給 MBC（v0.11.0 新增）</h2>

MBC 擴充有問題（分類不見、積木出錯、函式庫加不進去、資料夾怪怪的），可以在 Pybricks Code 裡直接附截圖回報。

> [!IMPORTANT]
> **回報是寄給 MBC Robot（contactmbcrobot@gmail.com），不是 Pybricks 團隊。** 回報不公開。Pybricks 本身的問題（藍牙連線、主機韌體、編輯器）請到 Pybricks 官方回報。

1. **入口**：Pybricks Code 右上角有 MBC ROBOT 標誌的「**回報 MBC／Report to MBC**」按鈕。
2. **先按一次 MBC 圖示（建議）**：按一下 Chrome 工具列上的 **MBC 圖示**（在拼圖圖示的選單裡，可以按圖釘固定在工具列），或按鍵盤 **Alt+Shift+R**。回報表單會直接打開，並附上目前畫面的截圖。之後在同一個分頁按「回報 MBC」，就不用每次確認（分頁重新整理或關掉之後，要再按一次）。
   - 沒先按的話，按「回報 MBC」時 Chrome 會問一次「**分享這個分頁**」：按「分享」就會附上畫面；按「取消」也沒關係，表單照樣打開。
   - 截圖也可以在表單裡按「**重拍畫面**」、按 Ctrl+V 貼上，或按「**選擇圖片**」加入，最多 3 張；按 × 刪掉不想附的圖。
3. **填表單**：「問題描述」必填（至少 5 個字，寫在哪一步、做了什麼、看到什麼）；「回覆用 email」選填，想要 MBC 回信再填。
4. 按「**送出**」。看到「**已寄給 MBC Robot，謝謝！**」和回報編號就完成了。之後詢問時告訴我們回報編號就好。

<p><img src="/images/pybricks-blocks/report-form.webp" alt="右上角的回報 MBC 按鈕與回報表單" style="width: 100%; max-width: 460px; height: auto;"> <img src="/images/pybricks-blocks/report-sent.webp" alt="回報表單顯示已寄給 MBC Robot 與回報編號" style="width: 100%; max-width: 460px; height: auto;"></p>

### 會送出哪些資訊
- 你寫的問題描述、回覆用 email（有填才送），以及表單裡的截圖。
- 環境資訊：擴充版本、Pybricks Code 版本、Blockly 版本、瀏覽器與作業系統、語言、視窗大小、是分頁還是 App、積木數量（其中幾個 MBC 積木）、Pybricks 選的主機類型與連線狀態（不含主機名稱）、擴充的相容檢查與備份狀態、時間。送出前可以在表單下面展開「**會一起送出的資訊**」先看。
- **你的程式預設不附**。要讓 MBC 看程式，才勾「**附上目前程式**」（只附目前打開的那一個檔）。
- 除了截圖裡看得到的畫面，不會送出你的其他檔案、檔名清單或資料夾設定。

### 寄不出去時
沒有網路或 MBC 的伺服器暫時連不上時，表單會顯示紅字，並給三條退路：
1. **重試**：網路恢復後再按一次。
2. **下載回報檔 zip**：把問題描述、環境資訊、截圖（有勾才含程式）存成 `MBC_report_日期時間.zip`，放在「下載」資料夾。
3. **用 email 寄**：會先下載回報檔，再打開你電腦的 email 程式，收件人 contactmbcrobot@gmail.com、主旨和內容都填好了，**記得把剛下載的 zip 附上**再寄出。沒有設定 email 程式的話，用任何信箱把 zip 寄到 contactmbcrobot@gmail.com 也可以。

<p><img src="/images/pybricks-blocks/report-fallback.webp" alt="寄不出去時的三條退路：重試、下載回報檔、用 email 寄" style="width: 100%; max-width: 460px; height: auto;"></p>

## 從舊版更新
1. 下載新版 zip，解壓縮後**覆蓋**原本的資料夾（同一個位置）。
2. 到 `chrome://extensions`，在 MBC 卡片上按「重新載入」↻。
3. Pybricks Code 分頁重新整理。
4. 會再跳一次備份提示（每次更新版本都會），照安裝第 8 步做。
5. 函式庫有新版時，右下角會提示「更新」。

v0.11.1 跟 v0.11.0 不一樣的地方（只修問題，操作方式不變）：
- 修正：擴充暫停時，檔案裡的 MBC 積木欄位值全部保住；一次加入多個函式庫檔時不會按錯取代視窗；回報一次貼上多張圖都收得到、表單開著時重拍不會把表單拍進去；備份等存檔放寬到 20 秒；回報次數改成寄出成功才算。積木、下拉選項、存檔格式都沒變。

v0.11.0 跟 v0.10.0 不一樣的地方：
- 新增「回報問題給 MBC」：右上角「回報 MBC」按鈕、工具列 MBC 圖示、Alt+Shift+R（見[回報問題給 MBC](#report)）。為了截圖，擴充多了 activeTab 權限：只有你按 MBC 圖示或 Alt+Shift+R 時，才能拍那一個分頁的畫面；Chrome 不會因此多跳權限警告。
- 內附的 EXP6 函式庫 `MBC_exp6_obj_Lib.py` 換成新版（只改檔頭名稱），右下角會提示「更新」。
- 積木、下拉選項、存檔格式都沒變，舊檔照樣打得開。

v0.10.0 跟 v0.9.0 不一樣的地方：
- 左邊檔案清單可以分資料夾（多層）、拖拉或右鍵移動、收合展開，還能匯出、匯入資料夾設定（見「檔案清單資料夾」）。積木、下拉選項、存檔格式都沒變，舊檔照樣打得開。

v0.9.0 跟 v0.8.0 不一樣的地方：
- 每塊 MBC 積木最前面多了一個產品小圖示（照各產品電路板畫的線條圖），一眼看出是哪個產品。積木、下拉選項、存檔格式都沒變，舊檔照樣打得開。

v0.8.0 跟更舊的版本不一樣的地方：
- 分類從一個變兩個（MBC EXP6、MBC Sensor），顏色改成跟原廠 Output、Input 一樣。
- 新增神攝手通用版 UniCam、EXP6 六路馬達擴充器。
- 神攝手學校版、陀螺儀不再列在分類裡。**舊檔裡的這些積木照樣打得開、照樣能執行**，只是不能再拖出新的。

## 移除
`chrome://extensions` → MBC 卡片 →「移除」。你寫好的程式檔不會被刪；檔案清單會變回 Pybricks 原本的樣子（沒有資料夾）。

## 常見問題
**Q1. 別台電腦打不開我的積木檔？**
有用到 MBC 積木的檔案，在**沒有裝這個擴充**的電腦上，積木模式無法載入（Pybricks 不認得 MBC 積木）。請在那台電腦也照上面步驟安裝，再打開同一個檔案。檔案本身不會壞。上課前請先在每台學生電腦裝好；交作業、換電腦時也一樣。

**Q2. 看不到 MBC EXP6 或 MBC Sensor 分類？**
- 確認開的是「Code with blocks」積木檔，不是 Python 檔。
- `chrome://extensions` 裡 MBC 擴充是「開啟」狀態。
- Pybricks Code 分頁按 F5 重新整理。
- 解壓的資料夾有沒有被刪掉或搬走。
- **只看不到 MBC EXP6**：看 Pybricks 選的主機是不是 EV3。EV3 不支援 EXP6，EV3 專案只會有 MBC Sensor。

**Q3. EV3 專案少了一些積木？**
正常。EV3 專案不顯示 MBC EXP6 分類、神攝手通用版，也不顯示「共用：下命令」那段（EV3 不支援下命令）。埠會自動顯示 S1～S4。

**Q4. 埠顯示 A～F 還是 S1～S4？**
看專案的主機：Setup 裡放了 EV3 主機積木、或連著 EV3，就顯示 S1～S4；其他主機顯示 A～F。已經放好的積木不會自動改埠。

**Q5. Pybricks Code 更新之後，擴充不能用了？**
這個擴充是**非官方**的，Pybricks 改版時可能暫時失效（分類不見、積木出錯），這時右下角會跳提示。請回到這一頁下載最新版，也可以按右上角「回報 MBC」告訴我們。新版還沒出來之前，可以先用 Python 寫法（`from MBC_sensors import ...`、`from MBC_exp6_obj_Lib import MBC_EXP6`），[互動教學](/learn/index.md)有完整範例。

**Q6. Chrome 每次開啟都提醒「停用開發人員模式擴充功能」？**
這是 Chrome 對「載入未封裝」擴充的一般提醒，按「X」關掉即可，不要按「停用」。

**Q7. 學校的 Chromebook 或統一管理的電腦不能開開發人員模式？**
統一管理的電腦常會鎖住開發人員模式，請學校 IT 允許載入這個擴充。

**Q8. 這個擴充會收集資料嗎？**
平常不會：不連網、不收集任何資料，只在 code.pybricks.com 這個網站上執行，資料夾設定只存在你自己的瀏覽器裡。**只有你在「回報問題給 MBC」表單按「送出」時**，才會把表單內容（問題描述、email、截圖、環境資訊，有勾才含程式）寄給 MBC Robot，不會寄給 Pybricks 團隊或其他人。

**Q9. 為什麼擴充裡的文字是中英並列？**
MBC Robot 在台灣，所有積木名稱和提示都同時顯示中文和英文，兩種語言的使用者都能用。
