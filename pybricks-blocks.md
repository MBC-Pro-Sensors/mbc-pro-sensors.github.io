<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- toc: h4 -->
# 🧩 Pybricks 積木擴充（MBC Sensor blocks）

Chrome 擴充：讓 Pybricks Code（code.pybricks.com，支援 3.1 和 3.2）的積木模式多出 MBC Expander 與 MBC Sensor 兩個分類，循行者、測距者、掌控者、神攝手和 EXP6 六路馬達擴充器、EXP3 三孔擴充器都能像原廠感應器一樣拖積木寫程式，左邊的檔案清單還能分資料夾收納。

<style>#notice + blockquote p:not(.callout-title) { font-weight: 400; }</style>
<div id="notice"></div>

> [!IMPORTANT]
> **聲明與隱私說明**
>
> **一、開發者**
>
> 本擴充功能（MBC Sensor blocks for Pybricks Code）由少伯創意機器人有限公司（MBC Robot，下稱「本公司」）獨立開發及維護，與 Pybricks 團隊及樂高集團均無隸屬、合作、授權或背書關係。有關本擴充功能之問題，請向本公司提出，勿向 Pybricks 團隊提出。
>
> **二、使用者程式及資料**
>
> 1. 本擴充功能不會自動蒐集、上傳或傳送使用者之程式、檔案或使用紀錄。
> 2. 僅於使用者主動開啟「回報 MBC」表單並按下「送出」時，始將表單內容傳送予本公司；使用者之程式及畫面截圖，非經使用者自行選擇附加，均不傳送。
> 3. 回報內容僅供本公司處理該次問題之用，不予公開，亦不提供予任何第三人（包括 Pybricks 團隊），並於問題處理完畢後六個月內刪除。
> 4. 本擴充功能之原始碼隨下載檔完整提供，未經混淆，使用者得自行檢視。
>
> **三、授權及商標**
>
> 1. 使用 Pybricks Code 積木模式須具備 Pybricks 之有效授權；本擴充功能不提供亦不規避該授權，且未複製或散布 Pybricks 之程式碼。
> 2. LEGO®、SPIKE™ 及 MINDSTORMS® 為樂高集團之商標，樂高集團並未贊助、授權或背書本網站或本擴充功能。本頁提及 Pybricks 及上述名稱，僅為說明相容性。

<div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.3); border-radius: 12px; padding: 22px; margin: 20px 0;">
<p style="margin-top: 0;"><b>MBC Sensor blocks for Pybricks Code v0.12.1</b>（2026-12-19）：Google Chrome（Windows、macOS、Linux），支援 Pybricks Code 3.1 和 3.2，不需要帳號，不需要安裝其他軟體。</p>
<a href="/downloads/MBC_Pybricks_Blocks_v0.12.1.zip" style="display: inline-block; background: #0b7fab; color: white; text-decoration: none; padding: 10px 22px; border-radius: 30px; font-weight: bold;">⬇️ 下載 MBC_Pybricks_Blocks_v0.12.1.zip（327 KB）</a>
<p style="margin-bottom: 0; font-size: 0.9em;">MD5：<code>c70d6607af8895f3ffa51f5fa8b8a326</code></p>
</div>

v0.11.0 起，Pybricks Code 右上角多了「**回報 MBC**」按鈕，遇到擴充的問題可以直接回報給 MBC Robot（截圖要你自己按「拍目前畫面」才會附；見[回報問題給 MBC](#report)）。

---

## 你需要
- 電腦裝 **Google Chrome**（Windows、macOS、Linux 都可以）。
- 會用 Pybricks Code 的積木模式（「Code with blocks」檔）。支援 **Pybricks Code 3.1 和 3.2**（網址都是 code.pybricks.com，Pybricks 更新時會自動換新版）。
- 不需要帳號，不需要安裝其他軟體。

## 安裝（約 3 分鐘，每台電腦做一次）
1. **下載**：按上面的按鈕下載 `MBC_Pybricks_Blocks_v0.12.1.zip`。
2. **解壓縮**：Windows 在 zip 上按右鍵 →「解壓縮全部」；macOS 直接點兩下 zip。
   把解壓出來的資料夾放在**不會刪掉的地方**（例如「文件\MBC_Pybricks_Blocks」）。資料夾刪掉或搬走，擴充就會失效。

   ![解壓縮後的 MBC_Pybricks_Blocks 資料夾](/images/pybricks-blocks/install1-unzip.webp)
3. **打開擴充功能頁**：在 Chrome 網址列輸入 `chrome://extensions`，按 Enter。
4. **開啟開發人員模式**：把右上角「開發人員模式」切到開。

   ![chrome://extensions 右上角開啟開發人員模式](/images/pybricks-blocks/install2-devmode-zh.webp)
5. **載入**：按左上角「載入未封裝項目」，選第 2 步的資料夾（要選到**裡面有 manifest.json 的那一層**），按「選取資料夾」。

   ![按「載入未封裝項目」選擇解壓的資料夾](/images/pybricks-blocks/install3-load-zh.webp)
6. 清單裡出現「MBC Sensor blocks for Pybricks Code　0.12.1」就裝好了。

   ![擴充清單出現 MBC Sensor blocks for Pybricks Code 卡片](/images/pybricks-blocks/install4-card-zh.webp)
7. **打開 Pybricks Code**：到 <https://code.pybricks.com>（已經開著的分頁要重新整理），新增一個「Code with blocks」積木檔。
   左邊分類 Setup／Output／Input 下面會多出兩個有 MBC ROBOT 標誌的分類（Pybricks 3.2 的分類名稱會跟著介面語言顯示，例如中文介面是「搭建／输出／输入」）：
   - **MBC Expander**：跟 Output 同色（藍色），EXP6 和 EXP3 都在這裡。
   - **MBC Sensor**：跟 Input 同色（淺藍色）。

   ![Pybricks Code 積木模式多出 MBC Expander 與 MBC Sensor 分類（圖為 3.2 中文介面，MBC Expander 選取中）](/images/pybricks-blocks/categories.webp)
8. **先備份**：裝好或更新版本後，第一次打開 Pybricks Code，右下角會跳「先備份你的 Pybricks 程式」。如果檔案清單是空的（還沒有任何程式），就不會跳，可以直接往下做。
   - 按「**立刻備份**」：你全部的程式會存成 `pybricks-backup-日期_時間.zip`，放在 Chrome 的「下載」資料夾。看到「備份好了」再按「**已備份，繼續**」。
   - 按「**稍後**」：不會動任何檔案，但 MBC 函式庫也不會自動加入，下次開頁面會再問。

   ![右下角的備份提示](/images/pybricks-blocks/backup-prompt.webp)
   ![備份好了](/images/pybricks-blocks/backup-done.webp)

> 已經把 Pybricks Code 安裝成 App（桌面上的「Pybricks Code」圖示）也可以用：App 視窗會跟著同一個 Chrome 載入擴充，不用另外設定。

## 怎麼用
跟原廠感應器一樣：先把「設定（set up）」積木拖到 Setup 下面、選好埠，再到 program 下面用讀值或命令積木。

每一塊積木的圖、做什麼、回傳值和產生的 Python，見[積木指令說明](#block-reference)。

### MBC Sensor 分類
| 產品 | 主機 |
|---|---|
| 循行者 8 路／16 路 | SPIKE Prime、51515、EV3 |
| 測距者 2 路／8 路 | SPIKE Prime、51515、EV3 |
| 掌控者 PS2／PS4 遙控接收器 | SPIKE Prime、51515、EV3 |
| 神攝手通用版 UniCam | SPIKE Prime、51515 |
| 神攝手 WRO 版 HUE12 | SPIKE Prime、51515、EV3 |
| 共用：下命令、等到完成 | SPIKE Prime、51515 |

### MBC Expander 分類（SPIKE Prime、51515）
1. **擴充器本身**：設定積木有兩顆，選擴充器插在主機哪一孔（A～F）：
   - **EXP6 六路馬達擴充器**：擴充孔 1～6。
   - **EXP3 三孔擴充器**：擴充孔 1～3，馬達電源由主機那一孔供應。變數是 EXP3 時，孔號下拉只列 1～3。

   其他積木 EXP6、EXP3 共用（變數選你建立的名字）：連線、電池電壓、馬達讀值、**保護狀態**（正在發生的保護，例如限流、某一孔過流；`[]`＝正常），以及馬達功率、持續轉、轉幾度、轉到角度、停止、雙馬達驅動等。
2. **MBC 感應器插在擴充孔**：例如「line8 = exp6 擴充孔 1 接循行者 8 路」。這裡只有設定積木；**讀值請用 MBC Sensor 分類裡同一種積木**，變數選這裡建立的名字就好。
3. **原廠感應器插在擴充孔**：顏色感應器（色碼、反射光、紅綠藍、色相、飽和度、明度）、超音波感應器（距離 mm）、力量感應器（0～100）。插上就能讀，不用設定。

> [!WARNING]
> **同步程式要保持連線**：EXP6／EXP3 大約 0.5 秒沒收到資料會自動停馬達。程式只有一個 program 時，要等待請用 MBC Expander 分類裡的「等待 … 毫秒（保持連線）」；v0.12.0 起，工作區有擴充器設定積木時，原廠的「wait」積木也會自動變成保持連線的等待。用了 Tasks（多工）時，函式庫會在背景自動保持連線，用哪個等待都可以。

<h2 id="block-reference">積木指令說明</h2>

下面每一塊積木的圖都是從 Pybricks Code 直接匯出的（擴充 v0.11.1；EXP3 設定、保護狀態等 v0.12 新增或改字的積木是 v0.12.1 匯出），跟你在抽屜裡看到的一樣。積木上的文字是中英並列，中文頁和英文頁看到的積木相同。每個產品先看「完整範例」，要查某一塊再展開「全部積木」。

<h3 id="ref-drawers">先找到分類</h3>

左邊分類列 Input 下面，紅框就是 **MBC Sensor**（循行者、測距者、掌控者、神攝手）和 **MBC Expander**（EXP6 六路、EXP3 三孔擴充器）。點一下，右邊會打開那一類的積木抽屜。

<div class="mbc-scroll mbc-shot"><a class="mbc-zoom" href="/images/pybricks-blocks/drawer-mbc-sensor.webp" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/drawer-mbc-sensor.webp" width="1153" height="574" alt="Pybricks Code 左邊分類列的 MBC Sensor（紅框），右邊打開了它的積木抽屜" loading="lazy" decoding="async" style="--w:1153px"></a></div>

<div class="mbc-scroll mbc-shot"><a class="mbc-zoom" href="/images/pybricks-blocks/drawer-mbc-exp6.webp" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/drawer-mbc-exp6.webp" width="1153" height="709" alt="Pybricks Code 左邊分類列的 MBC Expander（紅框），右邊打開了它的積木抽屜" loading="lazy" decoding="async" style="--w:1153px"></a></div>

- 「主機」欄：SPIKE Prime 和 51515（Robot Inventor）用一樣的積木。EV3 專案的 MBC Sensor 抽屜只有循行者、測距者、掌控者、HUE12，埠會自動變成 S1～S4：

<div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_setup__ev3.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_setup__ev3.svg" width="421" height="63" alt="積木：line8 = MBC 循行者 8 路 Line8 on S3" loading="lazy" decoding="async" style="--w:421px"></a></div>

- 設定積木放在 **set up** 下面；讀值積木（圓頭）放進 print、if、變數等格子裡；命令積木（方頭）一塊一塊接在 **program** 下面。
- 下拉選項（▼）可以換讀的值、第幾路、第幾孔；「Python」是這塊積木在右邊程式窗格產生的程式。

<nav class="mbc-jump" aria-label="積木指令說明：跳到產品">
<p class="mbc-jump-g"><span>MBC Sensor</span><a href="#ref-line8">循行者 8 路</a><a href="#ref-line16">循行者 16 路</a><a href="#ref-laser2">測距者 2 路</a><a href="#ref-laser8">測距者 8 路</a><a href="#ref-gamepad">掌控者 PS2／PS4</a><a href="#ref-unicam">神攝手通用版 UniCam</a><a href="#ref-hue12">神攝手 WRO 版 HUE12</a><a href="#ref-common">共用：下命令、等到完成</a></p>
<p class="mbc-jump-g"><span>MBC Expander</span><a href="#ref-exp6">擴充器本身（EXP6／EXP3）</a><a href="#ref-exp6-mbc">MBC 感應器插在 EXP6</a><a href="#ref-exp6-lego">原廠感應器插在 EXP6</a></p>
</nav>

<h3 id="ref-sensor">MBC Sensor 分類的積木</h3>

<h4 id="ref-line8">循行者 8 路</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/line8.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/line8.svg" width="507" height="387" alt="完整範例積木：循行者 8 路（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:507px"></a></div>

```python
from pybricks.parameters import Port
from pybricks.tools import wait

from MBC_sensors import MBC_LINE8

# Set up.
line8 = MBC_LINE8(Port.C)


# The main program starts here.
while True:
    print(line8.pos8())
    print(line8.ir_ch(1))
    wait(100)
```

<details class="mbc-all"><summary>全部積木（4 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_line8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_setup.svg" width="413" height="63" alt="積木：line8 = MBC 循行者 8 路 Line8 on …" loading="lazy" decoding="async" style="--w:413px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立物件：選感應器插在主機哪一孔（SPIKE A～F、EV3 S1～S4），放在 Setup 下面。變數名稱預設 <code>line8</code>，可以改。專案裡要有 <code>MBC_sensors.py</code>。</p><p class="blk-py"><span>Python</span><code translate="no">line8 = MBC_LINE8(Port.C)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_value.svg" width="357" height="53" alt="積木：line8 …" loading="lazy" decoding="async" style="--w:357px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">讀一個值，從下拉選。線在左＝負、線在右＝正（站在車後面往前看，第 1 路在最左邊）。</p><p class="blk-py"><span>Python</span><code translate="no">line8.pos8()</code></p></td><td data-label="回傳值／範圍"><code>pos8</code>：-8～8<br><code>pos100</code>：-100～100<br><code>width</code>：幾路踩在線上（0＝沒看到線）<br><code>junction</code>：0 沒線、1 一條線、2 以上＝路口或岔路<br><code>bin_raw</code>／<code>bitmap</code>：位元圖，第 1 路＝bit0<br><code>junction_name</code>：none／line／junction<br><code>on_sensors</code>：踩在線上的是哪幾路（list）<br><code>ir_calibration</code>：每一路光值（list）<br><code>edge_l</code>／<code>edge_r</code>：最左／最右一路光值<br><code>read_all</code>：全部的值（dict，只有 SPIKE）<br><code>device_id</code>：(ID, 硬體, 韌體版字)；<code>firmware_version</code>：(主版, 次版)</td><td data-label="主機">SPIKE Prime、51515、EV3（標「只有 SPIKE」的選項 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_ir">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_ir.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_ir.svg" width="345" height="53" alt="積木：line8 第 … 路光值 ir_ch" loading="lazy" decoding="async" style="--w:345px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">第 ch 路的校準後光值（1＝最左邊）。</p><p class="blk-dd">下拉選項：1～8</p><p class="blk-py"><span>Python</span><code translate="no">line8.ir_ch(1)</code></p></td><td data-label="回傳值／範圍">SPIKE、EV3 都是 0～100</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_ok.svg" width="323" height="52" alt="積木：line8 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:323px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最近一次有沒有讀到感應器（拔線、沒接上＝False）。</p><p class="blk-py"><span>Python</span><code translate="no">line8.sensor_ok()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-line16">循行者 16 路</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/line16.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/line16.svg" width="544" height="387" alt="完整範例積木：循行者 16 路（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:544px"></a></div>

```python
from pybricks.parameters import Port
from pybricks.tools import wait

from MBC_sensors import MBC_LINE16

# Set up.
line16 = MBC_LINE16(Port.C)


# The main program starts here.
while True:
    print(line16.pos16())
    print(line16.ir_ch(1))
    wait(100)
```

<details class="mbc-all"><summary>全部積木（4 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_line16_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_setup.svg" width="441" height="63" alt="積木：line16 = MBC 循行者 16 路 Line16 on …" loading="lazy" decoding="async" style="--w:441px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立物件：選感應器插在主機哪一孔（SPIKE A～F、EV3 S1～S4），放在 Setup 下面。變數名稱預設 <code>line16</code>，可以改。專案裡要有 <code>MBC_sensors.py</code>。</p><p class="blk-py"><span>Python</span><code translate="no">line16 = MBC_LINE16(Port.C)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_value.svg" width="394" height="53" alt="積木：line16 …" loading="lazy" decoding="async" style="--w:394px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">讀一個值，從下拉選。線在左＝負、線在右＝正（站在車後面往前看，第 1 路在最左邊）。</p><p class="blk-py"><span>Python</span><code translate="no">line16.pos16()</code></p></td><td data-label="回傳值／範圍"><code>pos16</code>：-16～16<br><code>pos100</code>：-100～100<br><code>width</code>：幾路踩在線上（0＝沒看到線）<br><code>junction</code>：0 沒線、1 一條線、2 以上＝路口或岔路<br><code>bin_raw</code>／<code>bitmap</code>：位元圖，第 1 路＝bit0<br><code>junction_name</code>：none／line／junction<br><code>on_sensors</code>：踩在線上的是哪幾路（list）<br><code>ir_calibration</code>：每一路光值（list）<br><code>edge_l</code>／<code>edge_r</code>：最左／最右一路光值<br><code>read_all</code>：全部的值（dict，只有 SPIKE）<br><code>device_id</code>：(ID, 硬體, 韌體版字)；<code>firmware_version</code>：(主版, 次版)</td><td data-label="主機">SPIKE Prime、51515、EV3（標「只有 SPIKE」的選項 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_ir">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_ir.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_ir.svg" width="354" height="53" alt="積木：line16 第 … 路光值 ir_ch" loading="lazy" decoding="async" style="--w:354px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">第 ch 路的校準後光值（1＝最左邊）。</p><p class="blk-dd">下拉選項：1～16</p><p class="blk-py"><span>Python</span><code translate="no">line16.ir_ch(1)</code></p></td><td data-label="回傳值／範圍">SPIKE 0～15；EV3 1～9（EV3 兩路壓成一格）</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_ok.svg" width="332" height="52" alt="積木：line16 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:332px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最近一次有沒有讀到感應器（拔線、沒接上＝False）。</p><p class="blk-py"><span>Python</span><code translate="no">line16.sensor_ok()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser2">測距者 2 路</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/laser2.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/laser2.svg" width="558" height="387" alt="完整範例積木：測距者 2 路（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:558px"></a></div>

```python
from pybricks.parameters import Port
from pybricks.tools import wait

from MBC_sensors import MBC_LASER2

# Set up.
laser2 = MBC_LASER2(Port.D)


# The main program starts here.
while True:
    print(laser2.left())
    print(laser2.ch(1))
    wait(100)
```

<details class="mbc-all"><summary>全部積木（5 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_laser2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_setup.svg" width="414" height="63" alt="積木：laser2 = MBC 測距者 2 路 Laser2 on …" loading="lazy" decoding="async" style="--w:414px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立物件：選感應器插在主機哪一孔（SPIKE A～F、EV3 S1～S4），放在 Setup 下面。變數名稱預設 <code>laser2</code>，可以改。專案裡要有 <code>MBC_sensors.py</code>。</p><p class="blk-py"><span>Python</span><code translate="no">laser2 = MBC_LASER2(Port.D)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_value.svg" width="325" height="53" alt="積木：laser2 …" loading="lazy" decoding="async" style="--w:325px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">讀一個值，從下拉選。</p><p class="blk-py"><span>Python</span><code translate="no">laser2.left()</code></p></td><td data-label="回傳值／範圍"><code>left</code>／<code>right</code>／<code>average</code>／<code>min_distance</code>：公分，一般 0～120、遠距離模式 0～200<br><code>min_side</code>：-1 左、1 右、0<br><code>diff</code>：左減右（公分）<br><code>left_mm</code>／<code>right_mm</code>／<code>average_mm</code>：公釐，一般 0～1200、遠距離 0～2000<br><code>init_status</code>／<code>fault_status</code>：[左, 右]（只有 SPIKE）<br><code>read_all</code>：dict（只有 SPIKE）<br><code>device_id</code>：(ID, 硬體, 韌體版字)；<code>firmware_version</code>：(主版, 次版)（只有 SPIKE）</td><td data-label="主機">SPIKE Prime、51515、EV3（標「只有 SPIKE」的選項 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_ch">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_ch.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_ch.svg" width="408" height="53" alt="積木：laser2 雷射 … 距離 ch (cm)" loading="lazy" decoding="async" style="--w:408px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">第 ch 個雷射的距離（1＝左、2＝右）。</p><p class="blk-dd">下拉選項：1 左 left、2 右 right</p><p class="blk-py"><span>Python</span><code translate="no">laser2.ch(1)</code></p></td><td data-label="回傳值／範圍">公分，一般 0～120、遠距離 0～200</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_isok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_isok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_isok.svg" width="448" height="53" alt="積木：laser2 雷射 … 正常 is_ok (SPIKE)" loading="lazy" decoding="async" style="--w:448px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">這個雷射開機成功，而且目前沒有故障。</p><p class="blk-dd">下拉選項：1 左 left、2 右 right</p><p class="blk-py"><span>Python</span><code translate="no">laser2.is_ok(1)</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515（EV3 抽屜裡也有這塊，但 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_ok.svg" width="314" height="52" alt="積木：laser2 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:314px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最近一次有沒有讀到感應器（拔線、沒接上＝False）。</p><p class="blk-py"><span>Python</span><code translate="no">laser2.sensor_ok()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser8">測距者 8 路</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/laser8.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/laser8.svg" width="578" height="387" alt="完整範例積木：測距者 8 路（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:578px"></a></div>

```python
from pybricks.parameters import Port
from pybricks.tools import wait

from MBC_sensors import MBC_LASER8

# Set up.
laser8 = MBC_LASER8(Port.D)


# The main program starts here.
while True:
    print(laser8.distances())
    print(laser8.ch(1))
    wait(100)
```

<details class="mbc-all"><summary>全部積木（5 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_laser8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_setup.svg" width="429" height="63" alt="積木：laser8 = MBC 測距者 8 路 Laser8 on …" loading="lazy" decoding="async" style="--w:429px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立物件：選感應器插在主機哪一孔（SPIKE A～F、EV3 S1～S4），放在 Setup 下面。變數名稱預設 <code>laser8</code>，可以改。專案裡要有 <code>MBC_sensors.py</code>。</p><p class="blk-py"><span>Python</span><code translate="no">laser8 = MBC_LASER8(Port.D)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_value.svg" width="428" height="53" alt="積木：laser8 …" loading="lazy" decoding="async" style="--w:428px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">讀一個值，從下拉選。方向：0＝正前方、負＝CH1 那一側、正＝CH8 那一側。</p><p class="blk-py"><span>Python</span><code translate="no">laser8.distances()</code></p></td><td data-label="回傳值／範圍"><code>distances</code>：8 顆的距離（list，公分）<br><code>min_direction</code>／<code>nearest_dir</code>：-8～8<br><code>max_direction</code>：-7～7<br><code>min_distance</code>／<code>max_distance</code>：公分<br><code>nearest_mm</code>／<code>front_mm</code>：公釐<br><code>init_status</code>／<code>fault_status</code>：8 個 True／False（只有 SPIKE）<br><code>read_all</code>：dict（只有 SPIKE）<br><code>device_id</code>：(ID, 硬體, 韌體版字)；<code>firmware_version</code>：(主版, 次版)（只有 SPIKE）</td><td data-label="主機">SPIKE Prime、51515、EV3（標「只有 SPIKE」的選項 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_ch">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_ch.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_ch.svg" width="373" height="53" alt="積木：laser8 第 … 顆距離 ch (cm)" loading="lazy" decoding="async" style="--w:373px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">第 ch 顆（1～8）的距離。</p><p class="blk-dd">下拉選項：1～8</p><p class="blk-py"><span>Python</span><code translate="no">laser8.ch(1)</code></p></td><td data-label="回傳值／範圍">公分</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_isok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_isok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_isok.svg" width="413" height="53" alt="積木：laser8 第 … 顆正常 is_ok (SPIKE)" loading="lazy" decoding="async" style="--w:413px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">第 ch 顆開機成功，而且目前沒有故障。</p><p class="blk-dd">下拉選項：1～8</p><p class="blk-py"><span>Python</span><code translate="no">laser8.is_ok(1)</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515（EV3 抽屜裡也有這塊，但 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_ok.svg" width="330" height="52" alt="積木：laser8 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:330px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最近一次有沒有讀到感應器（拔線、沒接上＝False）。</p><p class="blk-py"><span>Python</span><code translate="no">laser8.sensor_ok()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-gamepad">掌控者 PS2／PS4</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/gamepad.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/gamepad.svg" width="671" height="431" alt="完整範例積木：掌控者 PS2／PS4（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:671px"></a></div>

```python
from pybricks.parameters import Port
from pybricks.tools import wait

from MBC_sensors import MBC_GAMEPAD

# Set up.
pad = MBC_GAMEPAD(Port.B)


# The main program starts here.
while True:
    pad.update()
    print(pad.stick('LX'))
    print(pad.pressed('CROSS'))
    wait(100)
```

<details class="mbc-all"><summary>全部積木（8 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_gamepad_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_setup.svg" width="479" height="63" alt="積木：pad = MBC 掌控者 PS2／PS4 Gamepad on …" loading="lazy" decoding="async" style="--w:479px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立物件：選感應器插在主機哪一孔（SPIKE A～F、EV3 S1～S4），放在 Setup 下面。變數名稱預設 <code>pad</code>，可以改。專案裡要有 <code>MBC_sensors.py</code>。 PS2、PS4 接收器都用這一塊。</p><p class="blk-py"><span>Python</span><code translate="no">pad = MBC_GAMEPAD(Port.B)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_update">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_update.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_update.svg" width="313" height="62" alt="積木：pad 讀一次手把 update()" loading="lazy" decoding="async" style="--w:313px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">從接收器讀一次最新的按鍵和搖桿。每一圈迴圈開頭放一次，後面的按鍵、搖桿積木都用這一次讀到的資料。</p><p class="blk-py"><span>Python</span><code translate="no">pad.update()</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_value.svg" width="418" height="53" alt="積木：pad …" loading="lazy" decoding="async" style="--w:418px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">讀一個值，從下拉選（先放「讀一次手把 update()」）。</p><p class="blk-py"><span>Python</span><code translate="no">pad.buttons()</code></p></td><td data-label="回傳值／範圍"><code>buttons</code>：全部按鍵合成一個數字 0～65535（沒按＝0）<br><code>any_pressed</code>：True／False<br><code>connected</code>：手把有沒有連上接收器<br><code>kind</code>：'PS2'、'PS4'，認不出來＝'UNKNOWN'<br><code>battery</code>：0～100，PS4／PS5 才有、PS2 一直是 0（只有 SPIKE）<br><code>buttons_psx</code>：PSX 排列的按鍵數字（只有 SPIKE）<br><code>device_id</code>：(ID, 硬體, 韌體版字)；<code>firmware_version</code>：(主版, 次版)</td><td data-label="主機">SPIKE Prime、51515、EV3（標「只有 SPIKE」的選項 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_pressed">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_pressed.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_pressed.svg" width="402" height="53" alt="積木：pad 按住 … pressed" loading="lazy" decoding="async" style="--w:402px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">這個鍵有沒有被按住。</p><p class="blk-dd">下拉選項：✕ 叉 CROSS、● 圓 CIRCLE、■ 方 SQUARE、▲ 三角 TRIANGLE、↑ 上 UP、↓ 下 DOWN、← 左 LEFT、→ 右 RIGHT、L1、R1、L2、R2、L3 (左搖桿按下 left stick)、R3 (右搖桿按下 right stick)、SELECT／SHARE、START／OPTIONS</p><p class="blk-py"><span>Python</span><code translate="no">pad.pressed('CROSS')</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_stick">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_stick.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_stick.svg" width="521" height="53" alt="積木：pad 搖桿 … 位置 stick (1~9)" loading="lazy" decoding="async" style="--w:521px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">搖桿位置。</p><p class="blk-dd">下拉選項：LX 左搖桿左右 left X、LY 左搖桿上下 left Y、RX 右搖桿左右 right X、RY 右搖桿上下 right Y</p><p class="blk-py"><span>Python</span><code translate="no">pad.stick('LX')</code></p></td><td data-label="回傳值／範圍">1～9（5＝中間）</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_stickc">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_stickc.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_stickc.svg" width="600" height="53" alt="積木：pad 搖桿 … 位置 stick_centered (-4~4)" loading="lazy" decoding="async" style="--w:600px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">搖桿位置減 5，中間是 0。</p><p class="blk-dd">下拉選項：LX 左搖桿左右 left X、LY 左搖桿上下 left Y、RX 右搖桿左右 right X、RY 右搖桿上下 right Y</p><p class="blk-py"><span>Python</span><code translate="no">pad.stick_centered('LX')</code></p></td><td data-label="回傳值／範圍">-4～4（0＝中間）</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_pressedpsx">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_pressedpsx.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_pressedpsx.svg" width="532" height="53" alt="積木：pad 按住 … pressed_psx (PSX, SPIKE)" loading="lazy" decoding="async" style="--w:532px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">用 PSX 排列判斷這個鍵有沒有被按住。</p><p class="blk-dd">下拉選項：✕ 叉 CROSS、● 圓 CIRCLE、■ 方 SQUARE、▲ 三角 TRIANGLE、↑ 上 UP、↓ 下 DOWN、← 左 LEFT、→ 右 RIGHT、L1、R1、L2、R2、L3 (左搖桿按下 left stick)、R3 (右搖桿按下 right stick)、SELECT／SHARE、START／OPTIONS</p><p class="blk-py"><span>Python</span><code translate="no">pad.pressed_psx('CROSS')</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515（EV3 抽屜裡也有這塊，但 EV3 讀不到）</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_ok.svg" width="315" height="52" alt="積木：pad 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:315px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最近一次有沒有讀到感應器（拔線、沒接上＝False）。</p><p class="blk-py"><span>Python</span><code translate="no">pad.sensor_ok()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-unicam">神攝手通用版 UniCam</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/unicam.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/unicam.svg" width="786" height="387" alt="完整範例積木：神攝手通用版 UniCam（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:786px"></a></div>

```python
from pybricks.parameters import Port
from pybricks.tools import wait

from MBC_UniCam import UniCam

# Set up.
cam = UniCam(Port.E, 13)


# The main program starts here.
while True:
    print(cam.mode_number())
    print(cam.hue(1))
    wait(100)
```

<details class="mbc-all"><summary>全部積木（19 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_unicam_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_setup.svg" width="786" height="63" alt="積木：cam = MBC 神攝手通用版 UniCam on … 相機模式 mode …" loading="lazy" decoding="async" style="--w:786px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立神攝手物件，選插在主機哪一孔，並把相機切到選的模式。專案裡要有 <code>MBC_UniCam.py</code>。積木上用方括號標的模式要跟這裡選的一樣，用錯模式執行時會出現 ValueError。</p><p class="blk-dd">下拉選項：11 顏色追蹤・最多色 tracking max、12 顏色追蹤・多色 multi、13 顏色追蹤・標準 standard、14 顏色追蹤・精細 fine、21 座標取色・色相 spot H、22 座標取色・色相＋飽和 H+S、23 座標取色・色相＋飽和＋明度 H+S+V、30 照順序給色號 colour order、41 循線・黑線 black line、42 循線・白線 white line、43 循線・色線 colour line、51 物體偵測・物體清單 object list、52 物體偵測・物體詳細 object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam = UniCam(Port.E, 13)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_value.svg" width="366" height="53" alt="積木：cam …" loading="lazy" decoding="async" style="--w:366px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">每個模式都能讀的值。拔線不會停，回傳上一次的值。</p><p class="blk-dd">下拉選項：模式編號 mode_number、相機還在做上一個命令 busy、是神攝手通用版 is_unicam、感應器身分 device_id、韌體版本 firmware_version</p><p class="blk-py"><span>Python</span><code translate="no">cam.mode_number()</code></p></td><td data-label="回傳值／範圍"><code>mode_number</code>：目前模式（11～52）<br><code>busy</code>／<code>is_unicam</code>：True／False<br><code>device_id</code>：(ID, 硬體, 韌體版字)；<code>firmware_version</code>：(主版, 次版)</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_modev">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_modev.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_modev.svg" width="447" height="53" alt="積木：cam …" loading="lazy" decoding="async" style="--w:447px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">各模式的整體讀值；方括號是能用的模式。</p><p class="blk-dd">下拉選項：[11~14] 這個模式給幾色 max_color、[11/12/14] 找到幾色 colors_found、[21~23] 這個模式給幾點 max_point、[30] 由左到右的色相碼 order (list)、[30] 總共幾塊 total、[51/52] 這個模式給幾個物體 max_object、[51] 畫面裡有幾個物體 object_count</p><p class="blk-py"><span>Python</span><code translate="no">cam.max_color()</code></p></td><td data-label="回傳值／範圍"><code>max_color</code>：11 給 14 色、12 給 7 色、13 給 4 色、14 給 2 色<br><code>max_point</code>：21 給 14 點、22 給 7 點、23 給 4 點<br><code>max_object</code>：51 給 4 個、52 給 2 個<br><code>object_count</code>：0～8<br><code>order</code>：由左到右的色相碼（list）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_color">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_color.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_color.svg" width="523" height="53" alt="積木：cam [11~14 顏色追蹤] 色 … 的 …" loading="lazy" decoding="async" style="--w:523px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">顏色追蹤（模式 11～14）：色 c＝相機上教的目標 c。</p><p class="blk-dd">下拉選項：1～14；位置 xy (X, Y)、X 座標 x、Y 座標 y、有看到 found、面積 % area [13/14]、(寬, 高) size [14]、第幾格 cell (欄, 列) [11]、有幾塊 count</p><p class="blk-py"><span>Python</span><code translate="no">cam.xy(1)</code></p></td><td data-label="回傳值／範圍">X 0～159、Y 0～119，(0, 0)＝沒看到<br><code>found</code>：True／False<br><code>area</code>：面積 %</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_point">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_point.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_point.svg" width="503" height="53" alt="積木：cam [21~23 座標取色] 點 … 的 …" loading="lazy" decoding="async" style="--w:503px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">座標取色（模式 21～23）：點 i 的顏色。</p><p class="blk-dd">下拉選項：1～14；色相碼 hue、飽和度 sat [22/23]、明度 val [23]、(色相, 飽和, 明度) hsv、顏色名稱 color (red…)</p><p class="blk-py"><span>Python</span><code translate="no">cam.hue(1)</code></p></td><td data-label="回傳值／範圍">色相碼 0～255：紅 0、黃 40、綠 80、青 120、藍 160、紫 200；241～248 白、249～255 黑<br><code>sat</code>／<code>val</code>：0～100</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_line">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_line.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_line.svg" width="484" height="53" alt="積木：cam [41~43 循線] …" loading="lazy" decoding="async" style="--w:484px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">循線（模式 41～43）的讀值。</p><p class="blk-dd">下拉選項：近處偏移 near (-100~100)、中段偏移 mid、遠處偏移 far、線角度 angle (-90~90)、近處線寬 % width、有線旗標 flags (近1+中2+遠4)、路口 junction (0 無 1 十字 2 T 3 左 4 右 5 盡頭)、路口距離 % junction_dist、近處線 (左緣, 右緣) edges、遠處線寬 % far_width、彩色標記線 (色號, 條數) marker、離線方向 lost (0 在線上 1 左 2 右)、循線全部 line_all (14 個值)</p><p class="blk-py"><span>Python</span><code translate="no">cam.near()</code></p></td><td data-label="回傳值／範圍">偏移 -100～100（線在左＝負、在右＝正）<br><code>angle</code>：-90～90<br><code>junction</code>：0 無、1 十字、2 T、3 左、4 右、5 盡頭<br><code>lost</code>：0 在線上、1 左、2 右<br><code>flags</code>：近 1＋中 2＋遠 4</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_object">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_object.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_object.svg" width="518" height="53" alt="積木：cam [51/52 物體偵測] 物體 … 的 …" loading="lazy" decoding="async" style="--w:518px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">物體偵測（模式 51／52）：物體 1＝面積最大。</p><p class="blk-dd">下拉選項：1～4；代碼 object、有沒有 object_found、色號 object_color (1~8)、形狀 object_shape (0~9)、形狀名稱 shape_name (圓、三角…)、位置 object_xy (X, Y)、(寬, 高) object_size [52]、面積 % object_area [52]</p><p class="blk-py"><span>Python</span><code translate="no">cam.object(1)</code></p></td><td data-label="回傳值／範圍"><code>object</code>：代碼＝色號×10＋形狀，0＝沒有<br><code>object_color</code>：1～8<br><code>object_shape</code>：0～9<br><code>object_xy</code>：X 0～159、Y 0～119</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_setmode">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_setmode.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_setmode.svg" width="567" height="63" alt="積木：cam 切換相機模式 set_mode …" loading="lazy" decoding="async" style="--w:567px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">程式中途換相機模式（存進相機，約多等 60 ms）。換完之後的讀值積木要用新模式的。</p><p class="blk-dd">下拉選項：11 顏色追蹤・最多色 tracking max、12 顏色追蹤・多色 multi、13 顏色追蹤・標準 standard、14 顏色追蹤・精細 fine、21 座標取色・色相 spot H、22 座標取色・色相＋飽和 H+S、23 座標取色・色相＋飽和＋明度 H+S+V、30 照順序給色號 colour order、41 循線・黑線 black line、42 循線・白線 white line、43 循線・色線 colour line、51 物體偵測・物體清單 object list、52 物體偵測・物體詳細 object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam.set_mode(13)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_light">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_light.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_light.svg" width="305" height="62" alt="積木：cam 補光燈 light … %" loading="lazy" decoding="async" style="--w:305px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">補光燈亮度（不存，相機重開機回選單設定）。相機韌體 2026-10-29 以後。</p><p class="blk-py"><span>Python</span><code translate="no">cam.light(50)</code></p></td><td data-label="回傳值／範圍">0～100 %（0＝關）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_lightmenu">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_lightmenu.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_lightmenu.svg" width="397" height="62" alt="積木：cam 補光燈回相機選單設定 light(None)" loading="lazy" decoding="async" style="--w:397px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">補光燈回到相機選單的設定。</p><p class="blk-py"><span>Python</span><code translate="no">cam.light(None)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_teach">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_teach.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_teach.svg" width="423" height="63" alt="積木：cam 用畫面中央的顏色教目標 … teach" loading="lazy" decoding="async" style="--w:423px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">用畫面中央的顏色登錄成目標 1～16（存進相機，每次都會重教）。</p><p class="blk-dd">下拉選項：1～16</p><p class="blk-py"><span>Python</span><code translate="no">cam.teach(1)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_clear">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_clear.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_clear.svg" width="306" height="63" alt="積木：cam 清除目標 … clear" loading="lazy" decoding="async" style="--w:306px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">清除目標 1～16。</p><p class="blk-dd">下拉選項：1～16</p><p class="blk-py"><span>Python</span><code translate="no">cam.clear(1)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_range">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_range.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_range.svg" width="917" height="63" alt="積木：cam 目標 … 色相範圍 … 飽和範圍 … 最小面積 … 搜尋方式 … target_range" loading="lazy" decoding="async" style="--w:917px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">調整一個目標的範圍；目標要先教過。</p><p class="blk-dd">下拉選項：1～16；不改 keep、鎖住上次那塊 Locked、每幀選最大塊 MaxArea</p><p class="blk-py"><span>Python</span><code translate="no">cam.target_range(1, 255, 255, 255, 0)</code></p></td><td data-label="回傳值／範圍">色相 1～119、飽和 0～31、面積 4～254；255＝不改</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_shapetol">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_shapetol.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_shapetol.svg" width="391" height="63" alt="積木：cam 形狀容許 … shape_tolerance" loading="lazy" decoding="async" style="--w:391px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">形狀容許度。</p><p class="blk-dd">下拉選項：1～5</p><p class="blk-py"><span>Python</span><code translate="no">cam.shape_tolerance(3)</code></p></td><td data-label="回傳值／範圍">1～5（3＝出廠）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_shape">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_shape.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_shape.svg" width="546" height="63" alt="積木：cam 目標色 … 指定形狀 … target_shape" loading="lazy" decoding="async" style="--w:546px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">物體偵測用：目標色 1～8 要找的形狀。</p><p class="blk-dd">下拉選項：1～8；不指定 any、圓 circle、橢圓 ellipse、三角 triangle、正方 square、長方 rectangle、五邊 pentagon、六邊 hexagon、星 star、梯形 trapezoid</p><p class="blk-py"><span>Python</span><code translate="no">cam.target_shape(1, 0)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_camset">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_camset.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_camset.svg" width="492" height="63" alt="積木：cam 鏡頭設定 項目 … 值 … camera_setting" loading="lazy" decoding="async" style="--w:492px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">鏡頭設定：項目 0～12 跟相機 SET 選單同順序（0＝亮度 … 12＝Light Hz），值可以是負數。</p><p class="blk-dd">下拉選項：0～12</p><p class="blk-py"><span>Python</span><code translate="no">cam.camera_setting(0, 0)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_whitecal">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_whitecal.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_whitecal.svg" width="443" height="62" alt="積木：cam 白色校正 white_cal（白紙蓋滿畫面中央）" loading="lazy" decoding="async" style="--w:443px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">白色校正，約 3 秒；白紙要先蓋滿畫面中央。</p><p class="blk-py"><span>Python</span><code translate="no">cam.white_cal()</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_power">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_power.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_power.svg" width="366" height="63" alt="積木：cam 工作模式 power …" loading="lazy" decoding="async" style="--w:366px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">工作模式（不存，相機重開機回全速）。待機回到全速約 1～2.5 秒。</p><p class="blk-dd">下拉選項：全速 full、省電 25 fps save、待機 鏡頭關 standby</p><p class="blk-py"><span>Python</span><code translate="no">cam.power(0)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_ok.svg" width="295" height="52" alt="積木：cam 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:295px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最近一次有沒有讀到感應器（拔線、沒接上＝False）。</p><p class="blk-py"><span>Python</span><code translate="no">cam.sensor_ok()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-hue12">神攝手 WRO 版 HUE12</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/hue12.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/hue12.svg" width="633" height="387" alt="完整範例積木：神攝手 WRO 版 HUE12（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:633px"></a></div>

```python
from pybricks.parameters import Port
from pybricks.tools import wait

from MBC_sensors import MBC_HUE12

# Set up.
hue12 = MBC_HUE12(Port.E)


# The main program starts here.
while True:
    hue12.update()
    print(hue12.get_slot(1)[0])
    wait(100)
```

<details class="mbc-all"><summary>全部積木（5 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_hue12_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_setup.svg" width="376" height="63" alt="積木：hue12 = MBC 神攝手 HUE12 on …" loading="lazy" decoding="async" style="--w:376px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立物件：選感應器插在主機哪一孔（SPIKE A～F、EV3 S1～S4），放在 Setup 下面。變數名稱預設 <code>hue12</code>，可以改。專案裡要有 <code>MBC_sensors.py</code>。</p><p class="blk-py"><span>Python</span><code translate="no">hue12 = MBC_HUE12(Port.E)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_update">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_update.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_update.svg" width="353" height="62" alt="積木：hue12 讀一次 12 格顏色 update()" loading="lazy" decoding="async" style="--w:353px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">讀一次 12 格的最新資料（讀不到時 get_slot 保留上一次的資料）。</p><p class="blk-py"><span>Python</span><code translate="no">hue12.update()</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_updated">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_updated.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_updated.svg" width="411" height="52" alt="積木：hue12 讀一次成功 update() (True/False)" loading="lazy" decoding="async" style="--w:411px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">跟上一塊一樣讀一次，但會回傳有沒有讀到。</p><p class="blk-py"><span>Python</span><code translate="no">hue12.update()</code></p></td><td data-label="回傳值／範圍">True＝成功、False＝讀不到</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_slot">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_slot.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_slot.svg" width="483" height="53" alt="積木：hue12 第 … 格 … get_slot" loading="lazy" decoding="async" style="--w:483px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">第 1～12 格的顏色（先放 update）。</p><p class="blk-dd">下拉選項：1～12；顏色名稱 name、色相 hue (0~255)、飽和度 saturation、全部 (name, hue, sat)</p><p class="blk-py"><span>Python</span><code translate="no">hue12.get_slot(1)[0]</code></p></td><td data-label="回傳值／範圍">顏色名稱：Red、Org、Yel、Lim、Grn、Mnt、Cyn、Azr、Blu、Prp、Mag、Pnk、Wht、Blk、NONE<br>色相 0～239 彩色、240～245 白、246～250 黑、255 沒設定<br>全部＝(名稱, 色相, 飽和度)</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_ok.svg" width="311" height="52" alt="積木：hue12 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:311px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最近一次有沒有讀到感應器（拔線、沒接上＝False）。</p><p class="blk-py"><span>Python</span><code translate="no">hue12.sensor_ok()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515、EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-common">共用：下命令、等到完成</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/common.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/common.svg" width="675" height="307" alt="完整範例積木：共用：下命令、等到完成（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:675px"></a></div>

```python
from pybricks.parameters import Port

from MBC_sensors import MBC_LINE8

# Set up.
line8 = MBC_LINE8(Port.C)


# The main program starts here.
line8.cmd(0xE0)
line8.wait_done(10000)
print(line8.cmd_state())
```

<details class="mbc-all"><summary>全部積木（6 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_common_cmd__chain">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_cmd__chain.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_cmd__chain.svg" width="570" height="107" alt="積木：line8 下命令 cmd 命令碼 … 參數 … 再做一次 again …" loading="lazy" decoding="async" style="--w:570px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">抽屜裡「下命令」和「等到完成」已經接在一起，拖出來就是一組。</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd(0xE0)</code><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_cmd">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_cmd.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_cmd.svg" width="570" height="63" alt="積木：line8 下命令 cmd 命令碼 … 參數 … 再做一次 again …" loading="lazy" decoding="async" style="--w:570px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">送命令給感應器：命令碼與參數照 I2C 命令表（例 0xE2），參數用逗號分開、最多 5 個。同一個命令＋同樣參數再送不會重做，要再做一次就勾 again。EV3 不能下命令。</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd(0xE0)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_wait">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_wait.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_wait.svg" width="459" height="62" alt="積木：line8 等到完成 wait_done 最多 … 毫秒" loading="lazy" decoding="async" style="--w:459px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">等最後一個命令做完；接在要等的命令下面。每次多約 40～60 ms，不要放在循線迴圈裡。</p><p class="blk-py"><span>Python</span><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="回傳值／範圍">最多等幾毫秒（預設 10000）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_waitv">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_waitv.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_waitv.svg" width="560" height="52" alt="積木：line8 等到完成 wait_done 最多 … 毫秒 (True/False)" loading="lazy" decoding="async" style="--w:560px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">跟上一塊一樣，但會回傳結果。</p><p class="blk-py"><span>Python</span><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="回傳值／範圍">True＝完成；False＝失敗、拒絕或超過時間</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_busy">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_busy.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_busy.svg" width="287" height="52" alt="積木：line8 命令還在做 busy" loading="lazy" decoding="async" style="--w:287px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最後一個命令還沒做完（或感應器還沒收到）。</p><p class="blk-py"><span>Python</span><code translate="no">line8.busy()</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_state">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_state.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_state.svg" width="547" height="52" alt="積木：line8 命令狀態 cmd_state (0 完成/1 執行中/2 失敗/3 拒絕)" loading="lazy" decoding="async" style="--w:547px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">最後一個命令的狀態。</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd_state()</code></p></td><td data-label="回傳值／範圍">0 完成、1 執行中、2 失敗、3 拒絕；感應器還沒收到＝None</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
</table>

</details>

<h3 id="ref-exp6-cat">MBC Expander 分類的積木</h3>

<h4 id="ref-exp6">擴充器本身（EXP6／EXP3）</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/exp6.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/exp6.svg" width="704" height="351" alt="完整範例積木：EXP6 本身（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:704px"></a></div>

```python
from MBC_exp6_obj_Lib import MBC_EXP6

# Set up.
exp6 = MBC_EXP6(1, False)


# The main program starts here.
exp6.motor_run(1, 50)
exp6.keep_alive_wait(1000)
exp6.motor_stop(1, 2)
print(exp6.get_motor_angle(1))
```

<details class="mbc-all"><summary>全部積木（17 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_exp6_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_setup.svg" width="559" height="64" alt="積木：exp6 = MBC EXP6 六路馬達擴充器 on 主機孔 hub port …" loading="lazy" decoding="async" style="--w:559px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立 EXP6：選 EXP6 插在主機哪一孔（A～F）。專案裡要有 <code>MBC_exp6_obj_Lib.py</code>，EXP6 韌體 2026-11-03 以後；EXP3 請用下一塊「EXP3 三孔擴充器」設定積木。同步／多工由程式自動決定（多工時自動在背景保持連線，結束自動停馬達）。</p><p class="blk-dd">下拉選項：A、B、C、D、E、F</p><p class="blk-py"><span>Python</span><code translate="no">exp6 = MBC_EXP6(1, False)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_exp3_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_exp3_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_exp3_setup.svg" width="527" height="64" alt="積木：exp3 = MBC EXP3 三孔擴充器 on 主機孔 hub port …" loading="lazy" decoding="async" style="--w:527px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">建立 EXP3：選 EXP3 插在主機哪一孔（A～F）。專案裡要有 <code>MBC_exp6_obj_Lib.py</code>，EXP3 所有韌體都可以。EXP3 只有擴充孔 1～3，下面其他積木跟 EXP6 共用（變數選這個名字，孔號下拉只列 1～3）。馬達電源由主機這一孔供應：第一次執行時 Pybricks 輸出視窗會問「Custom electronics…」，按 Y 同意。同步／多工由程式自動決定。</p><p class="blk-dd">下拉選項：A、B、C、D、E、F</p><p class="blk-py"><span>Python</span><code translate="no">exp3 = MBC_EXP3(1, False)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ok.svg" width="376" height="52" alt="積木：exp6 擴充器連線正常 connected" loading="lazy" decoding="async" style="--w:376px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">有沒有偵測到擴充板（EXP6／EXP3）。</p><p class="blk-py"><span>Python</span><code translate="no">exp6.connected</code></p></td><td data-label="回傳值／範圍">True／False</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_value.svg" width="448" height="53" alt="積木：exp6 …" loading="lazy" decoding="async" style="--w:448px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">擴充板電池電壓。</p><p class="blk-dd">下拉選項：擴充板電池電壓 get_voltage (V)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_voltage()</code></p></td><td data-label="回傳值／範圍">伏特（V）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_read">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_read.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_read.svg" width="577" height="53" alt="積木：exp6 擴充孔 … 的 …" loading="lazy" decoding="async" style="--w:577px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">擴充孔 1～6 上的樂高馬達讀值，或這一孔接了什麼。</p><p class="blk-dd">下拉選項：1～6；馬達角度 get_motor_angle (度)、馬達速度 get_motor_speed、馬達絕對角度 get_motor_abs_angle (0~359)、裝置代碼 get_device_id (0 無 1 力 3 顏色 4 超音波 5 馬達 6 MBC)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_motor_angle(1)</code></p></td><td data-label="回傳值／範圍"><code>get_motor_angle</code>：度<br><code>get_motor_speed</code>：目前轉速（函式庫沒寫單位）<br><code>get_motor_abs_angle</code>：0～359<br><code>get_device_id</code>：0 無、1 力、3 顏色、4 超音波、5 馬達、6 MBC</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_status">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_status.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_status.svg" width="578" height="54" alt="積木：exp6 保護狀態 …" loading="lazy" decoding="async" style="--w:578px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">擴充器的保護狀態（EXP3 韌體、EXP6 新韌體才會送）。專案裡還要有 <code>MBC_sensors.py</code>（v1.2.1 以後；擴充會一起列在函式庫提示裡）。「正在發生的保護」：<code>[]</code>＝正常，例 <code>[&#39;limiting&#39;, &#39;port_oc_2&#39;]</code>（限流、2 號孔過流）；<code>None</code>＝還沒收到狀態或舊韌體。「一切正常」：有收到狀態而且沒有任何保護動作才是 True。「全部狀態」：dict（電壓 vm_mV、電流 i_mA、各孔過流 port_oc…），沒收到是 None。</p><p class="blk-dd">下拉選項：正在發生的保護 exp_faults（[] = 正常）、一切正常 OK (True/False)、全部狀態 exp_status (dict)</p><p class="blk-py"><span>Python</span><code translate="no">exp_faults(exp6)</code></p></td><td data-label="回傳值／範圍">清單／True、False／dict（還沒收到是 None）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_power">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_power.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_power.svg" width="505" height="63" alt="積木：exp6 擴充孔 … 馬達功率 … motor_power" loading="lazy" decoding="async" style="--w:505px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">馬達功率（負＝反轉、0＝不出力）。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_power(1, 50)</code></p></td><td data-label="回傳值／範圍">-100～100</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_run">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_run.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_run.svg" width="536" height="63" alt="積木：exp6 擴充孔 … 馬達持續轉 速度 … motor_run" loading="lazy" decoding="async" style="--w:536px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">馬達用這個速度一直轉，直到下停止。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_run(1, 50)</code></p></td><td data-label="回傳值／範圍">速度 -100～100</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_degrees">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_degrees.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_degrees.svg" width="836" height="63" alt="積木：exp6 擴充孔 … 馬達 速度 … 轉 … 度 到位後 … motor_run_degrees" loading="lazy" decoding="async" style="--w:836px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">馬達轉幾度；送出就往下，不等轉完。</p><p class="blk-dd">下拉選項：1～6；煞車 brake、滑行 coast、鎖住 hold、續轉 continue</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_run_degrees(1, 50, 360, 2)</code></p></td><td data-label="回傳值／範圍">相對角度 -2499～2499</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_target">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_target.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_target.svg" width="840" height="63" alt="積木：exp6 擴充孔 … 馬達 速度 … 轉到 … 度 到位後 … motor_track_target" loading="lazy" decoding="async" style="--w:840px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">轉到絕對角度（走最短路徑）；送出就往下，不等轉完。</p><p class="blk-dd">下拉選項：1～6；煞車 brake、滑行 coast、鎖住 hold、續轉 continue</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_track_target(1, 50, 0, 2)</code></p></td><td data-label="回傳值／範圍">角度 0～360</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_stop">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_stop.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_stop.svg" width="563" height="63" alt="積木：exp6 擴充孔 … 馬達停止 … motor_stop" loading="lazy" decoding="async" style="--w:563px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">停止這一孔的馬達。</p><p class="blk-dd">下拉選項：1～6；煞車 brake、滑行 coast、鎖住 hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_stop(1, 2)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_stopall">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_stopall.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_stopall.svg" width="457" height="63" alt="積木：exp6 全部馬達停止 … stop_all" loading="lazy" decoding="async" style="--w:457px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">6 個孔的馬達一起停（角度不會歸零）。</p><p class="blk-dd">下拉選項：煞車 brake、滑行 coast、鎖住 hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.stop_all(2)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_reset">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_reset.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_reset.svg" width="467" height="63" alt="積木：exp6 擴充孔 … 馬達角度歸零 reset_angle" loading="lazy" decoding="async" style="--w:467px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">這一孔馬達的相對角度歸零（等歸零完才往下）。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.reset_angle(1)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_inverted">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_inverted.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_inverted.svg" width="665" height="63" alt="積木：exp6 擴充孔 … 馬達安裝方向 … set_motor_inverted" loading="lazy" decoding="async" style="--w:665px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">馬達反裝時選「反裝」，命令與讀值自動反向。</p><p class="blk-dd">下拉選項：1～6；正裝 normal、反裝 inverted</p><p class="blk-py"><span>Python</span><code translate="no">exp6.set_motor_inverted(1, False)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_drive">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_drive.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_drive.svg" width="667" height="63" alt="積木：exp6 雙馬達 左輪孔 … 右輪孔 … 速度 左 … 右 … drive" loading="lazy" decoding="async" style="--w:667px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">左右兩顆馬達同步驅動。</p><p class="blk-dd">下拉選項：1～6；1～6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.drive(1, 2, 50, 50)</code></p></td><td data-label="回傳值／範圍">速度 -100～100</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_drivestop">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_drivestop.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_drivestop.svg" width="676" height="63" alt="積木：exp6 雙馬達停止 左輪孔 … 右輪孔 … … drive_stop" loading="lazy" decoding="async" style="--w:676px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">兩顆驅動馬達一起停。</p><p class="blk-dd">下拉選項：1～6；1～6；煞車 brake、滑行 coast、鎖住 hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.drive_stop(1, 2, 2)</code></p></td><td data-label="回傳值／範圍">—（命令積木）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_wait">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_wait.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_wait.svg" width="526" height="62" alt="積木：exp6 等待 … 毫秒（保持連線）keep_alive_wait" loading="lazy" decoding="async" style="--w:526px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">等待，同時保持跟擴充器的連線。EXP6／EXP3 大約 0.5 秒沒收到資料會自動停馬達，所以只有一個 program 的程式要等待時用這塊。v0.12.0 起，工作區有擴充器設定積木時，原廠「wait」積木也會自動產生這種保持連線的等待。</p><p class="blk-py"><span>Python</span><code translate="no">exp6.keep_alive_wait(1000)</code></p></td><td data-label="回傳值／範圍">毫秒</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-mbc">MBC 感應器插在 EXP6</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/exp6mbc.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/exp6mbc.svg" width="557" height="395" alt="完整範例積木：MBC 感應器插在 EXP6（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:557px"></a></div>

```python
from pybricks.tools import wait

from MBC_exp6_line import EXP6_LINE8
from MBC_exp6_obj_Lib import MBC_EXP6

# Set up.
exp6 = MBC_EXP6(1, False)
line8 = exp6.line8(1)


# The main program starts here.
while True:
    print(line8.pos8())
    wait(100)
```

<details class="mbc-all"><summary>全部積木（7 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_exp6_line8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_line8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_line8_setup.svg" width="501" height="63" alt="積木：line8 = exp6 擴充孔 … 接循行者 8 路 line8" loading="lazy" decoding="async" style="--w:501px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">循行者 8 路插在 EXP6 擴充孔 1～6。放在 EXP6 那塊 setup 下面，讀值用 MBC Sensor 分類的循行者積木（變數選這個名字）。不支援 read_all。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">line8 = exp6.line8(1)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_line16_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_line16_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_line16_setup.svg" width="528" height="63" alt="積木：line16 = exp6 擴充孔 … 接循行者 16 路 line16" loading="lazy" decoding="async" style="--w:528px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">循行者 16 路插在 EXP6 擴充孔，用法同上。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">line16 = exp6.line16(2)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_laser2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_laser2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_laser2_setup.svg" width="500" height="63" alt="積木：laser2 = exp6 擴充孔 … 接測距者 2 路 laser2" loading="lazy" decoding="async" style="--w:500px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">測距者 2 路插在 EXP6 擴充孔，用法同上。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">laser2 = exp6.laser2(3)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_laser8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_laser8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_laser8_setup.svg" width="515" height="63" alt="積木：laser8 = exp6 擴充孔 … 接測距者 8 路 laser8" loading="lazy" decoding="async" style="--w:515px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">測距者 8 路插在 EXP6 擴充孔，用法同上。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">laser8 = exp6.laser8(4)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ps2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ps2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ps2_setup.svg" width="480" height="63" alt="積木：pad = exp6 擴充孔 … 接掌控者 PS2 ps2" loading="lazy" decoding="async" style="--w:480px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">掌控者 PS2 插在 EXP6 擴充孔。每一圈開頭放「讀一次手把 update()」，讀值用掌控者的積木。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">pad = exp6.ps2(5)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ps4_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ps4_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ps4_setup.svg" width="480" height="63" alt="積木：pad = exp6 擴充孔 … 接掌控者 PS4 ps4" loading="lazy" decoding="async" style="--w:480px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">掌控者 PS4 插在 EXP6 擴充孔，用法同上。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">pad = exp6.ps4(6)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_unicam_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_unicam_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_unicam_setup.svg" width="871" height="63" alt="積木：cam = exp6 擴充孔 … 接神攝手通用版 unicam 相機模式 mode …" loading="lazy" decoding="async" style="--w:871px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">神攝手通用版插在 EXP6 擴充孔，用神攝手通用版的積木。多工程式（兩個以上 program）不會自動切模式：每個 program 開頭先放「切換相機模式」。不支援 line_all。</p><p class="blk-dd">下拉選項：1～6；11 顏色追蹤・最多色 tracking max、12 顏色追蹤・多色 multi、13 顏色追蹤・標準 standard、14 顏色追蹤・精細 fine、21 座標取色・色相 spot H、22 座標取色・色相＋飽和 H+S、23 座標取色・色相＋飽和＋明度 H+S+V、30 照順序給色號 colour order、41 循線・黑線 black line、42 循線・白線 white line、43 循線・色線 colour line、51 物體偵測・物體清單 object list、52 物體偵測・物體詳細 object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam = exp6.unicam(1, 13)</code></p></td><td data-label="回傳值／範圍">無</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-lego">原廠感應器插在 EXP6</h4>

完整範例（Setup 設定＋program 讀值／命令）和 Pybricks 產生的 Python：

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/exp6lego.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/exp6lego.svg" width="789" height="343" alt="完整範例積木：原廠感應器插在 EXP6（內容跟下面的 Python 相同）" loading="lazy" decoding="async" style="--w:789px"></a></div>

```python
from pybricks.tools import wait

from MBC_exp6_obj_Lib import MBC_EXP6

# Set up.
exp6 = MBC_EXP6(1, False)


# The main program starts here.
while True:
    print(exp6.get_color_color(1))
    wait(100)
```

<details class="mbc-all"><summary>全部積木（3 塊）</summary>

<p class="mbc-tblnote">每一塊積木一格：上面是積木圖（點圖可放大），下面依序是做什麼、下拉選項、產生的 Python，右邊是回傳值和支援的主機。</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">積木與做什麼</th><th scope="col">回傳值／範圍</th><th scope="col">主機</th></tr></thead>
<tbody class="blk" id="mbc_exp6_lcolor">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_lcolor.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_lcolor.svg" width="639" height="53" alt="積木：exp6 擴充孔 … 原廠顏色感應器 …" loading="lazy" decoding="async" style="--w:639px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">原廠顏色感應器的讀值。這一孔不是顏色感應器時讀到 0。</p><p class="blk-dd">下拉選項：1～6；色碼 color (0~10, 15 = 無)、反射光 reflection (0~100)、紅 red (0~100)、綠 green (0~100)、藍 blue (0~100)、色相 hue (0~359)、飽和度 saturation (0~100)、明度 value (0~100)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_color_color(1)</code></p></td><td data-label="回傳值／範圍">色碼＝樂高顏色號碼：0 黑、1 洋紅、3 藍、4 淺藍、6 綠、7 黃、9 紅、10 白，看不到顏色是 15<br>反射光、紅、綠、藍、飽和度、明度：0～100<br>色相：0～359</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ldist">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ldist.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ldist.svg" width="679" height="53" alt="積木：exp6 擴充孔 … 原廠超音波感應器 距離 get_ultrasonic_distance (mm)" loading="lazy" decoding="async" style="--w:679px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">原廠超音波感應器的距離。這一孔不是超音波感應器時讀到 0。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_ultrasonic_distance(1)</code></p></td><td data-label="回傳值／範圍">公釐（mm）；量不到時是 2000</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_lforce">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_lforce.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_lforce.svg" width="526" height="53" alt="積木：exp6 擴充孔 … 原廠力量感應器 get_touch_force" loading="lazy" decoding="async" style="--w:526px"></a></div></td></tr>
<tr class="blk-info"><td data-label="做什麼"><p class="blk-do">原廠力量感應器。這一孔不是力量感應器時也讀到 0。</p><p class="blk-dd">下拉選項：1～6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_touch_force(1)</code></p></td><td data-label="回傳值／範圍">0～100（0＝沒有壓）</td><td data-label="主機">SPIKE Prime、51515</td></tr>
</tbody>
</table>

</details>

## 第一次用到 MBC 積木時：一鍵加入函式庫
程式要用到 MBC 的函式庫檔，才能在主機上執行。擴充會看你的程式用了哪些積木，只列出需要的檔，例如：
- 循行者、測距者、掌控者、HUE12 → `MBC_sensors.py`
- 神攝手通用版 → `MBC_UniCam.py`
- EXP6、EXP3 → `MBC_exp6_obj_Lib.py`（EXP3 也用這個檔）；插 MBC 感應器時再加 `MBC_exp6_mbc_common.py` 和對應的產品檔（`MBC_exp6_line.py` 等）；用到「保護狀態」時再加 `MBC_sensors.py`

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

<h2 id="report">回報問題給 MBC（v0.11.0 起）</h2>

MBC 擴充有問題（分類不見、積木出錯、函式庫加不進去、資料夾怪怪的），可以在 Pybricks Code 裡直接回報。

> **只有你按「送出」才會寄出；程式與截圖都要你自己加才會附。** 打開表單時沒有任何截圖，程式預設不勾。

> [!IMPORTANT]
> **回報是寄給 MBC Robot（contactmbcrobot@gmail.com），不是 Pybricks 團隊。** 回報不公開。Pybricks 本身的問題（藍牙連線、主機韌體、編輯器）請到 Pybricks 官方回報。

1. **入口**：Pybricks Code 右上角有 MBC ROBOT 標誌的「**回報 MBC／Report to MBC**」按鈕。
2. **要附畫面就按「拍目前畫面」**：表單打開時沒有截圖。想讓 MBC 看畫面，按表單裡的「**拍目前畫面 / Capture screen**」（表單會先藏起來再拍，不會拍到表單）；也可以按 Ctrl+V 貼上，或按「**選擇圖片**」加入，最多 3 張；按 × 刪掉不想附的圖。
   - **建議先按一次 MBC 圖示**：按一下 Chrome 工具列上的 **MBC 圖示**（在拼圖圖示的選單裡，可以按圖釘固定在工具列），或按鍵盤 **Alt+Shift+R**，一樣會打開回報表單（不會自動截圖）。之後在同一個分頁按「拍目前畫面」就不用每次確認（分頁重新整理或關掉之後，要再按一次）。
   - 沒先按的話，按「拍目前畫面」時 Chrome 會問一次「**分享這個分頁**」：按「分享」就會附上畫面；按「取消」就不附。
3. **填表單**：「問題描述」必填（至少 5 個字，寫在哪一步、做了什麼、看到什麼）；「回覆用 email」選填，想要 MBC 回信再填。
4. 按「**送出**」。看到「**已寄給 MBC Robot，謝謝！**」和回報編號就完成了。之後詢問時告訴我們回報編號就好。

<p><img src="/images/pybricks-blocks/report-form.webp" alt="右上角的回報 MBC 按鈕與回報表單" style="width: 100%; max-width: 460px; height: auto;"> <img src="/images/pybricks-blocks/report-sent.webp" alt="回報表單顯示已寄給 MBC Robot 與回報編號" style="width: 100%; max-width: 460px; height: auto;"></p>

**個人資料蒐集告知事項**（依個人資料保護法第 8 條）
1. **蒐集者**：少伯創意機器人有限公司。
2. **目的**：處理並回覆使用者回報之擴充功能問題。
3. **類別**：問題描述；電子郵件地址（選填）；使用者自行附加之截圖及程式；環境資訊（擴充功能、Pybricks Code、Blockly 及瀏覽器版本、作業系統、語言、視窗大小、積木數量、主機類型及連線狀態）；隨機產生之回報識別碼（僅用於防止濫用，不含個人資料）。送出前可於表單展開「會一起送出的資訊」檢視。
4. **期間、對象及方式**：以本公司電子郵件帳號保存，僅供本公司使用，於問題處理完畢後六個月內刪除。
5. **當事人權利**：得請求查詢、閱覽、複製、補充、更正、停止處理或刪除，請來信 contactmbcrobot@gmail.com 並註明回報編號。
6. **不提供之影響**：不影響本擴充功能之任何功能，惟本公司可能無法處理該問題。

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

v0.12.1 跟 v0.12.0 不一樣的地方：
- 支援 **Pybricks Code 3.2**（2026-12 上線的新版，內部換成 Blockly 13）。v0.12.0 在 3.2 會自動暫停，請更新到 v0.12.1；3.1 照樣可以用。
- 修正 3.2 中文介面時分類找不到「Input」而暫停的問題；選取 MBC 分類時圖示正常顯示白色標誌。
- 積木、下拉選項、產生的程式都跟 v0.12.0 一模一樣，舊檔照樣打得開。

v0.12.0 跟 v0.11.2 不一樣的地方：
- 支援 **EXP3 三孔擴充器**：新增「EXP3 三孔擴充器」設定積木；分類從「MBC EXP6」改名「**MBC Expander**」（分類名稱不存進檔案，舊檔不受影響）。
- 新增「保護狀態」讀值積木（EXP3 韌體、EXP6 新韌體才會送）。
- 工作區有擴充器設定積木時，原廠「wait」積木會產生保持連線的等待（`keep_alive_wait`）。
- 內附的 EXP6／EXP3 函式庫 `MBC_exp6_obj_Lib.py` 換成新版，右下角會提示「更新」。

v0.11.2 跟 v0.11.1 不一樣的地方：
- 回報表單**預設不附截圖**：打開表單時沒有圖，按「拍目前畫面」才拍；工具列 MBC 圖示／Alt+Shift+R 也只開表單、不自動拍。表單上多一行說明「只有你按送出才會寄出；程式與截圖都要你自己加才會附」。「附上目前程式」照舊預設不勾。積木、下拉選項、存檔格式都沒變。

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

**Q2. 看不到 MBC Expander 或 MBC Sensor 分類？**
- 確認開的是「Code with blocks」積木檔，不是 Python 檔。
- `chrome://extensions` 裡 MBC 擴充是「開啟」狀態。
- Pybricks Code 分頁按 F5 重新整理。
- 解壓的資料夾有沒有被刪掉或搬走。
- **只看不到 MBC Expander**：看 Pybricks 選的主機是不是 EV3。EV3 不支援 EXP6／EXP3，EV3 專案只會有 MBC Sensor。

**Q3. EV3 專案少了一些積木？**
正常。EV3 專案不顯示 MBC Expander 分類、神攝手通用版，也不顯示「共用：下命令」那段（EV3 不支援下命令）。埠會自動顯示 S1～S4。

**Q4. 埠顯示 A～F 還是 S1～S4？**
看專案的主機：Setup 裡放了 EV3 主機積木、或連著 EV3，就顯示 S1～S4；其他主機顯示 A～F。已經放好的積木不會自動改埠。

**Q5. Pybricks Code 更新之後，擴充不能用了？**
這個擴充是**非官方**的，Pybricks 改版時可能暫時失效（分類不見、積木出錯），這時右下角會跳提示。請回到這一頁下載最新版，也可以按右上角「回報 MBC」告訴我們。新版還沒出來之前，可以先用 Python 寫法（`from MBC_sensors import ...`、`from MBC_exp6_obj_Lib import MBC_EXP6`／`MBC_EXP3`），[互動教學](/learn/index.md)有完整範例。

**Q6. Chrome 每次開啟都提醒「停用開發人員模式擴充功能」？**
這是 Chrome 對「載入未封裝」擴充的一般提醒，按「X」關掉即可，不要按「停用」。

**Q7. 學校的 Chromebook 或統一管理的電腦不能開開發人員模式？**
統一管理的電腦常會鎖住開發人員模式，請學校 IT 允許載入這個擴充。

**Q8. 本擴充功能是否會將我的程式傳送予 MBC？**
不會。本擴充功能不會自動傳送任何資料。僅於您主動按下「回報 MBC」表單之「送出」時，始將表單內容傳送予本公司；您的程式及截圖，非經您自行選擇附加，均不傳送。詳見本頁[〈聲明與隱私說明〉](#notice)及[隱私權政策](/privacy.md)。

**Q9. 為什麼擴充裡的文字是中英並列？**
MBC Robot 在台灣，所有積木名稱和提示都同時顯示中文和英文，兩種語言的使用者都能用。
