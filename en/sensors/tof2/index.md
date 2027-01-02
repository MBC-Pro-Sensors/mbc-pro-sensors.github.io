<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: Ranger 2-Way Laser Distance Sensor for SPIKE and EV3 | MBC-Pro Sensors -->
<!-- description: The Ranger 2-Way is a laser distance sensor. Two beams measure left and right separately, up to 120 cm, so you also know which side an object left from. -->
# Ranger 2-Way Laser Ranging (TOF2)

## Specifications

<!-- specs -->

| Item | Spec |
| :--- | :--- |
| Sensing elements | 2 laser time-of-flight (ToF) ranging units (one left, one right) |
| Range | 0 to 1200 mm (a reading of 120 cm = no target on that side) |
| Fault detection | Detects init failures, bus errors and timeouts per sensor |

## Questions

### It reads 120 cm

Nothing is within range on that side. This is normal. EV3 reads 100.

### Left and right differ slightly against a flat wall

The two beams have a tiny difference in angle, which is normal. If you only need the distance, use the average. EV3 mode 0 already does this.

### One side never reports

Try another cable and another port. If it still does not report, [contact us](/en/support.md) for service.

### 2-Way or 8-Way

For simple collision avoidance, distance and left/right detection, choose the 2-Way. For sumo and for a full 180° view, choose the [8-Way](/en/sensors/tof8/).

## In the box

- 1 Ranger 2-Way laser distance sensor, with the connector for the edition you choose
- 1 connection cable, 25 cm

A case is not included.

## Editions and software

Each edition has its own connector and firmware. Order the one for your hub.

| Host | Software |
|---|---|
| SPIKE Prime and Robot Inventor (51515) | Official app, MBC blocks site and Pybricks, [5 beginner examples each, in Chinese](/sensors/tof2/spike-examples.md). Tested on Pybricks 4.1.2 (2026-11-02) |
| SPIKE Essential | Not supported |
| EV3 | EV3-G, EV3 Classroom, clev3r and Pybricks v4, all tested on a real brick (2026-11-02). ev3dev and EV3 MicroPython v2 also work, with the same mode table as the stock firmware. [Beginner examples](/en/sensors/tof2/ev3-examples.md) |
| mBot and other Makeblock boards | mBlock 5, [blocks and wiring](/en/makeblock.md) |
| MATRIX Mini R4 | Built-in color sensor blocks, [how it works](/en/matrix.md) |
| Arduino, ESP32 and micro:bit | The universal I2C edition is coming soon, address `0x29`. [Arduino examples](/en/sensors/tof2/arduino-examples.md) |

<!-- ui: ask-note tof2 -->

## Wiring and mounting

1. Plug the sensor into port A to F on SPIKE or port 1 to 4 on EV3 with a standard cable. Push the plug all the way in
2. When the indicator LED lights up after power-on, the sensor is ready
3. Mount it at the front of the robot with the lasers facing forward. Left and right are as seen from behind the sensor: J5 is left, J3 is right. Facing the sensor, they are the other way round

## Which side the object left from

The two lasers sit side by side. When an object leaves, look at which side loses it first:

- The left laser loses it first: the object left to the right
- The right laser loses it first: the object left to the left

When the target disappears, your robot knows which way to turn.

## Readings

| Platform | What you read |
| :--- | :--- |
| SPIKE (Pybricks `PUPDevice(Port.X).read(3)`) | 1st value = left distance, 2nd value = right distance (cm, 0 to 120) |
| EV3 mode 0 | Average of left and right (0 to 100: 1 unit = 1.2 cm, 100 = no target) |
| EV3 mode 1 | Left distance, right distance (0 to 100 each, same scale; EV3 blocks: Beacon channel 1 Heading = left, Proximity = right) |

## Example files

| Hub | Files |
| :--- | :--- |
| SPIKE (Pybricks 4.1) | [Download all (.zip)](/examples/tof2/tof2_pybricks_spike_v4.x.zip) · [No library (blocks)](/examples/tof2/pybricks/For%20firmware%204.x/tof2_block_native.py) · [Library example (blocks)](/examples/tof2/pybricks/For%20firmware%204.x/tof2_block_with_lib.py) · [Library MBC_sensors.py](/examples/tof2/pybricks/For%20firmware%204.x/MBC_sensors.py) |
| SPIKE (Pybricks 3.6.1, no longer updated) | Old files are under "Legacy (no longer updated)" on the [Downloads page](/en/downloads.md) |
| EV3 | [EV3 beginner examples](/en/sensors/tof2/ev3-examples.md) |
| Arduino (Universal I2C edition) | [Arduino Examples](/en/sensors/tof2/arduino-examples.md) |
| mBot etc. (MakeBlock) | [Block extension and examples](/en/makeblock.md) |

> Import the library file into the same Pybricks project without renaming it.

## Shipping, payment and warranty

- **Shipping**: quoted for each order, [tell us your country](/en/where-to-buy.md)
- **Payment**: please email us, [contact page](/en/contact.md)
- **Warranty**: 6 months. If something breaks, see [support and repair](/en/support.md)
