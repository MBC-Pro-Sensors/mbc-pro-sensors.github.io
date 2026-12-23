<!-- AI note: in this project's Markdown files, never indent raw HTML, or the Markdown parser turns it into a code block. -->
<!-- toc: h4 -->
# 🧩 Pybricks Blocks Extension (MBC Sensor blocks)

A Chrome extension that adds the MBC Expander and MBC Sensor categories to block mode in Pybricks Code (code.pybricks.com, versions 3.1 and 3.2), so you can drag blocks for the Line Follower, Laser distance sensors, Gamepad receivers, cameras, the EXP6 6-Motor Expander and the EXP3 3-Port Expander just like the built-in LEGO sensors, and sort your file list into folders.

<style>#notice + blockquote p:not(.callout-title) { font-weight: 400; }</style>
<div id="notice"></div>

> [!IMPORTANT]
> **Notice and Privacy Statement**
>
> **1. Developer**
>
> This extension (MBC Sensor blocks for Pybricks Code) is independently developed and maintained by Shaobo Creative Robotics Company Limited (MBC Robot, "we"). It is not affiliated with, authorized by, or endorsed by the Pybricks team or the LEGO Group. Please direct all inquiries about this extension to us, not to the Pybricks team.
>
> **2. Your Programs and Data**
>
> 1. This extension does not automatically collect, upload, or transmit your programs, files, or usage history.
> 2. Information is sent to us only when you open the "Report to MBC" form and press "Send". Your program and screenshots are never sent unless you choose to attach them.
> 3. Reports are used solely to resolve the reported issue, are not made public or shared with any third party (including the Pybricks team), and are deleted within six months after the issue is resolved.
> 4. The complete, unobfuscated source code is included in the download for your review.
>
> **3. Licensing and Trademarks**
>
> 1. Pybricks Code Blocks mode requires a valid Pybricks license. This extension neither provides nor circumvents that license, and does not copy or redistribute any Pybricks code.
> 2. LEGO®, SPIKE™ and MINDSTORMS® are trademarks of the LEGO Group, which does not sponsor, authorize or endorse this site or this extension. Pybricks and these names are referenced only to describe compatibility.

<div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.3); border-radius: 12px; padding: 22px; margin: 20px 0;">
<p style="margin-top: 0;"><b>MBC Sensor blocks for Pybricks Code v0.12.1</b> (2026-12-19): Google Chrome on Windows, macOS or Linux, for Pybricks Code 3.1 and 3.2. No account and no other software needed.</p>
<a href="/downloads/MBC_Pybricks_Blocks_v0.12.1.zip" style="display: inline-block; background: #0b7fab; color: white; text-decoration: none; padding: 10px 22px; border-radius: 30px; font-weight: bold;">⬇️ Download MBC_Pybricks_Blocks_v0.12.1.zip (327 KB)</a>
<p style="margin-bottom: 0; font-size: 0.9em;">MD5: <code>c70d6607af8895f3ffa51f5fa8b8a326</code></p>
</div>

Since v0.11.0 there is a **Report to MBC** button at the top right of Pybricks Code, so you can send a problem with the extension straight to MBC Robot (a screenshot is attached only if you click **Capture screen**; see [Report a problem to MBC](#report)).

---

## What you need
- **Google Chrome** on Windows, macOS or Linux.
- Pybricks Code in block mode (a "Code with blocks" file). Works with **Pybricks Code 3.1 and 3.2** (both at code.pybricks.com; Pybricks switches to the new version automatically).
- No account and no other software.

## Install (about 3 minutes, once per computer)
1. **Download** `MBC_Pybricks_Blocks_v0.12.1.zip` with the button above.
2. **Unzip it.** On Windows, right-click the zip → *Extract All*. On macOS, double-click the zip.
   Keep the unzipped folder somewhere permanent, such as *Documents/MBC_Pybricks_Blocks*. If the folder is deleted or moved, the extension stops working.

   ![The unzipped MBC_Pybricks_Blocks folder](/images/pybricks-blocks/install1-unzip.webp)
3. **Open the extensions page**: type `chrome://extensions` in the address bar and press Enter.
4. **Turn on Developer mode** with the switch at the top right.

   ![Developer mode switch at the top right of chrome://extensions](/images/pybricks-blocks/install2-devmode-en.webp)
5. **Load the extension**: click **Load unpacked** at the top left and choose the folder from step 2. Choose the folder that **contains manifest.json**.

   ![Click Load unpacked and choose the unzipped folder](/images/pybricks-blocks/install3-load-en.webp)
6. "MBC Sensor blocks for Pybricks Code 0.12.1" now appears in the list.

   ![The MBC Sensor blocks for Pybricks Code card in the extensions list](/images/pybricks-blocks/install4-card-en.webp)
7. **Open Pybricks Code**: go to <https://code.pybricks.com> (reload the tab if it is already open) and create a "Code with blocks" file.
   Two new categories with the MBC ROBOT logo appear below Setup / Output / Input (in Pybricks 3.2 the built-in category names follow the interface language):
   - **MBC Expander**: the same blue as Output; both the EXP6 and the EXP3 are here.
   - **MBC Sensor**: the same light blue as Input.

   ![The MBC Expander and MBC Sensor categories in Pybricks Code block mode (Pybricks 3.2, Chinese UI, MBC Expander selected)](/images/pybricks-blocks/categories.webp)
8. **Back up first.** The first time you open Pybricks Code after installing or updating the extension, a box asks you to back up your Pybricks programs. If your file list is empty, the box does not appear and you can skip this step.
   - **Back up now**: all your files are saved as `pybricks-backup-<date>_<time>.zip` in Chrome's Downloads folder. When it says "Backup saved", click **Done**.
   - **Later**: nothing is changed, but the MBC library is not added either. You will be asked again next time.

   ![The backup box at the bottom right](/images/pybricks-blocks/backup-prompt.webp)
   ![Backup saved](/images/pybricks-blocks/backup-done.webp)

> If Pybricks Code is installed as an app (the "Pybricks Code" icon on your desktop), the extension works there too. The app window uses the same Chrome and loads the extension automatically.

## How to use it
Use it like a built-in sensor: drag the **set up** block under Setup, pick the port, then use the reading or command blocks under program.

For a picture of every block, what it does, what it returns and the Python it generates, see [Block reference](#block-reference).

### MBC Sensor category
| Product | Hubs |
|---|---|
| Line Follower 8 / 16 | SPIKE Prime, MINDSTORMS Robot Inventor (51515), EV3 |
| Laser distance sensor 2 / 8 | SPIKE Prime, 51515, EV3 |
| Gamepad receiver PS2 / PS4 | SPIKE Prime, 51515, EV3 |
| Camera UniCam | SPIKE Prime, 51515 |
| Camera HUE12 (WRO edition) | SPIKE Prime, 51515, EV3 |
| Common: send command, wait until done | SPIKE Prime, 51515 |

### MBC Expander category (SPIKE Prime, 51515)
1. **The expander itself.** There are two set up blocks; each picks the hub port the expander is plugged into (A–F):
   - **EXP6 6-Motor Expander**: expander ports 1–6.
   - **EXP3 3-Port Expander**: expander ports 1–3; motor power comes from that hub port. When the variable is an EXP3, the port dropdown only lists 1–3.

   All other blocks are shared by the EXP6 and the EXP3 (pick the variable name you created): connection status, battery voltage, motor readings, **protection status** (protections currently active, such as current limiting or overcurrent on a port; `[]` = OK), plus motor power, run, run for degrees, run to angle, stop and two-motor drive.
2. **MBC sensors on expander ports.** Example: "line8 = exp6 port 1, Line Follower 8". This section only has set up blocks. **To read values, use the same blocks in the MBC Sensor category** and pick the variable name created here.
3. **LEGO sensors on expander ports.** Color Sensor (color code, reflection, red / green / blue, hue, saturation, value), Distance Sensor (distance in mm) and Force Sensor (0–100). Just plug them in and read; no setup is needed.

> [!WARNING]
> **In a program without tasks, keep the link alive.** The EXP6 / EXP3 stops its motors if it receives no data for about 0.5 seconds. If your program has only one program block, use the MBC Expander block "wait … ms (keep alive)". From v0.12.0, when the workspace has an expander set up block, the built-in "wait" block also becomes a keep-alive wait automatically. With Tasks (multitasking), the library keeps the link alive in the background, so either wait block works.

<h2 id="block-reference">Block reference</h2>

Every block picture below was exported straight from Pybricks Code (extension v0.11.1; blocks added or reworded in v0.12, such as the EXP3 set up and protection status, were exported with v0.12.1), so it looks exactly like the block in the drawer. The block text is always Chinese + English, so the Chinese and English pages show the same blocks. For each product, start with the full example; open "All blocks" to look up a single block.

<h3 id="ref-drawers">Find the categories</h3>

In the category list on the left, below Input, the red boxes mark **MBC Sensor** (line, laser, gamepad and camera sensors) and **MBC Expander** (EXP6 6-motor and EXP3 3-port expanders). Click one to open its drawer of blocks.

<div class="mbc-scroll mbc-shot"><a class="mbc-zoom" href="/images/pybricks-blocks/drawer-mbc-sensor.webp" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/drawer-mbc-sensor.webp" width="1153" height="574" alt="MBC Sensor (red box) in the Pybricks Code category list, with its drawer open on the right" loading="lazy" decoding="async" style="--w:1153px"></a></div>

<div class="mbc-scroll mbc-shot"><a class="mbc-zoom" href="/images/pybricks-blocks/drawer-mbc-exp6.webp" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/drawer-mbc-exp6.webp" width="1153" height="709" alt="MBC Expander (red box) in the Pybricks Code category list, with its drawer open on the right" loading="lazy" decoding="async" style="--w:1153px"></a></div>

- "Hubs" column: SPIKE Prime and 51515 (Robot Inventor) use the same blocks. In an EV3 project the MBC Sensor drawer only has the line, laser, gamepad and HUE12 blocks, and the ports change to S1–S4:

<div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_setup__ev3.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_setup__ev3.svg" width="421" height="63" alt="Block: line8 = MBC 循行者 8 路 Line8 on S3" loading="lazy" decoding="async" style="--w:421px"></a></div>

- Setup blocks go under **set up**; value blocks (round ends) go into print, if, variables and so on; command blocks (square ends) stack under **program**.
- Use the dropdowns (▼) to change the value, channel or port. "Python" is the code the block produces in the code pane on the right.

<nav class="mbc-jump" aria-label="Block reference: jump to a product">
<p class="mbc-jump-g"><span>MBC Sensor</span><a href="#ref-line8">Line Follower 8</a><a href="#ref-line16">Line Follower 16</a><a href="#ref-laser2">Laser 2</a><a href="#ref-laser8">Laser 8</a><a href="#ref-gamepad">Gamepad PS2/PS4</a><a href="#ref-unicam">SharpShot UniCam</a><a href="#ref-hue12">SharpShot HUE12 (WRO)</a><a href="#ref-common">Common: cmd and wait_done</a></p>
<p class="mbc-jump-g"><span>MBC Expander</span><a href="#ref-exp6">The expander itself (EXP6 / EXP3)</a><a href="#ref-exp6-mbc">MBC sensors on EXP6 ports</a><a href="#ref-exp6-lego">LEGO sensors on EXP6 ports</a></p>
</nav>

<h3 id="ref-sensor">MBC Sensor blocks</h3>

<h4 id="ref-line8">Line Follower 8</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/line8.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/line8.svg" width="507" height="387" alt="Full example blocks: Line Follower 8 (same program as the Python below)" loading="lazy" decoding="async" style="--w:507px"></a></div>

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

<details class="mbc-all"><summary>All blocks (4)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_line8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_setup.svg" width="413" height="63" alt="Block: line8 = MBC 循行者 8 路 Line8 on …" loading="lazy" decoding="async" style="--w:413px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>line8</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">line8 = MBC_LINE8(Port.C)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_value.svg" width="357" height="53" alt="Block: line8 …" loading="lazy" decoding="async" style="--w:357px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown. Line on the left = negative, on the right = positive (looking forward from behind the robot; channel 1 is leftmost).</p><p class="blk-py"><span>Python</span><code translate="no">line8.pos8()</code></p></td><td data-label="Returns / range"><code>pos8</code>: -8 to 8<br><code>pos100</code>: -100 to 100<br><code>width</code>: how many channels are on the line (0 = no line)<br><code>junction</code>: 0 no line, 1 one line, 2+ = junction or fork<br><code>bin_raw</code>/<code>bitmap</code>: bitmap, channel 1 = bit0<br><code>junction_name</code>: none/line/junction<br><code>on_sensors</code>: which channels are on the line (list)<br><code>ir_calibration</code>: light value of every channel (list)<br><code>edge_l</code>/<code>edge_r</code>: leftmost/rightmost light value<br><code>read_all</code>: every value (dict, SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_ir">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_ir.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_ir.svg" width="345" height="53" alt="Block: line8 第 … 路光值 ir_ch" loading="lazy" decoding="async" style="--w:345px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Calibrated light value of channel ch (1 = leftmost).</p><p class="blk-dd">Dropdown: 1–8</p><p class="blk-py"><span>Python</span><code translate="no">line8.ir_ch(1)</code></p></td><td data-label="Returns / range">0–100 on SPIKE and EV3</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line8_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line8_ok.svg" width="323" height="52" alt="Block: line8 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:323px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">line8.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-line16">Line Follower 16</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/line16.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/line16.svg" width="544" height="387" alt="Full example blocks: Line Follower 16 (same program as the Python below)" loading="lazy" decoding="async" style="--w:544px"></a></div>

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

<details class="mbc-all"><summary>All blocks (4)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_line16_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_setup.svg" width="441" height="63" alt="Block: line16 = MBC 循行者 16 路 Line16 on …" loading="lazy" decoding="async" style="--w:441px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>line16</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">line16 = MBC_LINE16(Port.C)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_value.svg" width="394" height="53" alt="Block: line16 …" loading="lazy" decoding="async" style="--w:394px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown. Line on the left = negative, on the right = positive (looking forward from behind the robot; channel 1 is leftmost).</p><p class="blk-py"><span>Python</span><code translate="no">line16.pos16()</code></p></td><td data-label="Returns / range"><code>pos16</code>: -16 to 16<br><code>pos100</code>: -100 to 100<br><code>width</code>: how many channels are on the line (0 = no line)<br><code>junction</code>: 0 no line, 1 one line, 2+ = junction or fork<br><code>bin_raw</code>/<code>bitmap</code>: bitmap, channel 1 = bit0<br><code>junction_name</code>: none/line/junction<br><code>on_sensors</code>: which channels are on the line (list)<br><code>ir_calibration</code>: light value of every channel (list)<br><code>edge_l</code>/<code>edge_r</code>: leftmost/rightmost light value<br><code>read_all</code>: every value (dict, SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_ir">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_ir.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_ir.svg" width="354" height="53" alt="Block: line16 第 … 路光值 ir_ch" loading="lazy" decoding="async" style="--w:354px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Calibrated light value of channel ch (1 = leftmost).</p><p class="blk-dd">Dropdown: 1–16</p><p class="blk-py"><span>Python</span><code translate="no">line16.ir_ch(1)</code></p></td><td data-label="Returns / range">SPIKE 0–15; EV3 1–9 (EV3 packs two channels per value)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_line16_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_line16_ok.svg" width="332" height="52" alt="Block: line16 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:332px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">line16.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser2">Laser 2</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/laser2.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/laser2.svg" width="558" height="387" alt="Full example blocks: Laser 2 (same program as the Python below)" loading="lazy" decoding="async" style="--w:558px"></a></div>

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

<details class="mbc-all"><summary>All blocks (5)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_laser2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_setup.svg" width="414" height="63" alt="Block: laser2 = MBC 測距者 2 路 Laser2 on …" loading="lazy" decoding="async" style="--w:414px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>laser2</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">laser2 = MBC_LASER2(Port.D)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_value.svg" width="325" height="53" alt="Block: laser2 …" loading="lazy" decoding="async" style="--w:325px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown.</p><p class="blk-py"><span>Python</span><code translate="no">laser2.left()</code></p></td><td data-label="Returns / range"><code>left</code>/<code>right</code>/<code>average</code>/<code>min_distance</code>: cm, 0–120 (long range 0–200)<br><code>min_side</code>: -1 left, 1 right, 0<br><code>diff</code>: left minus right (cm)<br><code>left_mm</code>/<code>right_mm</code>/<code>average_mm</code>: mm, 0–1200 (long range 0–2000)<br><code>init_status</code>/<code>fault_status</code>: [left, right] (SPIKE only)<br><code>read_all</code>: dict (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor) (SPIKE only)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_ch">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_ch.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_ch.svg" width="408" height="53" alt="Block: laser2 雷射 … 距離 ch (cm)" loading="lazy" decoding="async" style="--w:408px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Distance of laser ch (1 = left, 2 = right).</p><p class="blk-dd">Dropdown: 1 左 left, 2 右 right</p><p class="blk-py"><span>Python</span><code translate="no">laser2.ch(1)</code></p></td><td data-label="Returns / range">cm, 0–120 (long range 0–200)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_isok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_isok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_isok.svg" width="448" height="53" alt="Block: laser2 雷射 … 正常 is_ok (SPIKE)" loading="lazy" decoding="async" style="--w:448px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">This laser started up and has no fault now.</p><p class="blk-dd">Dropdown: 1 左 left, 2 右 right</p><p class="blk-py"><span>Python</span><code translate="no">laser2.is_ok(1)</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser2_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser2_ok.svg" width="314" height="52" alt="Block: laser2 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:314px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">laser2.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser8">Laser 8</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/laser8.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/laser8.svg" width="578" height="387" alt="Full example blocks: Laser 8 (same program as the Python below)" loading="lazy" decoding="async" style="--w:578px"></a></div>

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

<details class="mbc-all"><summary>All blocks (5)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_laser8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_setup.svg" width="429" height="63" alt="Block: laser8 = MBC 測距者 8 路 Laser8 on …" loading="lazy" decoding="async" style="--w:429px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>laser8</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">laser8 = MBC_LASER8(Port.D)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_value.svg" width="428" height="53" alt="Block: laser8 …" loading="lazy" decoding="async" style="--w:428px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown. Direction: 0 = straight ahead, negative = CH1 side, positive = CH8 side.</p><p class="blk-py"><span>Python</span><code translate="no">laser8.distances()</code></p></td><td data-label="Returns / range"><code>distances</code>: all 8 distances (list, cm)<br><code>min_direction</code>/<code>nearest_dir</code>: -8 to 8<br><code>max_direction</code>: -7 to 7<br><code>min_distance</code>/<code>max_distance</code>: cm<br><code>nearest_mm</code>/<code>front_mm</code>: mm<br><code>init_status</code>/<code>fault_status</code>: 8 True/False values (SPIKE only)<br><code>read_all</code>: dict (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor) (SPIKE only)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_ch">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_ch.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_ch.svg" width="373" height="53" alt="Block: laser8 第 … 顆距離 ch (cm)" loading="lazy" decoding="async" style="--w:373px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Distance of sensor ch (1–8).</p><p class="blk-dd">Dropdown: 1–8</p><p class="blk-py"><span>Python</span><code translate="no">laser8.ch(1)</code></p></td><td data-label="Returns / range">cm</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_isok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_isok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_isok.svg" width="413" height="53" alt="Block: laser8 第 … 顆正常 is_ok (SPIKE)" loading="lazy" decoding="async" style="--w:413px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Sensor ch started up and has no fault now.</p><p class="blk-dd">Dropdown: 1–8</p><p class="blk-py"><span>Python</span><code translate="no">laser8.is_ok(1)</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_laser8_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_laser8_ok.svg" width="330" height="52" alt="Block: laser8 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:330px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">laser8.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-gamepad">Gamepad PS2/PS4</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/gamepad.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/gamepad.svg" width="671" height="431" alt="Full example blocks: Gamepad PS2/PS4 (same program as the Python below)" loading="lazy" decoding="async" style="--w:671px"></a></div>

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

<details class="mbc-all"><summary>All blocks (8)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_gamepad_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_setup.svg" width="479" height="63" alt="Block: pad = MBC 掌控者 PS2／PS4 Gamepad on …" loading="lazy" decoding="async" style="--w:479px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>pad</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project. Works for both the PS2 and PS4 receiver.</p><p class="blk-py"><span>Python</span><code translate="no">pad = MBC_GAMEPAD(Port.B)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_update">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_update.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_update.svg" width="313" height="62" alt="Block: pad 讀一次手把 update()" loading="lazy" decoding="async" style="--w:313px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads the latest buttons and sticks from the receiver. Put it once at the start of every loop; the button and stick blocks after it use this snapshot.</p><p class="blk-py"><span>Python</span><code translate="no">pad.update()</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_value.svg" width="418" height="53" alt="Block: pad …" loading="lazy" decoding="async" style="--w:418px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown (put &quot;update()&quot; first).</p><p class="blk-py"><span>Python</span><code translate="no">pad.buttons()</code></p></td><td data-label="Returns / range"><code>buttons</code>: all buttons as one number 0–65535 (0 = none)<br><code>any_pressed</code>: True/False<br><code>connected</code>: whether the controller is paired with the receiver<br><code>kind</code>: 'PS2', 'PS4', or 'UNKNOWN'<br><code>battery</code>: 0–100, PS4/PS5 only, always 0 on PS2 (SPIKE only)<br><code>buttons_psx</code>: buttons in the PSX bit layout (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_pressed">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_pressed.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_pressed.svg" width="402" height="53" alt="Block: pad 按住 … pressed" loading="lazy" decoding="async" style="--w:402px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether this button is held down.</p><p class="blk-dd">Dropdown: ✕ 叉 CROSS, ● 圓 CIRCLE, ■ 方 SQUARE, ▲ 三角 TRIANGLE, ↑ 上 UP, ↓ 下 DOWN, ← 左 LEFT, → 右 RIGHT, L1, R1, L2, R2, L3 (左搖桿按下 left stick), R3 (右搖桿按下 right stick), SELECT／SHARE, START／OPTIONS</p><p class="blk-py"><span>Python</span><code translate="no">pad.pressed('CROSS')</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_stick">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_stick.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_stick.svg" width="521" height="53" alt="Block: pad 搖桿 … 位置 stick (1~9)" loading="lazy" decoding="async" style="--w:521px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stick position.</p><p class="blk-dd">Dropdown: LX 左搖桿左右 left X, LY 左搖桿上下 left Y, RX 右搖桿左右 right X, RY 右搖桿上下 right Y</p><p class="blk-py"><span>Python</span><code translate="no">pad.stick('LX')</code></p></td><td data-label="Returns / range">1–9 (5 = centre)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_stickc">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_stickc.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_stickc.svg" width="600" height="53" alt="Block: pad 搖桿 … 位置 stick_centered (-4~4)" loading="lazy" decoding="async" style="--w:600px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stick position minus 5, so the centre is 0.</p><p class="blk-dd">Dropdown: LX 左搖桿左右 left X, LY 左搖桿上下 left Y, RX 右搖桿左右 right X, RY 右搖桿上下 right Y</p><p class="blk-py"><span>Python</span><code translate="no">pad.stick_centered('LX')</code></p></td><td data-label="Returns / range">-4 to 4 (0 = centre)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_pressedpsx">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_pressedpsx.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_pressedpsx.svg" width="532" height="53" alt="Block: pad 按住 … pressed_psx (PSX, SPIKE)" loading="lazy" decoding="async" style="--w:532px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether this button is held down, using the PSX bit layout.</p><p class="blk-dd">Dropdown: ✕ 叉 CROSS, ● 圓 CIRCLE, ■ 方 SQUARE, ▲ 三角 TRIANGLE, ↑ 上 UP, ↓ 下 DOWN, ← 左 LEFT, → 右 RIGHT, L1, R1, L2, R2, L3 (左搖桿按下 left stick), R3 (右搖桿按下 right stick), SELECT／SHARE, START／OPTIONS</p><p class="blk-py"><span>Python</span><code translate="no">pad.pressed_psx('CROSS')</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_gamepad_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_gamepad_ok.svg" width="315" height="52" alt="Block: pad 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:315px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">pad.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-unicam">SharpShot UniCam</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/unicam.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/unicam.svg" width="786" height="387" alt="Full example blocks: SharpShot UniCam (same program as the Python below)" loading="lazy" decoding="async" style="--w:786px"></a></div>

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

<details class="mbc-all"><summary>All blocks (19)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_unicam_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_setup.svg" width="786" height="63" alt="Block: cam = MBC 神攝手通用版 UniCam on … 相機模式 mode …" loading="lazy" decoding="async" style="--w:786px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the camera object on a hub port and switches the camera to the chosen mode. <code>MBC_UniCam.py</code> must be in the project. Blocks marked with other modes (in square brackets) raise ValueError when run.</p><p class="blk-dd">Dropdown: 11 顏色追蹤・最多色 tracking max, 12 顏色追蹤・多色 multi, 13 顏色追蹤・標準 standard, 14 顏色追蹤・精細 fine, 21 座標取色・色相 spot H, 22 座標取色・色相＋飽和 H+S, 23 座標取色・色相＋飽和＋明度 H+S+V, 30 照順序給色號 colour order, 41 循線・黑線 black line, 42 循線・白線 white line, 43 循線・色線 colour line, 51 物體偵測・物體清單 object list, 52 物體偵測・物體詳細 object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam = UniCam(Port.E, 13)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_value.svg" width="366" height="53" alt="Block: cam …" loading="lazy" decoding="async" style="--w:366px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Values that work in every mode. Unplugging does not stop the program; it returns the last value.</p><p class="blk-dd">Dropdown: 模式編號 mode_number, 相機還在做上一個命令 busy, 是神攝手通用版 is_unicam, 感應器身分 device_id, 韌體版本 firmware_version</p><p class="blk-py"><span>Python</span><code translate="no">cam.mode_number()</code></p></td><td data-label="Returns / range"><code>mode_number</code>: current mode (11–52)<br><code>busy</code>/<code>is_unicam</code>: True/False<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_modev">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_modev.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_modev.svg" width="447" height="53" alt="Block: cam …" loading="lazy" decoding="async" style="--w:447px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Overall values of each mode; the square brackets show where it works.</p><p class="blk-dd">Dropdown: [11~14] 這個模式給幾色 max_color, [11/12/14] 找到幾色 colors_found, [21~23] 這個模式給幾點 max_point, [30] 由左到右的色相碼 order (list), [30] 總共幾塊 total, [51/52] 這個模式給幾個物體 max_object, [51] 畫面裡有幾個物體 object_count</p><p class="blk-py"><span>Python</span><code translate="no">cam.max_color()</code></p></td><td data-label="Returns / range"><code>max_color</code>: 14 colours in 11, 7 in 12, 4 in 13, 2 in 14<br><code>max_point</code>: 14 spots in 21, 7 in 22, 4 in 23<br><code>max_object</code>: 4 in 51, 2 in 52<br><code>object_count</code>: 0–8<br><code>order</code>: hue codes from left to right (list)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_color">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_color.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_color.svg" width="523" height="53" alt="Block: cam [11~14 顏色追蹤] 色 … 的 …" loading="lazy" decoding="async" style="--w:523px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Colour tracking (modes 11–14): colour c = taught target c.</p><p class="blk-dd">Dropdown: 1–14; 位置 xy (X, Y), X 座標 x, Y 座標 y, 有看到 found, 面積 % area [13/14], (寬, 高) size [14], 第幾格 cell (欄, 列) [11], 有幾塊 count</p><p class="blk-py"><span>Python</span><code translate="no">cam.xy(1)</code></p></td><td data-label="Returns / range">X 0–159, Y 0–119, (0, 0) = not seen<br><code>found</code>: True/False<br><code>area</code>: area %</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_point">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_point.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_point.svg" width="503" height="53" alt="Block: cam [21~23 座標取色] 點 … 的 …" loading="lazy" decoding="async" style="--w:503px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Spot colour (modes 21–23): colour of spot i.</p><p class="blk-dd">Dropdown: 1–14; 色相碼 hue, 飽和度 sat [22/23], 明度 val [23], (色相, 飽和, 明度) hsv, 顏色名稱 color (red…)</p><p class="blk-py"><span>Python</span><code translate="no">cam.hue(1)</code></p></td><td data-label="Returns / range">Hue code 0–255: red 0, yellow 40, green 80, cyan 120, blue 160, purple 200; 241–248 white, 249–255 black<br><code>sat</code>/<code>val</code>: 0–100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_line">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_line.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_line.svg" width="484" height="53" alt="Block: cam [41~43 循線] …" loading="lazy" decoding="async" style="--w:484px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Line-following values (modes 41–43).</p><p class="blk-dd">Dropdown: 近處偏移 near (-100~100), 中段偏移 mid, 遠處偏移 far, 線角度 angle (-90~90), 近處線寬 % width, 有線旗標 flags (近1+中2+遠4), 路口 junction (0 無 1 十字 2 T 3 左 4 右 5 盡頭), 路口距離 % junction_dist, 近處線 (左緣, 右緣) edges, 遠處線寬 % far_width, 彩色標記線 (色號, 條數) marker, 離線方向 lost (0 在線上 1 左 2 右), 循線全部 line_all (14 個值)</p><p class="blk-py"><span>Python</span><code translate="no">cam.near()</code></p></td><td data-label="Returns / range">Offset -100 to 100 (line on the left = negative)<br><code>angle</code>: -90 to 90<br><code>junction</code>: 0 none, 1 cross, 2 T, 3 left, 4 right, 5 dead end<br><code>lost</code>: 0 on the line, 1 left, 2 right<br><code>flags</code>: near 1 + mid 2 + far 4</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_object">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_object.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_object.svg" width="518" height="53" alt="Block: cam [51/52 物體偵測] 物體 … 的 …" loading="lazy" decoding="async" style="--w:518px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Object detection (modes 51/52): object 1 = the largest.</p><p class="blk-dd">Dropdown: 1–4; 代碼 object, 有沒有 object_found, 色號 object_color (1~8), 形狀 object_shape (0~9), 形狀名稱 shape_name (圓、三角…), 位置 object_xy (X, Y), (寬, 高) object_size [52], 面積 % object_area [52]</p><p class="blk-py"><span>Python</span><code translate="no">cam.object(1)</code></p></td><td data-label="Returns / range"><code>object</code>: code = colour × 10 + shape, 0 = none<br><code>object_color</code>: 1–8<br><code>object_shape</code>: 0–9<br><code>object_xy</code>: X 0–159, Y 0–119</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_setmode">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_setmode.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_setmode.svg" width="567" height="63" alt="Block: cam 切換相機模式 set_mode …" loading="lazy" decoding="async" style="--w:567px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Switches the camera mode while the program runs (saved in the camera, about 60 ms extra). Later read blocks must match the new mode.</p><p class="blk-dd">Dropdown: 11 顏色追蹤・最多色 tracking max, 12 顏色追蹤・多色 multi, 13 顏色追蹤・標準 standard, 14 顏色追蹤・精細 fine, 21 座標取色・色相 spot H, 22 座標取色・色相＋飽和 H+S, 23 座標取色・色相＋飽和＋明度 H+S+V, 30 照順序給色號 colour order, 41 循線・黑線 black line, 42 循線・白線 white line, 43 循線・色線 colour line, 51 物體偵測・物體清單 object list, 52 物體偵測・物體詳細 object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam.set_mode(13)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_light">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_light.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_light.svg" width="305" height="62" alt="Block: cam 補光燈 light … %" loading="lazy" decoding="async" style="--w:305px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Lamp brightness (not saved; the camera menu setting returns after a restart). Camera firmware 2026-10-29 or later.</p><p class="blk-py"><span>Python</span><code translate="no">cam.light(50)</code></p></td><td data-label="Returns / range">0–100 % (0 = off)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_lightmenu">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_lightmenu.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_lightmenu.svg" width="397" height="62" alt="Block: cam 補光燈回相機選單設定 light(None)" loading="lazy" decoding="async" style="--w:397px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Lamp back to the camera menu setting.</p><p class="blk-py"><span>Python</span><code translate="no">cam.light(None)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_teach">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_teach.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_teach.svg" width="423" height="63" alt="Block: cam 用畫面中央的顏色教目標 … teach" loading="lazy" decoding="async" style="--w:423px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Teaches target 1–16 from the colour in the centre of the picture (saved in the camera; it re-teaches every time).</p><p class="blk-dd">Dropdown: 1–16</p><p class="blk-py"><span>Python</span><code translate="no">cam.teach(1)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_clear">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_clear.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_clear.svg" width="306" height="63" alt="Block: cam 清除目標 … clear" loading="lazy" decoding="async" style="--w:306px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Clears target 1–16.</p><p class="blk-dd">Dropdown: 1–16</p><p class="blk-py"><span>Python</span><code translate="no">cam.clear(1)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_range">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_range.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_range.svg" width="917" height="63" alt="Block: cam 目標 … 色相範圍 … 飽和範圍 … 最小面積 … 搜尋方式 … target_range" loading="lazy" decoding="async" style="--w:917px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Adjusts the range of a target; teach the target first.</p><p class="blk-dd">Dropdown: 1–16; 不改 keep, 鎖住上次那塊 Locked, 每幀選最大塊 MaxArea</p><p class="blk-py"><span>Python</span><code translate="no">cam.target_range(1, 255, 255, 255, 0)</code></p></td><td data-label="Returns / range">Hue 1–119, saturation 0–31, area 4–254; 255 = keep</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_shapetol">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_shapetol.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_shapetol.svg" width="391" height="63" alt="Block: cam 形狀容許 … shape_tolerance" loading="lazy" decoding="async" style="--w:391px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Shape tolerance.</p><p class="blk-dd">Dropdown: 1–5</p><p class="blk-py"><span>Python</span><code translate="no">cam.shape_tolerance(3)</code></p></td><td data-label="Returns / range">1–5 (3 = factory)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_shape">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_shape.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_shape.svg" width="546" height="63" alt="Block: cam 目標色 … 指定形狀 … target_shape" loading="lazy" decoding="async" style="--w:546px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">For object detection: the shape to look for with target colour 1–8.</p><p class="blk-dd">Dropdown: 1–8; 不指定 any, 圓 circle, 橢圓 ellipse, 三角 triangle, 正方 square, 長方 rectangle, 五邊 pentagon, 六邊 hexagon, 星 star, 梯形 trapezoid</p><p class="blk-py"><span>Python</span><code translate="no">cam.target_shape(1, 0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_camset">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_camset.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_camset.svg" width="492" height="63" alt="Block: cam 鏡頭設定 項目 … 值 … camera_setting" loading="lazy" decoding="async" style="--w:492px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Camera setting: item 0–12 in the order of the camera SET menu (0 = brightness … 12 = Light Hz); the value may be negative.</p><p class="blk-dd">Dropdown: 0–12</p><p class="blk-py"><span>Python</span><code translate="no">cam.camera_setting(0, 0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_whitecal">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_whitecal.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_whitecal.svg" width="443" height="62" alt="Block: cam 白色校正 white_cal（白紙蓋滿畫面中央）" loading="lazy" decoding="async" style="--w:443px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">White calibration, about 3 s; cover the centre of the picture with white paper first.</p><p class="blk-py"><span>Python</span><code translate="no">cam.white_cal()</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_power">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_power.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_power.svg" width="366" height="63" alt="Block: cam 工作模式 power …" loading="lazy" decoding="async" style="--w:366px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Power mode (not saved; full speed after a restart). Standby back to full speed takes 1–2.5 s.</p><p class="blk-dd">Dropdown: 全速 full, 省電 25 fps save, 待機 鏡頭關 standby</p><p class="blk-py"><span>Python</span><code translate="no">cam.power(0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_unicam_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_unicam_ok.svg" width="295" height="52" alt="Block: cam 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:295px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">cam.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-hue12">SharpShot HUE12 (WRO)</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/hue12.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/hue12.svg" width="633" height="387" alt="Full example blocks: SharpShot HUE12 (WRO) (same program as the Python below)" loading="lazy" decoding="async" style="--w:633px"></a></div>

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

<details class="mbc-all"><summary>All blocks (5)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_hue12_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_setup.svg" width="376" height="63" alt="Block: hue12 = MBC 神攝手 HUE12 on …" loading="lazy" decoding="async" style="--w:376px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>hue12</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">hue12 = MBC_HUE12(Port.E)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_update">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_update.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_update.svg" width="353" height="62" alt="Block: hue12 讀一次 12 格顏色 update()" loading="lazy" decoding="async" style="--w:353px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads the latest data of the 12 slots (if it fails, get_slot keeps the last data).</p><p class="blk-py"><span>Python</span><code translate="no">hue12.update()</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_updated">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_updated.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_updated.svg" width="411" height="52" alt="Block: hue12 讀一次成功 update() (True/False)" loading="lazy" decoding="async" style="--w:411px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Same as the block above, but returns whether it worked.</p><p class="blk-py"><span>Python</span><code translate="no">hue12.update()</code></p></td><td data-label="Returns / range">True = OK, False = failed</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_slot">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_slot.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_slot.svg" width="483" height="53" alt="Block: hue12 第 … 格 … get_slot" loading="lazy" decoding="async" style="--w:483px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Colour of slot 1–12 (put update first).</p><p class="blk-dd">Dropdown: 1–12; 顏色名稱 name, 色相 hue (0~255), 飽和度 saturation, 全部 (name, hue, sat)</p><p class="blk-py"><span>Python</span><code translate="no">hue12.get_slot(1)[0]</code></p></td><td data-label="Returns / range">Colour name: Red, Org, Yel, Lim, Grn, Mnt, Cyn, Azr, Blu, Prp, Mag, Pnk, Wht, Blk, NONE<br>Hue 0–239 colour, 240–245 white, 246–250 black, 255 not set<br>all = (name, hue, saturation)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_hue12_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_hue12_ok.svg" width="311" height="52" alt="Block: hue12 連線正常 sensor_ok" loading="lazy" decoding="async" style="--w:311px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">hue12.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-common">Common: cmd and wait_done</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/common.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/common.svg" width="675" height="307" alt="Full example blocks: Common: cmd and wait_done (same program as the Python below)" loading="lazy" decoding="async" style="--w:675px"></a></div>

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

<details class="mbc-all"><summary>All blocks (6)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_common_cmd__chain">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_cmd__chain.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_cmd__chain.svg" width="570" height="107" alt="Block: line8 下命令 cmd 命令碼 … 參數 … 再做一次 again …" loading="lazy" decoding="async" style="--w:570px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">In the drawer &quot;cmd&quot; and &quot;wait_done&quot; come joined, so you drag them out as a pair.</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd(0xE0)</code><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_cmd">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_cmd.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_cmd.svg" width="570" height="63" alt="Block: line8 下命令 cmd 命令碼 … 參數 … 再做一次 again …" loading="lazy" decoding="async" style="--w:570px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Sends a command to the sensor: code and parameters from the I2C command table (e.g. 0xE2), up to 5 comma-separated parameters. The same command with the same parameters is not repeated unless &quot;again&quot; is ticked. EV3 cannot send commands.</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd(0xE0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_wait">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_wait.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_wait.svg" width="459" height="62" alt="Block: line8 等到完成 wait_done 最多 … 毫秒" loading="lazy" decoding="async" style="--w:459px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Waits until the last command is done; put it right after a slow command. Each call adds about 40–60 ms, so keep it out of line-following loops.</p><p class="blk-py"><span>Python</span><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="Returns / range">Longest wait in ms (default 10000)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_waitv">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_waitv.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_waitv.svg" width="560" height="52" alt="Block: line8 等到完成 wait_done 最多 … 毫秒 (True/False)" loading="lazy" decoding="async" style="--w:560px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Same as the block above, but returns the result.</p><p class="blk-py"><span>Python</span><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="Returns / range">True = done; False = failed, rejected or timed out</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_busy">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_busy.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_busy.svg" width="287" height="52" alt="Block: line8 命令還在做 busy" loading="lazy" decoding="async" style="--w:287px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">True while the last command is still running (or not received yet).</p><p class="blk-py"><span>Python</span><code translate="no">line8.busy()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_state">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_common_state.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_common_state.svg" width="547" height="52" alt="Block: line8 命令狀態 cmd_state (0 完成/1 執行中/2 失敗/3 拒絕)" loading="lazy" decoding="async" style="--w:547px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">State of the last command.</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd_state()</code></p></td><td data-label="Returns / range">0 done, 1 running, 2 failed, 3 rejected; None = not received yet</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h3 id="ref-exp6-cat">MBC Expander blocks</h3>

<h4 id="ref-exp6">The expander itself (EXP6 / EXP3)</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/exp6.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/exp6.svg" width="704" height="351" alt="Full example blocks: The EXP6 itself (same program as the Python below)" loading="lazy" decoding="async" style="--w:704px"></a></div>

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

<details class="mbc-all"><summary>All blocks (17)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_exp6_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_setup.svg" width="559" height="64" alt="Block: exp6 = MBC EXP6 六路馬達擴充器 on 主機孔 hub port …" loading="lazy" decoding="async" style="--w:559px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the EXP6: pick the hub port it is plugged into (A–F). <code>MBC_exp6_obj_Lib.py</code> must be in the project; EXP6 firmware 2026-11-03 or later. For the EXP3, use the next block, the EXP3 set up block. Sync or multitask is chosen automatically (in multitask programs it keeps the link alive in the background and stops the motors when the program ends).</p><p class="blk-dd">Dropdown: A, B, C, D, E, F</p><p class="blk-py"><span>Python</span><code translate="no">exp6 = MBC_EXP6(1, False)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_exp3_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_exp3_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_exp3_setup.svg" width="527" height="64" alt="Block: exp3 = MBC EXP3 三孔擴充器 on 主機孔 hub port …" loading="lazy" decoding="async" style="--w:527px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the EXP3: pick the hub port it is plugged into (A–F). <code>MBC_exp6_obj_Lib.py</code> must be in the project; works with any EXP3 firmware. The EXP3 only has expander ports 1–3 and shares all the blocks below with the EXP6 (pick this variable name; the port dropdown only lists 1–3). Motor power comes from that hub port: the first time you run it, the Pybricks output window asks about "Custom electronics…" — press Y to agree. Sync or multitask is chosen automatically.</p><p class="blk-dd">Dropdown: A, B, C, D, E, F</p><p class="blk-py"><span>Python</span><code translate="no">exp3 = MBC_EXP3(1, False)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ok.svg" width="376" height="52" alt="Block: exp6 擴充器連線正常 connected" loading="lazy" decoding="async" style="--w:376px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the expander board (EXP6 / EXP3) is detected.</p><p class="blk-py"><span>Python</span><code translate="no">exp6.connected</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_value.svg" width="448" height="53" alt="Block: exp6 …" loading="lazy" decoding="async" style="--w:448px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Battery voltage of the expander.</p><p class="blk-dd">Dropdown: 擴充板電池電壓 get_voltage (V)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_voltage()</code></p></td><td data-label="Returns / range">volts (V)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_read">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_read.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_read.svg" width="577" height="53" alt="Block: exp6 擴充孔 … 的 …" loading="lazy" decoding="async" style="--w:577px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">LEGO motor value on expander port 1–6, or what is plugged into it.</p><p class="blk-dd">Dropdown: 1–6; 馬達角度 get_motor_angle (度), 馬達速度 get_motor_speed, 馬達絕對角度 get_motor_abs_angle (0~359), 裝置代碼 get_device_id (0 無 1 力 3 顏色 4 超音波 5 馬達 6 MBC)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_motor_angle(1)</code></p></td><td data-label="Returns / range"><code>get_motor_angle</code>: degrees<br><code>get_motor_speed</code>: current speed (the library gives no unit)<br><code>get_motor_abs_angle</code>: 0–359<br><code>get_device_id</code>: 0 none, 1 force, 3 colour, 4 ultrasonic, 5 motor, 6 MBC</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_status">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_status.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_status.svg" width="578" height="54" alt="Block: exp6 保護狀態 …" loading="lazy" decoding="async" style="--w:578px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Protection status of the expander (sent by EXP3 firmware and newer EXP6 firmware). <code>MBC_sensors.py</code> v1.2.1 or later must also be in the project (the extension lists it in the library prompt). "Faults": <code>[]</code> = OK, e.g. <code>[&#39;limiting&#39;, &#39;port_oc_2&#39;]</code> (current limiting, overcurrent on port 2); <code>None</code> = no status received yet, or old firmware. "OK": True only when a status has been received and no protection is active. "All status": a dict (voltage vm_mV, current i_mA, per-port overcurrent port_oc…), None if nothing received yet.</p><p class="blk-dd">Dropdown: 正在發生的保護 exp_faults（[] = 正常）, 一切正常 OK (True/False), 全部狀態 exp_status (dict)</p><p class="blk-py"><span>Python</span><code translate="no">exp_faults(exp6)</code></p></td><td data-label="Returns / range">list / True, False / dict (None if nothing received yet)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_power">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_power.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_power.svg" width="505" height="63" alt="Block: exp6 擴充孔 … 馬達功率 … motor_power" loading="lazy" decoding="async" style="--w:505px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Motor power (negative = reverse, 0 = no power).</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_power(1, 50)</code></p></td><td data-label="Returns / range">-100 to 100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_run">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_run.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_run.svg" width="536" height="63" alt="Block: exp6 擴充孔 … 馬達持續轉 速度 … motor_run" loading="lazy" decoding="async" style="--w:536px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Runs the motor at this speed until you stop it.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_run(1, 50)</code></p></td><td data-label="Returns / range">Speed -100 to 100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_degrees">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_degrees.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_degrees.svg" width="836" height="63" alt="Block: exp6 擴充孔 … 馬達 速度 … 轉 … 度 到位後 … motor_run_degrees" loading="lazy" decoding="async" style="--w:836px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Turns the motor by an angle; the program goes on without waiting.</p><p class="blk-dd">Dropdown: 1–6; 煞車 brake, 滑行 coast, 鎖住 hold, 續轉 continue</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_run_degrees(1, 50, 360, 2)</code></p></td><td data-label="Returns / range">Relative angle -2499 to 2499</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_target">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_target.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_target.svg" width="840" height="63" alt="Block: exp6 擴充孔 … 馬達 速度 … 轉到 … 度 到位後 … motor_track_target" loading="lazy" decoding="async" style="--w:840px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Goes to an absolute angle (shortest way); the program goes on without waiting.</p><p class="blk-dd">Dropdown: 1–6; 煞車 brake, 滑行 coast, 鎖住 hold, 續轉 continue</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_track_target(1, 50, 0, 2)</code></p></td><td data-label="Returns / range">Angle 0–360</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_stop">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_stop.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_stop.svg" width="563" height="63" alt="Block: exp6 擴充孔 … 馬達停止 … motor_stop" loading="lazy" decoding="async" style="--w:563px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stops the motor on this port.</p><p class="blk-dd">Dropdown: 1–6; 煞車 brake, 滑行 coast, 鎖住 hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_stop(1, 2)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_stopall">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_stopall.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_stopall.svg" width="457" height="63" alt="Block: exp6 全部馬達停止 … stop_all" loading="lazy" decoding="async" style="--w:457px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stops all 6 motors (angles are kept).</p><p class="blk-dd">Dropdown: 煞車 brake, 滑行 coast, 鎖住 hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.stop_all(2)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_reset">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_reset.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_reset.svg" width="467" height="63" alt="Block: exp6 擴充孔 … 馬達角度歸零 reset_angle" loading="lazy" decoding="async" style="--w:467px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Zeroes the relative angle of this motor (waits until done).</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.reset_angle(1)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_inverted">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_inverted.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_inverted.svg" width="665" height="63" alt="Block: exp6 擴充孔 … 馬達安裝方向 … set_motor_inverted" loading="lazy" decoding="async" style="--w:665px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Choose &quot;inverted&quot; for a motor mounted the other way; commands and readings are reversed.</p><p class="blk-dd">Dropdown: 1–6; 正裝 normal, 反裝 inverted</p><p class="blk-py"><span>Python</span><code translate="no">exp6.set_motor_inverted(1, False)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_drive">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_drive.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_drive.svg" width="667" height="63" alt="Block: exp6 雙馬達 左輪孔 … 右輪孔 … 速度 左 … 右 … drive" loading="lazy" decoding="async" style="--w:667px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Drives two motors together.</p><p class="blk-dd">Dropdown: 1–6; 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.drive(1, 2, 50, 50)</code></p></td><td data-label="Returns / range">Speed -100 to 100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_drivestop">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_drivestop.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_drivestop.svg" width="676" height="63" alt="Block: exp6 雙馬達停止 左輪孔 … 右輪孔 … … drive_stop" loading="lazy" decoding="async" style="--w:676px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stops both drive motors.</p><p class="blk-dd">Dropdown: 1–6; 1–6; 煞車 brake, 滑行 coast, 鎖住 hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.drive_stop(1, 2, 2)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_wait">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_wait.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_wait.svg" width="526" height="62" alt="Block: exp6 等待 … 毫秒（保持連線）keep_alive_wait" loading="lazy" decoding="async" style="--w:526px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Waits while keeping the expander link alive. The EXP6 / EXP3 stops the motors after about 0.5 s without data, so use this in a single-program script. From v0.12.0, when the workspace has an expander set up block, the built-in "wait" block generates this keep-alive wait automatically.</p><p class="blk-py"><span>Python</span><code translate="no">exp6.keep_alive_wait(1000)</code></p></td><td data-label="Returns / range">ms</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-mbc">MBC sensors on EXP6 ports</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/exp6mbc.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/exp6mbc.svg" width="557" height="395" alt="Full example blocks: MBC sensors on EXP6 ports (same program as the Python below)" loading="lazy" decoding="async" style="--w:557px"></a></div>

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

<details class="mbc-all"><summary>All blocks (7)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_exp6_line8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_line8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_line8_setup.svg" width="501" height="63" alt="Block: line8 = exp6 擴充孔 … 接循行者 8 路 line8" loading="lazy" decoding="async" style="--w:501px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Line Follower 8 on EXP6 port 1–6. Put it under the EXP6 setup block, then read it with the Line Follower blocks in MBC Sensor (choose this variable). read_all is not supported.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">line8 = exp6.line8(1)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_line16_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_line16_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_line16_setup.svg" width="528" height="63" alt="Block: line16 = exp6 擴充孔 … 接循行者 16 路 line16" loading="lazy" decoding="async" style="--w:528px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Line Follower 16 on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">line16 = exp6.line16(2)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_laser2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_laser2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_laser2_setup.svg" width="500" height="63" alt="Block: laser2 = exp6 擴充孔 … 接測距者 2 路 laser2" loading="lazy" decoding="async" style="--w:500px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Laser 2 on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">laser2 = exp6.laser2(3)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_laser8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_laser8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_laser8_setup.svg" width="515" height="63" alt="Block: laser8 = exp6 擴充孔 … 接測距者 8 路 laser8" loading="lazy" decoding="async" style="--w:515px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Laser 8 on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">laser8 = exp6.laser8(4)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ps2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ps2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ps2_setup.svg" width="480" height="63" alt="Block: pad = exp6 擴充孔 … 接掌控者 PS2 ps2" loading="lazy" decoding="async" style="--w:480px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">PS2 gamepad receiver on an EXP6 port. Put &quot;update()&quot; at the start of every loop and read it with the Gamepad blocks.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">pad = exp6.ps2(5)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ps4_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ps4_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ps4_setup.svg" width="480" height="63" alt="Block: pad = exp6 擴充孔 … 接掌控者 PS4 ps4" loading="lazy" decoding="async" style="--w:480px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">PS4 gamepad receiver on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">pad = exp6.ps4(6)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_unicam_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_unicam_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_unicam_setup.svg" width="871" height="63" alt="Block: cam = exp6 擴充孔 … 接神攝手通用版 unicam 相機模式 mode …" loading="lazy" decoding="async" style="--w:871px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">UniCam on an EXP6 port; use the UniCam blocks. Multitask programs (two or more programs) do not switch the mode for you: put &quot;set_mode&quot; at the start of each program. line_all is not supported.</p><p class="blk-dd">Dropdown: 1–6; 11 顏色追蹤・最多色 tracking max, 12 顏色追蹤・多色 multi, 13 顏色追蹤・標準 standard, 14 顏色追蹤・精細 fine, 21 座標取色・色相 spot H, 22 座標取色・色相＋飽和 H+S, 23 座標取色・色相＋飽和＋明度 H+S+V, 30 照順序給色號 colour order, 41 循線・黑線 black line, 42 循線・白線 white line, 43 循線・色線 colour line, 51 物體偵測・物體清單 object list, 52 物體偵測・物體詳細 object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam = exp6.unicam(1, 13)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-lego">LEGO sensors on EXP6 ports</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/examples/exp6lego.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/examples/exp6lego.svg" width="789" height="343" alt="Full example blocks: LEGO sensors on EXP6 ports (same program as the Python below)" loading="lazy" decoding="async" style="--w:789px"></a></div>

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

<details class="mbc-all"><summary>All blocks (3)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_exp6_lcolor">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_lcolor.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_lcolor.svg" width="639" height="53" alt="Block: exp6 擴充孔 … 原廠顏色感應器 …" loading="lazy" decoding="async" style="--w:639px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">LEGO Color Sensor values. 0 if the port has no colour sensor.</p><p class="blk-dd">Dropdown: 1–6; 色碼 color (0~10, 15 = 無), 反射光 reflection (0~100), 紅 red (0~100), 綠 green (0~100), 藍 blue (0~100), 色相 hue (0~359), 飽和度 saturation (0~100), 明度 value (0~100)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_color_color(1)</code></p></td><td data-label="Returns / range">Colour = LEGO colour number: 0 black, 1 magenta, 3 blue, 4 light blue, 6 green, 7 yellow, 9 red, 10 white, 15 = no colour<br>Reflection, red, green, blue, saturation, value: 0–100<br>Hue: 0–359</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ldist">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_ldist.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_ldist.svg" width="679" height="53" alt="Block: exp6 擴充孔 … 原廠超音波感應器 距離 get_ultrasonic_distance (mm)" loading="lazy" decoding="async" style="--w:679px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">LEGO Distance (ultrasonic) Sensor. 0 if the port has no distance sensor.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_ultrasonic_distance(1)</code></p></td><td data-label="Returns / range">mm; 2000 = nothing detected</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_lforce">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/blocks/mbc_exp6_lforce.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/blocks/mbc_exp6_lforce.svg" width="526" height="53" alt="Block: exp6 擴充孔 … 原廠力量感應器 get_touch_force" loading="lazy" decoding="async" style="--w:526px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">LEGO Force Sensor. Also 0 if the port has no force sensor.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_touch_force(1)</code></p></td><td data-label="Returns / range">0–100 (0 = not pressed)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

## The first time you use MBC blocks: add the library
Your hub needs the MBC library files to run the program. The extension checks which blocks you used and lists only the files you need, for example:
- Line Follower, Laser, Gamepad, HUE12 → `MBC_sensors.py`
- UniCam → `MBC_UniCam.py`
- EXP6 and EXP3 → `MBC_exp6_obj_Lib.py` (the EXP3 uses the same file), plus `MBC_exp6_mbc_common.py` and a product file (such as `MBC_exp6_line.py`) when an MBC sensor is plugged into the expander, and `MBC_sensors.py` when you use "protection status"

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

<h2 id="report">Report a problem to MBC (v0.11.0 and later)</h2>

If something is wrong with the MBC extension (categories missing, block errors, the library will not add, folders behave oddly), you can report it from inside Pybricks Code.

> **Nothing is sent until you press Send; your program and screenshots are attached only if you add them.** The form opens with no screenshot, and the program box is unticked.

> [!IMPORTANT]
> **Reports go to MBC Robot (contactmbcrobot@gmail.com), not to the Pybricks team.** Reports are private. For problems with Pybricks itself (Bluetooth connection, hub firmware, the editor), please report to Pybricks.

1. **Where**: the **Report to MBC** button with the MBC ROBOT logo at the top right of Pybricks Code.
2. **To show MBC your screen, click Capture screen**: the form opens with no screenshot. Click **Capture screen** in the form (the form hides itself first, so it is not in the picture). You can also paste with Ctrl+V or click **Add image**, up to 3 images. Click × to remove an image.
   - **Recommended: click the MBC icon once.** Click the **MBC icon** in the Chrome toolbar (it is in the puzzle-piece menu; click the pin to keep it on the toolbar), or press **Alt+Shift+R**. This also opens the report form (it does not take a screenshot). After that, **Capture screen** in the same tab works without asking again (after you reload or close the tab, click the icon once more).
   - If you skip this, Chrome asks once to **share this tab** when you click **Capture screen**. Click **Share** to attach the screen, or **Cancel** to attach nothing.
3. **Fill in the form**: **What went wrong?** is required (at least 5 characters: which step, what you did, what you saw). **Your email for a reply** is optional; fill it in if you want MBC to write back.
4. Click **Send**. When you see "**Sent to MBC Robot. Thank you!**" and a report ID, you are done. Quote the report ID if you contact us later.

<p><img src="/images/pybricks-blocks/report-form.webp" alt="The Report to MBC button at the top right and the report form" style="width: 100%; max-width: 460px; height: auto;"> <img src="/images/pybricks-blocks/report-sent.webp" alt="The report form showing Sent to MBC Robot and a report ID" style="width: 100%; max-width: 460px; height: auto;"></p>

**Personal Data Collection Notice** (pursuant to Article 8 of Taiwan's Personal Data Protection Act)
1. **Collector**: Shaobo Creative Robotics Company Limited.
2. **Purpose**: To resolve and respond to issues you report about this extension.
3. **Data collected**: your description; email address (optional); screenshots and programs you choose to attach; environment information (extension, Pybricks Code, Blockly and browser versions, operating system, language, window size, block count, hub type and connection status); a randomly generated report ID (used only to prevent abuse; contains no personal data). You may review this information under "Info included" in the form before sending.
4. **Retention and use**: stored in our email account, used only by us, and deleted within six months after the issue is resolved.
5. **Your rights**: you may request access, copies, correction, restriction of processing, or deletion by writing to contactmbcrobot@gmail.com with your report number.
6. **If you choose not to report**: all extension features remain available; however, we may be unable to address the issue.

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

What changed in v0.12.1 (since v0.12.0):
- Supports **Pybricks Code 3.2** (the new version released in 2026-12, now built on Blockly 13). v0.12.0 pauses itself on 3.2, so please update to v0.12.1; 3.1 still works.
- Fixed: with the 3.2 Chinese interface the extension could not find the "Input" category and paused; the MBC category icon now shows the white logo when selected.
- Blocks, dropdowns and generated code are exactly the same as v0.12.0, so old files open as before.

What changed in v0.12.0 (since v0.11.2):
- Supports the **EXP3 3-Port Expander**: a new "EXP3" set up block; the category is renamed from "MBC EXP6" to "**MBC Expander**" (category names are not saved in files, so old files are not affected).
- New "protection status" reporter block (sent by EXP3 firmware and newer EXP6 firmware).
- When the workspace has an expander set up block, the built-in "wait" block generates a keep-alive wait (`keep_alive_wait`).
- The bundled EXP6 / EXP3 library `MBC_exp6_obj_Lib.py` is updated; the bottom-right prompt offers "Update".

What changed in v0.11.2 (since v0.11.1):
- The report form **no longer attaches a screenshot by default**: it opens with no image, and a screenshot is taken only when you click **Capture screen**. The MBC toolbar icon and Alt+Shift+R also just open the form. The form now says "Nothing is sent until you press Send; your program and screenshots are attached only if you add them." **Attach my current program** is still unticked by default. Blocks, dropdown options and the saved file format are unchanged.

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

**Q2. I cannot see the MBC Expander or MBC Sensor category.**
- Make sure you opened a "Code with blocks" file, not a Python file.
- Check that the extension is turned on in `chrome://extensions`.
- Reload the Pybricks Code tab (F5).
- Check that the unzipped folder still exists in the same place.
- **Only MBC Expander is missing**: check whether the hub selected in Pybricks is EV3. EV3 does not support the EXP6 / EXP3, so EV3 projects show only MBC Sensor.

**Q3. Some blocks are missing in EV3 projects.**
That is expected. EV3 projects do not show the MBC Expander category, the UniCam camera, or the "Common: send command" section (EV3 does not support sensor commands). Ports switch to S1–S4 automatically.

**Q4. Why are the ports A–F or S1–S4?**
It follows the project's hub. With an EV3 hub block in Setup, or an EV3 connected, ports are S1–S4; otherwise they are A–F. Blocks already placed keep their ports.

**Q5. It stopped working after Pybricks Code was updated.**
This extension is **unofficial**, so a Pybricks update can break it for a while (categories missing, block errors). A message then appears at the bottom right. Download the latest version from this page, or click **Report to MBC** at the top right to tell us. Until a new version is out, you can write Python instead (`from MBC_sensors import ...`, `from MBC_exp6_obj_Lib import MBC_EXP6` / `MBC_EXP3`); the [interactive tutorials](/en/learn/index.md) have full examples.

**Q6. Chrome warns "Disable developer mode extensions" at startup.**
This is Chrome's normal warning for unpacked extensions. Close it with "X". Do not click "Disable".

**Q7. My school-managed Chromebook or computer does not allow Developer mode.**
Managed devices often block it. Ask your school IT to allow this extension.

**Q8. Will this extension send my programs to MBC?**
No. This extension never sends data automatically. Information is sent to us only when you press "Send" in the "Report to MBC" form, and your program and screenshots are never sent unless you choose to attach them. See the [Notice and Privacy Statement](#notice) on this page and our [Privacy Policy](/en/privacy.md).

**Q9. Why is some text in the extension in Chinese and English?**
MBC Robot is based in Taiwan. All block names and messages are shown in both Chinese and English, so speakers of either language can use them.
