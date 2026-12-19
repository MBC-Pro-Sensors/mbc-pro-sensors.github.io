<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# 循行者 8 路感應器 (LineSensor8)

<!-- product-hero -->

<!-- platform-grid -->

> [!NOTE]
> **📦 版本說明：請選擇與你的主機相符的版本**
> 每個版本的接頭與通訊方式都針對該主機最佳化，**不同版本之間不能互換**：
> 1. **🧱 SPIKE 專屬版**：採用 LPF2 (Lego 6-pin) 扁平插座，僅相容於 SPIKE Prime 與 Robot Inventor 主機（**SPIKE Essential 不支援**）。
> 2. **🧱 EV3 專屬版**：採用 RJ12 (樂高專用 6-pin 水晶頭) 插座，僅相容於 EV3 主機。
> 3. **∿ 通用 I2C 開發版**：採用標準排針/XH2.54 通訊埠，僅適用於 Arduino、ESP32、樹莓派等自行開發系統。
> 4. **🤖 MakeBlock 版**：搭配 mBot 插座片接 RJ25 連接埠，適用於 mBot、mBot Ranger 等 Makeblock 主板（mBlock 5 積木）。
> *請務必依據您的主機系統選購對應的硬體版本。各版本物理接頭完全不同，請勿強行連接以免造成硬體損壞！*

---

## 🚀 產品概述 與 硬體優勢

WRO 等國際比賽的地圖往往在黑線附近佈滿鮮豔的圖案和顏色，傳統循線感應器非常容易因此誤判，導致機器人「跟著圖案走」而失控。
MBC 8 路循線感應器針對此痛點進行了專項優化，搭載高度抗干擾演算法，能在最花俏複雜的賽道上，精準鎖定黑線、無視一切旁邊的視覺干擾！

* **🚀 抗干擾競賽級核心**：板載智慧處理晶片，專為高頻控制所設計，能在極瞬時間內完成 8 通道的雜訊濾波與位置解算，讓機器人始終貼緊正確的軌跡。
* **⚡ 零延遲平行採樣架構 (Zero-Latency Sampling)**：採用硬體級資料並行通道技術， 8 路訊號在底層背景獨立、高速採樣，完全不佔用主機通訊帶寬與執行緒。
* **🛡️ WRO 競賽首選佈局**：精密排布 8 組抗干擾紅外線收發陣列（從車子後面往前看，由左至右是第 1～8 路），無視賽道旁花俏圖案，提供最穩定的軌跡導航。

## 🌏 國際賽隊伍實戰

馬來西亞 ZYRIX Robotics 的兩支隊伍，在 **WRO 2026 波多黎各國際決賽**把循行者裝上 LEGO® SPIKE™ Prime 機器人，程式用 Pybricks 撰寫，一路循線完成任務。帶隊教練是馬來西亞 WRO 的常勝軍，謝謝馬來西亞教練對 MBC 的認同！

<div class="responsive-grid-2" style="gap: 20px; margin: 20px 0;">
<div><div class="lp-video"><iframe src="https://www.youtube.com/embed/eqOu4tsxHf0" title="WRO 2026 RoboMission Junior｜ZYRIX Robotics Team Aurum+" allowfullscreen></iframe></div><p style="margin:8px 0 0;font-size:0.95rem;text-align:center">🏆 WRO 2026 國際決賽 RoboMission Junior｜Team Aurum+</p></div>
<div><div class="lp-video"><iframe src="https://www.youtube.com/embed/D29Fl1JDr8M" title="WRO 2026 RoboMission Senior｜ZYRIX Robotics Team Aurum" allowfullscreen></iframe></div><p style="margin:8px 0 0;font-size:0.95rem;text-align:center">🏆 WRO 2026 國際決賽 RoboMission Senior｜Team Aurum</p></div>
</div>

影片：[ZYRIX Robotics](https://www.youtube.com/@zyrix.robotics)（原片：[Junior](https://youtu.be/eqOu4tsxHf0)、[Senior](https://youtu.be/D29Fl1JDr8M)）

## 🧠 核心資料特徵與演算法

為了讓您的循線車達到比賽級的極致平滑與穩定，底層硬體會將 8 路原始反射訊號在背景進行即時校準、二值化與連續性濾波，產出以下四個核心數據特徵：

<div class="responsive-grid-2" style="gap: 20px; margin: 25px 0;">
  <div style="background: rgba(10,186,181,0.05); border: 1px solid rgba(10,186,181,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: var(--theme-color); margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">📊 絕對物理光值 (0 ~ 100)</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">反應最真實的物理反射光強度。<strong>100 代表純白高反光，0 代表純黑無反光</strong>。此數值保持物理真實，不隨黑白線模式切換而反轉，非常適合開發即時長條圖視覺化儀表板。</p>
  </div>
  <div style="background: rgba(242,194,0,0.05); border: 1px solid rgba(242,194,0,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: var(--accent-color); margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">🎯 次像素高解析平滑位置 (0 ~ 200)</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">透過相鄰感測器的連續反射強度進行高精度幾何差值運算，輸出 <strong>0 ~ 200 的超平滑連續位置 (100 為正中央)</strong>，專供高階 PID 控制演算法使用，能徹底消除車體微小抖動。</p>
  </div>
  <div style="background: rgba(255,69,0,0.05); border: 1px solid rgba(255,69,0,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: #ff4500; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">📐 特徵線寬 與 二值化圖譜</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">指出目前觸發的感測器數量（即線寬，可用於精準判斷十字路口、丁字路口或直角），以及 8 顆感測器是否觸發的二值化狀態圖譜，方便還原精細軌跡。</p>
  </div>
  <div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: #00d2ff; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">🛡️ 高階抗干擾濾波</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">針對 WRO 複雜地圖設計，系統會即時過濾不連續的雜訊區塊，強制鎖定主賽道黑線，大幅度降低車體因周邊圖案干擾而失控掉線的風險。</p>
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

## 🔌 硬體接線

就像連接樂高感應器一樣！循行者使用標準的連接線，直接插上 SPIKE 或 EV3 主機，跟接樂高感應器完全一樣。

1. **找到連接孔**：感應器上的連接孔在側邊，跟樂高感應器一樣。
2. **拿出連接線**：使用內附的標準連接線（或樂高原廠線）。
3. **插入主機**：SPIKE 插任一 **A 至 F 連接埠**，EV3 插 **1 至 4 號連接埠**。
4. **確認燈號**：通電後感應器上的綠色心跳指示燈 (靠近插座) 會開始閃爍。

> **⚠ 小提醒**：接線時不要用力硬插！連接頭有方向性，卡榫朝上，輕輕推進去就好。

---

## 🎯 校準教學

每一種地面（白紙、木板、比賽場地圖）反射的光量都不同。校準就是「讓感應器認識你的場地」，告訴它：「這個亮度是白色地面，那個亮度是黑色線。」

### 📺 官方一鍵校準影音教學
為了提供最直覺的操作指南，建議您觀看下方的實體校準操作示範影片：

<div style="max-width: 480px; aspect-ratio: 16/9; margin: 20px auto; background: #000; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,69,0,0.2); box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
  <iframe src="https://www.youtube.com/embed/TKi7b20x8UY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### 校準步驟（超簡單！）

1. **按下校準按鈕**：按住感應器上的校準按鈕 **0.5 秒**，直到 **🟢 綠色校準指示燈 (靠近校準按鈕)** 保持亮起。
2. **開始掃描**：指示燈亮起後，將感應器在場地黑線與白色區塊上來回移動。
3. **保持高度**：感應器距離地面 **3 ~ 12 mm**，不要太高也不要貼地。
4. **等待完成**：5 秒後 **🟢 綠色校準指示燈 (靠近校準按鈕)** 熄滅，校準即完成！數值已自動儲存。

> **⚠ 校準注意事項**
> - 掃描時要同時覆蓋 **最黑的黑線** 和 **最白的白色區域**。
> - 高度請維持在 3 ~ 12 mm 之間，太高會讀不準。
> - 校準完成後，數值會自動存入感應器記憶體，下次開機不用重做（除非換場地）。

---

## 🚦 硬體指示燈與按鈕

為了保證極佳的視覺閱讀對比度，並適應不同底色主題，我們為感應器狀態元件設計了色彩清晰、對比極高的高規格狀態看板。**請注意：心跳燈與校準燈是物理上分開的兩個獨立指示燈！**

<div style="display: flex; flex-direction: column; gap: 12px; margin: 20px 0;">
  <div style="display: flex; align-items: center; gap: 15px; background: rgba(0, 255, 100, 0.06); border: 1px solid rgba(0, 255, 100, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(0,255,100,0.5)); line-height: 1;">🟢</span>
    <div style="flex: 1;">
      <strong style="color: #00ff64; font-size: 1.05rem;">綠色心跳指示燈 (靠近插座)</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>心跳閃爍</strong>：每秒閃爍一次，表示感應器供電正常且系統正常運作中。
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(0, 255, 100, 0.06); border: 1px solid rgba(0, 255, 100, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(0,255,100,0.5)); line-height: 1;">🟢</span>
    <div style="flex: 1;">
      <strong style="color: #00ff64; font-size: 1.05rem;">綠色校準指示燈 (靠近校準按鈕)</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>校準常亮</strong>：按住按鈕 0.5 秒後此綠燈會持續亮起 5 秒，代表校準進行中；熄滅表示校準順利完成。
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(255, 50, 50, 0.06); border: 1px solid rgba(255, 50, 50, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(255,50,50,0.5)); line-height: 1;">🔴</span>
    <div style="flex: 1;">
      <strong style="color: #c62828; font-size: 1.05rem;">紅色指示燈 (通訊除錯燈)</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>正常狀態</strong>：熄滅。<br>
        <strong>紅色 LED 燈長亮狀態</strong>：表示與主控板通訊失敗。請檢查連接線是否插緊，或更換主機連接埠 / 連接線進行交叉測試。
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(242, 194, 0, 0.06); border: 1px solid rgba(242, 194, 0, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(242,194,0,0.5)); line-height: 1;">🔘</span>
    <div style="flex: 1;">
      <strong style="color: #f2c200; font-size: 1.05rem;">一鍵校準按鈕</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        按住 <strong>0.5 秒</strong> 放開，即可進入自動來回校準模式（綠色校準指示燈持續亮起 5 秒）。
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(0, 210, 255, 0.06); border: 1px solid rgba(0, 210, 255, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(0,210,255,0.5)); line-height: 1;">💡</span>
    <div style="flex: 1;">
      <strong style="color: #00d2ff; font-size: 1.05rem;">板載 8 路狀態 LED 陣列</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>即時顯示觸發狀態</strong>：燈亮 = 該通道偵測到黑線（循黑模式），可極其直觀地在車底看到黑線相對通道的絕對位置。
      </div>
    </div>
  </div>
</div>

---


## ⚙️ 通用提示

### 🛠️ 一鍵自動來回校準

為了讓 8 路光電感測器獲得最佳的比對增益，本產品提供了簡便的高效自動校準：
*   **觸發方式**：按住感測器上的 **🔘 校準按鈕 0.5 秒** 直到 **🟢 綠色校準指示燈 (靠近校準按鈕)** 保持亮起。
*   **操作步驟**：在綠燈亮起的 **5 秒鐘內**，將車頭在黑線與白色區域之間來回擺動（確保所有感應器都踩過黑線與白地）。
*   **完成狀態**：5 秒後 **🟢 綠色校準指示燈 (靠近校準按鈕)** 熄滅，代表校準已完成，數據會自動非同步存入底層記憶體。

### 🎨 切換追蹤黑線或白線
感應器上電啟動時，**按住校準按鈕再放開**，即可切換追蹤模式：
預設為 **黑線模式**（追蹤深色線），切換後變為 **白線模式**（追蹤淺色線）。

> **💡 位置與線寬自動改追白線**：切換成白線模式後，線位置（含高精度連續位置）與線寬會**自動改成追白線**，因此您的程式邏輯（如 PID 循線演算法）不需要修改即可直接套用。**單路光值不會反轉**（白色還是 100、黑色還是 0），如果程式是直接看單路光值判斷，要自己改門檻方向。
> 此設定會保留到下次重新上電。重新上電後會恢復為預設的黑線模式。

---

## 📥 3D 列印外殼下載

想把電路板保護起來？循行者 8 路的樂高外殼檔案免費下載，用自己的 3D 印表機就能印。上殼＋下殼合起來厚 1 個樂高單位（7.8 mm）。

<img src="/downloads/enclosure/line8/line8_preview.png" alt="循行者 8 路外殼組合預覽" loading="lazy" decoding="async">

1. **選版本**：選跟你**主機插座相同**的版本（SPIKE／EV3／mBot／PH2.0）。每版上殼的插座開口不同，不能混用；EV3 和 mBot 用同一個上殼；下殼所有版本都一樣，印一份就好。
2. **選檔案**：`.stl` 放進切片軟體列印；`.step` 給要修改外形的人（Fusion 360、Onshape、FreeCAD 都能開）；**工程圖 PDF** 給想自己重畫的人，每一層的座標都列出來。
3. **組裝**：電路板放進下殼、從上面蓋上上殼，左右兩端像鐵盒蓋一樣扣合；再用板上的十字孔穿樂高十字軸，固定在你的機器人上。

| 版本 | 插座 | 檔案（列印／修改） | 工程圖 |
|---|---|---|---|
| SPIKE 版 | LPF2 扁平插座（SPIKE Prime／Robot Inventor） | [STL](/downloads/enclosure/line8/line8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line8/line8_SPIKE_lid.step) | [PDF](/downloads/enclosure/line8/line8_SPIKE_lid_drawing.pdf) |
| EV3／mBot 版 | RJ12 插座（EV3）、RJ25 插座（mBot 插座片），同一件 | [STL](/downloads/enclosure/line8/line8_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line8/line8_EV3-mBot_lid.step) | [PDF](/downloads/enclosure/line8/line8_EV3-mBot_lid_drawing.pdf) |
| PH2.0 版 | PH2.0 4Pin 插座（MATRIX Mini R4、Arduino、I2C） | [STL](/downloads/enclosure/line8/line8_PH2_lid.stl) · [STEP](/downloads/enclosure/line8/line8_PH2_lid.step) | [PDF](/downloads/enclosure/line8/line8_PH2_lid_drawing.pdf) |
| **下殼（各版本共用）** | 所有版本都一樣 | [STL](/downloads/enclosure/line8/line8_common_base.stl) · [STEP](/downloads/enclosure/line8/line8_common_base.step) | [PDF](/downloads/enclosure/line8/line8_common_base_drawing.pdf) |
| **全部打包** | STL＋STEP＋工程圖＋說明 | [ZIP](/downloads/enclosure/line8/line8_enclosure_all.zip) | |

> 💡 **列印說明**：PLA、噴嘴 0.4 mm、層高 0.2 mm、牆 3 圈、填充 20%，**不用支撐**。STL 檔是組裝方向：**上殼在切片軟體翻面（繞 X 軸轉 180°），頂面貼床**；下殼照檔案方向、底面貼床。十字孔尺寸已用 FDM 列印實測校正（公差 0.00 mm）；每台印表機誤差不同，太緊或太鬆可以用 STEP 檔微調。
>
> 🧱 **需要的樂高零件**：2L 十字軸（16 mm）×2。外殼厚 1 個樂高單位，2L 軸穿過後還多出 1 個單位可以接樑；兩面都要接樂高就用 3L 十字軸。上下殼靠鐵盒扣合就合得住，不靠十字軸；鎖到樂高至少 1 根、建議 2 根都穿（兩端各一根才不會晃）。
>
> 🔍 **線上看 3D**：[在 Onshape 開啟循行者 8 路外殼](https://cad.onshape.com/documents/63e4a63bedcc7e488a650c06)，瀏覽器就能旋轉、量尺寸，不用安裝軟體（Onshape 要先登入免費帳號）。

外殼版本：2026-12-04（2026-11-24 實物試印確認；EV3／mBot、PH2.0 上殼 12-04 加深焊點讓位）。

授權：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant)：標示「MBC Robot（少伯創意機器人）」即可自由使用、修改、分享，包括商業用途。

---

## ❓ 常見問題 FAQ

- **❓ 感應器插上去沒反應？**
  → 先確認 **🟢 綠色心跳指示燈 (靠近插座)** 有沒有在閃爍。如果沒有任何閃爍，請依序進行以下排除步驟：
  1. 檢查連接線兩端是否確實插緊。
  2. 嘗試更換主控板的其他連接埠 (Port)。
  3. 更換一條連接線進行交叉測試。
  4. **將感應器更換到另一台主機 (Hub) 連接測試**，以排除單一主機接口故障。

- **❓ 機器人沿著線走一直晃來晃去？**
  → 最常見原因：**還沒校準**，或者校準未成功。請回到校準步驟重新校準。
  *若已校準但還是晃，請檢查：*
  1. 感應器高度是否在 **3 至 12 mm** 之間。

- **❓ 為什麼跟著旁邊花俏圖案跑了？**
  → 8 路具備極強的抗干擾濾波機制，但仍需**正確的校準基底**。確認校準時有掃到「最黑的黑線」和「最白的白色區域」。檢查場地光線是否均勻，並確認感應器高度在 3 至 12 mm。

- **❓ 不同 App 讀到的數值不一樣？**
  → 教育版（黃色主機）和家用版（藍綠色主機）的回傳格式不同。請確認您使用的是哪個版本，再參考對應的平台說明頁。

- **❓ 紅色 LED 燈長亮辦？**
  → **🔴 紅色指示燈長亮** 代表與主控板通訊失敗。請檢查連接線是否插緊、換埠測試、或更換另一條連接線。若換孔、換線及換主機測試後仍長亮紅燈，請聯繫我們的技術支援。

- **❓ 怎麼判斷感應器是新韌體還是舊韌體？**
  → 電路板上的日期分不出韌體新舊，要接上 SPIKE 主機、用 [Pybricks](/sensors/line8/spike-pybricks.md) 讀一次模式 8（官方 App 讀不到模式 8）：
  ```python
  from pybricks.iodevices import PUPDevice
  from pybricks.parameters import Port

  print(PUPDevice(Port.A).read(8))   # 感應器插 A 孔
  ```
  - 開頭兩個數字是 `2070, 258`：2026-10-30 起的新韌體，支援 Pybricks 下命令。
  - 其他數字：2026-10-30 以前的舊韌體，沒有版本號、不支援下命令，但校正與讀值功能跟新韌體相同。

---

### 🌐 聯繫專屬線上支援

如果您嘗試了上述所有步驟仍無法順利排除問題，請隨時聯絡我們！為了讓技術專家能以最快的速度幫您找出癥結點，請協助提供以下資訊：
1. **📸 提供影音**：錄製一段 **車體實際運行或感應器指示燈狀態的短影片**（讓我們能直觀確認訊號燈與實體運作狀態）。
2. **💻 提供程式**：提供您目前使用的 **圖控程式截圖、專案檔（.lms / .ev3）或是程式代碼**。
3. **💬 聯絡方式**：將上述資訊寄送至我們的技術支援信箱，或直接傳送至官方 LINE 客服。

專業的研發工程師將會在第一時間為您進行線上排查與程式調校，全力護航您的每一場競賽！
