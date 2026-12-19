<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# Pathfinder 8-Way Sensor (LineSensor8)

<!-- product-hero -->

<!-- platform-grid -->

> [!NOTE]
> **📦 Editions: choose the one that matches your controller**
> Each edition's connector and protocol are optimized for its controller, so **editions are not interchangeable**:
> 1. **🧱 SPIKE Edition**: Uses LPF2 (Lego 6-pin) flat socket. Compatible ONLY with SPIKE Prime and Robot Inventor hubs (**SPIKE Essential is not supported**).
> 2. **🧱 EV3 Edition**: Uses RJ12 (Lego specific 6-pin) socket. Compatible ONLY with EV3 hubs.
> 3. **∿ Universal I2C Edition**: Uses standard pin headers/XH2.54 ports. Designed for Arduino, ESP32, Raspberry Pi, etc.
> 4. **🤖 MakeBlock Edition**: Connects to an RJ25 port through the mBot socket board. For mBot, mBot Ranger and other Makeblock boards (mBlock 5 blocks).
> *Please select the hardware version corresponding to your hub system. The physical connectors differ completely.*

---

## 🚀 Product Overview & Hardware Advantages

International competition maps like WRO often feature colorful patterns near the black line. Traditional line followers easily misjudge these, causing the robot to "follow the pattern" and lose control.
The MBC 8-Way Line Sensor is specifically optimized for this pain point. Equipped with highly advanced anti-interference algorithms, it accurately locks onto the black line and ignores all surrounding visual distractions on the most complex tracks!

* **🚀 Competition-Grade Core**: Onboard smart processing chip designed for high-frequency control, completing 8-channel noise filtering and position solving in milliseconds.
* **⚡ Zero-Latency Sampling**: Hardware-level parallel data channels. Signals from 8 paths are sampled independently and at high speed in the background without occupying hub bandwidth.
* **🛡️ WRO First Choice Layout**: Precisely arranged 8 sets of anti-interference infrared arrays (viewed from behind the robot: channels 1 to 8 from left to right), ignoring flashy patterns beside the track.

## 🌏 International Teams in Action

Two teams from ZYRIX Robotics (Malaysia) mounted the Pathfinder on LEGO® SPIKE™ Prime robots at the **WRO 2026 International Final in Puerto Rico**, programmed with Pybricks, following lines through their missions. Their coach is a consistent WRO winner in Malaysia. Thank you to the Malaysian coaches for trusting MBC!

<div class="responsive-grid-2" style="gap: 20px; margin: 20px 0;">
<div><div class="lp-video"><iframe src="https://www.youtube.com/embed/eqOu4tsxHf0" title="WRO 2026 RoboMission Junior | ZYRIX Robotics Team Aurum+" allowfullscreen></iframe></div><p style="margin:8px 0 0;font-size:0.95rem;text-align:center">🏆 WRO 2026 International Final, RoboMission Junior | Team Aurum+</p></div>
<div><div class="lp-video"><iframe src="https://www.youtube.com/embed/D29Fl1JDr8M" title="WRO 2026 RoboMission Senior | ZYRIX Robotics Team Aurum" allowfullscreen></iframe></div><p style="margin:8px 0 0;font-size:0.95rem;text-align:center">🏆 WRO 2026 International Final, RoboMission Senior | Team Aurum</p></div>
</div>

Videos: [ZYRIX Robotics](https://www.youtube.com/@zyrix.robotics) (originals: [Junior](https://youtu.be/eqOu4tsxHf0), [Senior](https://youtu.be/D29Fl1JDr8M))

## 🔌 Hardware Wiring

Just like connecting a LEGO sensor! Use a standard connection cable and plug it directly into the SPIKE or EV3 hub.

1. **Find the Port**: The port on the sensor is on the side, just like official LEGO sensors.
2. **Use the Cable**: Use the included standard cable (or original LEGO cable).
3. **Plug into Hub**: SPIKE can use any **Port A to F**. EV3 uses **Port 1 to 4**.
4. **Check Indicator**: After powering on, the green heartbeat indicator (near the socket) will start flashing.

---

## 🎯 Calibration Guide

Every surface reflects light differently. Calibration teaches the sensor "this brightness is white, and that brightness is black".

### 📺 Official One-Click Calibration Video
Watch the demonstration video below for the most intuitive guide:

<div style="max-width: 480px; aspect-ratio: 16/9; margin: 20px auto; background: #000; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,69,0,0.2); box-shadow: 0 10px 25px rgba(0,0,0,0.5);">
  <iframe src="https://www.youtube.com/embed/TKi7b20x8UY" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy" style="width: 100%; height: 100%; border: none;"></iframe>
</div>

### Calibration Steps (Super Simple!)

1. **Press Calibration Button**: Hold the calibration button on the sensor for **0.5 seconds** until the **🟢 green calibration indicator** remains steadily lit.
2. **Start Scanning**: Move the sensor back and forth across the black line and white areas of your track.
3. **Maintain Height**: Keep the sensor between **3 ~ 12 mm** above the ground.
4. **Complete**: After 5 seconds, the green calibration indicator turns off. Calibration is complete and saved automatically!

---


## 🧠 Core Data Features & Algorithms

To achieve competition-level smoothness and stability, the onboard hardware processes all 8 raw reflection signals in the background with real-time calibration, binarization, and continuity filtering, producing four core data features:

<div class="responsive-grid-2" style="gap: 20px; margin: 25px 0;">
  <div style="background: rgba(10,186,181,0.05); border: 1px solid rgba(10,186,181,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: var(--theme-color); margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">📊 Absolute Physical Light Value (0 ~ 100)</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">Reflects the truest physical reflection intensity. <strong>100 = pure white (high reflectance), 0 = pure black (no reflectance)</strong>. This value remains physically accurate and does not invert when switching between black/white line modes. Ideal for building real-time bar graph visualization dashboards.</p>
  </div>
  <div style="background: rgba(242,194,0,0.05); border: 1px solid rgba(242,194,0,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: var(--accent-color); margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">🎯 Sub-Pixel High-Resolution Smooth Position (0 ~ 200)</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">Uses high-precision geometric interpolation of adjacent sensor reflection intensities to output a <strong>super-smooth continuous position from 0 ~ 200 (100 = dead center)</strong>. Designed specifically for advanced PID control algorithms to completely eliminate micro-jitter.</p>
  </div>
  <div style="background: rgba(255,69,0,0.05); border: 1px solid rgba(255,69,0,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: #ff4500; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">📐 Feature Line Width & Binarized Map</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">Reports the number of currently triggered sensors (line width — useful for detecting intersections, T-junctions, and right angles), as well as the binarized trigger state of all 8 sensors for fine trajectory reconstruction.</p>
  </div>
  <div style="background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.3); border-radius: 8px; padding: 20px; display: flex; flex-direction: column; justify-content: space-between;">
    <h4 style="color: #00d2ff; margin-top: 0; font-size: 1.15rem; margin-bottom: 10px;">🛡️ Advanced Anti-Interference Filter</h4>
    <p style="font-size: 0.95em; margin: 0; line-height: 1.6; color: #ccc;">Designed for complex WRO maps. The system continuously filters out non-contiguous noise blocks and force-locks onto the main track black line, dramatically reducing the risk of losing the track due to surrounding pattern interference.</p>
  </div>
</div>

<style>
  @media (max-width: 768px) {
    div[style*="grid-template-columns: repeat(2, 1fr)"] {
      grid-template-columns: 1fr !important;
    }
  }
</style>

---

## 🚦 Hardware Indicator LEDs & Button

To ensure excellent visual readability across all theme backgrounds, the sensor features a high-contrast, color-coded status dashboard. **Note: The heartbeat LED and the calibration LED are two physically separate, independent indicators!**

<div style="display: flex; flex-direction: column; gap: 12px; margin: 20px 0;">
  <div style="display: flex; align-items: center; gap: 15px; background: rgba(0, 255, 100, 0.06); border: 1px solid rgba(0, 255, 100, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(0,255,100,0.5)); line-height: 1;">🟢</span>
    <div style="flex: 1;">
      <strong style="color: #00ff64; font-size: 1.05rem;">Green Heartbeat LED (near the socket)</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>Heartbeat Blinking</strong>: Flashes once per second — indicates the sensor is powered and the system is operating normally.
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(0, 255, 100, 0.06); border: 1px solid rgba(0, 255, 100, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(0,255,100,0.5)); line-height: 1;">🟢</span>
    <div style="flex: 1;">
      <strong style="color: #00ff64; font-size: 1.05rem;">Green Calibration LED (near the calibration button)</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>Calibration Steady-On</strong>: Stays lit for 5 seconds after holding the button for 0.5 sec — indicates calibration is in progress. Turns off when calibration completes successfully.
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(255, 50, 50, 0.06); border: 1px solid rgba(255, 50, 50, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(255,50,50,0.5)); line-height: 1;">🔴</span>
    <div style="flex: 1;">
      <strong style="color: #c62828; font-size: 1.05rem;">Red LED (Communication Debug Indicator)</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>Normal state</strong>: Off.<br>
        <strong>Red LED steady-on</strong>: Indicates communication failure with the hub. Check that the cable is firmly connected, or try a different hub port / replacement cable.
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(242, 194, 0, 0.06); border: 1px solid rgba(242, 194, 0, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(242,194,0,0.5)); line-height: 1;">🔘</span>
    <div style="flex: 1;">
      <strong style="color: #f2c200; font-size: 1.05rem;">One-Click Calibration Button</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        Hold for <strong>0.5 seconds</strong> then release to enter automatic sweep calibration mode (green calibration LED stays on for 5 seconds).
      </div>
    </div>
  </div>

  <div style="display: flex; align-items: center; gap: 15px; background: rgba(0, 210, 255, 0.06); border: 1px solid rgba(0, 210, 255, 0.25); border-radius: 8px; padding: 12px 15px;">
    <span style="font-size: 1.5rem; filter: drop-shadow(0 0 5px rgba(0,210,255,0.5)); line-height: 1;">💡</span>
    <div style="flex: 1;">
      <strong style="color: #00d2ff; font-size: 1.05rem;">Onboard 8-Channel Status LED Array</strong>
      <div style="color: #ddd; font-size: 0.95rem; margin-top: 4px; line-height: 1.5;">
        <strong>Real-time trigger display</strong>: LED on = that channel detects a black line (black-line tracking mode). Provides an extremely intuitive view of the black line's absolute position relative to each channel from below.
      </div>
    </div>
  </div>
</div>

---

## ⚙️ General Tips

### 🛠️ One-Click Auto Sweep Calibration

To get the best comparison gain from all 8 photoelectric sensors, this product provides a simple and efficient auto-calibration system:
*   **Trigger**: Hold the **🔘 Calibration Button for 0.5 seconds** until the **🟢 Green Calibration LED (near the calibration button)** stays steadily lit.
*   **Procedure**: Within the **5-second window** while the green LED is on, sweep the robot's front across the black line and white ground area (make sure all sensors cross both the black line and the white surface).
*   **Completion**: After 5 seconds, the **🟢 Green Calibration LED** turns off — calibration is complete, and the data is automatically saved to non-volatile memory asynchronously.

### 🎨 Switch Between Black Line and White Line Tracking
While the sensor is powered on, **hold the calibration button and then release** to toggle the tracking mode:
Default is **Black Line Mode** (tracking dark lines). After switching, it becomes **White Line Mode** (tracking light lines).

> **💡 Position and Width Follow the White Line Automatically**: In white-line mode, the line position (including the high-precision position) and line width **automatically track the white line**, so your program logic (e.g., a PID line-following algorithm) works without changes. **Individual channel light values are NOT inverted** (white is still 100, black is still 0) — if your program checks single-channel values directly, flip the threshold yourself.
> This setting persists until the next power cycle. After a power cycle, the sensor resets to the default black-line tracking mode.

---

## 📥 3D-Printable Enclosure Downloads

Want to protect the circuit board? The LEGO-compatible enclosure for the Pathfinder 8-Way is a free download: print it on your own 3D printer. Top and bottom shells together are 1 LEGO unit thick (7.8 mm).

<img src="/downloads/enclosure/line8/line8_preview.png" alt="Pathfinder 8-Way enclosure assembly preview" loading="lazy" decoding="async">

1. **Pick the edition**: choose the one with the **same socket as your controller** (SPIKE / EV3 / mBot / PH2.0). Each top shell has a different socket opening, so they are not interchangeable; EV3 and mBot share one top shell. The bottom shell is identical for all editions, so you only need one.
2. **Pick the file**: `.stl` goes into your slicer for printing; `.step` is for anyone who wants to modify the shape (opens in Fusion 360, Onshape, FreeCAD); the **drawing PDF** is for anyone who wants to redraw it, with the coordinates of every layer listed.
3. **Assemble**: put the board into the bottom shell, then press the top shell on from above. Both ends snap shut like a tin-box lid. Then push LEGO axles through the cross holes on the board to mount it on your robot.

| Edition | Socket | Files (print / modify) | Drawing |
|---|---|---|---|
| SPIKE | LPF2 flat socket (SPIKE Prime / Robot Inventor) | [STL](/downloads/enclosure/line8/line8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line8/line8_SPIKE_lid.step) | [PDF](/downloads/enclosure/line8/line8_SPIKE_lid_drawing.pdf) |
| EV3 / mBot | RJ12 socket (EV3) or RJ25 socket (mBot socket board) – one shared part | [STL](/downloads/enclosure/line8/line8_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line8/line8_EV3-mBot_lid.step) | [PDF](/downloads/enclosure/line8/line8_EV3-mBot_lid_drawing.pdf) |
| PH2.0 | PH2.0 4-pin socket (MATRIX Mini R4, Arduino, I2C) | [STL](/downloads/enclosure/line8/line8_PH2_lid.stl) · [STEP](/downloads/enclosure/line8/line8_PH2_lid.step) | [PDF](/downloads/enclosure/line8/line8_PH2_lid_drawing.pdf) |
| **Bottom shell (all editions)** | Same for all editions | [STL](/downloads/enclosure/line8/line8_common_base.stl) · [STEP](/downloads/enclosure/line8/line8_common_base.step) | [PDF](/downloads/enclosure/line8/line8_common_base_drawing.pdf) |
| **Everything** | STL + STEP + drawings + notes | [ZIP](/downloads/enclosure/line8/line8_enclosure_all.zip) | |

> 💡 **Printing notes**: PLA, 0.4 mm nozzle, 0.2 mm layers, 3 walls, 20 % infill, **no supports**. The STL files are in assembly orientation: **flip the top shell in your slicer (rotate 180° about X) so its top face is on the bed**; print the bottom shell as-is, bottom face on the bed. The cross holes are calibrated from real FDM test prints (tolerance 0.00 mm). Every printer is a little different; if the fit is too tight or too loose, adjust it in the STEP file.
>
> 🧱 **LEGO parts needed**: 2 × 2L axle (16 mm). The enclosure is 1 LEGO unit thick, so a 2L axle sticks out by one unit for a beam; use 3L axles to connect on both sides. The shells are held together by the tin-box fit, not by the axles; to mount it use at least 1, ideally both (one at each end so it does not wobble).
>
> 🔍 **View in 3D online**: [open the Pathfinder 8-Way enclosure in Onshape](https://cad.onshape.com/documents/63e4a63bedcc7e488a650c06) to rotate and measure it in your browser with no software to install (Onshape asks you to sign in with a free account).

Enclosure version: 2026-12-04 (confirmed by a physical test print on 2026-11-24; EV3 / mBot and PH2.0 top shells got deeper solder-joint clearance on 12-04).

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): free to use, modify and share, including commercially, as long as you credit "MBC Robot (Shaobo Creative Robotics)".

---

## ❓ Frequently Asked Questions (FAQ)

- **❓ Sensor plugged in but no response?**
  → First check whether the **🟢 Green Heartbeat LED (near the socket)** is blinking. If there is no blinking at all, follow these steps in order:
  1. Check that both ends of the connection cable are firmly plugged in.
  2. Try a different port on the hub.
  3. Swap to a different cable for cross-testing.
  4. **Test the sensor on a different hub** to rule out a faulty port on your original hub.

- **❓ Robot wobbles while following the line?**
  → The most common cause: **not yet calibrated**, or calibration did not succeed. Return to the calibration steps and recalibrate.
  *If already calibrated but still wobbling, check:*
  1. Is the sensor height between **3 and 12 mm** above the ground?

- **❓ Why did the robot follow a flashy pattern on the side?**
  → The 8-Way has a very strong anti-interference filter, but it still requires a **correct calibration baseline**. Make sure calibration covered both "the darkest black line" and "the whitest white area". Check that lighting is even and that sensor height is 3 to 12 mm.

- **❓ Different apps return different values?**
  → The Education Edition (yellow hub) and Home Edition (teal hub) return data in different formats. Confirm which version you are using and refer to the corresponding platform documentation page.

- **❓ Red LED is staying on — what do I do?**
  → **🔴 Red LED steady-on** means communication with the hub has failed. Check the cable connection, try a different port, or swap the cable. If the red LED remains on after changing ports, cables, and hubs, please contact our technical support.

- **❓ How do I tell new firmware from old firmware?**
  → The date printed on the board does not tell you the firmware version. Plug the sensor into a SPIKE hub and read mode 8 once with [Pybricks](/en/sensors/line8/spike-pybricks.md) (the official app cannot read mode 8):
  ```python
  from pybricks.iodevices import PUPDevice
  from pybricks.parameters import Port

  print(PUPDevice(Port.A).read(8))   # sensor in port A
  ```
  - Starts with `2070, 258`: new firmware (flashed from 2026-10-30), supports Pybricks commands.
  - Any other numbers: older firmware from before 2026-10-30. It has no version number and does not support commands, but calibration and readings work the same as the new firmware.

---

### 🌐 Dedicated Online Support

If you've tried all the above steps and still can't resolve the issue, please contact us anytime! To help our engineers pinpoint the problem as quickly as possible, please prepare the following:
1. **📸 Video/Photo**: Record a short clip of your **robot running or the sensor indicator LED status** (so we can visually verify the signal lights and physical operation).
2. **💻 Program**: Provide a screenshot of your **block program, project file (.lms / .ev3), or source code**.
3. **💬 Contact Us**: Send the above to our technical support email, or directly message us via the official LINE support.

Our professional R&D engineers will respond immediately to assist with online diagnosis and program tuning — fully committed to powering your success in every competition!
