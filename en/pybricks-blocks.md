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
