### EV3 test results and notes

**Tested on the stock EV3 firmware and Pybricks v4 (2026-11-03)**; ev3dev / EV3 MicroPython v2 are supported.

- **With the stock `InfraredSensor` class, do not use `buttons()`**: mode 2 carries line-position data, not remote button codes, and Pybricks raises `OSError` (error 5, EIO). Use `distance()` (= line position, can be negative), or read with `LUMPDevice` / the MBC library.
- **Switching modes on the EV3 takes about 1.1 s**: read one mode only in a line-following loop.
- **The EV3 edition cannot take commands from the hub** (E0~E9 cannot be sent); use the board buttons for white-line mode and calibration.

### Calibrate first (only once)

The Pathfinder has to "learn" the black and white of your mat before its numbers are right. Calibration is stored in the sensor and survives power-off (until you change mats).

1. Plug in the sensor and turn the hub on (the sensor lights come on).
2. Hold the **calibration button for about 0.5 s**, then release it (do not keep holding it; holding it keeps restarting calibration).
3. When the **green calibration LED** (next to the button) lights up, sweep the sensor back and forth between the black line and the white floor **within 5 seconds**. All 16 sensing points must pass over **the darkest black line** and **the brightest white area**.
4. Keep the sensor **3~12 mm** above the surface while sweeping; higher reads poorly.
5. The green LED goes off = calibration done, saved in the sensor automatically.

**How do I know it worked?** On the white floor the "line width" is 0; on a normal black line it is 3~5.

<iframe src="https://www.youtube.com/embed/TKi7b20x8UY" title="Pathfinder calibration" frameborder="0" allowfullscreen loading="lazy" style="width:100%;aspect-ratio:16/9;border:none;border-radius:12px;"></iframe>

### Library and example downloads

- [📥 Download pack (examples + library)](/examples/line16/line16_pybricks_ev3.zip)
- **The beginner examples need no library**; this pack is for people who want to use one. Its two examples use [MBC_line16_EV3_Lib.py](/examples/line16/ev3/MBC_line16_EV3_Lib.py): import it into the same Pybricks project and do not rename it. Sensor on **port 1**.

![Importing the library into an EV3 Pybricks project](/images/sensors/line16/ev3-pybricks-upload-lib.webp)

### Method 1: native commands

Use Pybricks' low-level `device.mode(mode)` to get the data array directly:

| Command | Returns | Content |
| :--- | :--- | :--- |
| `device.mode(0)` | Tuple (1 byte) | Beginner mode: position `-16 ~ 16`, 0 = centre |
| `device.mode(1)` | Tuple (8 bytes) | Overview / debug mode: 16 compressed light values, two neighbouring channels combined into one two-digit number (`11 ~ 99`) |
| `device.mode(2)` | Tuple (4 bytes) | Competition mode: high-precision position `-100 ~ 100`, width `0 ~ 16`, left edge light, right edge light |

> [!NOTE]
> Pybricks has not yet updated the matching graphical and low-level commands, so native examples will follow later; for now Method 2 is recommended.

### Method 2: import the library

Initialise with `line_init_port_multitask(port, multitask)`: `port` is an EV3 port object (for example `hub.port.S1`). You can leave `multitask` out: the library detects normal or multitask mode automatically (needs Pybricks 3.4 or later; the old way with `True`/`False` still works, and the two pictures below show the old way). In a **normal** program choose `call` in front of each call; in a **multitask** program choose `await`.

![Non-multitask setup](/images/sensors/line16/ev3-pybricks-non-multitask.webp)

![Multitask setup (await)](/images/sensors/line16/ev3-pybricks-multitask.webp)

| Mode | Function | Range | Meaning |
| :--- | :--- | :--- | :--- |
| Mode 0 (basic) | `line_pos16()` | `-16 ~ +16` | Integer line position, 0 centre |
| Mode 1 (decode) | `line_ir_ch(ch)` | `1 ~ 9` | One channel's quantised light, `ch` = 1~16, 1 darkest, 9 brightest |
| Mode 2 (competition) | `line_pos100()` | `-100 ~ +100` | High-resolution interpolated position for PID / PD |
| Mode 2 (competition) | `line_width()` | `0 ~ 16` | Line width, for junctions and wide lines |
| Mode 2 (competition) | `line_edge_l()` | `0 ~ 100` | Left edge light (0 black, 100 white), to avoid losing the line |
| Mode 2 (competition) | `line_edge_r()` | `0 ~ 100` | Right edge light (0 black, 100 white), to avoid losing the line |

> [!IMPORTANT]
> Mixing functions from different modes costs a mode-switch delay. For normal use and competition, **stick to the mode 2 functions**; use mode 1 on its own only when you need every raw sensor value for your own algorithm.

Examples: [blocks (.py)](/examples/line16/ev3/line16_ev3_block_with_lib.py) · [Python (.py)](/examples/line16/ev3/line16_ev3_python_with_lib.py)

### Want to learn more advanced line following?

These coaches have plenty of competition and teaching experience: [Coach LegoLauXiao](https://www.youtube.com/@LegoLauXiao) ([demo video](https://www.youtube.com/watch?v=WgacdWLatbk)), [Coach legolaumo](https://www.youtube.com/@legolaumo) ([demo video](https://www.youtube.com/watch?v=T9bcndBNQvQ)).
