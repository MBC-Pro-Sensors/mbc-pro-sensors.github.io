<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- layout: wide -->
<!-- toc: none -->
# 📦 Downloads

Every MBC library, block extension, example pack and catalog on one page. Check the **version and the firmware it matches** first: products shipped from October 2026 run protocol v2 firmware, and files marked "legacy" only work with firmware shipped before 2026-10.

<!-- ui: entry ex -->

<nav class="jump" aria-label="On this page">
<a href="#📚-libraries-and-extensions-packed-downloads">Libraries</a>
<a href="#🤖-mblock-5-makeblock-mbot-etc">mBlock 5</a>
<a href="#🟠-microbit-makecode-extension">micro:bit</a>
<a href="#🟢-matrix-mini-r4">MATRIX</a>
<a href="#∿-arduino-examples-zip-56-sketches-each">Arduino examples</a>
<a href="#🧩-pybricks-blocks-extension-chrome-extension">Pybricks blocks</a>
<a href="#🧱-spike-ev3-pybricks-examples-zip">Pybricks examples</a>
<a href="#🧩-3d-printable-enclosures-stl-step-drawings">3D-printed shells</a>
<a href="#📄-catalog-and-manuals">Catalog</a>
</nav>

> [!TIP]
> Not sure which firmware your sensor has? Run the product's `01_hello` Arduino example, or use the "protocol version" block in mBlock / micro:bit: **2** means new firmware.

---

## 📚 Libraries and extensions (packed downloads)

<!-- gen:downloads-table -->
| File | Contents | Version | Firmware | Size | Date |
| :--- | :--- | :---: | :--- | :---: | :---: |
| [MBC_Pybricks_Blocks_v0.13.0.zip](/downloads/MBC_Pybricks_Blocks_v0.13.0.zip) | Pybricks blocks extension (Chrome extension, unofficial): adds MBC Expander and MBC Sensor categories to Pybricks Code 3.2 block mode, [install guide](/en/pybricks-blocks.md) | 0.13.0 | Pybricks Code (Chrome) | 518 KB | 2026-12-26 |
| [MBC_EXP6_Pybricks_Lib.zip](/downloads/MBC_EXP6_Pybricks_Lib.zip) | EXP6 expander: Pybricks library + examples (`MBC_exp6_obj_Lib.py`; for MBC sensors add `MBC_exp6_mbc_common.py` and the `MBC_exp6_line/laser/pad/unicam.py` files you use; `Exp6_objMode_Demo.py`, manual `EXP6_Library_Manual.pdf`, 11 `examples/`, `beginner_examples/` with 5 beginner examples (Python and Pybricks blocks each) + a PD line-following example with a Line Follower 8-ch on the EXP6 (Python and blocks)) | 2026-12-19 | EXP6 firmware 2026-11-03 or later | 2.2 MB | 2026-12-19 |
| [MBC_EXP6_Official_App_Lib.zip](/downloads/MBC_EXP6_Official_App_Lib.zip) | EXP6 expander: official SPIKE App library + examples (`MBC_exp6_SPIKE_App_Lib.py` with install / uninstall scripts in `SPIKE_Education/`, manual `EXP6_Library_Manual.pdf`, 10 `examples/` (10 sends commands to an MBC sensor)) | 2026-11-05 | EXP6 firmware 2026-11-03 or later | 2.1 MB | 2026-11-05 |
| [MBC_EXP6_Robot_Inventor_Lib.zip](/downloads/MBC_EXP6_Robot_Inventor_Lib.zip) | EXP6 expander: Python library + examples for the LEGO MINDSTORMS Robot Inventor (51515) App (installer `Install_MBC_exp6_Lib.py` (install over USB or Bluetooth), uninstaller, library source, manual `EXP6_Library_Manual.pdf`, 10 `examples/`; [interactive tutorial](/en/learn/exp6/robot-inventor.html)) | 2026-11-05 | EXP6 firmware 2026-11-03 or later | 2.1 MB | 2026-11-05 |
| [MBC_Servo6_Pybricks_Lib.zip](/downloads/MBC_Servo6_Pybricks_Lib.zip) <span class="old-tag">legacy</span> | Servo4 expander: Pybricks library — for firmware shipped before 2026-10 | 1.0 | Servo4 | 8.7 KB | 2026-10-21 |
| [MBC_Servo6_Official_App_Lib.zip](/downloads/MBC_Servo6_Official_App_Lib.zip) <span class="old-tag">legacy</span> | Servo4 expander: official SPIKE App library — for firmware shipped before 2026-10 | 1.0 | Servo4 | 5.3 KB | 2026-10-21 |
| [line8_pybricks_spike_v4.x.zip](/examples/line8/line8_pybricks_spike_v4.x.zip) | Line Follower 8-ch: SPIKE Pybricks library + examples (`MBC_sensors.py` plus 2 block-style and 2 Python examples) | 4.x | Pybricks 4.1 | 24 KB | 2026-12-29 |
| [MBC_TOF8_Pybricks_Lib.zip](/downloads/MBC_TOF8_Pybricks_Lib.zip) | Ranger 8-ch TOF8: SPIKE Pybricks library (`MBC_sensors.py`) | 1.0 | Pybricks 4.1 | 15 KB | 2026-12-29 |
| [MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip) | Arduino library for the MATRIX Mini R4: one package for all eight MATRIX-edition sensors, 12 examples, [install guide](/en/matrix.md) | 1.0.0 | MATRIX-edition sensors | 84 KB | 2026-12-29 |
| [MBC_Pro_Sensors_mBlock5_v1.0.0.mext](/downloads/MBC_Pro_Sensors_mBlock5_v1.0.0.mext) <span class="old-tag">legacy</span> | mBlock 5 extension v1.0.0 (legacy, 15 blocks) — for firmware shipped before 2026-10 | 1.0.0 | mBlock v1 (before 2026-10) | 1.9 MB | 2026-10-21 |
<!-- /gen -->

<!-- The table above follows the list in _build/pack-downloads.mjs (_build/generated/downloads.json); update it after repacking -->

---

## 🤖 mBlock 5 (Makeblock mBot etc.)

| File | Status | Notes |
| :--- | :--- | :--- |
| [MBC_Pro_Sensors_mBlock5_v2.2.0_import.mext](/downloads/MBC_Pro_Sensors_mBlock5_v2.2.0_import.mext) | **In development: import it yourself (advanced)** | v2.2.0 = all v2.1.0 blocks + 15 SharpShot Vision object-detection blocks (132 in total); the category is renamed "SharpShot Vision" and the School / WRO edition categories "SharpShot Vision (legacy)" (for the [SharpShot Vision](/en/sensors/unicam/mblock/index.md); its mBlock edition is not yet hardware-verified). Import it the same way as the v2.0.0 row |
| [MBC_Pro_Sensors_mBlock5_v2.1.0_import.mext](/downloads/MBC_Pro_Sensors_mBlock5_v2.1.0_import.mext) | **In development: import it yourself (advanced)** | v2.1.0 = all v2.0.0 blocks + a "Vision Universal" category of 22 blocks (for the [SharpShot Vision](/en/sensors/unicam/mblock/index.md); its mBlock edition is not yet hardware-verified). Import it the same way as the next row |
| [MBC_Pro_Sensors_mBlock5_v2.0.0_import.mext](/downloads/MBC_Pro_Sensors_mBlock5_v2.0.0_import.mext) | **In development: import it yourself (advanced)** | v2.0.0, 95 blocks (Pathfinder, Ranger, Controller, IMU, Vision, MBC common), for protocol v2 firmware. This is an *import file*: sign in to [ext.mblock.cc](https://ext.mblock.cc) → My extensions → Import data → upload → Download the final `.mext`. Once listed, just search "MBC" in the mBlock Extension Center |
| [MBC_Pro_Sensors_mBlock5_v1.0.0.mext](/downloads/MBC_Pro_Sensors_mBlock5_v1.0.0.mext) <span class="old-tag">legacy</span> | Legacy | v1.0.0, 15 blocks, for firmware shipped before 2026-10; drop straight into mBlock |

Install steps and block reference: [MakeBlock (mBot) block extension](/en/makeblock.md).

## 🟠 micro:bit (MakeCode extension)

Nothing to download: MakeCode → Extensions → paste `https://github.com/contactmbcrobot/pxt-mbc-sensors` (v2.0.5, 83 blocks, MIT). Wiring, hardware checklist and block list: [micro:bit overview](/en/microbit.md).

## 🟢 MATRIX Mini R4

<!-- hide:hideMatrixBigChannel -->
| File | Notes |
| :--- | :--- |
| [MiniR4ColorSensorExt_LauMo_v2.zip](/downloads/MiniR4ColorSensorExt_LauMo_v2.zip) | LauMo big-channel library v2 (`begin()` wait raised to 5 ms for ESP32 products). Unzip and overwrite `arduino\libraries\MatrixMiniR4\src\Modules\Sensors\MiniR4ColorSensorExt.cpp` and `.h` in the MATRIXblock install folder; put the stock files back to return to the 0x22 blocks |

Method A (stock 0x22 blocks) needs no download. Both methods and every product's byte table: [MATRIX overview](/en/matrix.md).
<!-- /hide -->
<!-- show:hideMatrixBigChannel -->
| File | Contents |
| :--- | :--- |
| [MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip) | Arduino library 1.0.0 for the MATRIX Mini R4: C++ in the Arduino IDE, one package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English, MIT licence. Only for MATRIX-edition sensors on the Mini R4; it is not the library for "Arduino edition" sensors |

Status: in testing. Installation and a guide for each sensor: [MATRIX overview](/en/matrix.md).

With MATRIXblock the stock colour-sensor blocks (0x22) read the sensors, nothing to download.
<!-- /show -->

## ∿ Arduino examples (.zip, 5~6 sketches each)

| Product | Chinese comments | English comments |
| :--- | :--- | :--- |
| Pathfinder 8-Way | [line8_arduino_examples.zip](/examples/line8/arduino/line8_arduino_examples.zip) | [line8_arduino_examples_en.zip](/examples/line8/arduino-en/line8_arduino_examples_en.zip) |
| Pathfinder 16-Way | [line16_arduino_examples.zip](/examples/line16/arduino/line16_arduino_examples.zip) | [line16_arduino_examples_en.zip](/examples/line16/arduino-en/line16_arduino_examples_en.zip) |
| Ranger 2-Way | [tof2_arduino_examples.zip](/examples/tof2/arduino/tof2_arduino_examples.zip) | [tof2_arduino_examples_en.zip](/examples/tof2/arduino-en/tof2_arduino_examples_en.zip) |
| Ranger 8-Way | [tof8_arduino_examples.zip](/examples/tof8/arduino/tof8_arduino_examples.zip) | [tof8_arduino_examples_en.zip](/examples/tof8/arduino-en/tof8_arduino_examples_en.zip) |
| Controller PS2 | [ps2_arduino_examples.zip](/examples/ps2/arduino/ps2_arduino_examples.zip) | [ps2_arduino_examples_en.zip](/examples/ps2/arduino-en/ps2_arduino_examples_en.zip) |
| Controller PS4 / PS5 | [ps4_arduino_examples.zip](/examples/ps4/arduino/ps4_arduino_examples.zip) | [ps4_arduino_examples_en.zip](/examples/ps4/arduino-en/ps4_arduino_examples_en.zip) |
| IMU gyro | [imu_arduino_examples.zip](/examples/imu/arduino/imu_arduino_examples.zip) | [imu_arduino_examples_en.zip](/examples/imu/arduino-en/imu_arduino_examples_en.zip) |
| SharpShot Vision (I2C, firmware v1 not yet hardware-verified) | [unicam_arduino_examples.zip](/examples/unicam/arduino/unicam_arduino_examples.zip) | [unicam_arduino_examples_en.zip](/examples/unicam/arduino-en/unicam_arduino_examples_en.zip) |
| MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™) (UART, under development, not yet supported) | [exp6_arduino_examples.zip](/examples/exp6/arduino/exp6_arduino_examples.zip) | [exp6_arduino_examples_en.zip](/examples/exp6/arduino-en/exp6_arduino_examples_en.zip) |
| Universal I2C tools (scan, read version) | [i2c_arduino_examples.zip](/examples/i2c/arduino/i2c_arduino_examples.zip) | — |

Line-by-line explanations are on each product's "Arduino Examples" page; start at [First time with Arduino](/en/sensors/arduino-start.md). Examples and libraries for the [legacy SharpShot Vision (no longer supported)](/en/sensors/esp32cam/index.md) are collected on the legacy overview page.

## 🧩 Pybricks blocks extension (Chrome extension)

Adds the **MBC Expander** and **MBC Sensor** categories to block mode in Pybricks Code 3.2 (code.pybricks.com), so you can drag blocks for MBC sensors and the EXP6 and EXP3 expanders. The block language follows Pybricks (15 languages). Install it with Chrome "Load unpacked" in about 3 minutes.

| File | Notes |
| :--- | :--- |
| [MBC_Pybricks_Blocks_v0.13.0.zip](/downloads/MBC_Pybricks_Blocks_v0.13.0.zip) | v0.13.0 (2026-12-26), 518 KB, MD5 `70afb598abe771944ff4a6fa33df045b`. Install steps, screenshots and FAQ: [Pybricks blocks extension guide](/en/pybricks-blocks.md) |

> [!IMPORTANT]
> **Unofficial extension**, not affiliated with Pybricks or LEGO. For problems with the extension, use the **Report to MBC** button at the top right; reports go to MBC Robot (contactmbcrobot@gmail.com), not to the Pybricks team.

## 🧱 SPIKE / EV3 Pybricks examples (.zip)

The current version is **Pybricks 4.1** (the stable code.pybricks.com is v4.1.1; v4.1.0 from the MBC SPIKE Blocks website works too). Every pack includes `MBC_sensors.py`: **one file for every MBC sensor** (shared by SPIKE and EV3). New projects only need to import it: `from MBC_sensors import MBC_LINE8` (classes: `MBC_LINE8`, `MBC_LINE16`, `MBC_LASER2`, `MBC_LASER8`, `MBC_GAMEPAD`, `MBC_CAM_SCHOOL`, `MBC_HUE12`).

| Product | SPIKE Pybricks 4.1 | EV3 Pybricks |
| :--- | :--- | :--- |
| Pathfinder 8-Way | [line8_pybricks_spike_v4.x.zip](/examples/line8/line8_pybricks_spike_v4.x.zip) | [line8_pybricks_ev3.zip](/examples/line8/line8_pybricks_ev3.zip) |
| Pathfinder 16-Way | [line16_pybricks_spike_v4.x.zip](/examples/line16/line16_pybricks_spike_v4.x.zip) | [line16_pybricks_ev3.zip](/examples/line16/line16_pybricks_ev3.zip) |
| Ranger 2-Way | [tof2_pybricks_spike_v4.x.zip](/examples/tof2/tof2_pybricks_spike_v4.x.zip) | — |
| Ranger 8-Way | [tof8_pybricks_spike_v4.x.zip](/examples/tof8/tof8_pybricks_spike_v4.x.zip) | — |
| Controller PS2 | [ps2_pybricks_spike_v4.x.zip](/examples/ps2/ps2_pybricks_spike_v4.x.zip) | — |
| Controller PS4 / PS5 | [ps4_pybricks_spike_v4.x.zip](/examples/ps4/ps4_pybricks_spike_v4.x.zip) | — |

### Old projects

If your old program uses an old file name such as `from MBC_line8_obj_Lib import …`, download the new version with the same name and replace the file in your project; the program needs no changes. **New programs do not need these files: always use `MBC_sensors.py`.**

| Old file name | Product | Hub |
| :--- | :--- | :--- |
| [MBC_line8_obj_Lib.py](/examples/line8/pybricks/For%20firmware%204.x/MBC_line8_obj_Lib.py) | Pathfinder 8-Way | SPIKE |
| [MBC_line8_EV3_Lib.py](/examples/line8/ev3/MBC_line8_EV3_Lib.py) | Pathfinder 8-Way | EV3 |
| [MBC_line16_obj_Lib.py](/examples/line16/pybricks/For%20firmware%204.x/MBC_line16_obj_Lib.py) | Pathfinder 16-Way | SPIKE |
| [MBC_line16_EV3_Lib.py](/examples/line16/ev3/MBC_line16_EV3_Lib.py) | Pathfinder 16-Way | EV3 |
| [MBC_laser2_obj_Lib.py](/examples/tof2/pybricks/For%20firmware%204.x/MBC_laser2_obj_Lib.py) | Ranger 2-Way | SPIKE |
| [MBC_laser8_obj_Lib.py](/examples/tof8/pybricks/For%20firmware%204.x/MBC_laser8_obj_Lib.py) | Ranger 8-Way | SPIKE |
| [MBC_gamepad_Lib.py](/examples/ps4/pybricks/MBC_gamepad_Lib.py) | Controller PS2, PS4 / PS5 | SPIKE |
| [MBC_cam_school_Lib.py](/examples/esp32cam/pybricks/MBC_cam_school_Lib.py) | SharpShot (school edition) | SPIKE |
| [MBC_hue12_Lib.py](/examples/esp32cam/pybricks/MBC_hue12_Lib.py) | SharpShot (WRO edition) | SPIKE |

Every old-name file is the whole shared library, so importing 3 or more in one program goes over the SPIKE program slot limit of about 51 KB. To mix several sensors, import only `MBC_sensors.py`.

### Legacy (no longer updated)

The Pybricks **3.6.1** libraries and examples: for hubs that have not been upgraded to Pybricks 4; the 2026 SPIKE hubs cannot use them. These files will not be updated again; please move to the 4.1 packs above if you can.

| Product | SPIKE Pybricks 3.6.1 |
| :--- | :--- |
| Pathfinder 8-Way | [line8_pybricks_spike_v3.6.1.zip](/examples/line8/line8_pybricks_spike_v3.6.1.zip) |
| Pathfinder 16-Way | [line16_pybricks_spike_v3.6.1.zip](/examples/line16/line16_pybricks_spike_v3.6.1.zip) |
| Ranger 8-Way | [tof8_pybricks_spike_v3.6.1.zip](/examples/tof8/tof8_pybricks_spike_v3.6.1.zip) |
| Controller PS2 | [ps2_pybricks_spike_v3.6.1.zip](/examples/ps2/ps2_pybricks_spike_v3.6.1.zip) |
| Controller PS4 / PS5 | [ps4_pybricks_spike_v3.6.1.zip](/examples/ps4/ps4_pybricks_spike_v3.6.1.zip) |

### Beginner examples (not packed)

The beginner examples for the official SPIKE App (.llsp3), the MBC blocks site (.abp) and the EV3 software (.ev3 / .lmsp / clev3r .bp) are **not packed**: each one is downloaded from its page, with a screenshot (SPIKE example pages are in Chinese; EV3 pages are in English):

| Product | SPIKE beginner examples | EV3 beginner examples |
| :--- | :--- | :--- |
| Pathfinder 8-Way | [page (zh)](/sensors/line8/spike-examples.md) | [page](/en/sensors/line8/ev3-examples.md) |
| Pathfinder 16-Way | [page (zh)](/sensors/line16/spike-examples.md) | [page](/en/sensors/line16/ev3-examples.md) |
| Ranger 2-Way | [page (zh)](/sensors/tof2/spike-examples.md) | [page](/en/sensors/tof2/ev3-examples.md) |
| Ranger 8-Way | [page (zh)](/sensors/tof8/spike-examples.md) | [page](/en/sensors/tof8/ev3-examples.md) |
| Controller PS2 | [page (zh)](/sensors/ps2/spike-examples.md) | [page](/en/sensors/ps2/ev3-examples.md) |
| Controller PS4 / PS5 | [page (zh)](/sensors/ps4/spike-examples.md) | [page](/en/sensors/ps4/ev3-examples.md) |
| IMU gyro | — | [page](/en/sensors/imu/ev3-examples.md) |
| SharpShot Vision | [page](/en/sensors/unicam/spike-examples.md) | [page](/en/sensors/unicam/ev3-examples.md) |
| MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™) | [page (zh)](/sensors/exp6/spike-examples.md) | — |

## 🧩 3D-printable enclosures (STL / STEP / drawings)

Free LEGO-compatible enclosures for the Pathfinder 8-Way, Pathfinder 16-Way, SharpShot Vision, EXP6 6-Port Motor Expander and Ranger 8-Way (experimental): print them on your own 3D printer. **Pick the top shell (front shell on the SharpShot) that matches your controller** (each has a different socket opening, so they are not interchangeable; EV3 and mBot share one top shell); **the bottom shell (back shell on the SharpShot) is shared by all editions**, so you only need to print one. The EXP6 and Ranger 8-Way enclosures come in a SPIKE edition only: print one top and one bottom shell. **The Pathfinder 8-Way, Pathfinder 16-Way and EXP6 enclosures changed shape on 2026-12-23, and the Ranger 8-Way enclosure is experimental: all four are still in testing**, so print one set as a trial fit first. STL goes straight into your slicer, STEP is for modifying the shape, and the drawing PDF lists the coordinates of every layer; the ZIP has every file plus printing and assembly notes. Assembly and printing notes are on the product pages: [Pathfinder 8-Way](/en/sensors/line8/index.md), [Pathfinder 16-Way](/en/sensors/line16/index.md), [SharpShot Vision](/en/sensors/unicam/index.md), [EXP6 6-Port Motor Expander](/en/sensors/exp6/index.md), [Ranger 8-Way](/en/sensors/tof8/index.md).

| Edition | Pathfinder 8-Way | Pathfinder 16-Way |
| :--- | :--- | :--- |
| SPIKE top shell (LPF2 flat socket) | [STL](/downloads/enclosure/line8/line8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line8/line8_SPIKE_lid.step) · [Drawing](/downloads/enclosure/line8/line8_SPIKE_lid_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line16/line16_SPIKE_lid.step) · [Drawing](/downloads/enclosure/line16/line16_SPIKE_lid_drawing.pdf) |
| EV3 / mBot top shell (RJ12 / RJ25 socket, one shared part) | [STL](/downloads/enclosure/line8/line8_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line8/line8_EV3-mBot_lid.step) · [Drawing](/downloads/enclosure/line8/line8_EV3-mBot_lid_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line16/line16_EV3-mBot_lid.step) · [Drawing](/downloads/enclosure/line16/line16_EV3-mBot_lid_drawing.pdf) |
| PH2.0 top shell (PH2.0 4-pin socket: MATRIX Mini R4, Arduino, I2C) | [STL](/downloads/enclosure/line8/line8_PH2_lid.stl) · [STEP](/downloads/enclosure/line8/line8_PH2_lid.step) · [Drawing](/downloads/enclosure/line8/line8_PH2_lid_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_PH2_lid.stl) · [STEP](/downloads/enclosure/line16/line16_PH2_lid.step) · [Drawing](/downloads/enclosure/line16/line16_PH2_lid_drawing.pdf) |
| **Bottom shell (all editions)** | [STL](/downloads/enclosure/line8/line8_common_base.stl) · [STEP](/downloads/enclosure/line8/line8_common_base.step) · [Drawing](/downloads/enclosure/line8/line8_common_base_drawing.pdf) | [STL](/downloads/enclosure/line16/line16_common_base.stl) · [STEP](/downloads/enclosure/line16/line16_common_base.step) · [Drawing](/downloads/enclosure/line16/line16_common_base_drawing.pdf) |
| **Everything** | [ZIP](/downloads/enclosure/line8/line8_enclosure_all.zip) | [ZIP](/downloads/enclosure/line16/line16_enclosure_all.zip) |

| Product | Front shell (camera side, SPIKE edition) | Back shell (screen side, all editions) | Everything |
| :--- | :--- | :--- | :--- |
| SharpShot Vision | [STL](/downloads/enclosure/unicam/unicam_SPIKE_front.stl) · [STEP](/downloads/enclosure/unicam/unicam_SPIKE_front.step) · [Drawing](/downloads/enclosure/unicam/unicam_SPIKE_front_drawing.pdf) | [STL](/downloads/enclosure/unicam/unicam_common_back.stl) · [STEP](/downloads/enclosure/unicam/unicam_common_back.step) · [Drawing](/downloads/enclosure/unicam/unicam_common_back_drawing.pdf) | [ZIP](/downloads/enclosure/unicam/unicam_enclosure_all.zip) |

| Product (SPIKE edition only) | Top shell | Bottom shell | Everything |
| :--- | :--- | :--- | :--- |
| EXP6 6-Port Motor Expander | [STL](/downloads/enclosure/exp6/exp6_SPIKE_lid.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_lid.step) · [Drawing](/downloads/enclosure/exp6/exp6_SPIKE_lid_drawing.pdf) | [STL](/downloads/enclosure/exp6/exp6_SPIKE_base.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_base.step) · [Drawing](/downloads/enclosure/exp6/exp6_SPIKE_base_drawing.pdf) | [ZIP](/downloads/enclosure/exp6/exp6_enclosure_all.zip) |
| Ranger 8-Way (**experimental, still in testing**) | [STL](/downloads/enclosure/tof8/tof8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_lid.step) · [Drawing](/downloads/enclosure/tof8/tof8_SPIKE_lid_drawing.pdf) | [STL](/downloads/enclosure/tof8/tof8_SPIKE_base.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_base.step) · [Drawing](/downloads/enclosure/tof8/tof8_SPIKE_base_drawing.pdf) | [ZIP](/downloads/enclosure/tof8/tof8_enclosure_all.zip) |
| Ranger 8-Way: **community design** (by Luan Veras, Team AstroGenius (Brazil); drawings only, no STL / STEP, not verified by MBC, [details](/en/sensors/tof8/index.md)) | Top shell Rev. A [Drawing](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_lid_v2_drawing.pdf) · Closed cover r3 [Drawing](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_cover_r3_drawing.pdf) | Uses the original bottom shell above | – |

Enclosure license: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): free to use, modify and share, including commercially, as long as you credit "MBC Robot (Shaobo Creative Robotics)".

## 📄 Catalog and manuals

| File | Notes |
| :--- | :--- |
| [MBC-Pro-Sensors-Catalog-2026-EN.pdf](/downloads/MBC-Pro-Sensors-Catalog-2026-EN.pdf) | 2026 product catalog (English, without prices, 2.8 MB) |
| [PS2_Controller_Command_Guide_EN_Taiwan_only.pdf](/examples/ps2/PS2_Controller_Command_Guide_EN_Taiwan_only.pdf) | Controller PS2 command guide (English; the PS2 is sold in Taiwan only) |
| [PS2_Controller_Command_Guide_ZH.pdf](/examples/ps2/PS2_Controller_Command_Guide_ZH.pdf) | Controller PS2 command guide (Chinese) |

> Missing a file, or need a firmware update? [Contact us](/en/contact.md).
