<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# MBC Servo4 舵機擴充器（適用 SPIKE™）（開發中）

## 購買前先看

硬體還在製作，還沒開始賣。這一頁的接腳、範例和規格以上市版本為準，想先試用或詢問上市時間請[聯絡我們](/support.md)。

- 只能插 SPIKE Prime，Robot Inventor（51515）和 EV3 不支援
- 官方 App 只能用 Python 文字模式，沒有積木
- Pybricks 要 v4.0 以上的韌體，第一次執行要在主控台按 **Y** 同意供電
- 舵機吃主機電池的電，4 顆加起來的電流上限約 0.7 A，大扭力舵機請先查工作電流

## 支援的軟體

| 主機 | 支援的軟體 |
|---|---|
| SPIKE Prime | [官方 App](/sensors/servo6/spike-official.md)（Python 文字模式）、[Pybricks](/sensors/servo6/spike-pybricks.md)（v4.0 以上，一般和多工兩種寫法都可以） |
| Robot Inventor（51515）、EV3 | 不支援 |

## 可以接哪些舵機

| 項目 | 說明 |
|---|---|
| 數量 | 4 顆 3 線舵機 |
| 耐壓 | 要耐約 8.4 V，也就是主機電池充飽的電壓，例如高壓 HV 舵機 |
| 不能接的 | SG90 這類額定 4.8～6 V 的舵機，會超壓 |
| 訊號 | 500～2500 µs，每一孔都能另外校正範圍 |
| 定點舵機 | 用「轉到角度」，轉速 1～99 是每秒 6～594 度，100 是立即到位 |
| 360° 連續旋轉舵機 | 用「速度」，−100～100 |

## 接線和啟動

1. 把擴充器的 SPIKE 線插進主機任一孔（A～F）
2. 照板子上的標示（訊號、VCC、GND）把舵機的 3 線插頭插到 CN1～CN4
3. 不用接電池，主機認到擴充器後會自動送電，綠燈從快閃變成恆亮
4. 開始寫程式，看[官方 App](/sensors/servo6/spike-official.md) 或 [Pybricks](/sensors/servo6/spike-pybricks.md) 的說明

剛通電時不會送出脈衝，舵機不會亂轉。第一個角度指令會直接轉到位，之後才照你設定的速度轉。

## 指令一覽

官方 App 和 Pybricks 的函式名稱一樣。

| 函式 | 功能 |
| :--- | :--- |
| `servo_angle(port, angle, speed=100)` | 轉到角度 0～180（依校正範圍），`speed` 1～99 = 每秒 `speed×6` 度，100 = 立即到位 |
| `servo_wait(port, timeout_ms=10000)` | 等該孔轉到位 |
| `servo_run(port, speed)` | 360° 連續旋轉舵機：−100～100，0 停止 |
| `servo_pulse(port, pulse_us)` | 直接下脈寬 500～2500 µs（校正或特殊舵機） |
| `servo_release(port)` / `stop_all()` | 放鬆該孔／全部放鬆（停止輸出脈衝） |
| `servo_calibrate(port, min_us, max_us, range_deg)` | 設定該孔的脈寬範圍與角度範圍 |
| `servo_stall_config(port, current_ma, time_ms, auto_release)` | 堵轉門檻（預設 400 mA 持續 300 ms 自動放鬆，正式值待實測定案） |
| `get_current(port)` / `get_total_current()` | 該孔電流 mA／總電流 mA |
| `is_moving(port)` / `is_stalled(port)` / `is_active(port)` | 轉動中／堵轉旗標／有輸出脈衝 |
| `is_power_fault()` | 電子保險絲是否跳脫 |

## 保護功能

- **堵轉保護**：4 孔各自量電流，超過門檻一段時間就判定卡住，可以自動放鬆那一孔，保護舵機和齒輪
- **隔離**：訊號和控制晶片的供電都跟主機隔離，舵機那一側短路或突波不會打到主機
- **過電流**：總電流超過上限時，電子保險絲會切斷舵機的電

## 規格

<!-- specs -->

## 函式庫和範例下載

- [官方 App 函式庫和範例（.zip）](/downloads/MBC_Servo6_Official_App_Lib.zip)
- [Pybricks 函式庫和範例（.zip）](/downloads/MBC_Servo6_Pybricks_Lib.zip)

## 常見問題

### 程式結束後舵機不會放鬆

舵機會停在最後的位置，不會自己亂轉。要放鬆就在程式最後加一行 `stop_all()`。

### SPIKE 原本沒有舵機可以用

夾爪、轉盤、擺臂這類「轉到一個角度就停住」的機構，用舵機比用馬達省空間，也不佔主機的其他孔。
