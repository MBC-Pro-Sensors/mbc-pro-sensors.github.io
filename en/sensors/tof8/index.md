<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: Ranger 8-Way Laser Distance Sensor, 180° in Front | MBC-Pro Sensors -->
<!-- description: The Ranger 8-Way is a laser distance sensor. 8 beams measure the 180° in front at once and tell you the direction and distance of the nearest target, up to 120 cm. -->
# Ranger 8-Way Laser Ranging (TOF8)

## Specifications

<!-- specs -->

| Item | Spec |
| :--- | :--- |
| Sensing elements | 8 laser time-of-flight (ToF) ranging units |
| Range | 0 to 1200 mm (a reading of 1200 mm / 120 cm = no target in that direction) |
| Field of view | 180° in front (90° to each side) |
| Bearing resolution | 17 bearings (0 to 16, 8 = straight ahead) |
| Startup | About 2 to 4 s to initialize all 8 sensors (the link to the hub stays alive meanwhile) |
| Fault detection | Detects init failures, bus errors and timeouts per sensor; readable by the host |

## Questions

### It reads 120 cm or 1200 mm

Nothing is within range in that direction. This is normal. EV3 reads 100.

### The two forward lasers read differently

They have a tiny difference in angle, so the values differ slightly. Use the average. EV3 mode 0 already does this.

### One sensor never reports

Read the fault bitmaps to find out which one: mode 9 on SPIKE, or `0x34` to `0x36` over I2C. Then [contact us](/en/support.md) for service.

## In the box

- 1 Ranger 8-Way laser distance sensor, with the connector for the edition you choose
- 1 connection cable, 25 cm

The case is not included. The files for the SPIKE edition are a free download for your own 3D printer, see [3D-printable enclosure](#_3d-printable-enclosure-experimental).

## Editions and software

Each edition has its own connector and firmware. Order the one for your hub, or [ask us](/en/support.md) if you are not sure.

| Host | Software |
|---|---|
| SPIKE Prime and Robot Inventor (51515) | Official app, MBC blocks site and Pybricks, [5 beginner examples each, in Chinese](/sensors/tof8/spike-examples.md) |
| SPIKE Essential | Not supported |
| EV3 | EV3-G, EV3 Classroom, Pybricks and clev3r, [beginner examples](/en/sensors/tof8/ev3-examples.md) |
| Arduino, ESP32 and Raspberry Pi | Universal I2C edition, address `0x29`. [Arduino examples](/en/sensors/tof8/arduino-examples.md) |
| micro:bit V1 and V2 | Universal I2C edition, needs an external 5 V supply |
| MATRIX Mini R4 | Built-in color sensor blocks, [how it works](/en/matrix.md) |
| mBot and other Makeblock boards | mBlock 5, [blocks and wiring](/en/makeblock.md) |

<!-- ui: ask-note tof8 -->

## Wiring

1. Plug the SPIKE edition into any port from A to F, or the EV3 edition into port 1 to 4, with a standard cable. Push the plug all the way in
2. Universal I2C edition on an Arduino UNO or Nano: VCC to 5V, GND to GND, SDA to A4, SCL to A5. [Wiring diagram and examples](/en/sensors/tof8/arduino-examples.md)
3. All 8 lasers start up within 2 to 4 seconds after power-on. When the indicator LED lights up, the sensor is ready

## Where each laser looks

| Channel | Angle | Direction |
|---|---|---|
| 1 | −90° | Left |
| 2 | −60° | Front left, 60° |
| 3 | −30° | Front left, 30° |
| 4 | 0° | Straight ahead |
| 5 | 0° | Straight ahead |
| 6 | +30° | Front right, 30° |
| 7 | +60° | Front right, 60° |
| 8 | +90° | Right |

Two lasers point straight ahead, just like on the Ranger 2-Way. Code written for the 2-Way still works. Add the other channels when you need them.

## Readings

The bearing tells you where the nearest target is:

| Edition | Straight ahead | With a target | No target within 120 cm |
|---|---|---|---|
| SPIKE | 8 | 1 to 15, smaller is further left, larger is further right | 0 or 16, on the side where the target was last seen |
| EV3 | 0 | −7 to +7, negative is left, positive is right | ±8 |
| Universal I2C | 0 | −7 to +7, negative is left, positive is right | ±8 |

0, 16 and ±8 mean there is no target ahead. They do not mean far left or far right.

### SPIKE Modes (Pybricks: `PUPDevice(Port.X).read(mode)`)

| Mode | Content |
| :---: | :--- |
| 1 | Bearing of the nearest target (1 to 15 with a target; 0 or 16 = no target) |
| 2 | Distance to the nearest target (cm, 0 to 120) |
| 3 | Bearing, nearest distance, leftmost sensor distance (3 values; the rightmost distance is not available here — use mode 9) |
| 9 | Everything: 8 distances (cm), nearest bearing & distance, farthest bearing & distance, init-OK bitmap, fault bitmap |

### EV3 Modes

| Mode | Content |
| :---: | :--- |
| 0 | Distance straight ahead (average of the two 0° sensors, 0 to 100: 1 unit = 1.2 cm, 100 = no target) |
| 1 | All 8 distances (0 to 100 each) |
| 2 | Nearest bearing (-7 to +7, ±8 = no target), nearest distance, farthest bearing, farthest distance |

## Universal I2C registers

Address `0x29`. See the [MBC Universal I2C Protocol](/en/i2c-protocol.md) for shared rules and Arduino helpers. Distances are uint16 in mm: `1200` means no target in range, `0xFFFF` means a sensor fault.

New to coding? Start with the [Arduino examples](/en/sensors/tof8/arduino-examples.md). You can copy and upload each one as it is, and every line has a comment.

| Register | Dir | Len | Content |
| :---: | :---: | :---: | :--- |
| `0x01` | R | 17 | Version bundle (model, firmware version, etc.; see the shared protocol) |
| `0x11` | R | 6 | Bearing bundle (= `0x12` to `0x15`) |
| `0x12` | R | 1 | Nearest target bearing int8: with a target, `-7` (left) to `+7` (right), `0` = ahead; `±8` = none of the 8 sensors sees a target. **Check `0x13` < 1200 first, then use the bearing** |
| `0x13` | R | 2 | Nearest distance mm |
| `0x14` | R | 1 | Farthest target bearing int8 (`0` when none of the 8 sensors sees a target) |
| `0x15` | R | 2 | Farthest distance mm |
| `0x21` | R | 16 | All 8 distances (= `0x22` to `0x29`) |
| `0x22` to `0x29` | R | 2 | Sensor 0 to 7 distance mm (sensor 0 = leftmost, 7 = rightmost) |
| `0x30` | W | 1 | `0x01` = reboot |
| `0x31` | R | 9 | Status bundle (= `0x32` to `0x37`) |
| `0x32` | R | 1 | bit0 = ready (all 8 initialized, about 2 to 4 s after power-on), bit1 = any sensor faulty. **Before it is ready, every distance reads 0**, so wait for bit0 = 1 first |
| `0x34` / `0x35` / `0x36` | R | 1 | Init-OK / bus-error / timeout bitmaps (bit i = sensor i) |

Variant `0x06` = `[8, 120]` (sensor count, max range ×10 mm); model `0x07` = `LASER8`.

```cpp
// Wait until ready first (about 2 ~ 4 s after power-on; distances are 0 before that)
uint8_t flags = 0;
while (!(iicRead(0x29, 0x32, &flags, 1) && (flags & 0x01))) delay(100);

// Read the nearest target's bearing and distance
uint8_t d[6];
if (iicRead(0x29, 0x11, d, 6)) {
  uint16_t dist = ((uint16_t)d[1] << 8) | d[2];   // mm, 1200 = no target
  if (dist < 1200) {
    int8_t dir = (int8_t)d[0];                     // -7 left ~ +7 right, 0 = ahead
  }
}
```

## Example files

| Hub | Files |
| :--- | :--- |
| SPIKE (Pybricks 4.1) | [Download all (.zip)](/examples/tof8/tof8_pybricks_spike_v4.x.zip) · [No library (blocks)](/examples/tof8/pybricks/For%20firmware%204.x/tof8_block_native.py) · [Library example (blocks)](/examples/tof8/pybricks/For%20firmware%204.x/tof8_block_with_lib.py) · [Library MBC_sensors.py](/examples/tof8/pybricks/For%20firmware%204.x/MBC_sensors.py) |
| SPIKE (Pybricks 3.6.1, no longer updated) | Old files are under "Legacy (no longer updated)" on the [Downloads page](/en/downloads.md) |
| EV3 | [EV3 beginner examples](/en/sensors/tof8/ev3-examples.md) |
| Arduino (Universal I2C edition) | [6 beginner examples (step by step)](/en/sensors/tof8/arduino-examples.md) · [All examples (.zip)](/examples/tof8/arduino-en/tof8_arduino_examples_en.zip) |
| mBot etc. (MakeBlock) | [Block extension and avoidance example](/en/makeblock.md) |

> Import the library file into the same Pybricks project without renaming it.

## 3D-printable enclosure (experimental)

> [!WARNING]
> **Experimental – still in testing.** The dimensions and the fit have been checked on the computer; physical testing is not finished yet. Please print one set as a trial fit first, and [let us know](/en/contact.md) if anything is off.

Want to protect the circuit board? The LEGO-compatible enclosure for the SPIKE edition of the Ranger 8-Way is a free download: print it on your own 3D printer. Top and bottom shells together are 1 LEGO unit thick (7.8 mm); the outline is 11 × 6 LEGO units.

<img src="/downloads/enclosure/tof8/tof8_preview.png" alt="Ranger 8-Way enclosure assembly preview" loading="lazy" decoding="async">

1. **Edition**: there is only a **SPIKE edition** enclosure so far (LPF2 flat socket); enclosures for the EV3, I2C and other editions are not designed yet. Print both the top and the bottom shell.
2. **Pick the file**: `.stl` goes into your slicer for printing; `.step` is for anyone who wants to modify the shape (opens in Fusion 360, Onshape, FreeCAD); the **drawing PDF** is for anyone who wants to redraw it, with the coordinates of every layer listed.
3. **Assemble**: put the board into the bottom shell, then press the top shell straight down. The U-shaped rail along the left, back and right edges (a tongue that slides into a groove) holds it shut. Then push LEGO axles through the cross holes on the board to mount it on your robot. The 45° chamfers on the outer edges keep the laser field of view clear – do not block them.

| Part | Notes | Files (print / modify) | Drawing |
|---|---|---|---|
| Top shell (SPIKE edition) | LPF2 socket opening, large laser window; **print flipped** | [STL](/downloads/enclosure/tof8/tof8_SPIKE_lid.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_lid.step) | [PDF](/downloads/enclosure/tof8/tof8_SPIKE_lid_drawing.pdf) |
| Bottom shell (SPIKE edition) | The board sits in here; print as-is | [STL](/downloads/enclosure/tof8/tof8_SPIKE_base.stl) · [STEP](/downloads/enclosure/tof8/tof8_SPIKE_base.step) | [PDF](/downloads/enclosure/tof8/tof8_SPIKE_base_drawing.pdf) |
| **Everything** | STL + STEP + drawings + notes | [ZIP](/downloads/enclosure/tof8/tof8_enclosure_all.zip) | |

> **Printing notes**: PLA, 0.4 mm nozzle, 0.2 mm layers, 3 walls, 20 % infill, **no supports for either shell**. The STL files are in assembly orientation: **flip the top shell in your slicer (rotate 180° about X) so its top face is on the bed** – flipped, the 45° chamfers overhang at exactly 45° and nothing inside faces down; print the bottom shell as-is, bottom face on the bed. The cross holes are calibrated from real FDM test prints (tolerance 0.00 mm). Every printer is a little different; if the fit is too tight or too loose, adjust it in the STEP file.
>
> **LEGO parts needed**: 2 × 2L axle (16 mm, e.g. #32062). The enclosure is 1 LEGO unit thick, so a 2L axle sticks out by one unit for a beam; use 3L axles (e.g. #4519) to connect on both sides. The shells are held together by the rail, not by the axles; to mount it use at least 1, ideally both.

Enclosure version: 2026-12-23 (experimental, still in testing). The community design below is based on the MBC 2026-12-05 version.

License: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): free to use, modify and share, including commercially, as long as you credit "MBC Robot (Shaobo Creative Robotics)".

### Community design: SPIKE enclosure remixed by a team from Brazil

**Author: Luan Veras, Team AstroGenius (Brazil).** Remixed from the MBC enclosure above (CC BY 4.0) and shared here with the author's permission. Thank you, Luan!

> [!NOTE]
> **This is a community design.** The author printed and tested it, and reports a good fit and all 8 channels reading correctly. **Only dimensioned drawings (PDF) are available – there are no STL / STEP files**, so you need to model it from the drawings. **MBC has not verified these versions itself.**

| Version | What changed | Drawing |
|---|---|---|
| Top shell Rev. A (`tof8_SPIKE_lid_v2`, 2026-12-15) | Larger openings in the original top shell that clear the 6 outer sensor modules and their solder joints; outline, rail and cross holes unchanged. The author reports it "fits perfectly" | [PDF](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_lid_v2_drawing.pdf) |
| Closed cover r3 (`tof8_SPIKE_cover_r3`, 2026-12-16) | A taller cover that replaces the original top shell: 23.8 mm overall (3 LEGO units), a Ø8 sight tunnel for each sensor, plus Technic pin holes and cross holes; the original bottom shell and rail are kept. The author reports all 8 channels "perfectly reading" | [PDF](/downloads/enclosure/tof8/community_luan/tof8_SPIKE_cover_r3_drawing.pdf) |

<img src="/downloads/enclosure/tof8/community_luan/tof8_SPIKE_lid_v2_photo.jpg" width="600" height="440" alt="Community design: printed Ranger 8-Way SPIKE top shell Rev. A (by Luan Veras, Team AstroGenius)" loading="lazy" decoding="async">

<img src="/downloads/enclosure/tof8/community_luan/tof8_SPIKE_cover_r3_photo.jpg" alt="Community design: printed Ranger 8-Way SPIKE closed cover r3, top pin holes and side sight tunnels (by Luan Veras, Team AstroGenius)" loading="lazy" decoding="async">

Photos: Luan Veras, Team AstroGenius (first: top shell Rev. A; second: closed cover r3, top and side).

## Shipping, payment and warranty

- **Shipping**: quoted for each order, [tell us your country](/en/where-to-buy.md)
- **Payment**: please email us, [contact page](/en/contact.md)
- **Warranty**: 6 months. If something breaks, see [support and repair](/en/support.md)
