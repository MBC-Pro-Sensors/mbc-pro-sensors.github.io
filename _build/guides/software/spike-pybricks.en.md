### What you need

- **Sensor**: {{product}} ({{edition}}).
- **Hub**: SPIKE Prime or Robot Inventor.
- **Computer**: Chrome. Open [code.pybricks.com](https://code.pybricks.com) and start writing; nothing to install.
- **Hub firmware**: must be switched to **Pybricks firmware v4.1** first (the stable code.pybricks.com is v4.1.1; v4.1.0 from the MBC SPIKE Blocks website works too). Every example on this site is written for v4.1.
- **Library**: `{{lib}}`. The "First test" step has a download button.

> [!NOTE]
> The Pybricks **3.6.1** libraries and examples are **no longer updated** (the 2026 SPIKE Prime hubs cannot run 3.6.1 either). For hubs that have not been upgraded, the old files are under "Legacy (no longer updated)" on the [Downloads page](/en/downloads.md).

### Install the software

1. Open [code.pybricks.com](https://code.pybricks.com) in Chrome.
2. Switch the hub to Pybricks firmware. The easiest way is the [MBC SPIKE Blocks website](https://mbc-spike-blocks.mbcrobot.workers.dev): top menu "**SPIKE Hub → Install/Update Pybricks firmware**", about **3 minutes**.
3. To go back to the official LEGO App later, switch back to the original LEGO firmware with the SPIKE App.

### Make the software see the sensor

Pybricks needs one **library file** to know the sensor. The {{product}} uses `{{lib}}`.

{{#all}}This one file works for every MBC sensor, so you keep using it when you add another one.

1. Download [{{lib}}]({{libUrl}}).
2. In code.pybricks.com, click "**Import a file**" in the file panel on the left and choose the file you just downloaded.
3. When `{{lib}}` shows in the list on the left, you are done. You do not need to open or run this file.

> [!TIP]
> **Do not rename the file**, and keep it in the same project list as your program, or you will get an `ImportError`.

{{#all}}Does your old program use another library file name? Swap in the new version from "Old projects" on the [Downloads page](/en/downloads.md); the program needs no changes.

### Wiring

1. Plug the sensor into hub **port {{port}}** with the cable (any of A~F works).
2. Every Pybricks example on this site uses port {{port}}. To use another port, change it in the program too: write `Port.A`~`Port.F`, or the numbers `1`~`6` for A~F.
3. Latch up, push the plug in gently.

### First test

Download these two files first. Do not rename them:

<p class="dl-btns"><a class="btn-download" href="{{ex1Url}}" download>Download example 1</a> <a class="btn-download-lib" href="{{libUrl}}" download>Download the library</a></p>

1. Plug the sensor into **port {{port}}**, turn on the hub and connect it in code.pybricks.com.
2. Click "**Import a file**" in the file panel on the left and import both `{{ex1}}` and `{{lib}}`. If you already imported the library, you do not need to do it again.
3. Open `{{ex1}}` and press **▶**.
4. What you should see: {{ex1Does}} If it does this, everything is connected.

### FAQ

- **`ImportError`?** The library was not imported into the same project, or its file name was changed (for example `(1)` after downloading twice). Rename it back to `{{lib}}` and import it again.
- **The example does not run, or a command is unknown?** The hub firmware is too old: the examples on this site are written for Pybricks v4.1, so update the hub to v4.1 first. 3.6.1 is no longer updated; the old files are on the [Downloads page](/en/downloads.md).
- **What happens if the sensor cable comes out?** The program keeps running: the library returns **the last value it read** and prints one notice in the console (in Chinese and English: `MBC: Port C 讀不到感應器，先回傳上一次的值 / no sensor, using the last value`); if the sensor was never connected it returns `None`. To check in your program, call the object's `sensor_ok()`: `True` if the last read worked, `False` if not (add `await` in multitask mode). Once you plug it back in the library keeps reading; if the sensor was missing from the start and you use multitask mode, run the program again.
- **An example marked "Pybricks only" shows strange numbers?** It uses a new mode in sensor firmware from 2026-10 on; older firmware returns different numbers.
- **The official App cannot connect any more?** The hub now runs Pybricks firmware: switch back to the original LEGO firmware with the SPIKE App.
{{#all}}- **Can I skip the library?** You can still read some of the values: under "Reading values", the first code block of each item works without the library. Sending commands and reading every value needs it.
{{#all}}- **Want to do several things at once (multitasking)?** Use `async def main()` + `run_task` and put `await` in front of every call. The library detects it by itself (Pybricks 3.4 or later), so leave `multitask` out; the old way with `True`/`False` still works.
