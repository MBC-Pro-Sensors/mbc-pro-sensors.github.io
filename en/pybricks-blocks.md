<!-- AI note: in this project's Markdown files, never indent raw HTML, or the Markdown parser turns it into a code block. -->
# 🧩 Pybricks Blocks Extension (MBC Sensor blocks)

A Chrome extension that adds the MBC EXP6 and MBC Sensor categories to block mode in Pybricks Code (code.pybricks.com), so you can drag blocks for the Line Follower, Laser distance sensors, Gamepad receivers, cameras and the EXP6 6-Motor Expander just like the built-in LEGO sensors, and sort your file list into folders.

> [!IMPORTANT]
> **Unofficial extension**: made by MBC Robot (Shaobo Creative Robotics Company Limited). It is not made, endorsed or supported by the Pybricks team or the LEGO Group (Unofficial, not affiliated with Pybricks or LEGO.). For problems with the extension, use the **Report to MBC** button in the extension or email MBC Robot (contactmbcrobot@gmail.com); **please do not report them to the Pybricks team**. LEGO®, SPIKE™ and MINDSTORMS® are trademarks of the LEGO Group.

<div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.3); border-radius: 12px; padding: 22px; margin: 20px 0;">
<p style="margin-top: 0;"><b>MBC Sensor blocks for Pybricks Code v0.11.1</b> (2026-11-29): Google Chrome on Windows, macOS or Linux. No account and no other software needed.</p>
<a href="/downloads/MBC_Pybricks_Blocks_v0.11.1.zip" style="display: inline-block; background: #0b7fab; color: white; text-decoration: none; padding: 10px 22px; border-radius: 30px; font-weight: bold;">⬇️ Download MBC_Pybricks_Blocks_v0.11.1.zip (305 KB)</a>
<p style="margin-bottom: 0; font-size: 0.9em;">MD5: <code>f1d5ee354a87b71a2dc49c2adf02a17a</code></p>
</div>

Since v0.11.0 there is a **Report to MBC** button at the top right of Pybricks Code, so you can send a problem with the extension, with a screenshot, straight to MBC Robot (see [Report a problem to MBC](#report)).

---

## What you need
- **Google Chrome** on Windows, macOS or Linux.
- Pybricks Code in block mode (a "Code with blocks" file).
- No account and no other software.

## Install (about 3 minutes, once per computer)
1. **Download** `MBC_Pybricks_Blocks_v0.11.1.zip` with the button above.
2. **Unzip it.** On Windows, right-click the zip → *Extract All*. On macOS, double-click the zip.
   Keep the unzipped folder somewhere permanent, such as *Documents/MBC_Pybricks_Blocks*. If the folder is deleted or moved, the extension stops working.

   ![The unzipped MBC_Pybricks_Blocks folder](/images/pybricks-blocks/install1-unzip.webp)
3. **Open the extensions page**: type `chrome://extensions` in the address bar and press Enter.
4. **Turn on Developer mode** with the switch at the top right.

   ![Developer mode switch at the top right of chrome://extensions](/images/pybricks-blocks/install2-devmode-en.webp)
5. **Load the extension**: click **Load unpacked** at the top left and choose the folder from step 2. Choose the folder that **contains manifest.json**.

   ![Click Load unpacked and choose the unzipped folder](/images/pybricks-blocks/install3-load-en.webp)
6. "MBC Sensor blocks for Pybricks Code 0.11.1" now appears in the list.

   ![The MBC Sensor blocks for Pybricks Code card in the extensions list](/images/pybricks-blocks/install4-card-en.webp)
7. **Open Pybricks Code**: go to <https://code.pybricks.com> (reload the tab if it is already open) and create a "Code with blocks" file.
   Two new categories with the MBC ROBOT logo appear below Setup / Output / Input:
   - **MBC EXP6**: the same blue as Output.
   - **MBC Sensor**: the same light blue as Input.

   ![The MBC EXP6 and MBC Sensor categories in Pybricks Code block mode](/images/pybricks-blocks/categories.webp)
8. **Back up first.** The first time you open Pybricks Code after installing or updating the extension, a box asks you to back up your Pybricks programs.
   - **Back up now**: all your files are saved as `pybricks-backup-<date>_<time>.zip` in Chrome's Downloads folder. When it says "Backup saved", click **Done**.
   - **Later**: nothing is changed, but the MBC library is not added either. You will be asked again next time.

   ![The backup box at the bottom right](/images/pybricks-blocks/backup-prompt.webp)
   ![Backup saved](/images/pybricks-blocks/backup-done.webp)

> If Pybricks Code is installed as an app (the "Pybricks Code" icon on your desktop), the extension works there too. The app window uses the same Chrome and loads the extension automatically.

## How to use it
Use it like a built-in sensor: drag the **set up** block under Setup, pick the port, then use the reading or command blocks under program.

For a picture of every block, what it does, what it returns and the Python it generates, see the [Block reference](#block-reference) below.

### MBC Sensor category
| Product | Hubs |
|---|---|
| Line Follower 8 / 16 | SPIKE Prime, MINDSTORMS Robot Inventor (51515), EV3 |
| Laser distance sensor 2 / 8 | SPIKE Prime, 51515, EV3 |
| Gamepad receiver PS2 / PS4 | SPIKE Prime, 51515, EV3 |
| Camera UniCam | SPIKE Prime, 51515 |
| Camera HUE12 (WRO edition) | SPIKE Prime, 51515, EV3 |
| Common: send command, wait until done | SPIKE Prime, 51515 |

### MBC EXP6 category (SPIKE Prime, 51515)
1. **The EXP6 itself.** The set up block picks the hub port the EXP6 is plugged into (A–F). Then come connection status, battery voltage and motor readings, plus motor power, run, run for degrees, run to angle, stop and two-motor drive.
2. **MBC sensors on EXP6 ports.** Example: "line8 = exp6 port 1, Line Follower 8". This section only has set up blocks. **To read values, use the same blocks in the MBC Sensor category** and pick the variable name created here.
3. **LEGO sensors on EXP6 ports.** Color Sensor (color code, reflection, red / green / blue, hue, saturation, value), Distance Sensor (distance in mm) and Force Sensor (0–100). Just plug them in and read; no setup is needed.

> [!WARNING]
> **In a program without tasks, wait with "keep alive".** The EXP6 stops its motors if it receives no data for about 0.5 seconds. If your program has only one program block, use the MBC EXP6 block "wait … ms (keep alive)" instead of the normal wait. With Tasks (multitasking), the library keeps the link alive in the background, so either wait block works.

<h2 id="block-reference">Block reference</h2>

Every block picture below was exported straight from Pybricks Code (extension v0.11.1), so it looks exactly like the block in the drawer. The block text is always Chinese + English, so the Chinese and English pages show the same blocks. For each product, start with the full example; open "All blocks" to look up a single block.

<h3 id="ref-drawers">Find the categories</h3>

In the category list on the left, below Input, the red boxes mark **MBC Sensor** (line, laser, gamepad and camera sensors) and **MBC EXP6** (6-motor expander). Click one to open its drawer of blocks.

<img src="/images/pybricks-blocks/drawer-mbc-sensor.webp" width="1153" height="574" alt="MBC Sensor (red box) in the Pybricks Code category list, with its drawer open on the right" loading="lazy" style="max-width:100%;height:auto">

<img src="/images/pybricks-blocks/drawer-mbc-exp6.webp" width="1153" height="574" alt="MBC EXP6 (red box) in the Pybricks Code category list, with its drawer open on the right" loading="lazy" style="max-width:100%;height:auto">

- "Hubs" column: SPIKE Prime and 51515 (Robot Inventor) use the same blocks. In an EV3 project the MBC Sensor drawer only has the line, laser, gamepad and HUE12 blocks, and the ports change to S1–S4:

<img src="/images/pybricks-blocks/blocks/mbc_line8_setup__ev3.svg" width="316" height="47" alt="Block: line8 = MBC 循行者 8 路 Line8 on S3" loading="lazy">

- Setup blocks go under **set up**; value blocks (round ends) go into print, if, variables and so on; command blocks (square ends) stack under **program**.
- Use the dropdowns (▼) to change the value, channel or port. "Python" is the code the block produces in the code pane on the right.

<h3 id="ref-sensor">MBC Sensor blocks</h3>

<h4 id="ref-line8">Line Follower 8</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/line8.svg" width="380" height="290" alt="Full example blocks: Line Follower 8" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (4)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_line8_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line8_setup.svg" width="310" height="47" alt="Block: line8 = MBC 循行者 8 路 Line8 on …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>line8</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.<br>Python: <code>line8 = MBC_LINE8(Port.C)</code></td><td>—</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_line8_value"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line8_value.svg" width="268" height="40" alt="Block: line8 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Reads one value; pick it from the dropdown. Line on the left = negative, on the right = positive (looking forward from behind the robot; channel 1 is leftmost).<br>Python: <code>line8.pos8()</code></td><td><code>pos8</code>: -8 to 8<br><code>pos100</code>: -100 to 100<br><code>width</code>: how many channels are on the line (0 = no line)<br><code>junction</code>: 0 no line, 1 one line, 2+ = junction or fork<br><code>bin_raw</code>/<code>bitmap</code>: bitmap, channel 1 = bit0<br><code>junction_name</code>: none/line/junction<br><code>on_sensors</code>: which channels are on the line (list)<br><code>ir_calibration</code>: light value of every channel (list)<br><code>edge_l</code>/<code>edge_r</code>: leftmost/rightmost light value<br><code>read_all</code>: every value (dict, SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td>SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
<tr id="mbc_line8_ir"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line8_ir.svg" width="259" height="40" alt="Block: line8 第 … 路光值 ir_ch" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Calibrated light value of channel ch (1 = leftmost).<br>Dropdown: 1–8<br>Python: <code>line8.ir_ch(1)</code></td><td>0–100 on SPIKE and EV3</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_line8_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line8_ok.svg" width="242" height="39" alt="Block: line8 連線正常 sensor_ok" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the last read reached the sensor (unplugged = False).<br>Python: <code>line8.sensor_ok()</code></td><td>True/False</td><td>SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-line16">Line Follower 16</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/line16.svg" width="408" height="290" alt="Full example blocks: Line Follower 16" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (4)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_line16_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line16_setup.svg" width="331" height="47" alt="Block: line16 = MBC 循行者 16 路 Line16 on …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>line16</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.<br>Python: <code>line16 = MBC_LINE16(Port.C)</code></td><td>—</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_line16_value"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line16_value.svg" width="296" height="40" alt="Block: line16 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Reads one value; pick it from the dropdown. Line on the left = negative, on the right = positive (looking forward from behind the robot; channel 1 is leftmost).<br>Python: <code>line16.pos16()</code></td><td><code>pos16</code>: -16 to 16<br><code>pos100</code>: -100 to 100<br><code>width</code>: how many channels are on the line (0 = no line)<br><code>junction</code>: 0 no line, 1 one line, 2+ = junction or fork<br><code>bin_raw</code>/<code>bitmap</code>: bitmap, channel 1 = bit0<br><code>junction_name</code>: none/line/junction<br><code>on_sensors</code>: which channels are on the line (list)<br><code>ir_calibration</code>: light value of every channel (list)<br><code>edge_l</code>/<code>edge_r</code>: leftmost/rightmost light value<br><code>read_all</code>: every value (dict, SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td>SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
<tr id="mbc_line16_ir"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line16_ir.svg" width="266" height="40" alt="Block: line16 第 … 路光值 ir_ch" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Calibrated light value of channel ch (1 = leftmost).<br>Dropdown: 1–16<br>Python: <code>line16.ir_ch(1)</code></td><td>SPIKE 0–15; EV3 1–9 (EV3 packs two channels per value)</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_line16_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_line16_ok.svg" width="249" height="39" alt="Block: line16 連線正常 sensor_ok" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the last read reached the sensor (unplugged = False).<br>Python: <code>line16.sensor_ok()</code></td><td>True/False</td><td>SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser2">Laser 2</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/laser2.svg" width="419" height="290" alt="Full example blocks: Laser 2" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (5)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_laser2_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser2_setup.svg" width="311" height="47" alt="Block: laser2 = MBC 測距者 2 路 Laser2 on …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>laser2</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.<br>Python: <code>laser2 = MBC_LASER2(Port.D)</code></td><td>—</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_laser2_value"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser2_value.svg" width="244" height="40" alt="Block: laser2 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Reads one value; pick it from the dropdown.<br>Python: <code>laser2.left()</code></td><td><code>left</code>/<code>right</code>/<code>average</code>/<code>min_distance</code>: cm, 0–120 (long range 0–200)<br><code>min_side</code>: -1 left, 1 right, 0<br><code>diff</code>: left minus right (cm)<br><code>left_mm</code>/<code>right_mm</code>/<code>average_mm</code>: mm, 0–1200 (long range 0–2000)<br><code>init_status</code>/<code>fault_status</code>: [left, right] (SPIKE only)<br><code>read_all</code>: dict (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor) (SPIKE only)</td><td>SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
<tr id="mbc_laser2_ch"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser2_ch.svg" width="306" height="40" alt="Block: laser2 雷射 … 距離 ch (cm)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Distance of laser ch (1 = left, 2 = right).<br>Dropdown: 1 左 left, 2 右 right<br>Python: <code>laser2.ch(1)</code></td><td>cm, 0–120 (long range 0–200)</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_laser2_isok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser2_isok.svg" width="336" height="40" alt="Block: laser2 雷射 … 正常 is_ok (SPIKE)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>This laser started up and has no fault now.<br>Dropdown: 1 左 left, 2 右 right<br>Python: <code>laser2.is_ok(1)</code></td><td>True/False</td><td>SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
<tr id="mbc_laser2_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser2_ok.svg" width="236" height="39" alt="Block: laser2 連線正常 sensor_ok" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the last read reached the sensor (unplugged = False).<br>Python: <code>laser2.sensor_ok()</code></td><td>True/False</td><td>SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser8">Laser 8</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/laser8.svg" width="434" height="290" alt="Full example blocks: Laser 8" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (5)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_laser8_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser8_setup.svg" width="322" height="47" alt="Block: laser8 = MBC 測距者 8 路 Laser8 on …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>laser8</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.<br>Python: <code>laser8 = MBC_LASER8(Port.D)</code></td><td>—</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_laser8_value"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser8_value.svg" width="321" height="40" alt="Block: laser8 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Reads one value; pick it from the dropdown. Direction: 0 = straight ahead, negative = CH1 side, positive = CH8 side.<br>Python: <code>laser8.distances()</code></td><td><code>distances</code>: all 8 distances (list, cm)<br><code>min_direction</code>/<code>nearest_dir</code>: -8 to 8<br><code>max_direction</code>: -7 to 7<br><code>min_distance</code>/<code>max_distance</code>: cm<br><code>nearest_mm</code>/<code>front_mm</code>: mm<br><code>init_status</code>/<code>fault_status</code>: 8 True/False values (SPIKE only)<br><code>read_all</code>: dict (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor) (SPIKE only)</td><td>SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
<tr id="mbc_laser8_ch"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser8_ch.svg" width="280" height="40" alt="Block: laser8 第 … 顆距離 ch (cm)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Distance of sensor ch (1–8).<br>Dropdown: 1–8<br>Python: <code>laser8.ch(1)</code></td><td>cm</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_laser8_isok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser8_isok.svg" width="310" height="40" alt="Block: laser8 第 … 顆正常 is_ok (SPIKE)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Sensor ch started up and has no fault now.<br>Dropdown: 1–8<br>Python: <code>laser8.is_ok(1)</code></td><td>True/False</td><td>SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
<tr id="mbc_laser8_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_laser8_ok.svg" width="248" height="39" alt="Block: laser8 連線正常 sensor_ok" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the last read reached the sensor (unplugged = False).<br>Python: <code>laser8.sensor_ok()</code></td><td>True/False</td><td>SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-gamepad">Gamepad PS2/PS4</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/gamepad.svg" width="503" height="323" alt="Full example blocks: Gamepad PS2/PS4" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (8)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_gamepad_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_setup.svg" width="359" height="47" alt="Block: pad = MBC 掌控者 PS2／PS4 Gamepad on …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>pad</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project. Works for both the PS2 and PS4 receiver.<br>Python: <code>pad = MBC_GAMEPAD(Port.B)</code></td><td>—</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_gamepad_update"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_update.svg" width="235" height="47" alt="Block: pad 讀一次手把 update()" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Reads the latest buttons and sticks from the receiver. Put it once at the start of every loop; the button and stick blocks after it use this snapshot.<br>Python: <code>pad.update()</code></td><td>— (command block)</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_gamepad_value"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_value.svg" width="314" height="40" alt="Block: pad …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Reads one value; pick it from the dropdown (put &quot;update()&quot; first).<br>Python: <code>pad.buttons()</code></td><td><code>buttons</code>: all buttons as one number 0–65535 (0 = none)<br><code>any_pressed</code>: True/False<br><code>connected</code>: whether the controller is paired with the receiver<br><code>kind</code>: 'PS2', 'PS4', or 'UNKNOWN'<br><code>battery</code>: 0–100, PS4/PS5 only, always 0 on PS2 (SPIKE only)<br><code>buttons_psx</code>: buttons in the PSX bit layout (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td>SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
<tr id="mbc_gamepad_pressed"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_pressed.svg" width="302" height="40" alt="Block: pad 按住 … pressed" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether this button is held down.<br>Dropdown: ✕ 叉 CROSS, ● 圓 CIRCLE, ■ 方 SQUARE, ▲ 三角 TRIANGLE, ↑ 上 UP, ↓ 下 DOWN, ← 左 LEFT, → 右 RIGHT, L1, R1, L2, R2, L3 (左搖桿按下 left stick), R3 (右搖桿按下 right stick), SELECT／SHARE, START／OPTIONS<br>Python: <code>pad.pressed('CROSS')</code></td><td>True/False</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_gamepad_stick"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_stick.svg" width="391" height="40" alt="Block: pad 搖桿 … 位置 stick (1~9)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Stick position.<br>Dropdown: LX 左搖桿左右 left X, LY 左搖桿上下 left Y, RX 右搖桿左右 right X, RY 右搖桿上下 right Y<br>Python: <code>pad.stick('LX')</code></td><td>1–9 (5 = centre)</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_gamepad_stickc"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_stickc.svg" width="450" height="40" alt="Block: pad 搖桿 … 位置 stick_centered (-4~4)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Stick position minus 5, so the centre is 0.<br>Dropdown: LX 左搖桿左右 left X, LY 左搖桿上下 left Y, RX 右搖桿左右 right X, RY 右搖桿上下 right Y<br>Python: <code>pad.stick_centered('LX')</code></td><td>-4 to 4 (0 = centre)</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_gamepad_pressedpsx"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_pressedpsx.svg" width="399" height="40" alt="Block: pad 按住 … pressed_psx (PSX, SPIKE)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether this button is held down, using the PSX bit layout.<br>Dropdown: ✕ 叉 CROSS, ● 圓 CIRCLE, ■ 方 SQUARE, ▲ 三角 TRIANGLE, ↑ 上 UP, ↓ 下 DOWN, ← 左 LEFT, → 右 RIGHT, L1, R1, L2, R2, L3 (左搖桿按下 left stick), R3 (右搖桿按下 right stick), SELECT／SHARE, START／OPTIONS<br>Python: <code>pad.pressed_psx('CROSS')</code></td><td>True/False</td><td>SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
<tr id="mbc_gamepad_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_ok.svg" width="236" height="39" alt="Block: pad 連線正常 sensor_ok" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the last read reached the sensor (unplugged = False).<br>Python: <code>pad.sensor_ok()</code></td><td>True/False</td><td>SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-unicam">SharpShot UniCam</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/unicam.svg" width="590" height="290" alt="Full example blocks: SharpShot UniCam" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (19)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_unicam_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_setup.svg" width="590" height="47" alt="Block: cam = MBC 神攝手通用版 UniCam on … 相機模式 mode …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the camera object on a hub port and switches the camera to the chosen mode. <code>MBC_UniCam.py</code> must be in the project. Blocks marked with other modes (in square brackets) raise ValueError when run.<br>Dropdown: 11 顏色追蹤・最多色 tracking max, 12 顏色追蹤・多色 multi, 13 顏色追蹤・標準 standard, 14 顏色追蹤・精細 fine, 21 座標取色・色相 spot H, 22 座標取色・色相＋飽和 H+S, 23 座標取色・色相＋飽和＋明度 H+S+V, 30 照順序給色號 colour order, 41 循線・黑線 black line, 42 循線・白線 white line, 43 循線・色線 colour line, 51 物體偵測・物體清單 object list, 52 物體偵測・物體詳細 object detail<br>Python: <code>cam = UniCam(Port.E, 13)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_value"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_value.svg" width="275" height="40" alt="Block: cam …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Values that work in every mode. Unplugging does not stop the program; it returns the last value.<br>Dropdown: 模式編號 mode_number, 相機還在做上一個命令 busy, 是神攝手通用版 is_unicam, 感應器身分 device_id, 韌體版本 firmware_version<br>Python: <code>cam.mode_number()</code></td><td><code>mode_number</code>: current mode (11–52)<br><code>busy</code>/<code>is_unicam</code>: True/False<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_modev"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_modev.svg" width="335" height="40" alt="Block: cam …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Overall values of each mode; the square brackets show where it works.<br>Dropdown: [11~14] 這個模式給幾色 max_color, [11/12/14] 找到幾色 colors_found, [21~23] 這個模式給幾點 max_point, [30] 由左到右的色相碼 order (list), [30] 總共幾塊 total, [51/52] 這個模式給幾個物體 max_object, [51] 畫面裡有幾個物體 object_count<br>Python: <code>cam.max_color()</code></td><td><code>max_color</code>: 14 colours in 11, 7 in 12, 4 in 13, 2 in 14<br><code>max_point</code>: 14 spots in 21, 7 in 22, 4 in 23<br><code>max_object</code>: 4 in 51, 2 in 52<br><code>object_count</code>: 0–8<br><code>order</code>: hue codes from left to right (list)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_color"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_color.svg" width="392" height="40" alt="Block: cam [11~14 顏色追蹤] 色 … 的 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Colour tracking (modes 11–14): colour c = taught target c.<br>Dropdown: 1–14; 位置 xy (X, Y), X 座標 x, Y 座標 y, 有看到 found, 面積 % area [13/14], (寬, 高) size [14], 第幾格 cell (欄, 列) [11], 有幾塊 count<br>Python: <code>cam.xy(1)</code></td><td>X 0–159, Y 0–119, (0, 0) = not seen<br><code>found</code>: True/False<br><code>area</code>: area %</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_point"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_point.svg" width="377" height="40" alt="Block: cam [21~23 座標取色] 點 … 的 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Spot colour (modes 21–23): colour of spot i.<br>Dropdown: 1–14; 色相碼 hue, 飽和度 sat [22/23], 明度 val [23], (色相, 飽和, 明度) hsv, 顏色名稱 color (red…)<br>Python: <code>cam.hue(1)</code></td><td>Hue code 0–255: red 0, yellow 40, green 80, cyan 120, blue 160, purple 200; 241–248 white, 249–255 black<br><code>sat</code>/<code>val</code>: 0–100</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_line"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_line.svg" width="363" height="40" alt="Block: cam [41~43 循線] …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Line-following values (modes 41–43).<br>Dropdown: 近處偏移 near (-100~100), 中段偏移 mid, 遠處偏移 far, 線角度 angle (-90~90), 近處線寬 % width, 有線旗標 flags (近1+中2+遠4), 路口 junction (0 無 1 十字 2 T 3 左 4 右 5 盡頭), 路口距離 % junction_dist, 近處線 (左緣, 右緣) edges, 遠處線寬 % far_width, 彩色標記線 (色號, 條數) marker, 離線方向 lost (0 在線上 1 左 2 右), 循線全部 line_all (14 個值)<br>Python: <code>cam.near()</code></td><td>Offset -100 to 100 (line on the left = negative)<br><code>angle</code>: -90 to 90<br><code>junction</code>: 0 none, 1 cross, 2 T, 3 left, 4 right, 5 dead end<br><code>lost</code>: 0 on the line, 1 left, 2 right<br><code>flags</code>: near 1 + mid 2 + far 4</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_object"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_object.svg" width="389" height="40" alt="Block: cam [51/52 物體偵測] 物體 … 的 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Object detection (modes 51/52): object 1 = the largest.<br>Dropdown: 1–4; 代碼 object, 有沒有 object_found, 色號 object_color (1~8), 形狀 object_shape (0~9), 形狀名稱 shape_name (圓、三角…), 位置 object_xy (X, Y), (寬, 高) object_size [52], 面積 % object_area [52]<br>Python: <code>cam.object(1)</code></td><td><code>object</code>: code = colour × 10 + shape, 0 = none<br><code>object_color</code>: 1–8<br><code>object_shape</code>: 0–9<br><code>object_xy</code>: X 0–159, Y 0–119</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_setmode"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_setmode.svg" width="425" height="47" alt="Block: cam 切換相機模式 set_mode …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Switches the camera mode while the program runs (saved in the camera, about 60 ms extra). Later read blocks must match the new mode.<br>Dropdown: 11 顏色追蹤・最多色 tracking max, 12 顏色追蹤・多色 multi, 13 顏色追蹤・標準 standard, 14 顏色追蹤・精細 fine, 21 座標取色・色相 spot H, 22 座標取色・色相＋飽和 H+S, 23 座標取色・色相＋飽和＋明度 H+S+V, 30 照順序給色號 colour order, 41 循線・黑線 black line, 42 循線・白線 white line, 43 循線・色線 colour line, 51 物體偵測・物體清單 object list, 52 物體偵測・物體詳細 object detail<br>Python: <code>cam.set_mode(13)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_light"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_light.svg" width="229" height="47" alt="Block: cam 補光燈 light … %" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Lamp brightness (not saved; the camera menu setting returns after a restart). Camera firmware 2026-10-29 or later.<br>Python: <code>cam.light(50)</code></td><td>0–100 % (0 = off)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_lightmenu"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_lightmenu.svg" width="298" height="47" alt="Block: cam 補光燈回相機選單設定 light(None)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Lamp back to the camera menu setting.<br>Python: <code>cam.light(None)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_teach"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_teach.svg" width="317" height="47" alt="Block: cam 用畫面中央的顏色教目標 … teach" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Teaches target 1–16 from the colour in the centre of the picture (saved in the camera; it re-teaches every time).<br>Dropdown: 1–16<br>Python: <code>cam.teach(1)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_clear"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_clear.svg" width="230" height="47" alt="Block: cam 清除目標 … clear" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Clears target 1–16.<br>Dropdown: 1–16<br>Python: <code>cam.clear(1)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_range"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_range.svg" width="688" height="47" alt="Block: cam 目標 … 色相範圍 … 飽和範圍 … 最小面積 … 搜尋方式 … target_range" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Adjusts the range of a target; teach the target first.<br>Dropdown: 1–16; 不改 keep, 鎖住上次那塊 Locked, 每幀選最大塊 MaxArea<br>Python: <code>cam.target_range(1, 255, 255, 255, 0)</code></td><td>Hue 1–119, saturation 0–31, area 4–254; 255 = keep</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_shapetol"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_shapetol.svg" width="293" height="47" alt="Block: cam 形狀容許 … shape_tolerance" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Shape tolerance.<br>Dropdown: 1–5<br>Python: <code>cam.shape_tolerance(3)</code></td><td>1–5 (3 = factory)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_shape"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_shape.svg" width="410" height="47" alt="Block: cam 目標色 … 指定形狀 … target_shape" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>For object detection: the shape to look for with target colour 1–8.<br>Dropdown: 1–8; 不指定 any, 圓 circle, 橢圓 ellipse, 三角 triangle, 正方 square, 長方 rectangle, 五邊 pentagon, 六邊 hexagon, 星 star, 梯形 trapezoid<br>Python: <code>cam.target_shape(1, 0)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_camset"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_camset.svg" width="369" height="47" alt="Block: cam 鏡頭設定 項目 … 值 … camera_setting" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Camera setting: item 0–12 in the order of the camera SET menu (0 = brightness … 12 = Light Hz); the value may be negative.<br>Dropdown: 0–12<br>Python: <code>cam.camera_setting(0, 0)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_whitecal"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_whitecal.svg" width="332" height="47" alt="Block: cam 白色校正 white_cal（白紙蓋滿畫面中央）" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>White calibration, about 3 s; cover the centre of the picture with white paper first.<br>Python: <code>cam.white_cal()</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_power"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_power.svg" width="275" height="47" alt="Block: cam 工作模式 power …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Power mode (not saved; full speed after a restart). Standby back to full speed takes 1–2.5 s.<br>Dropdown: 全速 full, 省電 25 fps save, 待機 鏡頭關 standby<br>Python: <code>cam.power(0)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_unicam_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_unicam_ok.svg" width="221" height="39" alt="Block: cam 連線正常 sensor_ok" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the last read reached the sensor (unplugged = False).<br>Python: <code>cam.sensor_ok()</code></td><td>True/False</td><td>SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-hue12">SharpShot HUE12 (WRO)</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/hue12.svg" width="475" height="290" alt="Full example blocks: SharpShot HUE12 (WRO)" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (5)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_hue12_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_hue12_setup.svg" width="282" height="47" alt="Block: hue12 = MBC 神攝手 HUE12 on …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>hue12</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.<br>Python: <code>hue12 = MBC_HUE12(Port.E)</code></td><td>—</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_hue12_update"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_hue12_update.svg" width="265" height="47" alt="Block: hue12 讀一次 12 格顏色 update()" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Reads the latest data of the 12 slots (if it fails, get_slot keeps the last data).<br>Python: <code>hue12.update()</code></td><td>— (command block)</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_hue12_updated"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_hue12_updated.svg" width="308" height="39" alt="Block: hue12 讀一次成功 update() (True/False)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Same as the block above, but returns whether it worked.<br>Python: <code>hue12.update()</code></td><td>True = OK, False = failed</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_hue12_slot"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_hue12_slot.svg" width="362" height="40" alt="Block: hue12 第 … 格 … get_slot" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Colour of slot 1–12 (put update first).<br>Dropdown: 1–12; 顏色名稱 name, 色相 hue (0~255), 飽和度 saturation, 全部 (name, hue, sat)<br>Python: <code>hue12.get_slot(1)[0]</code></td><td>Colour name: Red, Org, Yel, Lim, Grn, Mnt, Cyn, Azr, Blu, Prp, Mag, Pnk, Wht, Blk, NONE<br>Hue 0–239 colour, 240–245 white, 246–250 black, 255 not set<br>all = (name, hue, saturation)</td><td>SPIKE Prime, 51515, EV3</td></tr>
<tr id="mbc_hue12_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_hue12_ok.svg" width="233" height="39" alt="Block: hue12 連線正常 sensor_ok" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the last read reached the sensor (unplugged = False).<br>Python: <code>hue12.sensor_ok()</code></td><td>True/False</td><td>SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-common">Common: cmd and wait_done</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/common.svg" width="506" height="230" alt="Full example blocks: Common: cmd and wait_done" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (6)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_common_cmd__chain"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_common_cmd__chain.svg" width="428" height="80" alt="Block: line8 下命令 cmd 命令碼 … 參數 … 再做一次 again …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>In the drawer &quot;cmd&quot; and &quot;wait_done&quot; come joined, so you drag them out as a pair.<br>Python: <code>line8.cmd(0xE0)</code> <code>line8.wait_done(10000)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_common_cmd"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_common_cmd.svg" width="428" height="47" alt="Block: line8 下命令 cmd 命令碼 … 參數 … 再做一次 again …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Sends a command to the sensor: code and parameters from the I2C command table (e.g. 0xE2), up to 5 comma-separated parameters. The same command with the same parameters is not repeated unless &quot;again&quot; is ticked. EV3 cannot send commands.<br>Python: <code>line8.cmd(0xE0)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_common_wait"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_common_wait.svg" width="344" height="47" alt="Block: line8 等到完成 wait_done 最多 … 毫秒" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Waits until the last command is done; put it right after a slow command. Each call adds about 40–60 ms, so keep it out of line-following loops.<br>Python: <code>line8.wait_done(10000)</code></td><td>Longest wait in ms (default 10000)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_common_waitv"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_common_waitv.svg" width="420" height="39" alt="Block: line8 等到完成 wait_done 最多 … 毫秒 (True/False)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Same as the block above, but returns the result.<br>Python: <code>line8.wait_done(10000)</code></td><td>True = done; False = failed, rejected or timed out</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_common_busy"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_common_busy.svg" width="215" height="39" alt="Block: line8 命令還在做 busy" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>True while the last command is still running (or not received yet).<br>Python: <code>line8.busy()</code></td><td>True/False</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_common_state"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_common_state.svg" width="410" height="39" alt="Block: line8 命令狀態 cmd_state (0 完成/1 執行中/2 失敗/3 拒絕)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>State of the last command.<br>Python: <code>line8.cmd_state()</code></td><td>0 done, 1 running, 2 failed, 3 rejected; None = not received yet</td><td>SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h3 id="ref-exp6-cat">MBC EXP6 blocks</h3>

<h4 id="ref-exp6">The EXP6 itself</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/exp6.svg" width="528" height="263" alt="Full example blocks: The EXP6 itself" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (15)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_exp6_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_setup.svg" width="418" height="47" alt="Block: exp6 = MBC EXP6 六路馬達擴充器 on 主機孔 hub port …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Creates the EXP6: pick the hub port it is plugged into (A–F). <code>MBC_exp6_obj_Lib.py</code> must be in the project; EXP6 firmware 2026-11-03 or later. Sync or multitask is chosen automatically (in multitask programs it keeps the link alive in the background and stops the motors when the program ends).<br>Dropdown: A, B, C, D, E, F<br>Python: <code>exp6 = MBC_EXP6(1, False)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_ok"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ok.svg" width="278" height="39" alt="Block: exp6 EXP6 連線正常 connected" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Whether the EXP6 board is detected.<br>Python: <code>exp6.connected</code></td><td>True/False</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_value"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_value.svg" width="336" height="40" alt="Block: exp6 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Battery voltage of the expander.<br>Dropdown: 擴充板電池電壓 get_voltage (V)<br>Python: <code>exp6.get_voltage()</code></td><td>volts (V)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_read"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_read.svg" width="433" height="40" alt="Block: exp6 擴充孔 … 的 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>LEGO motor value on expander port 1–6, or what is plugged into it.<br>Dropdown: 1–6; 馬達角度 get_motor_angle (度), 馬達速度 get_motor_speed, 馬達絕對角度 get_motor_abs_angle (0~359), 裝置代碼 get_device_id (0 無 1 力 3 顏色 4 超音波 5 馬達 6 MBC)<br>Python: <code>exp6.get_motor_angle(1)</code></td><td><code>get_motor_angle</code>: degrees<br><code>get_motor_speed</code>: current speed (the library gives no unit)<br><code>get_motor_abs_angle</code>: 0–359<br><code>get_device_id</code>: 0 none, 1 force, 3 colour, 4 ultrasonic, 5 motor, 6 MBC</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_power"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_power.svg" width="379" height="47" alt="Block: exp6 擴充孔 … 馬達功率 … motor_power" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Motor power (negative = reverse, 0 = no power).<br>Dropdown: 1–6<br>Python: <code>exp6.motor_power(1, 50)</code></td><td>-100 to 100</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_run"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_run.svg" width="402" height="47" alt="Block: exp6 擴充孔 … 馬達持續轉 速度 … motor_run" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Runs the motor at this speed until you stop it.<br>Dropdown: 1–6<br>Python: <code>exp6.motor_run(1, 50)</code></td><td>Speed -100 to 100</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_degrees"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_degrees.svg" width="627" height="47" alt="Block: exp6 擴充孔 … 馬達 速度 … 轉 … 度 到位後 … motor_run_degrees" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Turns the motor by an angle; the program goes on without waiting.<br>Dropdown: 1–6; 煞車 brake, 滑行 coast, 鎖住 hold, 續轉 continue<br>Python: <code>exp6.motor_run_degrees(1, 50, 360, 2)</code></td><td>Relative angle -2499 to 2499</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_target"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_target.svg" width="630" height="47" alt="Block: exp6 擴充孔 … 馬達 速度 … 轉到 … 度 到位後 … motor_track_target" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Goes to an absolute angle (shortest way); the program goes on without waiting.<br>Dropdown: 1–6; 煞車 brake, 滑行 coast, 鎖住 hold, 續轉 continue<br>Python: <code>exp6.motor_track_target(1, 50, 0, 2)</code></td><td>Angle 0–360</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_stop"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_stop.svg" width="422" height="47" alt="Block: exp6 擴充孔 … 馬達停止 … motor_stop" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Stops the motor on this port.<br>Dropdown: 1–6; 煞車 brake, 滑行 coast, 鎖住 hold<br>Python: <code>exp6.motor_stop(1, 2)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_stopall"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_stopall.svg" width="343" height="47" alt="Block: exp6 全部馬達停止 … stop_all" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Stops all 6 motors (angles are kept).<br>Dropdown: 煞車 brake, 滑行 coast, 鎖住 hold<br>Python: <code>exp6.stop_all(2)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_reset"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_reset.svg" width="350" height="47" alt="Block: exp6 擴充孔 … 馬達角度歸零 reset_angle" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Zeroes the relative angle of this motor (waits until done).<br>Dropdown: 1–6<br>Python: <code>exp6.reset_angle(1)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_inverted"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_inverted.svg" width="499" height="47" alt="Block: exp6 擴充孔 … 馬達安裝方向 … set_motor_inverted" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Choose &quot;inverted&quot; for a motor mounted the other way; commands and readings are reversed.<br>Dropdown: 1–6; 正裝 normal, 反裝 inverted<br>Python: <code>exp6.set_motor_inverted(1, False)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_drive"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_drive.svg" width="500" height="47" alt="Block: exp6 雙馬達 左輪孔 … 右輪孔 … 速度 左 … 右 … drive" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Drives two motors together.<br>Dropdown: 1–6; 1–6<br>Python: <code>exp6.drive(1, 2, 50, 50)</code></td><td>Speed -100 to 100</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_drivestop"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_drivestop.svg" width="507" height="47" alt="Block: exp6 雙馬達停止 左輪孔 … 右輪孔 … … drive_stop" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Stops both drive motors.<br>Dropdown: 1–6; 1–6; 煞車 brake, 滑行 coast, 鎖住 hold<br>Python: <code>exp6.drive_stop(1, 2, 2)</code></td><td>— (command block)</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_wait"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_wait.svg" width="395" height="47" alt="Block: exp6 等待 … 毫秒（保持連線）keep_alive_wait" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Waits while keeping the EXP6 link alive. EXP6 stops the motors after about 0.5 s without data, so in a single-program script use this instead of the normal wait.<br>Python: <code>exp6.keep_alive_wait(1000)</code></td><td>ms</td><td>SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-mbc">MBC sensors on EXP6 ports</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/exp6mbc.svg" width="418" height="296" alt="Full example blocks: MBC sensors on EXP6 ports" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (7)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_exp6_line8_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_line8_setup.svg" width="376" height="47" alt="Block: line8 = exp6 擴充孔 … 接循行者 8 路 line8" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Line Follower 8 on EXP6 port 1–6. Put it under the EXP6 setup block, then read it with the Line Follower blocks in MBC Sensor (choose this variable). read_all is not supported.<br>Dropdown: 1–6<br>Python: <code>line8 = exp6.line8(1)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_line16_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_line16_setup.svg" width="396" height="47" alt="Block: line16 = exp6 擴充孔 … 接循行者 16 路 line16" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Line Follower 16 on an EXP6 port; used the same way.<br>Dropdown: 1–6<br>Python: <code>line16 = exp6.line16(2)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_laser2_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_laser2_setup.svg" width="375" height="47" alt="Block: laser2 = exp6 擴充孔 … 接測距者 2 路 laser2" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Laser 2 on an EXP6 port; used the same way.<br>Dropdown: 1–6<br>Python: <code>laser2 = exp6.laser2(3)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_laser8_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_laser8_setup.svg" width="386" height="47" alt="Block: laser8 = exp6 擴充孔 … 接測距者 8 路 laser8" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>Laser 8 on an EXP6 port; used the same way.<br>Dropdown: 1–6<br>Python: <code>laser8 = exp6.laser8(4)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_ps2_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ps2_setup.svg" width="360" height="47" alt="Block: pad = exp6 擴充孔 … 接掌控者 PS2 ps2" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>PS2 gamepad receiver on an EXP6 port. Put &quot;update()&quot; at the start of every loop and read it with the Gamepad blocks.<br>Dropdown: 1–6<br>Python: <code>pad = exp6.ps2(5)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_ps4_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ps4_setup.svg" width="360" height="47" alt="Block: pad = exp6 擴充孔 … 接掌控者 PS4 ps4" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>PS4 gamepad receiver on an EXP6 port; used the same way.<br>Dropdown: 1–6<br>Python: <code>pad = exp6.ps4(6)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_unicam_setup"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_unicam_setup.svg" width="653" height="47" alt="Block: cam = exp6 擴充孔 … 接神攝手通用版 unicam 相機模式 mode …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>UniCam on an EXP6 port; use the UniCam blocks. Multitask programs (two or more programs) do not switch the mode for you: put &quot;set_mode&quot; at the start of each program. line_all is not supported.<br>Dropdown: 1–6; 11 顏色追蹤・最多色 tracking max, 12 顏色追蹤・多色 multi, 13 顏色追蹤・標準 standard, 14 顏色追蹤・精細 fine, 21 座標取色・色相 spot H, 22 座標取色・色相＋飽和 H+S, 23 座標取色・色相＋飽和＋明度 H+S+V, 30 照順序給色號 colour order, 41 循線・黑線 black line, 42 循線・白線 white line, 43 循線・色線 colour line, 51 物體偵測・物體清單 object list, 52 物體偵測・物體詳細 object detail<br>Python: <code>cam = exp6.unicam(1, 13)</code></td><td>—</td><td>SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-lego">LEGO sensors on EXP6 ports</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<img src="/images/pybricks-blocks/examples/exp6lego.svg" width="592" height="257" alt="Full example blocks: LEGO sensors on EXP6 ports" loading="lazy" style="max-width:100%;height:auto">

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

<details><summary>All blocks (3)</summary>

<table class="mbc-blockref">
<thead><tr><th>Block / what it does</th><th>Returns / range</th><th>Hubs</th></tr></thead>
<tbody>
<tr id="mbc_exp6_lcolor"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_lcolor.svg" width="479" height="40" alt="Block: exp6 擴充孔 … 原廠顏色感應器 …" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>LEGO Color Sensor values. 0 if the port has no colour sensor.<br>Dropdown: 1–6; 色碼 color (0~10, 15 = 無), 反射光 reflection (0~100), 紅 red (0~100), 綠 green (0~100), 藍 blue (0~100), 色相 hue (0~359), 飽和度 saturation (0~100), 明度 value (0~100)<br>Python: <code>exp6.get_color_color(1)</code></td><td>Colour = LEGO colour number: 0 black, 1 magenta, 3 blue, 4 light blue, 6 green, 7 yellow, 9 red, 10 white, 15 = no colour<br>Reflection, red, green, blue, saturation, value: 0–100<br>Hue: 0–359</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_ldist"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ldist.svg" width="509" height="40" alt="Block: exp6 擴充孔 … 原廠超音波感應器 距離 get_ultrasonic_distance (mm)" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>LEGO Distance (ultrasonic) Sensor. 0 if the port has no distance sensor.<br>Dropdown: 1–6<br>Python: <code>exp6.get_ultrasonic_distance(1)</code></td><td>mm; 2000 = nothing detected</td><td>SPIKE Prime, 51515</td></tr>
<tr id="mbc_exp6_lforce"><td colspan="3"><img src="/images/pybricks-blocks/blocks/mbc_exp6_lforce.svg" width="395" height="40" alt="Block: exp6 擴充孔 … 原廠力量感應器 get_touch_force" loading="lazy" style="max-width:100%;height:auto;vertical-align:middle"></td></tr>
<tr><td>LEGO Force Sensor. Also 0 if the port has no force sensor.<br>Dropdown: 1–6<br>Python: <code>exp6.get_touch_force(1)</code></td><td>0–100 (0 = not pressed)</td><td>SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

## The first time you use MBC blocks: add the library
Your hub needs the MBC library files to run the program. The extension checks which blocks you used and lists only the files you need, for example:
- Line Follower, Laser, Gamepad, HUE12 → `MBC_sensors.py`
- UniCam → `MBC_UniCam.py`
- EXP6 → `MBC_exp6_obj_Lib.py`, plus `MBC_exp6_mbc_common.py` and a product file (such as `MBC_exp6_line.py`) when an MBC sensor is plugged into the EXP6

A box appears at the bottom right:
- **File missing**: click **Add MBC library**. The files are added to your Pybricks file list.
- **Older official version**: click **Update**.
- **You edited the file yourself**: it is kept by default (**Keep mine**). To use the extension's version instead, click **Back up & replace**. Your file is first saved as `<name>_backup_<date><time>.py`.

![The box at the bottom right lists the MBC library files you need](/images/pybricks-blocks/library-prompt.webp)

## Folders in the file list
With many programs, the file list on the left becomes very long. The extension adds a row of buttons above the file list so you can sort files into folders and collapse or expand them. Folders only change **how the list is shown**; file contents and file names do not change.

- **New folder**: click **New folder**, type a name and press Enter.
- **Folders inside folders**: hover over a folder title to see **+** (new subfolder), the pencil (rename) and the trash can (delete). You can nest folders, for example "Mission 1 → Task A".
- **Move a file**: **drag** it onto a folder title, or **right-click** it and pick a folder. Drag it onto "Unsorted" (or pick "Unsorted") to move it back.
- **Move a folder**: drag a folder onto another folder, or right-click it and pick a place; "Top level" moves it back to the outermost level. A folder cannot go into itself or its own subfolders (you will see a red frame).
- **Collapse / expand**: click a folder title. **Collapse all** and **Expand all** in the top row work on every folder. Collapsed folders stay collapsed after you reload the page or open Pybricks Code again.
- **Delete a folder**: its files and subfolders move up one level (files at the top level go back to "Unsorted"). **No files are deleted.**
- **Unsorted**: files that are not in any folder are listed under "Unsorted" at the bottom.

The screenshots below show the extension's bilingual (Chinese / English) interface.

![Nested folders in the file list](/images/pybricks-blocks/folders.webp)

![Right-click a file to pick a folder](/images/pybricks-blocks/folder-menu.webp)

### Moving to another computer: export and import folders
Your folder setup is stored **in this browser on this computer**. It is **not** in the Pybricks "Back up all files" zip. To move to another computer or browser:

1. **Old computer**: click **Export** (the down arrow) in the top row. A file named `pybricks-folders-<date>_<time>.json` is downloaded.
2. **New computer**: install the extension, click **Import** (the up arrow), choose the json file, and confirm "replace the current folder setup".
3. **Then restore your programs**: use Pybricks "Import a file" to bring back your backup zip. Files return to their folders automatically by file name (for 14 days after the import).

After an import, a message tells you how many files were matched and how many were skipped. An import only changes the folder setup; your files are not changed.

### Folder limitations
- The folder setup lives only in this browser on this computer. Clearing browsing data or changing computers loses it, so keep an exported copy.
- Files made with Pybricks "Duplicate" go to "Unsorted".
- The up / down arrow keys still follow the original Pybricks order (they pass through collapsed files). Mouse use is not affected.
- On a computer without the extension you see the normal Pybricks file list (no folders); all files are still there.

<h2 id="report">Report a problem to MBC (new in v0.11.0)</h2>

If something is wrong with the MBC extension (categories missing, block errors, the library will not add, folders behave oddly), you can report it from inside Pybricks Code, with a screenshot.

> [!IMPORTANT]
> **Reports go to MBC Robot (contactmbcrobot@gmail.com), not to the Pybricks team.** Reports are private. For problems with Pybricks itself (Bluetooth connection, hub firmware, the editor), please report to Pybricks.

1. **Where**: the **Report to MBC** button with the MBC ROBOT logo at the top right of Pybricks Code.
2. **Click the MBC icon once (recommended)**: click the **MBC icon** in the Chrome toolbar (it is in the puzzle-piece menu; click the pin to keep it on the toolbar), or press **Alt+Shift+R**. The report form opens with a screenshot of the current page. After that, the **Report to MBC** button in the same tab works without asking again (after you reload or close the tab, click the icon once more).
   - If you skip this, Chrome asks once to **share this tab** when you click **Report to MBC**. Click **Share** to attach the screen. **Cancel** is fine too; the form still opens.
   - In the form you can also click **Capture again**, paste with Ctrl+V, or click **Add image**, up to 3 images. Click × to remove an image.
3. **Fill in the form**: **What went wrong?** is required (at least 5 characters: which step, what you did, what you saw). **Your email for a reply** is optional; fill it in if you want MBC to write back.
4. Click **Send**. When you see "**Sent to MBC Robot. Thank you!**" and a report ID, you are done. Quote the report ID if you contact us later.

<p><img src="/images/pybricks-blocks/report-form.webp" alt="The Report to MBC button at the top right and the report form" style="width: 100%; max-width: 460px; height: auto;"> <img src="/images/pybricks-blocks/report-sent.webp" alt="The report form showing Sent to MBC Robot and a report ID" style="width: 100%; max-width: 460px; height: auto;"></p>

### What is sent
- Your description, your email (only if you filled it in) and the images in the form.
- Environment info: extension version, Pybricks Code version, Blockly version, browser and operating system, language, window size, tab or app, number of blocks (and how many are MBC blocks), the hub type selected in Pybricks and its connection status (not the hub name), the extension's compatibility and backup status, and the time. Open **Info included** at the bottom of the form to see it before sending.
- **Your program is not attached by default.** Tick **Attach my current program** only if you want MBC to see it (only the file that is open now).
- Apart from what is visible in the screenshots, no other files, file names or folder settings are sent.

### If it cannot be sent
If you are offline or the MBC server cannot be reached, the form shows a red message and three other ways:
1. **Retry**: try again when you are back online.
2. **Download report**: saves your description, the environment info and the images (and the program, if ticked) as `MBC_report_<date><time>.zip` in your Downloads folder.
3. **Email instead**: downloads the report zip first, then opens your email app with contactmbcrobot@gmail.com, the subject and the text filled in. **Attach the zip you just downloaded** before you send. If you have no email app set up, send the zip to contactmbcrobot@gmail.com from any mailbox.

<p><img src="/images/pybricks-blocks/report-fallback.webp" alt="Three other ways when sending fails: retry, download report, email instead" style="width: 100%; max-width: 460px; height: auto;"></p>

## Updating from an older version
1. Download the new zip and unzip it **over** the old folder (same location).
2. In `chrome://extensions`, click **Reload** ↻ on the MBC card.
3. Reload the Pybricks Code tab.
4. The backup box appears again (it does after every update). Follow step 8 above.
5. If a library file has a newer version, the box at the bottom right offers to **Update** it.

What changed in v0.11.1 (since v0.11.0; bug fixes only, nothing to relearn):
- Fixed: while the extension is paused, every value on the MBC blocks in your files is kept; adding several library files at once no longer clicks the wrong replace box; pasting several images into a report keeps all of them, and capturing again with the form open no longer puts the form in the screenshot; the backup now waits up to 20 seconds for the save; the report limit only counts reports that were actually sent. Blocks, dropdown options and the saved file format are unchanged.

What changed in v0.11.0 (since v0.10.0):
- New: "Report a problem to MBC" with the **Report to MBC** button, the MBC toolbar icon and Alt+Shift+R (see [Report a problem to MBC](#report)). For the screenshot the extension now has the activeTab permission: it can capture a tab only after you click the MBC icon or press Alt+Shift+R in that tab. Chrome shows no extra permission warning for this.
- The bundled EXP6 library `MBC_exp6_obj_Lib.py` is updated (only its header name changed); the box at the bottom right offers to **Update** it.
- Blocks, dropdown options and the saved file format are unchanged; old files still open.

What changed in v0.10.0 (since v0.9.0):
- The file list on the left can now be sorted into nested folders: move files by dragging or right-clicking, collapse and expand, and export or import the folder setup (see "Folders in the file list"). Blocks, dropdown options and the saved file format are unchanged; old files still open.

What changed in v0.9.0 (since v0.8.0):
- Every MBC block now starts with a small product icon (a line drawing based on the product's circuit board), so you can tell the products apart at a glance. Blocks, dropdown options and the saved file format are unchanged; old files still open.

What changed in v0.8.0:
- One category became two (MBC EXP6 and MBC Sensor), now in the same colors as the built-in Output and Input.
- New: Camera UniCam and the EXP6 6-Motor Expander.
- The school-edition camera and gyro blocks are no longer listed. **Old files that use them still open and still run**; you just cannot drag out new ones.

## Remove
`chrome://extensions` → MBC card → **Remove**. Your programs are not deleted; the file list goes back to the normal Pybricks list (no folders).

## FAQ
**Q1. My block file will not open on another computer.**
Files that use MBC blocks cannot be loaded in block mode on a computer **without this extension**, because Pybricks does not know the MBC blocks. Install the extension on that computer too, then open the file again. The file itself is not damaged. Install it on every student computer before class.

**Q2. I cannot see the MBC EXP6 or MBC Sensor category.**
- Make sure you opened a "Code with blocks" file, not a Python file.
- Check that the extension is turned on in `chrome://extensions`.
- Reload the Pybricks Code tab (F5).
- Check that the unzipped folder still exists in the same place.
- **Only MBC EXP6 is missing**: check whether the hub selected in Pybricks is EV3. EV3 does not support the EXP6, so EV3 projects show only MBC Sensor.

**Q3. Some blocks are missing in EV3 projects.**
That is expected. EV3 projects do not show the MBC EXP6 category, the UniCam camera, or the "Common: send command" section (EV3 does not support sensor commands). Ports switch to S1–S4 automatically.

**Q4. Why are the ports A–F or S1–S4?**
It follows the project's hub. With an EV3 hub block in Setup, or an EV3 connected, ports are S1–S4; otherwise they are A–F. Blocks already placed keep their ports.

**Q5. It stopped working after Pybricks Code was updated.**
This extension is **unofficial**, so a Pybricks update can break it for a while (categories missing, block errors). A message then appears at the bottom right. Download the latest version from this page, or click **Report to MBC** at the top right to tell us. Until a new version is out, you can write Python instead (`from MBC_sensors import ...`, `from MBC_exp6_obj_Lib import MBC_EXP6`); the [interactive tutorials](/en/learn/index.md) have full examples.

**Q6. Chrome warns "Disable developer mode extensions" at startup.**
This is Chrome's normal warning for unpacked extensions. Close it with "X". Do not click "Disable".

**Q7. My school-managed Chromebook or computer does not allow Developer mode.**
Managed devices often block it. Ask your school IT to allow this extension.

**Q8. Does it collect any data?**
Not during normal use: it makes no network requests, collects no data, and only runs on code.pybricks.com. The folder setup is stored only in your own browser. **Only when you click Send in the "Report a problem to MBC" form** does it send the form (description, email, images, environment info, and the program if ticked) to MBC Robot. Nothing is sent to the Pybricks team or anyone else.

**Q9. Why is some text in the extension in Chinese and English?**
MBC Robot is based in Taiwan. All block names and messages are shown in both Chinese and English, so speakers of either language can use them.
