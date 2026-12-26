<!-- AI note: in this project's Markdown files, never indent raw HTML, or the Markdown parser turns it into a code block. -->
<!-- toc: h4 -->
# 🧩 Pybricks Blocks Extension (MBC Sensor blocks)

A Chrome extension that adds the MBC Expander and MBC Sensor categories to block mode in Pybricks Code (code.pybricks.com, versions 3.1 and 3.2), so you can drag blocks for the Line Follower, Laser distance sensors, Gamepad receivers, cameras, the EXP6 6-Motor Expander and the EXP3 3-Port Expander just like the built-in LEGO sensors, and sort your file list into folders. The block language follows Pybricks Code (15 languages).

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
<p style="margin-top: 0;"><b>MBC Sensor blocks for Pybricks Code v0.13.0</b> (2026-12-26): Google Chrome on Windows, macOS or Linux, for Pybricks Code 3.1 and 3.2. No account and no other software needed.</p>
<a href="/downloads/MBC_Pybricks_Blocks_v0.13.0.zip" style="display: inline-block; background: #0b7fab; color: white; text-decoration: none; padding: 10px 22px; border-radius: 30px; font-weight: bold;">⬇️ Download MBC_Pybricks_Blocks_v0.13.0.zip (518 KB)</a>
<p style="margin-bottom: 0; font-size: 0.9em;">MD5: <code>70afb598abe771944ff4a6fa33df045b</code></p>
</div>

**New in v0.13.0** (already using an older version? See [Updating from an older version](#update)):
- **The block language follows Pybricks Code**, with 15 languages. All except English and Chinese are machine translated; please [tell us](#report) if something reads wrong.
- **The EXP3 3-Port Expander is officially supported.** See [EXP3 3-Port Expander](#exp3).
- Fixed: reading blocks did not follow when a sensor was renamed, a second device of the same type could not be selected, and the EXP3 and EXP6 were mixed up when used together.

If you have a problem with the extension, click **Report to MBC** at the top right of Pybricks Code to tell us directly (a screenshot is attached only if you click **Capture screen**; see [Report a problem to MBC](#report)).

---

## What you need
- **Google Chrome** on Windows, macOS or Linux.
- Pybricks Code in block mode (a "Code with blocks" file). Works with **Pybricks Code 3.1 and 3.2** (both at code.pybricks.com; Pybricks switches to the new version automatically).
- No account and no other software.

## Install (about 3 minutes, once per computer)
1. **Download** `MBC_Pybricks_Blocks_v0.13.0.zip` with the button above.
2. **Unzip it.** On Windows, right-click the zip → *Extract All*. On macOS, double-click the zip.
   Keep the unzipped folder somewhere permanent, such as *Documents/MBC_Pybricks_Blocks*. If the folder is deleted or moved, the extension stops working.

   ![The unzipped MBC_Pybricks_Blocks folder](/images/pybricks-blocks/install1-unzip.webp)
3. **Open the extensions page**: type `chrome://extensions` in the address bar and press Enter.
4. **Turn on Developer mode** with the switch at the top right.

   ![Developer mode switch at the top right of chrome://extensions](/images/pybricks-blocks/install2-devmode-en.webp)
5. **Load the extension**: click **Load unpacked** at the top left and choose the folder from step 2. Choose the folder that **contains manifest.json**.

   ![Click Load unpacked and choose the unzipped folder](/images/pybricks-blocks/install3-load-en.webp)
6. "MBC Sensor blocks for Pybricks Code 0.13.0" now appears in the list.

   ![The MBC Sensor blocks for Pybricks Code card in the extensions list](/images/pybricks-blocks/en/install4-card.webp)
7. **Open Pybricks Code**: go to <https://code.pybricks.com> (reload the tab if it is already open) and create a "Code with blocks" file.
   Two new categories with the MBC ROBOT logo appear below Setup / Output / Input (category names follow the Pybricks Code interface language):
   - **MBC Expander**: the same blue as Output; both the EXP6 and the EXP3 are here.
   - **MBC Sensor**: the same light blue as Input.

   Which language the blocks use depends on the [Pybricks Code language setting](#language).

   ![The MBC Expander and MBC Sensor categories, with the MBC Expander blocks open (English interface; the built-in Pybricks categories are not shown)](/images/pybricks-blocks/en/drawer-mbc-exp6.webp)
8. **Back up first.** The first time you open Pybricks Code after installing or updating the extension, a box asks you to back up your Pybricks programs. If your file list is empty, the box does not appear and you can skip this step.
   - **Back up now**: all your files are saved as `pybricks-backup-<date>_<time>.zip` in Chrome's Downloads folder. When it says "Backup saved", click **Done, continue**.
   - **Later**: nothing is changed, but the MBC library is not added either. You will be asked again next time.

   ![The backup box at the bottom right](/images/pybricks-blocks/en/backup-prompt.webp)
   ![Backup saved](/images/pybricks-blocks/en/backup-done.webp)

> If Pybricks Code is installed as an app (the "Pybricks Code" icon on your desktop), the extension works there too. The app window uses the same Chrome and loads the extension automatically.

<h2 id="language">Block language</h2>

From v0.13.0 the blocks, category names and message boxes follow the **Pybricks Code interface language**. They are no longer shown in Chinese and English side by side. 15 languages are supported:

English, Traditional Chinese, Simplified Chinese, German, Dutch, Italian, Spanish, Portuguese, French, Czech, Polish, Serbian, Ukrainian, Japanese and Korean.

- **To change the language**, click the gear at the top left of Pybricks Code and pick a language under "Language and appearance". The MBC blocks change with it.

  ![Click the gear in Pybricks Code, then the language under Language and appearance](/images/pybricks-blocks/en/language-setting.webp)

- **Traditional Chinese**: Pybricks Code only offers Simplified Chinese. If your browser language is Traditional Chinese, the MBC blocks use Traditional Chinese automatically.
- **All except English and Chinese are machine translated.** If a translation is wrong or unclear, please use [Report to MBC](#report).
- **Your files are not affected.** Only the displayed text changes; saved programs and the generated Python stay the same, so one file opens on computers set to different languages.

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

   All other blocks are shared by the EXP6 and the EXP3 (pick the variable name you created): connection status, expander board voltage, motor readings, **protection status** (protections currently active, such as current limiting or overcurrent on a port; `[]` = OK), plus motor power, run, run for degrees, run to angle, stop and two-motor drive.
2. **MBC sensors on expander ports.** Example: "line8 = exp6 port 1, Line Follower 8". This section only has set up blocks. **To read values, use the same blocks in the MBC Sensor category** and pick the variable name created here.
3. **LEGO sensors on expander ports.** Color Sensor (color code, reflection, red / green / blue, hue, saturation, value), Distance Sensor (distance in mm) and Force Sensor (0–100). Just plug them in and read; no setup is needed.

> [!WARNING]
> **In a program without tasks, keep the link alive.** The EXP6 / EXP3 stops its motors if it receives no data for about 0.5 seconds. If your program has only one program block, use the MBC Expander block "wait … ms (keep connected)". From v0.12.0, when the workspace has an expander set up block, the built-in "wait" block also becomes a keep-alive wait automatically. With Tasks (multitasking), the library keeps the link alive in the background, so either wait block works.

<h3 id="exp3">EXP3 3-Port Expander</h3>

The EXP3 is officially supported, in block mode and in Python.

- **Hubs**: SPIKE Prime and 51515.
- **Expander ports**: 1–3, for LEGO motors, LEGO sensors and MBC sensors.
- **Motor power**: comes from the hub port the EXP3 is plugged into; no separate battery is needed.
- **Getting started**: put the "EXP3" set up block under Setup and pick the hub port. All other blocks are shared with the EXP6; pick the variable name you created.

<h4 id="exp3-press-y">First run: press Y to continue</h4>

Pybricks asks once about any non-LEGO device that is powered by the hub. This is a standard Pybricks question for every brand, and the EXP3 is no exception.

1. The first time you run your program, a message starting with "Custom electronics" appears in the **Terminal** in Pybricks Code.
2. Press **Y** on your keyboard and the program continues.
3. The hub remembers your answer, so you do not need to press it next time. After a hub firmware update it may ask once more; just press Y again.

If you press N by mistake, the program stops. Run it again and press Y.

<h2 id="block-reference">Block reference</h2>

Every block picture below was exported straight from Pybricks Code (extension v0.13.0, English), so it looks exactly like the block in the drawer. The Chinese version of this page shows the blocks in Traditional Chinese. For each product, start with the full example; open "All blocks" to look up a single block.

<h3 id="ref-drawers">Find the categories</h3>

In the category list on the left, below Input, look for **MBC Sensor** (line, laser, gamepad and camera sensors) and **MBC Expander** (EXP6 6-motor and EXP3 3-port expanders). Click one to open its drawer of blocks. The pictures below show only the two MBC categories; in Pybricks Code the built-in categories are in the same list.

<div class="mbc-scroll mbc-shot"><a class="mbc-zoom" href="/images/pybricks-blocks/en/drawer-mbc-sensor.webp" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/drawer-mbc-sensor.webp" width="1520" height="1120" alt="MBC Sensor selected in the category list, with its drawer open on the right" loading="lazy" decoding="async" style="--w:760px"></a></div>

<div class="mbc-scroll mbc-shot"><a class="mbc-zoom" href="/images/pybricks-blocks/en/drawer-mbc-exp6.webp" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/drawer-mbc-exp6.webp" width="1600" height="933" alt="MBC Expander selected in the category list, with its drawer open on the right" loading="lazy" decoding="async" style="--w:960px"></a></div>

- "Hubs" column: SPIKE Prime and 51515 (Robot Inventor) use the same blocks. In an EV3 project the MBC Sensor drawer only has the line, laser, gamepad and HUE12 blocks, and the ports change to S1–S4:

<div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line8_setup__ev3.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line8_setup__ev3.svg" width="410" height="63" alt="Block: line8 = MBC Line Follower 8 on S3" loading="lazy" decoding="async" style="--w:410px"></a></div>

- Setup blocks go under **set up**; value blocks (round ends) go into print, if, variables and so on; command blocks (square ends) stack under **program**.
- Use the dropdowns (▼) to change the value, channel or port. "Python" is the code the block produces in the code pane on the right.

<nav class="mbc-jump" aria-label="Block reference: jump to a product">
<p class="mbc-jump-g"><span>MBC Sensor</span><a href="#ref-line8">Line Follower 8</a><a href="#ref-line16">Line Follower 16</a><a href="#ref-laser2">Laser 2</a><a href="#ref-laser8">Laser 8</a><a href="#ref-gamepad">Gamepad PS2/PS4</a><a href="#ref-unicam">SharpShot UniCam</a><a href="#ref-hue12">SharpShot HUE12 (WRO)</a><a href="#ref-common">Common: cmd and wait_done</a></p>
<p class="mbc-jump-g"><span>MBC Expander</span><a href="#ref-exp6">The expander itself (EXP6 / EXP3)</a><a href="#ref-exp6-mbc">MBC sensors on EXP6 ports</a><a href="#ref-exp6-lego">LEGO sensors on EXP6 ports</a></p>
</nav>

<h3 id="ref-sensor">MBC Sensor blocks</h3>

<h4 id="ref-line8">Line Follower 8</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/line8.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/line8.svg" width="591" height="389" alt="Full example blocks: Line Follower 8 (same program as the Python below)" loading="lazy" decoding="async" style="--w:591px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line8_setup.svg" width="401" height="63" alt="Block: line8 = MBC Line Follower 8 on C" loading="lazy" decoding="async" style="--w:401px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>line8</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">line8 = MBC_LINE8(Port.C)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line8_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line8_value.svg" width="424" height="53" alt="Block: line8 coarse position pos8 (-8~8)" loading="lazy" decoding="async" style="--w:424px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown. Line on the left = negative, on the right = positive (looking forward from behind the robot; channel 1 is leftmost).</p><p class="blk-py"><span>Python</span><code translate="no">line8.pos8()</code></p></td><td data-label="Returns / range"><code>pos8</code>: -8 to 8<br><code>pos100</code>: -100 to 100<br><code>width</code>: how many channels are on the line (0 = no line)<br><code>junction</code>: 0 no line, 1 one line, 2+ = junction or fork<br><code>bin_raw</code>/<code>bitmap</code>: bitmap, channel 1 = bit0<br><code>junction_name</code>: none/line/junction<br><code>on_sensors</code>: which channels are on the line (list)<br><code>ir_calibration</code>: light value of every channel (list)<br><code>edge_l</code>/<code>edge_r</code>: leftmost/rightmost light value<br><code>read_all</code>: every value (dict, SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_ir">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line8_ir.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line8_ir.svg" width="441" height="53" alt="Block: line8 light value of channel 1 ir_ch" loading="lazy" decoding="async" style="--w:441px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Calibrated light value of channel ch (1 = leftmost).</p><p class="blk-dd">Dropdown: 1–8</p><p class="blk-py"><span>Python</span><code translate="no">line8.ir_ch(1)</code></p></td><td data-label="Returns / range">0–100 on SPIKE and EV3</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line8_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line8_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line8_ok.svg" width="354" height="52" alt="Block: line8 is connected sensor_ok" loading="lazy" decoding="async" style="--w:354px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">line8.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-line16">Line Follower 16</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/line16.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/line16.svg" width="611" height="389" alt="Full example blocks: Line Follower 16 (same program as the Python below)" loading="lazy" decoding="async" style="--w:611px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line16_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line16_setup.svg" width="419" height="63" alt="Block: line16 = MBC Line Follower 16 on C" loading="lazy" decoding="async" style="--w:419px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>line16</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">line16 = MBC_LINE16(Port.C)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line16_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line16_value.svg" width="461" height="53" alt="Block: line16 coarse position pos16 (-16~16)" loading="lazy" decoding="async" style="--w:461px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown. Line on the left = negative, on the right = positive (looking forward from behind the robot; channel 1 is leftmost).</p><p class="blk-py"><span>Python</span><code translate="no">line16.pos16()</code></p></td><td data-label="Returns / range"><code>pos16</code>: -16 to 16<br><code>pos100</code>: -100 to 100<br><code>width</code>: how many channels are on the line (0 = no line)<br><code>junction</code>: 0 no line, 1 one line, 2+ = junction or fork<br><code>bin_raw</code>/<code>bitmap</code>: bitmap, channel 1 = bit0<br><code>junction_name</code>: none/line/junction<br><code>on_sensors</code>: which channels are on the line (list)<br><code>ir_calibration</code>: light value of every channel (list)<br><code>edge_l</code>/<code>edge_r</code>: leftmost/rightmost light value<br><code>read_all</code>: every value (dict, SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_ir">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line16_ir.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line16_ir.svg" width="450" height="53" alt="Block: line16 light value of channel 1 ir_ch" loading="lazy" decoding="async" style="--w:450px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Calibrated light value of channel ch (1 = leftmost).</p><p class="blk-dd">Dropdown: 1–16</p><p class="blk-py"><span>Python</span><code translate="no">line16.ir_ch(1)</code></p></td><td data-label="Returns / range">SPIKE 0–15; EV3 1–9 (EV3 packs two channels per value)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_line16_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_line16_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_line16_ok.svg" width="363" height="52" alt="Block: line16 is connected sensor_ok" loading="lazy" decoding="async" style="--w:363px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">line16.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser2">Laser 2</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/laser2.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/laser2.svg" width="593" height="389" alt="Full example blocks: Laser 2 (same program as the Python below)" loading="lazy" decoding="async" style="--w:593px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser2_setup.svg" width="401" height="63" alt="Block: laser2 = MBC Laser Distance 2 on D" loading="lazy" decoding="async" style="--w:401px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>laser2</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">laser2 = MBC_LASER2(Port.D)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser2_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser2_value.svg" width="371" height="53" alt="Block: laser2 left distance left (cm)" loading="lazy" decoding="async" style="--w:371px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown.</p><p class="blk-py"><span>Python</span><code translate="no">laser2.left()</code></p></td><td data-label="Returns / range"><code>left</code>/<code>right</code>/<code>average</code>/<code>min_distance</code>: cm, 0–120 (long range 0–200)<br><code>min_side</code>: -1 left, 1 right, 0<br><code>diff</code>: left minus right (cm)<br><code>left_mm</code>/<code>right_mm</code>/<code>average_mm</code>: mm, 0–1200 (long range 0–2000)<br><code>init_status</code>/<code>fault_status</code>: [left, right] (SPIKE only)<br><code>read_all</code>: dict (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor) (SPIKE only)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_ch">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser2_ch.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser2_ch.svg" width="444" height="53" alt="Block: laser2 distance of laser 1 left ch (cm)" loading="lazy" decoding="async" style="--w:444px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Distance of laser ch (1 = left, 2 = right).</p><p class="blk-dd">Dropdown: 1 left, 2 right</p><p class="blk-py"><span>Python</span><code translate="no">laser2.ch(1)</code></p></td><td data-label="Returns / range">cm, 0–120 (long range 0–200)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_isok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser2_isok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser2_isok.svg" width="480" height="53" alt="Block: laser2 laser 1 left is working is_ok (SPIKE)" loading="lazy" decoding="async" style="--w:480px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">This laser started up and has no fault now.</p><p class="blk-dd">Dropdown: 1 left, 2 right</p><p class="blk-py"><span>Python</span><code translate="no">laser2.is_ok(1)</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser2_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser2_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser2_ok.svg" width="345" height="52" alt="Block: laser2 is connected sensor_ok" loading="lazy" decoding="async" style="--w:345px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">laser2.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-laser8">Laser 8</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/laser8.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/laser8.svg" width="623" height="389" alt="Full example blocks: Laser 8 (same program as the Python below)" loading="lazy" decoding="async" style="--w:623px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser8_setup.svg" width="417" height="63" alt="Block: laser8 = MBC Laser Distance 8 on D" loading="lazy" decoding="async" style="--w:417px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>laser8</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">laser8 = MBC_LASER8(Port.D)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser8_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser8_value.svg" width="473" height="53" alt="Block: laser8 all 8 distances distances (list, cm)" loading="lazy" decoding="async" style="--w:473px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown. Direction: 0 = straight ahead, negative = CH1 side, positive = CH8 side.</p><p class="blk-py"><span>Python</span><code translate="no">laser8.distances()</code></p></td><td data-label="Returns / range"><code>distances</code>: all 8 distances (list, cm)<br><code>min_direction</code>/<code>nearest_dir</code>: -8 to 8<br><code>max_direction</code>: -7 to 7<br><code>min_distance</code>/<code>max_distance</code>: cm<br><code>nearest_mm</code>/<code>front_mm</code>: mm<br><code>init_status</code>/<code>fault_status</code>: 8 True/False values (SPIKE only)<br><code>read_all</code>: dict (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor) (SPIKE only)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_ch">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser8_ch.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser8_ch.svg" width="442" height="53" alt="Block: laser8 distance of sensor 1 ch (cm)" loading="lazy" decoding="async" style="--w:442px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Distance of sensor ch (1–8).</p><p class="blk-dd">Dropdown: 1–8</p><p class="blk-py"><span>Python</span><code translate="no">laser8.ch(1)</code></p></td><td data-label="Returns / range">cm</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_isok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser8_isok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser8_isok.svg" width="478" height="53" alt="Block: laser8 sensor 1 is working is_ok (SPIKE)" loading="lazy" decoding="async" style="--w:478px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Sensor ch started up and has no fault now.</p><p class="blk-dd">Dropdown: 1–8</p><p class="blk-py"><span>Python</span><code translate="no">laser8.is_ok(1)</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
</tbody>
<tbody class="blk" id="mbc_laser8_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_laser8_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_laser8_ok.svg" width="361" height="52" alt="Block: laser8 is connected sensor_ok" loading="lazy" decoding="async" style="--w:361px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">laser8.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-gamepad">Gamepad PS2/PS4</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/gamepad.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/gamepad.svg" width="743" height="433" alt="Full example blocks: Gamepad PS2/PS4 (same program as the Python below)" loading="lazy" decoding="async" style="--w:743px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_setup.svg" width="428" height="63" alt="Block: pad = MBC Gamepad PS2 / PS4 on B" loading="lazy" decoding="async" style="--w:428px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>pad</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project. Works for both the PS2 and PS4 receiver.</p><p class="blk-py"><span>Python</span><code translate="no">pad = MBC_GAMEPAD(Port.B)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_update">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_update.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_update.svg" width="412" height="62" alt="Block: pad read the gamepad once update()" loading="lazy" decoding="async" style="--w:412px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads the latest buttons and sticks from the receiver. Put it once at the start of every loop; the button and stick blocks after it use this snapshot.</p><p class="blk-py"><span>Python</span><code translate="no">pad.update()</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_value.svg" width="436" height="53" alt="Block: pad all buttons buttons (0~65535)" loading="lazy" decoding="async" style="--w:436px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads one value; pick it from the dropdown (put &quot;update()&quot; first).</p><p class="blk-py"><span>Python</span><code translate="no">pad.buttons()</code></p></td><td data-label="Returns / range"><code>buttons</code>: all buttons as one number 0–65535 (0 = none)<br><code>any_pressed</code>: True/False<br><code>connected</code>: whether the controller is paired with the receiver<br><code>kind</code>: 'PS2', 'PS4', or 'UNKNOWN'<br><code>battery</code>: 0–100, PS4/PS5 only, always 0 on PS2 (SPIKE only)<br><code>buttons_psx</code>: buttons in the PSX bit layout (SPIKE only)<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3 (options marked &quot;SPIKE only&quot; do not work on EV3)</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_pressed">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_pressed.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_pressed.svg" width="503" height="53" alt="Block: pad button ✕ CROSS is held down pressed" loading="lazy" decoding="async" style="--w:503px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether this button is held down.</p><p class="blk-dd">Dropdown: ✕ CROSS, ● CIRCLE, ■ SQUARE, ▲ TRIANGLE, ↑ UP, ↓ DOWN, ← LEFT, → RIGHT, L1, R1, L2, R2, L3 (left stick pressed), R3 (right stick pressed), SELECT / SHARE, START / OPTIONS</p><p class="blk-py"><span>Python</span><code translate="no">pad.pressed('CROSS')</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_stick">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_stick.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_stick.svg" width="593" height="53" alt="Block: pad position of stick LX left stick, left-right stick (1~9)" loading="lazy" decoding="async" style="--w:593px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stick position.</p><p class="blk-dd">Dropdown: LX left stick, left-right, LY left stick, up-down, RX right stick, left-right, RY right stick, up-down</p><p class="blk-py"><span>Python</span><code translate="no">pad.stick('LX')</code></p></td><td data-label="Returns / range">1–9 (5 = centre)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_stickc">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_stickc.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_stickc.svg" width="672" height="53" alt="Block: pad position of stick LX left stick, left-right stick_centered (-4~4)" loading="lazy" decoding="async" style="--w:672px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stick position minus 5, so the centre is 0.</p><p class="blk-dd">Dropdown: LX left stick, left-right, LY left stick, up-down, RX right stick, left-right, RY right stick, up-down</p><p class="blk-py"><span>Python</span><code translate="no">pad.stick_centered('LX')</code></p></td><td data-label="Returns / range">-4 to 4 (0 = centre)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_pressedpsx">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_pressedpsx.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_pressedpsx.svg" width="633" height="53" alt="Block: pad button ✕ CROSS is held down pressed_psx (PSX, SPIKE)" loading="lazy" decoding="async" style="--w:633px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether this button is held down, using the PSX bit layout.</p><p class="blk-dd">Dropdown: ✕ CROSS, ● CIRCLE, ■ SQUARE, ▲ TRIANGLE, ↑ UP, ↓ DOWN, ← LEFT, → RIGHT, L1, R1, L2, R2, L3 (left stick pressed), R3 (right stick pressed), SELECT / SHARE, START / OPTIONS</p><p class="blk-py"><span>Python</span><code translate="no">pad.pressed_psx('CROSS')</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515 (also in the EV3 drawer, but EV3 cannot read it)</td></tr>
</tbody>
<tbody class="blk" id="mbc_gamepad_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_gamepad_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_gamepad_ok.svg" width="346" height="52" alt="Block: pad is connected sensor_ok" loading="lazy" decoding="async" style="--w:346px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">pad.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-unicam">SharpShot UniCam</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/unicam.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/unicam.svg" width="773" height="389" alt="Full example blocks: SharpShot UniCam (same program as the Python below)" loading="lazy" decoding="async" style="--w:773px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_setup.svg" width="773" height="63" alt="Block: cam = MBC SharpShot UniCam on E camera mode 13 colour tracking - standard" loading="lazy" decoding="async" style="--w:773px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the camera object on a hub port and switches the camera to the chosen mode. <code>MBC_UniCam.py</code> must be in the project. Blocks marked with other modes (in square brackets) raise ValueError when run.</p><p class="blk-dd">Dropdown: 11 colour tracking - most colours, 12 colour tracking - many colours, 13 colour tracking - standard, 14 colour tracking - fine, 21 spot colour - hue, 22 spot colour - hue + saturation, 23 spot colour - hue + saturation + value, 30 colour order, 41 line following - black line, 42 line following - white line, 43 line following - coloured line, 51 object detection - object list, 52 object detection - object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam = UniCam(Port.E, 13)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_value.svg" width="409" height="53" alt="Block: cam mode number mode_number" loading="lazy" decoding="async" style="--w:409px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Values that work in every mode. Unplugging does not stop the program; it returns the last value.</p><p class="blk-dd">Dropdown: mode number mode_number, camera is still doing the last command busy, is a UniCam is_unicam, sensor identity device_id, firmware version firmware_version</p><p class="blk-py"><span>Python</span><code translate="no">cam.mode_number()</code></p></td><td data-label="Returns / range"><code>mode_number</code>: current mode (11–52)<br><code>busy</code>/<code>is_unicam</code>: True/False<br><code>device_id</code>: (ID, hardware, firmware word); <code>firmware_version</code>: (major, minor)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_modev">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_modev.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_modev.svg" width="488" height="53" alt="Block: cam [11~14] colours in this mode max_color" loading="lazy" decoding="async" style="--w:488px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Overall values of each mode; the square brackets show where it works.</p><p class="blk-dd">Dropdown: [11~14] colours in this mode max_color, [11/12/14] colours found colors_found, [21~23] spots in this mode max_point, [30] hue codes from left to right order (list), [30] number of pieces total, [51/52] objects in this mode max_object, [51] objects in the picture object_count</p><p class="blk-py"><span>Python</span><code translate="no">cam.max_color()</code></p></td><td data-label="Returns / range"><code>max_color</code>: 14 colours in 11, 7 in 12, 4 in 13, 2 in 14<br><code>max_point</code>: 14 spots in 21, 7 in 22, 4 in 23<br><code>max_object</code>: 4 in 51, 2 in 52<br><code>object_count</code>: 0–8<br><code>order</code>: hue codes from left to right (list)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_color">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_color.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_color.svg" width="625" height="53" alt="Block: cam [11~14 colour tracking] colour 1 : position xy (X, Y)" loading="lazy" decoding="async" style="--w:625px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Colour tracking (modes 11–14): colour c = taught target c.</p><p class="blk-dd">Dropdown: 1–14; position xy (X, Y), X coordinate x, Y coordinate y, is seen found, area in % area [13/14], (width, height) size [14], grid cell cell (column, row) [11], number of pieces count</p><p class="blk-py"><span>Python</span><code translate="no">cam.xy(1)</code></p></td><td data-label="Returns / range">X 0–159, Y 0–119, (0, 0) = not seen<br><code>found</code>: True/False<br><code>area</code>: area %</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_point">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_point.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_point.svg" width="552" height="53" alt="Block: cam [21~23 spot colour] spot 1 : hue code hue" loading="lazy" decoding="async" style="--w:552px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Spot colour (modes 21–23): colour of spot i.</p><p class="blk-dd">Dropdown: 1–14; hue code hue, saturation sat [22/23], value (brightness) val [23], (hue, saturation, value) hsv, colour name color (red...)</p><p class="blk-py"><span>Python</span><code translate="no">cam.hue(1)</code></p></td><td data-label="Returns / range">Hue code 0–255: red 0, yellow 40, green 80, cyan 120, blue 160, purple 200; 241–248 white, 249–255 black<br><code>sat</code>/<code>val</code>: 0–100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_line">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_line.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_line.svg" width="574" height="53" alt="Block: cam [41~43 line following] near offset near (-100~100)" loading="lazy" decoding="async" style="--w:574px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Line-following values (modes 41–43).</p><p class="blk-dd">Dropdown: near offset near (-100~100), middle offset mid, far offset far, line angle angle (-90~90), near line width in % width, line seen flags (near 1 + middle 2 + far 4), junction (0 none 1 cross 2 T 3 left 4 right 5 end), distance to junction in % junction_dist, near line (left edge, right edge) edges, far line width in % far_width, coloured marker (colour number, stripes) marker, side where the line was lost lost (0 on line 1 left 2 right), all line values line_all (14 values)</p><p class="blk-py"><span>Python</span><code translate="no">cam.near()</code></p></td><td data-label="Returns / range">Offset -100 to 100 (line on the left = negative)<br><code>angle</code>: -90 to 90<br><code>junction</code>: 0 none, 1 cross, 2 T, 3 left, 4 right, 5 dead end<br><code>lost</code>: 0 on the line, 1 left, 2 right<br><code>flags</code>: near 1 + mid 2 + far 4</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_object">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_object.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_object.svg" width="586" height="53" alt="Block: cam [51/52 object detection] object 1 : code object" loading="lazy" decoding="async" style="--w:586px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Object detection (modes 51/52): object 1 = the largest.</p><p class="blk-dd">Dropdown: 1–4; code object, is there object_found, colour number object_color (1~8), shape number object_shape (0~9), shape name shape_name (circle, triangle...), position object_xy (X, Y), (width, height) object_size [52], area in % object_area [52]</p><p class="blk-py"><span>Python</span><code translate="no">cam.object(1)</code></p></td><td data-label="Returns / range"><code>object</code>: code = colour × 10 + shape, 0 = none<br><code>object_color</code>: 1–8<br><code>object_shape</code>: 0–9<br><code>object_xy</code>: X 0–159, Y 0–119</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_setmode">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_setmode.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_setmode.svg" width="639" height="63" alt="Block: cam switch camera mode set_mode 13 colour tracking - standard" loading="lazy" decoding="async" style="--w:639px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Switches the camera mode while the program runs (saved in the camera, about 60 ms extra). Later read blocks must match the new mode.</p><p class="blk-dd">Dropdown: 11 colour tracking - most colours, 12 colour tracking - many colours, 13 colour tracking - standard, 14 colour tracking - fine, 21 spot colour - hue, 22 spot colour - hue + saturation, 23 spot colour - hue + saturation + value, 30 colour order, 41 line following - black line, 42 line following - white line, 43 line following - coloured line, 51 object detection - object list, 52 object detection - object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam.set_mode(13)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_light">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_light.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_light.svg" width="294" height="62" alt="Block: cam lamp light 50 %" loading="lazy" decoding="async" style="--w:294px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Lamp brightness (not saved; the camera menu setting returns after a restart). Camera firmware 2026-10-29 or later.</p><p class="blk-py"><span>Python</span><code translate="no">cam.light(50)</code></p></td><td data-label="Returns / range">0–100 % (0 = off)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_lightmenu">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_lightmenu.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_lightmenu.svg" width="498" height="62" alt="Block: cam lamp back to camera menu setting light(None)" loading="lazy" decoding="async" style="--w:498px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Lamp back to the camera menu setting.</p><p class="blk-py"><span>Python</span><code translate="no">cam.light(None)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_teach">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_teach.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_teach.svg" width="665" height="63" alt="Block: cam teach target 1 with the colour in the centre of the picture teach" loading="lazy" decoding="async" style="--w:665px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Teaches target 1–16 from the colour in the centre of the picture (saved in the camera; it re-teaches every time).</p><p class="blk-dd">Dropdown: 1–16</p><p class="blk-py"><span>Python</span><code translate="no">cam.teach(1)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_clear">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_clear.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_clear.svg" width="330" height="63" alt="Block: cam clear target 1 clear" loading="lazy" decoding="async" style="--w:330px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Clears target 1–16.</p><p class="blk-dd">Dropdown: 1–16</p><p class="blk-py"><span>Python</span><code translate="no">cam.clear(1)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_range">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_range.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_range.svg" width="1055" height="63" alt="Block: cam target 1 hue range 255 saturation range 255 smallest area 255 search do not change target_range" loading="lazy" decoding="async" style="--w:1055px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Adjusts the range of a target; teach the target first.</p><p class="blk-dd">Dropdown: 1–16; do not change, stay on the last blob, largest blob in every picture</p><p class="blk-py"><span>Python</span><code translate="no">cam.target_range(1, 255, 255, 255, 0)</code></p></td><td data-label="Returns / range">Hue 1–119, saturation 0–31, area 4–254; 255 = keep</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_shapetol">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_shapetol.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_shapetol.svg" width="447" height="63" alt="Block: cam shape tolerance 3 shape_tolerance" loading="lazy" decoding="async" style="--w:447px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Shape tolerance.</p><p class="blk-dd">Dropdown: 1–5</p><p class="blk-py"><span>Python</span><code translate="no">cam.shape_tolerance(3)</code></p></td><td data-label="Returns / range">1–5 (3 = factory)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_shape">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_shape.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_shape.svg" width="637" height="63" alt="Block: cam target colour 1 must have the shape any target_shape" loading="lazy" decoding="async" style="--w:637px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">For object detection: the shape to look for with target colour 1–8.</p><p class="blk-dd">Dropdown: 1–8; any, circle, ellipse, triangle, square, rectangle, pentagon, hexagon, star, trapezoid</p><p class="blk-py"><span>Python</span><code translate="no">cam.target_shape(1, 0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_camset">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_camset.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_camset.svg" width="567" height="63" alt="Block: cam camera setting item 0 value 0 camera_setting" loading="lazy" decoding="async" style="--w:567px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Camera setting: item 0–12 in the order of the camera SET menu (0 = brightness … 12 = Light Hz); the value may be negative.</p><p class="blk-dd">Dropdown: 0–12</p><p class="blk-py"><span>Python</span><code translate="no">cam.camera_setting(0, 0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_whitecal">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_whitecal.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_whitecal.svg" width="673" height="62" alt="Block: cam white calibration white_cal (cover the picture centre with white paper)" loading="lazy" decoding="async" style="--w:673px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">White calibration, about 3 s; cover the centre of the picture with white paper first.</p><p class="blk-py"><span>Python</span><code translate="no">cam.white_cal()</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_power">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_power.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_power.svg" width="410" height="63" alt="Block: cam power mode power full speed" loading="lazy" decoding="async" style="--w:410px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Power mode (not saved; full speed after a restart). Standby back to full speed takes 1–2.5 s.</p><p class="blk-dd">Dropdown: full speed, power saving 25 fps, standby, camera off</p><p class="blk-py"><span>Python</span><code translate="no">cam.power(0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_unicam_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_unicam_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_unicam_ok.svg" width="326" height="52" alt="Block: cam is connected sensor_ok" loading="lazy" decoding="async" style="--w:326px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">cam.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-hue12">SharpShot HUE12 (WRO)</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/hue12.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/hue12.svg" width="607" height="389" alt="Full example blocks: SharpShot HUE12 (WRO) (same program as the Python below)" loading="lazy" decoding="async" style="--w:607px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_hue12_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_hue12_setup.svg" width="407" height="63" alt="Block: hue12 = MBC SharpShot HUE12 on E" loading="lazy" decoding="async" style="--w:407px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the sensor object: pick the hub port (SPIKE A–F, EV3 S1–S4). Put it under Setup. The variable is <code>hue12</code> by default; you can rename it. <code>MBC_sensors.py</code> must be in the project.</p><p class="blk-py"><span>Python</span><code translate="no">hue12 = MBC_HUE12(Port.E)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_update">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_hue12_update.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_hue12_update.svg" width="447" height="62" alt="Block: hue12 read the 12 colour slots once update()" loading="lazy" decoding="async" style="--w:447px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Reads the latest data of the 12 slots (if it fails, get_slot keeps the last data).</p><p class="blk-py"><span>Python</span><code translate="no">hue12.update()</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_updated">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_hue12_updated.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_hue12_updated.svg" width="471" height="52" alt="Block: hue12 reading succeeded update() (True/False)" loading="lazy" decoding="async" style="--w:471px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Same as the block above, but returns whether it worked.</p><p class="blk-py"><span>Python</span><code translate="no">hue12.update()</code></p></td><td data-label="Returns / range">True = OK, False = failed</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_slot">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_hue12_slot.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_hue12_slot.svg" width="457" height="53" alt="Block: hue12 slot 1 colour name get_slot" loading="lazy" decoding="async" style="--w:457px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Colour of slot 1–12 (put update first).</p><p class="blk-dd">Dropdown: 1–12; colour name, hue (0~255), saturation, all (name, hue, sat)</p><p class="blk-py"><span>Python</span><code translate="no">hue12.get_slot(1)[0]</code></p></td><td data-label="Returns / range">Colour name: Red, Org, Yel, Lim, Grn, Mnt, Cyn, Azr, Blu, Prp, Mag, Pnk, Wht, Blk, NONE<br>Hue 0–239 colour, 240–245 white, 246–250 black, 255 not set<br>all = (name, hue, saturation)</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
<tbody class="blk" id="mbc_hue12_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_hue12_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_hue12_ok.svg" width="342" height="52" alt="Block: hue12 is connected sensor_ok" loading="lazy" decoding="async" style="--w:342px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the last read reached the sensor (unplugged = False).</p><p class="blk-py"><span>Python</span><code translate="no">hue12.sensor_ok()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515, EV3</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-common">Common: cmd and wait_done</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/common.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/common.svg" width="784" height="309" alt="Full example blocks: Common: cmd and wait_done (same program as the Python below)" loading="lazy" decoding="async" style="--w:784px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_common_cmd__chain.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_common_cmd__chain.svg" width="636" height="107" alt="Block: line8 send command cmd code 0xE0 parameters  run again false" loading="lazy" decoding="async" style="--w:636px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">In the drawer &quot;cmd&quot; and &quot;wait_done&quot; come joined, so you drag them out as a pair.</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd(0xE0)</code><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_cmd">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_common_cmd.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_common_cmd.svg" width="636" height="63" alt="Block: line8 send command cmd code 0xE0 parameters  run again false" loading="lazy" decoding="async" style="--w:636px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Sends a command to the sensor: code and parameters from the I2C command table (e.g. 0xE2), up to 5 comma-separated parameters. The same command with the same parameters is not repeated unless &quot;again&quot; is ticked. EV3 cannot send commands.</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd(0xE0)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_wait">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_common_wait.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_common_wait.svg" width="523" height="62" alt="Block: line8 wait until done wait_done at most 10000 ms" loading="lazy" decoding="async" style="--w:523px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Waits until the last command is done; put it right after a slow command. Each call adds about 40–60 ms, so keep it out of line-following loops.</p><p class="blk-py"><span>Python</span><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="Returns / range">Longest wait in ms (default 10000)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_waitv">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_common_waitv.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_common_waitv.svg" width="624" height="52" alt="Block: line8 wait until done wait_done at most 10000 ms (True/False)" loading="lazy" decoding="async" style="--w:624px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Same as the block above, but returns the result.</p><p class="blk-py"><span>Python</span><code translate="no">line8.wait_done(10000)</code></p></td><td data-label="Returns / range">True = done; False = failed, rejected or timed out</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_busy">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_common_busy.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_common_busy.svg" width="377" height="52" alt="Block: line8 command still running busy" loading="lazy" decoding="async" style="--w:377px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">True while the last command is still running (or not received yet).</p><p class="blk-py"><span>Python</span><code translate="no">line8.busy()</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_common_state">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_common_state.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_common_state.svg" width="656" height="52" alt="Block: line8 command state cmd_state (0 done/1 running/2 failed/3 rejected)" loading="lazy" decoding="async" style="--w:656px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">State of the last command.</p><p class="blk-py"><span>Python</span><code translate="no">line8.cmd_state()</code></p></td><td data-label="Returns / range">0 done, 1 running, 2 failed, 3 rejected; None = not received yet</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h3 id="ref-exp6-cat">MBC Expander blocks</h3>

<h4 id="ref-exp6">The expander itself (EXP6 / EXP3)</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/exp6.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/exp6.svg" width="796" height="353" alt="Full example blocks: The EXP6 itself (same program as the Python below)" loading="lazy" decoding="async" style="--w:796px"></a></div>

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
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_setup.svg" width="569" height="63" alt="Block: exp6 = MBC EXP6 6-port motor expander on hub port A" loading="lazy" decoding="async" style="--w:569px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the EXP6: pick the hub port it is plugged into (A–F). <code>MBC_exp6_obj_Lib.py</code> must be in the project; EXP6 firmware 2026-11-03 or later. For the EXP3, use the next block, the EXP3 set up block. Sync or multitask is chosen automatically (in multitask programs it keeps the link alive in the background and stops the motors when the program ends).</p><p class="blk-dd">Dropdown: A, B, C, D, E, F</p><p class="blk-py"><span>Python</span><code translate="no">exp6 = MBC_EXP6(1, False)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_exp3_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_exp3_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_exp3_setup.svg" width="518" height="63" alt="Block: exp3 = MBC EXP3 3-port expander on hub port A" loading="lazy" decoding="async" style="--w:518px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Creates the EXP3: pick the hub port it is plugged into (A–F). <code>MBC_exp6_obj_Lib.py</code> must be in the project; works with any EXP3 firmware. The EXP3 only has expander ports 1–3 and shares all the blocks below with the EXP6 (pick this variable name; the port dropdown only lists 1–3). Motor power comes from that hub port: the first time you run it, Pybricks asks once about "Custom electronics…"; <a href="#exp3-press-y">press Y to continue</a> and the hub remembers it. Sync or multitask is chosen automatically.</p><p class="blk-dd">Dropdown: A, B, C, D, E, F</p><p class="blk-py"><span>Python</span><code translate="no">exp3 = MBC_EXP3(1, False)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ok">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_ok.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_ok.svg" width="433" height="52" alt="Block: exp6 expander is connected connected" loading="lazy" decoding="async" style="--w:433px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Whether the expander board (EXP6 / EXP3) is detected.</p><p class="blk-py"><span>Python</span><code translate="no">exp6.connected</code></p></td><td data-label="Returns / range">True/False</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_value">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_value.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_value.svg" width="516" height="53" alt="Block: exp6 expander board voltage get_voltage (V)" loading="lazy" decoding="async" style="--w:516px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Voltage of the expander board.</p><p class="blk-dd">Dropdown: expander board voltage get_voltage (V)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_voltage()</code></p></td><td data-label="Returns / range">volts (V)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_read">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_read.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_read.svg" width="668" height="53" alt="Block: exp6 expander port 1 : motor angle get_motor_angle (deg)" loading="lazy" decoding="async" style="--w:668px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">LEGO motor value on expander port 1–6, or what is plugged into it.</p><p class="blk-dd">Dropdown: 1–6; motor angle get_motor_angle (deg), motor speed get_motor_speed, absolute motor angle get_motor_abs_angle (0~359), device code get_device_id (0 none 1 force 3 colour or MBC sensor 4 distance 5 motor 6 MBC sensor being read)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_motor_angle(1)</code></p></td><td data-label="Returns / range"><code>get_motor_angle</code>: degrees<br><code>get_motor_speed</code>: current speed (the library gives no unit)<br><code>get_motor_abs_angle</code>: 0–359<br><code>get_device_id</code>: 0 none, 1 force, 3 colour or MBC sensor, 4 ultrasonic, 5 motor, 6 MBC sensor being read</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_status">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_status.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_status.svg" width="670" height="53" alt="Block: exp6 protection status active protections exp_faults ([] = normal)" loading="lazy" decoding="async" style="--w:670px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Protection status of the expander (sent by EXP3 firmware and newer EXP6 firmware). <code>MBC_sensors.py</code> v1.2.1 or later must also be in the project (the extension lists it in the library prompt). "Faults": <code>[]</code> = OK, e.g. <code>[&#39;limiting&#39;, &#39;port_oc_2&#39;]</code> (current limiting, overcurrent on port 2); <code>None</code> = no status received yet, or old firmware. "OK": True only when a status has been received and no protection is active. "All status": a dict (voltage vm_mV, current i_mA, per-port overcurrent port_oc…), None if nothing received yet.</p><p class="blk-dd">Dropdown: active protections exp_faults ([] = normal), everything OK (True/False), full status exp_status (dict)</p><p class="blk-py"><span>Python</span><code translate="no">exp_faults(exp6)</code></p></td><td data-label="Returns / range">list / True, False / dict (None if nothing received yet)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_power">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_power.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_power.svg" width="600" height="63" alt="Block: exp6 expander port 1 motor power 50 motor_power" loading="lazy" decoding="async" style="--w:600px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Motor power (negative = reverse, 0 = no power).</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_power(1, 50)</code></p></td><td data-label="Returns / range">-100 to 100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_run">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_run.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_run.svg" width="625" height="63" alt="Block: exp6 expander port 1 run motor at speed 50 motor_run" loading="lazy" decoding="async" style="--w:625px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Runs the motor at this speed until you stop it.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_run(1, 50)</code></p></td><td data-label="Returns / range">Speed -100 to 100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_degrees">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_degrees.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_degrees.svg" width="921" height="63" alt="Block: exp6 expander port 1 motor at speed 50 turn 360 deg then brake motor_run_degrees" loading="lazy" decoding="async" style="--w:921px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Turns the motor by an angle; the program goes on without waiting.</p><p class="blk-dd">Dropdown: 1–6; brake, coast, hold, keep running</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_run_degrees(1, 50, 360, 2)</code></p></td><td data-label="Returns / range">Relative angle -2499 to 2499</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_target">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_target.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_target.svg" width="919" height="63" alt="Block: exp6 expander port 1 motor at speed 50 go to 0 deg then brake motor_track_target" loading="lazy" decoding="async" style="--w:919px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Goes to an absolute angle (shortest way); the program goes on without waiting.</p><p class="blk-dd">Dropdown: 1–6; brake, coast, hold, keep running</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_track_target(1, 50, 0, 2)</code></p></td><td data-label="Returns / range">Angle 0–360</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_stop">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_stop.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_stop.svg" width="610" height="63" alt="Block: exp6 expander port 1 stop motor brake motor_stop" loading="lazy" decoding="async" style="--w:610px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stops the motor on this port.</p><p class="blk-dd">Dropdown: 1–6; brake, coast, hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.motor_stop(1, 2)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_stopall">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_stopall.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_stopall.svg" width="440" height="63" alt="Block: exp6 stop all motors brake stop_all" loading="lazy" decoding="async" style="--w:440px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stops all 6 motors (angles are kept).</p><p class="blk-dd">Dropdown: brake, coast, hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.stop_all(2)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_reset">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_reset.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_reset.svg" width="601" height="63" alt="Block: exp6 expander port 1 reset motor angle to 0 reset_angle" loading="lazy" decoding="async" style="--w:601px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Zeroes the relative angle of this motor (waits until done).</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.reset_angle(1)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_inverted">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_inverted.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_inverted.svg" width="720" height="63" alt="Block: exp6 expander port 1 motor mounting normal set_motor_inverted" loading="lazy" decoding="async" style="--w:720px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Choose &quot;inverted&quot; for a motor mounted the other way; commands and readings are reversed.</p><p class="blk-dd">Dropdown: 1–6; normal, inverted</p><p class="blk-py"><span>Python</span><code translate="no">exp6.set_motor_inverted(1, False)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_drive">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_drive.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_drive.svg" width="840" height="63" alt="Block: exp6 drive left wheel port 1 right wheel port 2 speed left 50 right 50 drive" loading="lazy" decoding="async" style="--w:840px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Drives two motors together.</p><p class="blk-dd">Dropdown: 1–6; 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.drive(1, 2, 50, 50)</code></p></td><td data-label="Returns / range">Speed -100 to 100</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_drivestop">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_drivestop.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_drivestop.svg" width="793" height="63" alt="Block: exp6 stop driving left wheel port 1 right wheel port 2 brake drive_stop" loading="lazy" decoding="async" style="--w:793px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Stops both drive motors.</p><p class="blk-dd">Dropdown: 1–6; 1–6; brake, coast, hold</p><p class="blk-py"><span>Python</span><code translate="no">exp6.drive_stop(1, 2, 2)</code></p></td><td data-label="Returns / range">— (command block)</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_wait">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_wait.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_wait.svg" width="558" height="62" alt="Block: exp6 wait 1000 ms (keep connected) keep_alive_wait" loading="lazy" decoding="async" style="--w:558px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Waits while keeping the expander link alive. The EXP6 / EXP3 stops the motors after about 0.5 s without data, so use this in a single-program script. From v0.12.0, when the workspace has an expander set up block, the built-in "wait" block generates this keep-alive wait automatically.</p><p class="blk-py"><span>Python</span><code translate="no">exp6.keep_alive_wait(1000)</code></p></td><td data-label="Returns / range">ms</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-mbc">MBC sensors on EXP6 ports</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/exp6mbc.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/exp6mbc.svg" width="617" height="389" alt="Full example blocks: MBC sensors on EXP6 ports (same program as the Python below)" loading="lazy" decoding="async" style="--w:617px"></a></div>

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
    exp6.keep_alive_wait(100)
```

<details class="mbc-all"><summary>All blocks (7)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_exp6_line8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_line8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_line8_setup.svg" width="617" height="63" alt="Block: line8 = exp6 expander port 1 with Line Follower 8 line8" loading="lazy" decoding="async" style="--w:617px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Line Follower 8 on EXP6 port 1–6. Put it under the EXP6 setup block, then read it with the Line Follower blocks in MBC Sensor (choose this variable). read_all is not supported.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">line8 = exp6.line8(1)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_line16_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_line16_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_line16_setup.svg" width="644" height="63" alt="Block: line16 = exp6 expander port 2 with Line Follower 16 line16" loading="lazy" decoding="async" style="--w:644px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Line Follower 16 on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">line16 = exp6.line16(2)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_laser2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_laser2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_laser2_setup.svg" width="623" height="63" alt="Block: laser2 = exp6 expander port 3 with Laser Distance 2 laser2" loading="lazy" decoding="async" style="--w:623px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Laser 2 on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">laser2 = exp6.laser2(3)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_laser8_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_laser8_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_laser8_setup.svg" width="639" height="63" alt="Block: laser8 = exp6 expander port 4 with Laser Distance 8 laser8" loading="lazy" decoding="async" style="--w:639px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">Laser 8 on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">laser8 = exp6.laser8(4)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ps2_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_ps2_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_ps2_setup.svg" width="589" height="63" alt="Block: pad = exp6 expander port 5 with Gamepad PS2 ps2" loading="lazy" decoding="async" style="--w:589px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">PS2 gamepad receiver on an EXP6 port. Put &quot;update()&quot; at the start of every loop and read it with the Gamepad blocks.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">pad = exp6.ps2(5)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ps4_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_ps4_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_ps4_setup.svg" width="589" height="63" alt="Block: pad = exp6 expander port 6 with Gamepad PS4 ps4" loading="lazy" decoding="async" style="--w:589px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">PS4 gamepad receiver on an EXP6 port; used the same way.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">pad = exp6.ps4(6)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_unicam_setup">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_unicam_setup.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_unicam_setup.svg" width="1004" height="63" alt="Block: cam = exp6 expander port 1 with SharpShot UniCam unicam camera mode 13 colour tracking - standard" loading="lazy" decoding="async" style="--w:1004px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">UniCam on an EXP6 port; use the UniCam blocks. Multitask programs (two or more programs) do not switch the mode for you: put &quot;set_mode&quot; at the start of each program. line_all is not supported.</p><p class="blk-dd">Dropdown: 1–6; 11 colour tracking - most colours, 12 colour tracking - many colours, 13 colour tracking - standard, 14 colour tracking - fine, 21 spot colour - hue, 22 spot colour - hue + saturation, 23 spot colour - hue + saturation + value, 30 colour order, 41 line following - black line, 42 line following - white line, 43 line following - coloured line, 51 object detection - object list, 52 object detection - object detail</p><p class="blk-py"><span>Python</span><code translate="no">cam = exp6.unicam(1, 13)</code></p></td><td data-label="Returns / range">None</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
</table>

</details>

<h4 id="ref-exp6-lego">LEGO sensors on EXP6 ports</h4>

Full example (Setup + reading or command blocks in program) and the Python that Pybricks generates:

<div class="mbc-scroll mbc-ex"><a class="mbc-zoom" href="/images/pybricks-blocks/en/examples/exp6lego.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/examples/exp6lego.svg" width="1033" height="345" alt="Full example blocks: LEGO sensors on EXP6 ports (same program as the Python below)" loading="lazy" decoding="async" style="--w:1033px"></a></div>

```python
from pybricks.tools import wait

from MBC_exp6_obj_Lib import MBC_EXP6

# Set up.
exp6 = MBC_EXP6(1, False)


# The main program starts here.
while True:
    print(exp6.get_color_color(1))
    exp6.keep_alive_wait(100)
```

<details class="mbc-all"><summary>All blocks (3)</summary>

<p class="mbc-tblnote">One entry per block: the block picture on top (click to enlarge), then what it does, its dropdowns and the Python it generates, with the return value and supported hubs beside it.</p>
<table class="mbc-blockref">
<thead><tr><th scope="col">Block and what it does</th><th scope="col">Returns / range</th><th scope="col">Hubs</th></tr></thead>
<tbody class="blk" id="mbc_exp6_lcolor">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_lcolor.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_lcolor.svg" width="883" height="53" alt="Block: exp6 expander port 1 LEGO Color Sensor colour code get_color_color (0~10, 15 = none)" loading="lazy" decoding="async" style="--w:883px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">LEGO Color Sensor values. 0 if the port has no colour sensor.</p><p class="blk-dd">Dropdown: 1–6; colour code get_color_color (0~10, 15 = none), reflection get_color_reflection (0~100), red get_color_red (0~100), green get_color_green (0~100), blue get_color_blue (0~100), hue get_color_hue (0~359), saturation get_color_sat (0~100), value (brightness) get_color_val (0~100)</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_color_color(1)</code></p></td><td data-label="Returns / range">Colour = LEGO colour number: 0 black (also 0 with no colour sensor), 1 magenta, 2 purple, 3 blue, 4 light blue, 5 turquoise, 6 green, 7 yellow, 8 orange, 9 red, 10 white, 15 = no colour seen; green things may read 5 or 6<br>Reflection, red, green, blue, saturation, value: 0–100<br>Hue: 0–359</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_ldist">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_ldist.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_ldist.svg" width="807" height="53" alt="Block: exp6 expander port 1 LEGO Distance Sensor distance get_ultrasonic_distance (mm)" loading="lazy" decoding="async" style="--w:807px"></a></div></td></tr>
<tr class="blk-info"><td data-label="What it does"><p class="blk-do">LEGO Distance (ultrasonic) Sensor. 0 if the port has no distance sensor.</p><p class="blk-dd">Dropdown: 1–6</p><p class="blk-py"><span>Python</span><code translate="no">exp6.get_ultrasonic_distance(1)</code></p></td><td data-label="Returns / range">mm; 2000 = nothing detected</td><td data-label="Hubs">SPIKE Prime, 51515</td></tr>
</tbody>
<tbody class="blk" id="mbc_exp6_lforce">
<tr><td colspan="3" class="blk-pic"><div class="mbc-scroll"><a class="mbc-zoom" href="/images/pybricks-blocks/en/blocks/mbc_exp6_lforce.svg" target="_blank" rel="noopener"><img src="/images/pybricks-blocks/en/blocks/mbc_exp6_lforce.svg" width="616" height="53" alt="Block: exp6 expander port 1 LEGO Force Sensor get_touch_force" loading="lazy" decoding="async" style="--w:616px"></a></div></td></tr>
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
- **You edited the file yourself**: it is kept by default (**Keep mine**). To use the extension's version instead, click **Back up and replace**. Your file is first saved as `<name>_backup_<date><time>.py`.

![The box at the bottom right lists the MBC library files you need](/images/pybricks-blocks/en/library-prompt.webp)

## Folders in the file list
With many programs, the file list on the left becomes very long. The extension adds a row of buttons above the file list so you can sort files into folders and collapse or expand them. Folders only change **how the list is shown**; file contents and file names do not change.

- **New folder**: click **New folder**, type a name and press Enter.
- **Folders inside folders**: hover over a folder title to see **+** (new subfolder), the pencil (rename) and the trash can (delete). You can nest folders, for example "Mission 1 → Task A".
- **Move a file**: **drag** it onto a folder title, or **right-click** it and pick a folder. Drag it onto "Unsorted" (or pick "Unsorted") to move it back.
- **Move a folder**: drag a folder onto another folder, or right-click it and pick a place; "Top level" moves it back to the outermost level. A folder cannot go into itself or its own subfolders (you will see a red frame).
- **Collapse / expand**: click a folder title. **Collapse all** and **Expand all** in the top row work on every folder. Collapsed folders stay collapsed after you reload the page or open Pybricks Code again.
- **Delete a folder**: its files and subfolders move up one level (files at the top level go back to "Unsorted"). **No files are deleted.**
- **Unsorted**: files that are not in any folder are listed under "Unsorted" at the bottom.

![Nested folders in the file list](/images/pybricks-blocks/en/folders.webp)

![Right-click a file to pick a folder](/images/pybricks-blocks/en/folder-menu.webp)

### Moving to another computer: export and import folders
Your folder setup is stored **in this browser on this computer**. It is **not** in the Pybricks "Back up all files" zip. To move to another computer or browser:

1. **Old computer**: click **Export** (the down arrow) in the top row. A file named `pybricks-folders-<date>_<time>.json` is downloaded.
2. **New computer**: install the extension, click **Import** (the up arrow), choose the json file, and confirm that importing replaces your present folders.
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
4. Click **Send**. When you see "**Sent to MBC Robot. Thank you!**" and a report number, you are done. Quote the report number if you contact us later.

<p><img src="/images/pybricks-blocks/en/report-form.webp" alt="The Report a problem to MBC Robot form" style="width: 100%; max-width: 460px; height: auto;"> <img src="/images/pybricks-blocks/en/report-sent.webp" alt="The report form showing Sent to MBC Robot and a report number" style="width: 100%; max-width: 460px; height: auto;"></p>

**Personal Data Collection Notice** (pursuant to Article 8 of Taiwan's Personal Data Protection Act)
1. **Collector**: Shaobo Creative Robotics Company Limited.
2. **Purpose**: To resolve and respond to issues you report about this extension.
3. **Data collected**: your description; email address (optional); screenshots and programs you choose to attach; environment information (extension, Pybricks Code, Blockly and browser versions, operating system, language, window size, block count, hub type and connection status); a randomly generated report ID (used only to prevent abuse; contains no personal data). You may review this information under "Information that is sent too" in the form before sending.
4. **Retention and use**: stored in our email account, used only by us, and deleted within six months after the issue is resolved.
5. **Your rights**: you may request access, copies, correction, restriction of processing, or deletion by writing to contactmbcrobot@gmail.com with your report number.
6. **If you choose not to report**: all extension features remain available; however, we may be unable to address the issue.

### If it cannot be sent
If you are offline or the MBC server cannot be reached, the form shows a red message and three other ways:
1. **Try again**: try again when you are back online.
2. **Download the report (zip)**: saves your description, the environment info and the images (and the program, if ticked) as `MBC_report_<date><time>.zip` in your Downloads folder.
3. **Send by email**: downloads the report zip first, then opens your email app with contactmbcrobot@gmail.com, the subject and the text filled in. **Attach the zip you just downloaded** before you send. If you have no email app set up, send the zip to contactmbcrobot@gmail.com from any mailbox.

<p><img src="/images/pybricks-blocks/en/report-fallback.webp" alt="Three other ways when sending fails: try again, download the report, send by email" style="width: 100%; max-width: 460px; height: auto;"></p>

<h2 id="update">Updating from an older version</h2>

1. Download the new zip and unzip it **over** the old folder (same location).
2. In `chrome://extensions`, click **Reload** ↻ on the MBC card.
3. Reload the Pybricks Code tab.
4. The backup box appears again (it does after every update). Follow step 8 above.
5. If a library file has a newer version, the box at the bottom right offers to **Update** it.

What changed in v0.13.0 (since v0.12.1):
- **The block language follows Pybricks Code**, with 15 languages: English, Traditional Chinese, Simplified Chinese, German, Dutch, Italian, Spanish, Portuguese, French, Czech, Polish, Serbian, Ukrainian, Japanese and Korean. All except English and Chinese are machine translated; please [report](#report) anything that reads wrong.
- **Three fixes**: reading blocks now follow when you rename a sensor; with two devices of the same type, the second one can be selected; the EXP3 and EXP6 are no longer mixed up when used together.
- **Some older files ask you to pick the device again.** Some files saved with v0.12.1 on Pybricks 3.2 did not record which device a block uses. If a block shows a warning asking you to choose again, pick the original name from its dropdown and save the file.
- **The EXP3 3-Port Expander is officially supported.** For how to use it, and the "press Y" step on the first run, see [EXP3 3-Port Expander](#exp3).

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

**Q9. Which language are the blocks in? Can I change it?**
They follow the Pybricks Code interface language (15 languages); change the language in Pybricks and the blocks change too. See [Block language](#language). Versions up to v0.12.1 showed Chinese and English side by side.

**Q10. Why do I have to press Y when I run a program with the EXP3?**
This is the standard Pybricks question for any non-LEGO device powered by the hub. Press Y to continue; the hub remembers it. See [First run: press Y to continue](#exp3-press-y).
