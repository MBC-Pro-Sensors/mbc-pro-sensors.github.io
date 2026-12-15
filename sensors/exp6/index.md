<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# MBC EXP6 六路馬達擴充器（適用 SPIKE™）

> [!WARNING]
> **⚠️ 需自備電池（不含電池）**：EXP6 **一定要另外接一顆鋰電池**才能用（建議 **2S 7.4 V**，接頭 **XT30**；附一條 XT60 轉 XT30 轉接線）。接在 EXP6 上的馬達和樂高感應器都靠這顆電池供電，不會從 SPIKE 主機取電；**只接主機線、沒接電池，馬達和感應器都不會動**。

<!-- product-hero -->

<!-- platform-grid -->


> [!WARNING]
> **⚠️ 重要限制說明**
> 請在購買前確認您的使用場景符合以下規格：
>
> | 項目 | 說明 |
> | :--- | :--- |
> | **電池（需自備）** | 不含電池。一定要另外接鋰電池（建議 2S 7.4 V，XT30 接頭；附 XT60 轉 XT30 轉接線），沒接電池馬達和感應器都不會動 |
> | **相容主機** | SPIKE Prime；Robot Inventor（51515）只能用 Robot Inventor App 的 Python（👉 [說明](/sensors/exp6/spike/official.md)、[互動教學](/learn/exp6/robot-inventor.html)）；不支援 EV3 |
> | **SPIKE 官方軟體** | 僅支援 Python 文字模式，不支援圖控積木模式（👉 [SPIKE 新手範例：官方 App／MBC 積木網站／Pybricks 各 5 個](/sensors/exp6/spike-examples.md)） |
> | **Pybricks／MBC 積木網站** | 只支援 SPIKE Prime |
> | **Arduino** | UART 開發與驗證中，尚未支援（👉 [說明](/sensors/exp6/arduino-examples.md)） |

---

## 🚀 產品概述：突破孔位極限

SPIKE Prime 主機只有 6 個連接孔，但高階的機器人專案往往同時需要多顆感應器加上多個馬達，孔位根本不夠用。

**MBC EXP6 六路馬達擴充器（適用 SPIKE™）** 讓您用單一孔位同時連接高達 6 組感應器或馬達。這不僅僅是一個「分接頭」，而是一個內建高效能處理器的**「智慧控制器」**。它能獨立運算馬達的 PID 角度控制，大幅降低 SPIKE 主機的運算負擔；更重要的是，本產品搭載**獨立隔離供電系統**，馬達所需的大電流不會從主機抽取，**徹底解決馬達耗電導致主機當機或燒毀的致命傷！**

## 🧠 核心硬體特徵

<div class="responsive-grid-2" style="gap: 20px; margin: 25px 0;">
<div style="background: rgba(255,69,0,0.05); border: 1px solid rgba(255,69,0,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
<h4 style="color: #ff4500; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">⚡ 獨立隔離供電</h4>
<p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">馬達驅動電流完全由 EXP6 自己的 2S 鋰電池供應，與 SPIKE 主機的訊號線經過隔離晶片完全電氣隔離，保護您昂貴的主機不受異常大電流損害，保證比賽不當機。</p>
</div>
<div style="background: rgba(0,255,100,0.05); border: 1px solid rgba(0,255,100,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
<h4 style="color: #00ff64; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">🧠 板載邊緣運算</h4>
<p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">內建高效能微控制器，在背景默默為您執行 6 路馬達的 PID 絕對角度運算與馬達同步。SPIKE 主機只需下一道指令，剩下的精準控制全由擴充器代勞。</p>
</div>
<div style="background: rgba(242,194,0,0.05); border: 1px solid rgba(242,194,0,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
<h4 style="color: #f2c200; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">🎯 一線控六路極速通訊</h4>
<p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">採用特製的高速資料流協議，主機能在單一週期內接收所有 6 顆感應器的 32-bit 資料封包，實現近乎零延遲的多感測器採樣。</p>
</div>
<div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
<h4 style="color: #00d2ff; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">🛡️ 看門狗保護（Pybricks）</h4>
<p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">在 Pybricks 環境使用時，擴充器約 0.5 秒沒收到主機訊號（斷線或程式當掉），就會讓馬達<b>滑行停止</b>，避免暴衝。<b>官方 SPIKE App 沒有這個功能</b>，程式最後一定要寫 <code>stop_all(1)</code> 讓馬達停止。</p>
</div>
</div>

<style>
/* 行動裝置響應式：寬度小於 768px 時自動降為單排 1x4 */
@media (max-width: 768px) {
div[style*="grid-template-columns: repeat(2, 1fr)"] {
grid-template-columns: 1fr !important;
}
}
</style>

---

## 🔌 硬體接線與啟動

1. **主機通訊連線**：將擴充器的「Host 通訊線」插入 SPIKE 主機的任一連接埠 (Port A~F)。
2. **接上鋰電池**：擴充器要接鋰電池（XT30 接頭），馬達和樂高感應器的電都來自這顆電池，不是主機。不含電池，附一條 XT60 轉 XT30 轉接線（航模電池多為 XT60 接頭）。**建議 2S**（7.4 V，充飽 8.4 V）；**3S 可用**，馬達爆發力較大，但會限制感應器啟動：超過 9 V 時，EXP6 會停止供電給樂高顏色／超音波感應器。不要用變壓器供電。
3. **連接裝置**：將您的樂高感應器（顏色、超音波、力量）與馬達，任意接入擴充器上的 1~6 號連接埠。
4. **準備寫程式！**

---

## 💡 板上燈號

**電量燈**（4 顆，由上往下是 LED1、LED2、LED3、紅燈）：電量**由下往上**亮，緊鄰紅燈的 LED3 是第 1 格。電量燈照 **2S 鋰電池**算；電壓約 4 秒平滑一次，往上升一格要再多 0.1 V，燈號不會來回跳。

| 電池電壓（2S） | 紅燈 | LED3 | LED2 | LED1（最上） |
| :--- | :--- | :--- | :--- | :--- |
| 6.9 V 以下 | 慢閃（快沒電，請充電） | 暗 | 暗 | 看通訊狀態 |
| 6.9～7.2 V | 亮 | 暗 | 暗 | 看通訊狀態 |
| 7.2～7.5 V | 暗 | 亮 | 暗 | 看通訊狀態 |
| 7.5～7.8 V | 暗 | 亮 | 亮 | 看通訊狀態 |
| 7.8 V 以上 | 暗 | 亮 | 亮 | 亮 |

**LED1 兼通訊燈**（通訊狀態優先於電量）：

- **快閃**（0.1 秒）＝等主機握手。Pybricks 要等程式跑到 `MBC_EXP6(...)` 才會連上，所以**只開機、還沒跑程式時一直快閃是正常的**。
- **慢閃**（0.5 秒）＝Pybricks 模式下超過 0.5 秒沒收到主機資料（程式結束、按了停止鍵）；這時看門狗已讓馬達滑行停止。
- 其他時候＝電量第 3 格（7.8 V 以上亮）。

**各孔燈**（6 顆，第 k 號孔亮第 k 顆）：

| 孔燈 | 意思 |
| :--- | :--- |
| 熄 | 空孔 |
| 快閃 | 跟裝置握手中 |
| 常亮 | 已連線 |
| 慢閃 | 這個孔的馬達正在執行動作 |

---

## 🎮 選擇你的軟體環境

EXP6 支援 **SPIKE Prime**：官方 SPIKE App（Python 文字模式）和 Pybricks 都能用；Robot Inventor（51515）只能用 Robot Inventor App 的 Python；不支援 EV3；Arduino（UART）開發與驗證中，尚未支援。請選擇您目前使用的軟體平台，查看專屬的連線指南與 API 文件：

<div class="env-hub-grid" style="grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));">
<a href="/sensors/exp6/spike-official.md" class="env-card spike" style="padding: 40px 20px;">
<div style="display: flex; gap: 20px; justify-content: center; margin-bottom: 20px; min-height: 110px; align-items: flex-end;">
<img src="/images/hubs/spike-education-app.webp" alt="SPIKE App" style="max-height: 100px; object-fit: contain; filter: drop-shadow(0 0 15px rgba(242,194,0,0.3));" />
</div>
<h3 style="font-size: 1.8rem; margin-bottom: 15px !important;">官方 SPIKE App</h3>
<p style="font-size: 1.1rem;">支援官方 Python 環境。<br>標榜同步 (Sync) 執行，簡單直覺的物件導向設計，適合入門與教學！</p>
</a>

<a href="/sensors/exp6/spike-pybricks.md" class="env-card pybricks" style="padding: 40px 20px; border-color: rgba(0,210,255,0.4);">
<div style="display: flex; justify-content: center; margin-bottom: 20px; min-height: 110px; align-items: flex-end;">
<img src="/images/hubs/spike-pybricks-logo.webp" alt="Pybricks" style="max-height: 100px; object-fit: contain; filter: drop-shadow(0 0 15px rgba(0,210,255,0.3));" />
</div>
<h3 style="font-size: 1.8rem; margin-bottom: 15px !important;">Pybricks 專業環境</h3>
<p style="font-size: 1.1rem;">為競賽與極限效能打造。<br>原生支援非同步多工併行 (Async/await) 與極速 RAW 通訊！</p>
</a>

</div>

---

## 📥 3D 列印外殼下載

想把電路板保護起來？EXP6 六路馬達擴充器的樂高外殼檔案免費下載，用自己的 3D 印表機就能印。上殼＋下殼合起來厚 2 個樂高單位（15.6 mm），外形 7 × 11 個樂高單位。

<img src="/downloads/enclosure/exp6/exp6_preview.png" alt="EXP6 六路馬達擴充器外殼組合預覽" loading="lazy" decoding="async">

1. **版本**：EXP6 只有 SPIKE 版，上殼、下殼各印一件。
2. **選檔案**：`.stl` 放進切片軟體列印；`.step` 給要修改外形的人（Fusion 360、Onshape、FreeCAD 都能開）；**工程圖 PDF** 給想自己重畫的人，每一層的座標都列出來。
3. **組裝**：電路板放進下殼（板子正面跟下殼頂面齊平），從上面壓上上殼，上下兩端的外緣軌道（舌頭插進凹槽）會扣住；再用四角的十字孔穿樂高十字軸，固定在你的機器人上。

| 部位 | 說明 | 檔案（列印／修改） | 工程圖 |
|---|---|---|---|
| 上殼（SPIKE 版） | 6 個 LPF2 插座開口 | [STL](/downloads/enclosure/exp6/exp6_SPIKE_lid.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_lid.step) | [PDF](/downloads/enclosure/exp6/exp6_SPIKE_lid_drawing.pdf) |
| 下殼（SPIKE 版） | 板子放這裡 | [STL](/downloads/enclosure/exp6/exp6_SPIKE_base.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_base.step) | [PDF](/downloads/enclosure/exp6/exp6_SPIKE_base_drawing.pdf) |
| **全部打包** | STL＋STEP＋工程圖＋說明 | [ZIP](/downloads/enclosure/exp6/exp6_enclosure_all.zip) | |

> 💡 **列印說明**：PLA、噴嘴 0.4 mm、層高 0.2 mm、牆 3 圈、填充 20%，**不用支撐**。STL 檔是組裝方向：**上殼在切片軟體翻面（繞 X 軸轉 180°），頂面貼床**；下殼照檔案方向、底面貼床。十字孔尺寸已用 FDM 列印實測校正（公差 0.00 mm）；每台印表機誤差不同，太緊或太鬆可以用 STEP 檔微調。
>
> 🧱 **需要的樂高零件**：3L 十字軸（24 mm）×8（四角共 8 個十字孔）。外殼厚 2 個樂高單位，3L 軸穿過後還多出 1 個單位可以接樑（2L 太短）；兩面都要接樂高就用 4L 十字軸。上下殼靠兩端軌道就合得住，不靠十字軸；鎖到樂高至少 4 根（四角各 1 根）、建議 8 根都穿。

外殼版本：2026-12-05（2026-12-07 實物試印確認可用）。

授權：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant)：標示「MBC Robot（少伯創意機器人）」即可自由使用、修改、分享，包括商業用途。
