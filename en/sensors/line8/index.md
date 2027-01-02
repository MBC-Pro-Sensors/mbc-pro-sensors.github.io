<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: Pathfinder 8-Way Line Sensor for SPIKE, EV3 and Arduino | MBC-Pro Sensors -->
<!-- description: The Pathfinder 8-Way is a line sensor that watches the line at 8 points and gives its position as one number from −100 to +100. One-button calibration in 5 seconds. Editions for SPIKE, EV3, Arduino, mBlock, MATRIX and micro:bit. -->
# Pathfinder 8-Way Sensor (LineSensor8)

## Specifications

<!-- specs -->

| Item | Spec |
|---|---|
| Sensing points | 8, white-light grayscale. It sees light and dark, not colors |
| Sensing width | 35 mm, from point 1 to point 8 |
| Case width | 5.4 cm |
| Hub ports used | 1 |
| Mount height | 3–12 mm above the mat |
| I2C address | `0x16`, Universal I2C edition |

## Questions

### No response after plugging in

Check whether the green LED next to the socket blinks. If it does not, try these in order:

1. Check that both ends of the cable are fully plugged in
2. Try another port on the hub
3. Try another cable
4. Try another hub, to rule out a broken port

### The robot wobbles along the line

The usual reason is that the sensor has not been calibrated, or calibration did not work. Calibrate again first. If it still wobbles, check that the sensor is 3–12 mm above the mat.

### The robot follows a printed pattern instead

If calibration missed the darkest line or the whitest area, a pattern can look like the line. Calibrate again, then check that the light is even and the sensor is 3–12 mm above the mat.

### The red LED stays on

This is the single red LED, not the row of 8 small ones. When it stays on, the sensor cannot communicate with the hub. Check the cable, try another port, then another cable. If it stays on with another hub too, [contact us](/en/support.md).

### Different apps show different values

The education app (yellow hub) and the home app (teal hub) use different formats. Check which one you have, then follow the guide for that app.

### 8-Way or 16-Way

Choose the 8-Way for most mats. It is smaller and easier to mount. Choose the 16-Way for tracks with many sharp turns and intersections, because it sees a wider area.

### Can I use it in a competition

That is up to the organizer. Please ask them before you buy.

### Is my firmware new or old

The date on the board does not tell you. Plug the sensor into a SPIKE hub and read mode 8 once with [Pybricks](/en/sensors/line8/spike-pybricks.md) (the official app cannot read mode 8):

```python
from pybricks.iodevices import PUPDevice
from pybricks.parameters import Port

print(PUPDevice(Port.A).read(8))   # sensor in port A
```

- Starts with `2070, 258`: new firmware, from 2026-10-30, supports Pybricks commands
- Any other numbers: older firmware, no version number and no commands. Calibration and readings work the same

### Still stuck

Send us these three things by email or with the [repair form](/en/support.md), and we can find the cause faster:

1. A short video of the robot running, or of the LEDs on the sensor
2. A screenshot of your program or the project file
3. Your hub model and the app you use

## In the box

- 1 Pathfinder 8-Way line sensor, with the connector for the edition you choose
- 1 connection cable, 25 cm

The case is not included. Its files are a free download for your own 3D printer, see [3D-printable enclosure](#_3d-printable-enclosure).

## Editions and connectors

Each edition has its own connector and protocol, so they are not interchangeable. If the plug does not fit, it is the wrong edition. Do not force it.

| Edition | Connector | Works with |
|---|---|---|
| SPIKE | LPF2 flat socket, 6-pin | SPIKE Prime and Robot Inventor (51515), not SPIKE Essential |
| EV3 | RJ12 | EV3 |
| MakeBlock | RJ25, through the mBot socket board | mBot, mBot Ranger and other Makeblock boards, in mBlock 5 |
| MATRIX | PH2.0, 4-pin | I2C ports of the MATRIX Mini R4 |
| Universal I2C | Pin header or XH2.54 | Arduino, ESP32, Raspberry Pi and micro:bit |

## Wiring

1. Use the supplied cable or an original LEGO cable. Plug one end into the socket on the side of the sensor and the other into the hub: any port from A to F on SPIKE, sensor ports 1 to 4 on EV3
2. The plug only goes in one way, with the latch facing up. If it does not slide in, turn it around. Do not force it
3. Switch the hub on. When the green LED next to the socket keeps blinking, 1 second on and 1 second off, the sensor is connected

For Arduino, mBot, MATRIX and micro:bit, pick your host above to see the wiring.

## Calibrate in 5 seconds

Every mat has its own shade of black and white, so calibrate again whenever you change fields.

1. Hold the calibration button for 0.5 seconds, then let go. The green LED next to it lights up. Do not keep holding it, or calibration keeps restarting
2. While the LED is on (5 seconds), sweep the sensor back and forth across the black line and the white area. Every point must cross the darkest line and the whitest area
3. Keep the sensor 3–12 mm above the mat
4. When the LED goes out, the values are saved. You do not need to repeat this after a power-off

<iframe src="https://www.youtube.com/embed/TKi7b20x8UY" title="Pathfinder one-button calibration"></iframe>

## LEDs, button and white-line mode

| LED or button | What you see | What it means |
|---|---|---|
| Green LED by the socket | 1 second on, 1 second off | Power and firmware are fine |
| Green LED by the button | On for 5 seconds, then off | Calibrating while on, done when off |
| The single red LED | Stays on | No communication with the hub. Check the cable, try another port, try another cable |
| The row of 8 small red LEDs | Some are lit | Those points are on the black line |

**White-line mode**: hold the calibration button while you plug the sensor in, and it follows a white line on a black field. Without the button it follows a black line, and it goes back to black after a power-off. Position and line width switch to the white line, while the light value of each point is not inverted.

## Readings

| Reading | Range | Meaning |
|---|---|---|
| Line position | −100 to +100 | 0 is dead center, negative means the line is on the left, positive on the right |
| Line width | 0 to 8 | How many points are on the line. Use it to spot intersections, T-junctions and right angles |
| Light value of each point | 0 to 100 | 100 is white, 0 is black |
| On the line or not, for each point | 0 or 1 | 1 means on the line |

Seen from behind the robot, point 1 is on the far left and point 8 on the far right. The sensor filters out separate patches of color before it works out the line position.

For the reading method and mode numbers of each host, see the [reading reference](/en/sensors/line8/reference.md).

## 3D-printable enclosure

Want to protect the circuit board? The LEGO-compatible enclosure for the Pathfinder 8-Way is a free download: print it on your own 3D printer. Top and bottom shells together are 1 LEGO unit thick (7.8 mm).

<img src="/downloads/enclosure/line8/line8_preview.png" alt="Pathfinder 8-Way enclosure assembly preview" loading="lazy" decoding="async">

1. **Pick the edition**: choose the one with the **same socket as your controller** (SPIKE / EV3 / mBot / PH2.0). Each top shell has a different socket opening, so they are not interchangeable; EV3 and mBot share one top shell. The bottom shell is identical for all editions, so you only need one.
2. **Pick the file**: `.stl` goes into your slicer for printing; `.step` is for anyone who wants to modify the shape (opens in Fusion 360, Onshape, FreeCAD); the **drawing PDF** is for anyone who wants to redraw it, with the coordinates of every layer listed.
3. **Assemble**: put the board into the bottom shell, then press the top shell on from above. The rails at both ends (a tongue that slides into a groove) hold it shut. Then push LEGO axles through the cross holes on the board to mount it on your robot.

| Edition | Socket | Files (print / modify) | Drawing |
|---|---|---|---|
| SPIKE | LPF2 flat socket (SPIKE Prime / Robot Inventor) | [STL](/downloads/enclosure/line8/line8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/line8/line8_SPIKE_lid.step) | [PDF](/downloads/enclosure/line8/line8_SPIKE_lid_drawing.pdf) |
| EV3 / mBot | RJ12 socket (EV3) or RJ25 socket (mBot socket board) – one shared part | [STL](/downloads/enclosure/line8/line8_EV3-mBot_lid.stl) · [STEP](/downloads/enclosure/line8/line8_EV3-mBot_lid.step) | [PDF](/downloads/enclosure/line8/line8_EV3-mBot_lid_drawing.pdf) |
| PH2.0 | PH2.0 4-pin socket (MATRIX Mini R4, Arduino, I2C) | [STL](/downloads/enclosure/line8/line8_PH2_lid.stl) · [STEP](/downloads/enclosure/line8/line8_PH2_lid.step) | [PDF](/downloads/enclosure/line8/line8_PH2_lid_drawing.pdf) |
| **Bottom shell (all editions)** | Same for all editions | [STL](/downloads/enclosure/line8/line8_common_base.stl) · [STEP](/downloads/enclosure/line8/line8_common_base.step) | [PDF](/downloads/enclosure/line8/line8_common_base_drawing.pdf) |
| **Everything** | STL + STEP + drawings + notes | [ZIP](/downloads/enclosure/line8/line8_enclosure_all.zip) | |

> **Printing notes**: PLA, 0.4 mm nozzle, 0.2 mm layers, 3 walls, 20 % infill, **no supports**. The STL files are in assembly orientation: **flip the top shell in your slicer (rotate 180° about X) so its top face is on the bed**; print the bottom shell as-is, bottom face on the bed. The cross holes are calibrated from real FDM test prints (tolerance 0.00 mm). Every printer is a little different; if the fit is too tight or too loose, adjust it in the STEP file.
>
> **LEGO parts needed**: 2 × 2L axle (16 mm). The enclosure is 1 LEGO unit thick, so a 2L axle sticks out by one unit for a beam; use 3L axles to connect on both sides. The shells are held together by the end rails, not by the axles; to mount it use at least 1, ideally both (one at each end so it does not wobble).
>
> **View in 3D online**: [open the Pathfinder 8-Way enclosure in Onshape](https://cad.onshape.com/documents/63e4a63bedcc7e488a650c06) to rotate and measure it in your browser with no software to install (Onshape asks you to sign in with a free account).

Enclosure version: 2026-12-23 (both ends now close with a rail; front and back edges flush, sharp corner tips blunted; top and bottom shells cannot be mixed with the 2026-12-04 version; still in testing – please print one set as a trial fit first).

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): free to use, modify and share, including commercially, as long as you credit "MBC Robot (Shaobo Creative Robotics)".

## Shipping, payment and warranty

- **Shipping**: quoted for each order, [tell us your country](/en/where-to-buy.md)
- **Payment**: please email us, [contact page](/en/contact.md)
- **Warranty**: 6 months. If something breaks, see [support and repair](/en/support.md)
