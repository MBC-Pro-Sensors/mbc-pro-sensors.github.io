<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- layout: wide -->
<!-- toc: none -->
# 📦 下載專區

MBC 全系列的函式庫、積木擴充、範例程式與型錄，集中在這一頁。先看清楚**版本與搭配的韌體**：2026-10 起出貨的產品是協定 v2 韌體，標「舊版」的檔案只搭配 2026-10 以前的韌體。

<!-- ui: entry ex -->

<nav class="jump" aria-label="這一頁有什麼">
<a href="#📚-函式庫與擴充（打包下載）">函式庫</a>
<a href="#🤖-mblock-5（makeblock-mbot-等）">mBlock 5</a>
<a href="#🟠-microbit（makecode-擴充）">micro:bit</a>
<a href="#🟢-matrix-mini-r4">MATRIX</a>
<a href="#∿-arduino-範例（zip，每款-56-支-ino）">Arduino 範例</a>
<a href="#🧩-pybricks-積木擴充（chrome-擴充）">Pybricks 積木擴充</a>
<a href="#🧱-spike／ev3-pybricks-範例（zip）">Pybricks 範例</a>
<a href="#🧩-3d-列印外殼（stl／step／工程圖）">3D 外殼</a>
<a href="#📄-型錄與說明書">型錄</a>
</nav>

> [!TIP]
> 不確定手上感應器是哪一版？接上 Arduino 跑各產品的 `01_hello` 範例，或用 mBlock／micro:bit 的「協議版本」積木：回 **2** 就是新韌體。

---

## 📚 函式庫與擴充（打包下載）

<!-- gen:downloads-table -->
| 檔案 | 內容 | 版本 | 搭配韌體 | 大小 | 日期 |
| :--- | :--- | :---: | :--- | :---: | :---: |
| [MBC_Pybricks_Blocks_v0.13.0.zip](/downloads/MBC_Pybricks_Blocks_v0.13.0.zip) | Pybricks 積木擴充（Chrome 擴充，非官方）：Pybricks Code 3.2 積木模式多出「MBC 擴充器」「MBC 感應器」兩個分類，[安裝說明](/pybricks-blocks.md) | 0.13.0 | Pybricks Code（Chrome） | 518 KB | 2026-12-26 |
| [MBC_EXP6_Pybricks_Lib.zip](/downloads/MBC_EXP6_Pybricks_Lib.zip) | MBC EXP6 六路馬達擴充器（適用 SPIKE™）：Pybricks 函式庫＋範例（`MBC_exp6_obj_Lib.py`；插 MBC 感應器時加 `MBC_exp6_mbc_common.py` 和用到的 `MBC_exp6_line／laser／pad／unicam.py`；`Exp6_objMode_Demo.py`、說明書 `EXP6_Library_Manual.pdf`、`examples/` 11 支、`beginner_examples/` 新手範例 5 支（Python 與 Pybricks 積木各一份）＋循行者 8 路插 EXP6 的 PD 循線範例（Python 與積木）） | 2026-12-19 | EXP6 韌體 2026-11-03 以後 | 2.2 MB | 2026-12-19 |
| [MBC_EXP6_Official_App_Lib.zip](/downloads/MBC_EXP6_Official_App_Lib.zip) | MBC EXP6 六路馬達擴充器（適用 SPIKE™）：官方 SPIKE App 函式庫＋範例（`SPIKE_Education/` 裡的 `MBC_exp6_SPIKE_App_Lib.py` 與安裝／解除安裝腳本、說明書 `EXP6_Library_Manual.pdf`、`examples/` 10 支（10 是對 MBC 感應器下命令）） | 2026-11-05 | EXP6 韌體 2026-11-03 以後 | 2.1 MB | 2026-11-05 |
| [MBC_EXP6_Robot_Inventor_Lib.zip](/downloads/MBC_EXP6_Robot_Inventor_Lib.zip) | MBC EXP6 六路馬達擴充器（適用 SPIKE™）：LEGO MINDSTORMS Robot Inventor（51515）App 的 Python 函式庫＋範例（安裝程式 `Install_MBC_exp6_Lib.py`（USB 線或藍牙都能裝）、移除程式、函式庫原始碼、說明書 `EXP6_Library_Manual.pdf`、`examples/` 10 支；[互動教學](/learn/exp6/robot-inventor.html)） | 2026-11-05 | EXP6 韌體 2026-11-03 以後 | 2.1 MB | 2026-11-05 |
| [MBC_Servo6_Pybricks_Lib.zip](/downloads/MBC_Servo6_Pybricks_Lib.zip) <span class="old-tag">舊版</span> | MBC Servo4 舵機擴充器（適用 SPIKE™）：Pybricks 函式庫 — 搭配 2026-10 以前韌體 | 1.0 | Servo4 | 8.7 KB | 2026-10-21 |
| [MBC_Servo6_Official_App_Lib.zip](/downloads/MBC_Servo6_Official_App_Lib.zip) <span class="old-tag">舊版</span> | MBC Servo4 舵機擴充器（適用 SPIKE™）：官方 SPIKE App 函式庫 — 搭配 2026-10 以前韌體 | 1.0 | Servo4 | 5.3 KB | 2026-10-21 |
| [line8_pybricks_spike_v4.x.zip](/examples/line8/line8_pybricks_spike_v4.x.zip) | 循行者 8 路：SPIKE Pybricks 函式庫與範例（`MBC_sensors.py`＋積木／Python 各 2 支） | 4.x | Pybricks 4.1 | 24 KB | 2026-12-29 |
| [MBC_TOF8_Pybricks_Lib.zip](/downloads/MBC_TOF8_Pybricks_Lib.zip) | 測距者 8 路 TOF8：SPIKE Pybricks 函式庫（`MBC_sensors.py`） | 1.0 | Pybricks 4.1 | 15 KB | 2026-12-29 |
| [MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip) | MATRIX Mini R4 的 Arduino 函式庫：8 款 MATRIX 版感應器共用，12 支範例，[安裝說明](/matrix.md) | 1.0.0 | MATRIX 版感應器 | 84 KB | 2026-12-29 |
| [MBC_Pro_Sensors_mBlock5_v1.0.0.mext](/downloads/MBC_Pro_Sensors_mBlock5_v1.0.0.mext) <span class="old-tag">舊版</span> | mBlock 5 擴展 v1.0.0（舊版，15 顆積木）— 搭配 2026-10 以前韌體 | 1.0.0 | mBlock v1（2026-10 前） | 1.9 MB | 2026-10-21 |
<!-- /gen -->

<!-- 上面這張表照 _build/pack-downloads.mjs 的清單（_build/generated/downloads.json）產生，重新打包後要一起更新 -->

---

## 🤖 mBlock 5（MakeBlock mBot 等）

| 檔案 | 狀態 | 說明 |
| :--- | :--- | :--- |
| [MBC_Pro_Sensors_mBlock5_v2.2.0_import.mext](/downloads/MBC_Pro_Sensors_mBlock5_v2.2.0_import.mext) | **開發中：自行匯入（進階）** | v2.2.0＝v2.1.0 全部積木＋神攝手物體偵測 15 顆（共 132 顆）；分類改名「神攝手」，學校版／WRO 版分類改名「神攝手舊版」（搭配 [神攝手](/sensors/unicam/mblock/index.md)；神攝手 mBlock 版尚未上機驗證）。匯入方式同 v2.0.0 那一列 |
| [MBC_Pro_Sensors_mBlock5_v2.1.0_import.mext](/downloads/MBC_Pro_Sensors_mBlock5_v2.1.0_import.mext) | **開發中：自行匯入（進階）** | v2.1.0＝v2.0.0 全部積木＋「神攝手通用版」分類 22 顆（搭配 [神攝手](/sensors/unicam/mblock/index.md)；神攝手 mBlock 版尚未上機驗證）。匯入方式同下一列 |
| [MBC_Pro_Sensors_mBlock5_v2.0.0_import.mext](/downloads/MBC_Pro_Sensors_mBlock5_v2.0.0_import.mext) | **開發中：自行匯入（進階）** | v2.0.0，95 顆積木（循行者、測距者、掌控者、IMU、神攝手、MBC 共用），搭配協定 v2 韌體。這是「匯入檔」：到 [ext.mblock.cc](https://ext.mblock.cc) 登入 → 我的擴展 → 匯入資料 → 上傳 → 下載正式 `.mext`。正式上架後在 mBlock 擴展中心搜「MBC」即可，不用自己匯入 |
| [MBC_Pro_Sensors_mBlock5_v1.0.0.mext](/downloads/MBC_Pro_Sensors_mBlock5_v1.0.0.mext) <span class="old-tag">舊版</span> | 舊版 | v1.0.0，15 顆積木，搭配 2026-10 以前韌體；可直接拖進 mBlock |

安裝步驟與積木說明：[MakeBlock（mBot）積木擴展](/makeblock.md)。

## 🟠 micro:bit（MakeCode 擴充）

不用下載檔案：MakeCode → 擴充 → 貼 `https://github.com/contactmbcrobot/pxt-mbc-sensors`（v2.0.5，83 顆積木，MIT）。接線、硬體關卡與積木清單：[micro:bit 總覽](/microbit.md)。

## 🟢 MATRIX Mini R4

<!-- hide:hideMatrixBigChannel -->
| 檔案 | 說明 |
| :--- | :--- |
| [MiniR4ColorSensorExt_LauMo_v2.zip](/downloads/MiniR4ColorSensorExt_LauMo_v2.zip) | LauMo 大通道函式庫 v2（`begin()` 等待改 5 ms，支援 ESP32 產品）。解壓後覆蓋 MATRIXblock 安裝目錄的 `arduino\libraries\MatrixMiniR4\src\Modules\Sensors\MiniR4ColorSensorExt.cpp` 與 `.h`；要回原廠 0x22 用法就把原檔放回去 |

用法 A（原廠 0x22 積木）不用下載任何東西。兩種用法的對照表與每個產品的 byte 表：[MATRIX 總覽](/matrix.md)。
<!-- /hide -->
<!-- show:hideMatrixBigChannel -->
| 檔案 | 說明 |
| :--- | :--- |
| [MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip) | MATRIX Mini R4 的 Arduino 函式庫 1.0.0：用 Arduino IDE 寫 C++，8 款 MATRIX 版感應器共用，附 12 支範例和中英文註解，MIT 授權。只給「MATRIX 版感應器＋Mini R4」用，跟「Arduino 版」感應器的函式庫不同 |

測試狀態：測試中。安裝步驟與每一款的說明：[MATRIX 總覽](/matrix.md)。

用 MATRIXblock 積木的話，原廠顏色感應器積木（0x22）就能讀，不用下載任何東西。
<!-- /show -->

## ∿ Arduino 範例（.zip，每款 5~6 支 .ino）

| 產品 | 中文註解版 | English |
| :--- | :--- | :--- |
| 循行者 8 路 | [line8_arduino_examples.zip](/examples/line8/arduino/line8_arduino_examples.zip) | [line8_arduino_examples_en.zip](/examples/line8/arduino-en/line8_arduino_examples_en.zip) |
| 循行者 16 路 | [line16_arduino_examples.zip](/examples/line16/arduino/line16_arduino_examples.zip) | [line16_arduino_examples_en.zip](/examples/line16/arduino-en/line16_arduino_examples_en.zip) |
| 測距者 2 路 | [tof2_arduino_examples.zip](/examples/tof2/arduino/tof2_arduino_examples.zip) | [tof2_arduino_examples_en.zip](/examples/tof2/arduino-en/tof2_arduino_examples_en.zip) |
| 測距者 8 路 | [tof8_arduino_examples.zip](/examples/tof8/arduino/tof8_arduino_examples.zip) | [tof8_arduino_examples_en.zip](/examples/tof8/arduino-en/tof8_arduino_examples_en.zip) |
| 掌控者 PS2 | [ps2_arduino_examples.zip](/examples/ps2/arduino/ps2_arduino_examples.zip) | [ps2_arduino_examples_en.zip](/examples/ps2/arduino-en/ps2_arduino_examples_en.zip) |
| 掌控者 PS4／PS5 | [ps4_arduino_examples.zip](/examples/ps4/arduino/ps4_arduino_examples.zip) | [ps4_arduino_examples_en.zip](/examples/ps4/arduino-en/ps4_arduino_examples_en.zip) |
| IMU 陀螺儀 | [imu_arduino_examples.zip](/examples/imu/arduino/imu_arduino_examples.zip) | [imu_arduino_examples_en.zip](/examples/imu/arduino-en/imu_arduino_examples_en.zip) |
| 神攝手（I2C，韌體 v1 尚未上機驗證） | [unicam_arduino_examples.zip](/examples/unicam/arduino/unicam_arduino_examples.zip) | [unicam_arduino_examples_en.zip](/examples/unicam/arduino-en/unicam_arduino_examples_en.zip) |
| MBC EXP6 六路馬達擴充器（適用 SPIKE™）（UART，開發與驗證中，尚未支援） | [exp6_arduino_examples.zip](/examples/exp6/arduino/exp6_arduino_examples.zip) | [exp6_arduino_examples_en.zip](/examples/exp6/arduino-en/exp6_arduino_examples_en.zip) |
| 通用 I2C 小工具（掃位址、讀版本） | [i2c_arduino_examples.zip](/examples/i2c/arduino/i2c_arduino_examples.zip) | — |

每支範例的逐行說明在各產品的「Arduino 範例」頁，從 [🔰 第一次用 Arduino](/sensors/arduino-start.md) 開始。[神攝手舊版（停止支援）](/sensors/esp32cam/index.md)的範例與函式庫集中在舊版總覽頁。

## 🧩 Pybricks 積木擴充（Chrome 擴充）

讓 Pybricks Code（code.pybricks.com）的積木模式多出「**MBC 擴充器**」「**MBC 感應器**」兩個分類，MBC 感應器和 EXP6、EXP3 擴充器都能拖積木寫程式，積木語言跟著 Pybricks 切換（15 種）（支援 Pybricks Code 3.2）；用 Chrome「載入未封裝項目」安裝，約 3 分鐘。

| 檔案 | 說明 |
| :--- | :--- |
| [MBC_Pybricks_Blocks_v0.13.0.zip](/downloads/MBC_Pybricks_Blocks_v0.13.0.zip) | v0.13.0（2026-12-26），518 KB，MD5 `70afb598abe771944ff4a6fa33df045b`。安裝步驟、截圖與常見問題見 [Pybricks 積木擴充說明](/pybricks-blocks.md) |

> [!IMPORTANT]
> **非官方擴充**，跟 Pybricks 團隊、樂高集團無關（Unofficial, not affiliated with Pybricks or LEGO.）。擴充的問題請用擴充右上角「回報 MBC」按鈕，回報是寄給 MBC Robot（contactmbcrobot@gmail.com），不是 Pybricks 團隊。

## 🧱 SPIKE／EV3 Pybricks 範例（.zip）

目前版本是 **Pybricks 4.1**（code.pybricks.com 正式版 v4.1.1；MBC SPIKE 積木網站燒的 v4.1.0 也可以）。每一包都附 `MBC_sensors.py`：**一個檔適用全部 MBC 感應器**（SPIKE、EV3 共用），新專案只要匯入它，寫 `from MBC_sensors import MBC_LINE8`（類別：`MBC_LINE8`、`MBC_LINE16`、`MBC_LASER2`、`MBC_LASER8`、`MBC_GAMEPAD`、`MBC_CAM_SCHOOL`、`MBC_HUE12`）。

| 產品 | SPIKE Pybricks 4.1 | EV3 Pybricks |
| :--- | :--- | :--- |
| 循行者 8 路 | [line8_pybricks_spike_v4.x.zip](/examples/line8/line8_pybricks_spike_v4.x.zip) | [line8_pybricks_ev3.zip](/examples/line8/line8_pybricks_ev3.zip) |
| 循行者 16 路 | [line16_pybricks_spike_v4.x.zip](/examples/line16/line16_pybricks_spike_v4.x.zip) | [line16_pybricks_ev3.zip](/examples/line16/line16_pybricks_ev3.zip) |
| 測距者 2 路 | [tof2_pybricks_spike_v4.x.zip](/examples/tof2/tof2_pybricks_spike_v4.x.zip) | — |
| 測距者 8 路 | [tof8_pybricks_spike_v4.x.zip](/examples/tof8/tof8_pybricks_spike_v4.x.zip) | — |
| 掌控者 PS2 | [ps2_pybricks_spike_v4.x.zip](/examples/ps2/ps2_pybricks_spike_v4.x.zip) | — |
| 掌控者 PS4／PS5 | [ps4_pybricks_spike_v4.x.zip](/examples/ps4/ps4_pybricks_spike_v4.x.zip) | — |

### 舊專案

以前的程式如果寫 `from MBC_line8_obj_Lib import …` 這類舊檔名，下載同名的新版，換掉專案裡原本那個檔就好，程式不用改。**新程式不用下載這些，一律用 `MBC_sensors.py`。**

| 舊檔名 | 產品 | 主機 |
| :--- | :--- | :--- |
| [MBC_line8_obj_Lib.py](/examples/line8/pybricks/For%20firmware%204.x/MBC_line8_obj_Lib.py) | 循行者 8 路 | SPIKE |
| [MBC_line8_EV3_Lib.py](/examples/line8/ev3/MBC_line8_EV3_Lib.py) | 循行者 8 路 | EV3 |
| [MBC_line16_obj_Lib.py](/examples/line16/pybricks/For%20firmware%204.x/MBC_line16_obj_Lib.py) | 循行者 16 路 | SPIKE |
| [MBC_line16_EV3_Lib.py](/examples/line16/ev3/MBC_line16_EV3_Lib.py) | 循行者 16 路 | EV3 |
| [MBC_laser2_obj_Lib.py](/examples/tof2/pybricks/For%20firmware%204.x/MBC_laser2_obj_Lib.py) | 測距者 2 路 | SPIKE |
| [MBC_laser8_obj_Lib.py](/examples/tof8/pybricks/For%20firmware%204.x/MBC_laser8_obj_Lib.py) | 測距者 8 路 | SPIKE |
| [MBC_gamepad_Lib.py](/examples/ps4/pybricks/MBC_gamepad_Lib.py) | 掌控者 PS2、PS4／PS5 | SPIKE |
| [MBC_cam_school_Lib.py](/examples/esp32cam/pybricks/MBC_cam_school_Lib.py) | 神攝手（學校版） | SPIKE |
| [MBC_hue12_Lib.py](/examples/esp32cam/pybricks/MBC_hue12_Lib.py) | 神攝手（WRO 版） | SPIKE |

舊檔名每個都是整份共用檔，一個程式匯入 3 個以上會超過 SPIKE 程式槽約 51 KB 的上限。要混用多款感應器，請改成只匯入 `MBC_sensors.py`。

### 舊版（不再更新）

Pybricks **3.6.1** 版的函式庫與範例：給還沒升級到 Pybricks 4 的主機；2026 新款 SPIKE 不能用。這些檔案不會再更新，能升級的話請改用上面的 4.1 版。

| 產品 | SPIKE Pybricks 3.6.1 |
| :--- | :--- |
| 循行者 8 路 | [line8_pybricks_spike_v3.6.1.zip](/examples/line8/line8_pybricks_spike_v3.6.1.zip) |
| 循行者 16 路 | [line16_pybricks_spike_v3.6.1.zip](/examples/line16/line16_pybricks_spike_v3.6.1.zip) |
| 測距者 8 路 | [tof8_pybricks_spike_v3.6.1.zip](/examples/tof8/tof8_pybricks_spike_v3.6.1.zip) |
| 掌控者 PS2 | [ps2_pybricks_spike_v3.6.1.zip](/examples/ps2/ps2_pybricks_spike_v3.6.1.zip) |
| 掌控者 PS4／PS5 | [ps4_pybricks_spike_v3.6.1.zip](/examples/ps4/ps4_pybricks_spike_v3.6.1.zip) |

### 新手範例（不另外打包）

SPIKE 官方 App（.llsp3）、MBC 積木網站（.abp）與 EV3 官方軟體（.ev3／.lmsp／clev3r .bp）的新手範例**不另外打包**，每個範例在頁面上逐一下載並附截圖：

| 產品 | SPIKE 新手範例 | EV3 新手範例 |
| :--- | :--- | :--- |
| 循行者 8 路 | [頁面](/sensors/line8/spike-examples.md) | [頁面](/sensors/line8/ev3-examples.md) |
| 循行者 16 路 | [頁面](/sensors/line16/spike-examples.md) | [頁面](/sensors/line16/ev3-examples.md) |
| 測距者 2 路 | [頁面](/sensors/tof2/spike-examples.md) | [頁面](/sensors/tof2/ev3-examples.md) |
| 測距者 8 路 | [頁面](/sensors/tof8/spike-examples.md) | [頁面](/sensors/tof8/ev3-examples.md) |
| 掌控者 PS2 | [頁面](/sensors/ps2/spike-examples.md) | [頁面](/sensors/ps2/ev3-examples.md) |
| 掌控者 PS4／PS5 | [頁面](/sensors/ps4/spike-examples.md) | [頁面](/sensors/ps4/ev3-examples.md) |
| IMU 陀螺儀 | — | [頁面](/sensors/imu/ev3-examples.md) |
| 神攝手 | [頁面](/sensors/unicam/spike-examples.md) | [頁面](/sensors/unicam/ev3-examples.md) |
| MBC EXP6 六路馬達擴充器（適用 SPIKE™） | [頁面](/sensors/exp6/spike-examples.md) | — |

## 🧩 3D 列印外殼（STL／STEP／工程圖）

循行者 8 路、16 路、神攝手、EXP6 六路馬達擴充器、測距者 8 路（實驗版）的樂高外殼免費下載，用自己的 3D 印表機就能印。**上殼（神攝手是前殼）依上位機選版本**（插座開口不同，不能互換；EV3 和 mBot 用同一個上殼）；**下殼（神攝手是後殼）各版本共用**，只要印一個；EXP6、測距者 8 路目前只有 SPIKE 版，上下殼各印一件。**循行者 8 路、16 路和 EXP6 的外殼在 2026-12-23 換成新外形，測距者 8 路的是實驗版，這四款都在測試中**，建議先印一組試裝。STL 直接切片列印，STEP 給要改外形的人，工程圖 PDF 列出每層座標；ZIP 是全部檔案加列印與組裝說明。組裝方式與列印說明見產品頁：[循行者 8 路](/sensors/line8/index.md)、[循行者 16 路](/sensors/line16/index.md)、[神攝手](/sensors/unicam/index.md)、[EXP6 六路馬達擴充器](/sensors/exp6/index.md)、[測距者 8 路](/sensors/tof8/index.md)。

| 版本 | 循行者 8 路 | 循行者 16 路 |
| :--- | :--- | :--- |
| SPIKE 版上殼（LPF2 扁平插座） | [STL](/downloads/enclosure/line8/line8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line8/line8_SPIKE_lid.step) · [工程圖](/downloads/enclosure/line8/line8_SPIKE_lid_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line16/line16_SPIKE_lid.step) · [工程圖](/downloads/enclosure/line16/line16_SPIKE_lid_drawing.pdf) |
| EV3／mBot 版上殼（RJ12／RJ25 插座，同一件） | [STL](/downloads/enclosure/line8/line8_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line8/line8_EV3-mBot_lid.step) · [工程圖](/downloads/enclosure/line8/line8_EV3-mBot_lid_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line16/line16_EV3-mBot_lid.step) · [工程圖](/downloads/enclosure/line16/line16_EV3-mBot_lid_drawing.pdf) |
| PH2.0 版上殼（PH2.0 4Pin 插座：MATRIX Mini R4、Arduino、I2C） | [STL](/downloads/enclosure/line8/line8_PH2_lid.stl) · [STEP](/downloads/enclosure/line8/line8_PH2_lid.step) · [工程圖](/downloads/enclosure/line8/line8_PH2_lid_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_PH2_lid.stl) · [STEP](/downloads/enclosure/line16/line16_PH2_lid.step) · [工程圖](/downloads/enclosure/line16/line16_PH2_lid_drawing.pdf) |
| **下殼（各版本共用）** | [STL](/downloads/enclosure/line8/line8_common_base.stl) · [STEP](/downloads/enclosure/line8/line8_common_base.step) · [工程圖](/downloads/enclosure/line8/line8_common_base_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_common_base.stl) · [STEP](/downloads/enclosure/line16/line16_common_base.step) · [工程圖](/downloads/enclosure/line16/line16_common_base_drawing.pdf) |
| **全部打包** | [ZIP](/downloads/enclosure/line8/line8_enclosure_all.zip) | [ZIP](/downloads/enclosure/line16/line16_enclosure_all.zip) |

| 產品 | 前殼（鏡頭面，SPIKE 版） | 後殼（螢幕面，各版本共用） | 全部打包 |
| :--- | :--- | :--- | :--- |
| 神攝手 | [STL](/downloads/enclosure/unicam/unicam_SPIKE_front.stl) · [STEP](/downloads/enclosure/unicam/unicam_SPIKE_front.step) · [工程圖](/downloads/enclosure/unicam/unicam_SPIKE_front_drawing.pdf) | [STL](/downloads/enclosure/unicam/unicam_common_back.stl) · [STEP](/downloads/enclosure/unicam/unicam_common_back.step) · [工程圖](/downloads/enclosure/unicam/unicam_common_back_drawing.pdf) | [ZIP](/downloads/enclosure/unicam/unicam_enclosure_all.zip) |

| 產品（只有 SPIKE 版） | 上殼 | 下殼 | 全部打包 |
| :--- | :--- | :--- | :--- |
| EXP6 六路馬達擴充器 | [STL](/downloads/enclosure/exp6/exp6_SPIKE_lid.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_lid.step) · [工程圖](/downloads/enclosure/exp6/exp6_SPIKE_lid_drawing.pdf) | [STL](/downloads/enclosure/exp6/exp6_SPIKE_base.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_base.step) · [工程圖](/downloads/enclosure/exp6/exp6_SPIKE_base_drawing.pdf) | [ZIP](/downloads/enclosure/exp6/exp6_enclosure_all.zip) |
| 測距者 8 路（**實驗版，測試中**） | [STL](/downloads/enclosure/tof8/tof8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_lid.step) · [工程圖](/downloads/enclosure/tof8/tof8_SPIKE_lid_drawing.pdf) | [STL](/downloads/enclosure/tof8/tof8_SPIKE_base.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_base.step) · [工程圖](/downloads/enclosure/tof8/tof8_SPIKE_base_drawing.pdf) | [ZIP](/downloads/enclosure/tof8/tof8_enclosure_all.zip) |
| 測距者 8 路：**社群設計**（作者 Luan Veras, Team AstroGenius (Brazil)；只有尺寸圖、沒有 STL／STEP，MBC 未自行驗證，[說明](/sensors/tof8/index.md)） | 上殼 Rev. A [工程圖](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_lid_v2_drawing.pdf) · 封閉外罩 r3 [工程圖](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_cover_r3_drawing.pdf) | 沿用上面的原版下殼 | – |

外殼授權：[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.zh-hant)：標示「MBC Robot（少伯創意機器人）」即可自由使用、修改、分享，包括商業用途。

## 📄 型錄與說明書

| 檔案 | 說明 |
| :--- | :--- |
| [MBC-Pro-Sensors-Catalog-2026-EN.pdf](/downloads/MBC-Pro-Sensors-Catalog-2026-EN.pdf) | 2026 產品型錄（英文，不含價格，2.8 MB） |
| [PS2_Controller_Command_Guide_ZH.pdf](/examples/ps2/PS2_Controller_Command_Guide_ZH.pdf) | 掌控者 PS2 指令說明（中文） |
| [PS2_Controller_Command_Guide_EN_Taiwan_only.pdf](/examples/ps2/PS2_Controller_Command_Guide_EN_Taiwan_only.pdf) | 掌控者 PS2 指令說明（英文；PS2 只在台灣販售） |

> 找不到你要的檔案，或想要韌體更新？[聯絡我們](/contact.md)。
