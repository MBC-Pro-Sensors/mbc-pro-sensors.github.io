<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# MBC EXP6 6-Port Motor Expander (for LEGO® SPIKE™)

## Specifications

<!-- specs -->

| Item | Spec |
|---|---|
| Motor power | Separated from the SPIKE hub's signal lines by an isolation chip, so motor current is never drawn from the hub |
| Motor control | PID angle control and synchronization for all 6 motors run on the expander. The hub only sends commands |
| Sensor reading | The hub reads all 6 ports at once, 32 bits per port |

## Before you buy: bring your own battery

EXP6 needs its own LiPo battery. The motors and the LEGO sensors on it all run from that battery. With only the host cable and no battery, nothing on EXP6 will work.

| Battery | Notes |
|---|---|
| 2S, 7.4 V (recommended) | 8.4 V when fully charged. The battery LEDs on the board are scaled for 2S |
| 3S | Works and gives the motors more punch. Above 9 V, EXP6 cuts power to the LEGO color and ultrasonic sensors |

The battery connector is XT30. Most RC packs use XT60, so an XT60-to-XT30 adapter cable is in the box. Do not use a wall adapter.

## Questions

### Can I use SPIKE blocks

Not in the official app, which works with Python only. If you want blocks, use the MBC blocks site with SPIKE Prime.

### The motors do not move at all

Check three things in order: the battery is connected and charged, the motor is in the port number your program uses, and the "Host" cable is in the hub port your program uses.

## In the box

- 1 EXP6 6-Port Motor Expander
- 1 connection cable, 25 cm
- 1 XT60-to-XT30 adapter cable

The battery is not included. Bring your own LiPo battery. The case is not included. Its files are a free download for your own 3D printer, see [3D-printable enclosure](#_3d-printable-enclosure).

## Supported hosts and software

| Host | Software |
|---|---|
| SPIKE Prime | Official app (Python only, no blocks), MBC blocks site and Pybricks, [beginner examples](/en/sensors/exp6/spike-examples.md) |
| Robot Inventor (51515) | Python in the Robot Inventor App only, [installation guide](/en/sensors/exp6/install-robot-inventor.md), [interactive tutorial](/en/learn/exp6/robot-inventor.html) |
| SPIKE Essential | Not supported |
| EV3 | Not supported |
| Arduino | UART is still in development and not supported yet, [details](/en/sensors/exp6/arduino-examples.md) |

## Wiring and first start

1. Plug the "Host" cable of the expander into any port from A to F on the SPIKE hub
2. Connect the LiPo battery
3. Plug motors and LEGO sensors (color, ultrasonic, force) into ports 1 to 6 on the expander, in any order
4. Run your program. With Pybricks, EXP6 connects when the program reaches `MBC_EXP6(...)`, so fast blinking before that is normal

## Stopping the motors

| Software | When the program stops or the link drops |
|---|---|
| Pybricks | After about 0.5 s without a signal from the hub, the motors coast to a stop |
| Official SPIKE App | The motors do not stop by themselves. Always end your program with `stop_all(1)` |

## Board LEDs

**Battery LEDs** (4 LEDs, top to bottom: LED1, LED2, LED3, red): the level fills **from the bottom up**; LED3, right next to the red LED, is the first bar. The levels are scaled for a **2S LiPo**. The voltage is smoothed over about 4 seconds, and moving up a bar needs an extra 0.1 V, so the LEDs do not flicker between levels.

| Battery voltage (2S) | Red | LED3 | LED2 | LED1 (top) |
| :--- | :--- | :--- | :--- | :--- |
| Below 6.9 V | Slow blink (almost empty, please charge) | Off | Off | See link status |
| 6.9 to 7.2 V | On | Off | Off | See link status |
| 7.2 to 7.5 V | Off | On | Off | See link status |
| 7.5 to 7.8 V | Off | On | On | See link status |
| 7.8 V and above | Off | On | On | On |

**LED1 also shows the link status** (link status takes priority over the battery level):

- **Fast blink** (0.1 s) = waiting for the hub handshake. With Pybricks, EXP6 only connects when the program reaches `MBC_EXP6(...)`, so **fast blinking after power-on, before any program runs, is normal**.
- **Slow blink** (0.5 s) = in Pybricks mode, no data from the hub for more than 0.5 s (the program ended or the stop button was pressed); the watchdog has already let the motors coast to a stop.
- Otherwise = the third battery bar (on at 7.8 V and above).

**Port LEDs** (6 LEDs, port k lights LED k):

| Port LED | Meaning |
| :--- | :--- |
| Off | Empty port |
| Fast blink | Handshaking with the device |
| Steady on | Connected |
| Slow blink | The motor on this port is running a move |

## 3D-printable enclosure

Want to protect the circuit board? The LEGO-compatible enclosure for the EXP6 6-Port Motor Expander is a free download: print it on your own 3D printer. Top and bottom shells together are 1.5 LEGO units thick (11.7 mm); the outline is 7 × 11 LEGO units.

<img src="/downloads/enclosure/exp6/exp6_preview.png" alt="EXP6 6-Port Motor Expander enclosure assembly preview" loading="lazy" decoding="async">

1. **Edition**: the EXP6 only comes in a SPIKE edition, so print one top shell and one bottom shell. The enclosure is designed for a 1.0 mm thick circuit board.
2. **Pick the file**: `.stl` goes into your slicer for printing; `.step` is for anyone who wants to modify the shape (opens in Fusion 360, Onshape, FreeCAD); the **drawing PDF** is for anyone who wants to redraw it, with the coordinates of every layer listed.
3. **Assemble**: put the board into the bottom shell (the top of the board is flush with the top of the bottom shell), then press the top shell on from above. The rails at both ends (a tongue that slides into a groove) hold it shut. Then push LEGO axles through the corner cross holes to mount it on your robot.

| Part | Notes | Files (print / modify) | Drawing |
|---|---|---|---|
| Top shell (SPIKE edition) | Openings for the 7 LPF2 sockets (ports 1–6 and the host port) and the XT30 power connector | [STL](/downloads/enclosure/exp6/exp6_SPIKE_lid.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_lid.step) | [PDF](/downloads/enclosure/exp6/exp6_SPIKE_lid_drawing.pdf) |
| Bottom shell (SPIKE edition) | The board sits in here | [STL](/downloads/enclosure/exp6/exp6_SPIKE_base.stl) · [STEP](/downloads/enclosure/exp6/exp6_SPIKE_base.step) | [PDF](/downloads/enclosure/exp6/exp6_SPIKE_base_drawing.pdf) |
| **Everything** | STL + STEP + drawings + notes | [ZIP](/downloads/enclosure/exp6/exp6_enclosure_all.zip) | |

> **Printing notes**: PLA, 0.4 mm nozzle, 0.2 mm layers, 3 walls, 20 % infill, **no supports**. The STL files are in assembly orientation: **flip the top shell in your slicer (rotate 180° about X) so its top face is on the bed**; print the bottom shell as-is, bottom face on the bed. The cross holes are calibrated from real FDM test prints (tolerance 0.00 mm). Every printer is a little different; if the fit is too tight or too loose, adjust it in the STEP file.
>
> **LEGO parts needed**: 8 × 3L axle (24 mm) for the 8 cross holes in the four corners. The enclosure is 1.5 LEGO units thick, so a 3L axle sticks out 12.3 mm: enough for one beam, and adding one half-height (3.9 mm) thin beam brings you back to the LEGO grid (a 2L axle sticks out only 4.3 mm, enough for just one half-height thin beam); use 4L axles to connect on both sides. The shells are held together by the end rails, not by the axles; to mount it use at least 4 (one per corner), ideally all 8.

Enclosure version: 2026-12-23 (total thickness reduced from 2 to 1.5 LEGO units; still in testing – please print one set as a trial fit first).

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): free to use, modify and share, including commercially, as long as you credit "MBC Robot (Shaobo Creative Robotics)".

## Shipping, payment and warranty

- **Shipping**: quoted for each order, [tell us your country](/en/where-to-buy.md)
- **Payment**: please email us, [contact page](/en/contact.md)
- **Warranty**: 6 months. If something breaks, see [support and repair](/en/support.md)
