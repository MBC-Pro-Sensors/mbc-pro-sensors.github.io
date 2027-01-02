<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- title: IMU 9-Axis Gyro Sensor for EV3, Arduino and MATRIX | MBC-Pro Sensors -->
<!-- description: The IMU 9-Axis Gyro tells you how far the robot has turned and uses a compass to correct the accumulated error. Mount it upright, sideways or upside down. Editions for EV3, Arduino, MATRIX and more, no SPIKE edition. -->
# IMU 9-Axis Gyro Sensor

## Specifications

<!-- specs -->

| Item | Spec |
|---|---|
| Measures | Gyroscope, accelerometer and magnetometer, 3 axes each |
| Outputs | 4 headings (1° units), plus raw angular rate, acceleration and magnetic field |

## Before you buy: which heading to use

| Heading | When to use it |
|---|---|
| 3D-compensated heading (Gyro3D) | Start here. Works upright, sideways or upside down, and near strong magnetic fields |
| Compass-fused heading (GyroWithCompass) | Long runs. The magnetometer keeps correcting the gyro's accumulated error. Less reliable near motors, steel tables and speakers |
| Single-axis gyro heading | The classic single-axis method |
| Magnetometer heading | Heading computed from the magnetometer alone |

All four are relative. They read 0 at power-on or after a reset, and they are not north-referenced. If you need a north-referenced bearing, order the compass edition.

## Questions

### The robot is still, but the angle keeps creeping

The robot must be completely still at power-on and during a reset. Put it down, unplug the sensor, plug it back in and try again.

### Why do two turns read 720

The angle keeps adding up, and turning right makes it bigger. To get 0 to 359, use `((h % 360) + 360) % 360` in your program.

## In the box

- 1 IMU 9-Axis Gyro, with the connector for the edition you choose
- 1 connection cable, 25 cm

A case is not included.

## Editions and software

Each edition has its own connector and firmware, so buy the one that matches your host.

| Host | Software |
|---|---|
| EV3 | EV3-G, EV3 Classroom, Pybricks, clev3r and ev3dev, [beginner examples](/en/sensors/imu/ev3-examples.md) |
| SPIKE Prime and Robot Inventor (51515) | No SPIKE edition. The hub has its own gyro |
| SPIKE Essential | Not supported |
| Arduino, ESP32 and Raspberry Pi | Universal I2C edition, address `0x6A`. [Arduino examples](/en/sensors/imu/arduino-examples.md) |
| micro:bit | Universal I2C edition, [block examples](/en/sensors/imu/microbit-examples.md) |
| MATRIX Mini R4 | Built-in color sensor blocks, [how it works](/en/matrix.md) |
| mBot and other Makeblock boards | mBlock 5, [blocks and wiring](/en/makeblock.md) |

<!-- ui: ask-note imu -->

## Wiring and calibration

1. EV3 edition: plug it into port 1 to 4, all the way in one go. If the EV3 detects a different sensor, unplug it and plug it back in
2. Universal I2C edition: VCC to 5V, GND to GND, SDA to A4, SCL to A5 (UNO and Nano). [Wiring for other boards](/en/sensors/imu/arduino-examples.md)
3. Fix it to the robot so that it cannot wobble
4. Keep the robot completely still at power-on and during a reset

The accelerometer and the magnetometer each have a calibration button. The result is stored in the sensor and survives a power cycle.

## EV3 block mapping

The official EV3 software reads it with the standard gyro block. Each mode returns the following.

<img src="/images/sensors/imu/ev3-gyro-blocks-en.webp" alt="EV3 gyro block modes and their heading algorithms" loading="lazy" decoding="async">

| EV3 gyro block mode | Function | Notes |
| :--- | :--- | :--- |
| Angle | **Gyro3D** 3D-compensated heading | Preferred; any mounting angle |
| Rate | **GyroWithCompass** fused heading | No drift over long runs; unreliable in distorted magnetic fields |
| Angle and Rate | Single-axis gyro, magnetometer heading | Classic single-axis heading and magnetometer heading (relative, not north-referenced) |
| Reset | Reset all angles | All three headings reset together |

Other EV3 software:

- **EV3 Classroom**: same as the table. "Rate" returns the fused heading, not degrees per second
- **Pybricks**: `GyroSensor.angle()` is the single-axis gyro heading, `speed()` is the magnetometer heading and `reset_angle(0)` resets them. After `calibrate()` it takes about 3.5 s before readings come back, the same as the LEGO gyro. For angular rate, read mode 2 with `LUMPDevice`, [see example 7](/en/sensors/imu/ev3-examples.md)
- **ev3dev**: `speed()` is the fused heading

Tested on the stock EV3 firmware on 2026-11-02: detected as the LEGO gyro sensor, the reset block works, all 7 modes read correctly, and 300 mode switches plus continuous reading never dropped the connection.

## Compass edition (magnetometer only)

The same board can ship with a different firmware that returns a north-referenced bearing from 0 to 359, with no reset needed. It suits jobs where you only need to know which way the robot faces, such as maze backtracking or field orientation.

- EV3 only. The gyro block's "Angle" is the bearing and "Rate" is always 0
- Tell us "IMU heading" or "compass" when you order. You can also send the unit back later to have it changed
- Motors and steel field parts affect the magnetometer. Press its calibration button before use

## Universal I2C registers

Address `0x6A`. See the [MBC Universal I2C Protocol](/en/i2c-protocol.md) for shared rules and Arduino helpers. All axes are in the sensor body frame; headings are in 1° and read 0 at power-on or after a reset.

- **Heading direction:** seen from above, **turning right (clockwise) makes the value bigger**. It keeps adding up (two turns = 720) and does not wrap to 0 to 359; to get 0 to 359, use `((h % 360) + 360) % 360`. Past ±32767 it wraps around. All three headings are relative (not north-referenced compass angles).
- **Power-on:** keep it still for about 0.5 s; `0x32` bit0 (ready) only turns 1 after that. The heading resets to 0 automatically at power-on.

New to coding? Start with the [Arduino Examples](/en/sensors/imu/arduino-examples.md). You can copy and upload each one as it is, and every line has a comment.

| Register | Dir | Len | Content |
| :---: | :---: | :---: | :--- |
| `0x10` | W | 1 | `0x01` = reset heading (wait 30 ms after writing before reading) |
| `0x11` | R | 6 | Heading bundle (= `0x12` to `0x14`) |
| `0x12` | R | 2 | Single-axis gyro heading int16, degrees |
| `0x13` | R | 2 | 3D-compensated heading (Gyro3D) int16, degrees |
| `0x14` | R | 2 | Gyro + magnetometer fused heading int16, degrees (relative, 0 after a reset) |
| `0x20` | W | 1 | `0x01` / `0x02` start / stop accelerometer calibration; `0x03` / `0x04` start / stop magnetometer calibration |
| `0x21` | R | 18 | 9-axis bundle (= `0x22` to `0x24`) |
| `0x22` | R | 6 | Angular rate X / Y / Z int16, 0.1 °/s (right-hand rule: counterclockwise is positive when you look from the positive end of the axis, so with Z pointing up a right turn is negative, the opposite sign of the heading) |
| `0x23` | R | 6 | Acceleration X / Y / Z int16, mg |
| `0x24` | R | 6 | Magnetic field X / Y / Z int16, mG (calibrated) |
| `0x32` | R | 1 | bit0 ready, bit1 stationary, bit2 mounting axis captured, bit3 mounted too tilted, bit4 accel calibrating, bit5 mag calibrating, bit6 fusion initialized, bit7 mag auto-calibration converged |
| `0x34` | R | 1 | Magnetometer trust `0` to `255` |
| `0x35` | R | 1 | Magnetic disturbance level (unit 0.01° per update, max 255) |
| `0x36` | R | 1 | Face pointing up (0 = +X, 1 = +Y, 2 = +Z, 3 = -X, 4 = -Y, 5 = -Z) |

```cpp
// Read the three headings
uint8_t d[6];
if (iicRead(0x6A, 0x11, d, 6)) {
  int16_t gyro1D = (int16_t)(((uint16_t)d[0] << 8) | d[1]);
  int16_t gyro3D = (int16_t)(((uint16_t)d[2] << 8) | d[3]);   // recommended: grows when turning right
  int16_t fused  = (int16_t)(((uint16_t)d[4] << 8) | d[5]);   // fused heading (relative, not north)
}
iicWrite(0x6A, 0x10, 0x01);                          // reset heading
delay(30);                                           // wait for the reset to take effect before reading
```

## Shipping, payment and warranty

- **Shipping**: quoted for each order, [tell us your country](/en/where-to-buy.md)
- **Payment**: please email us, [contact page](/en/contact.md)
- **Warranty**: 6 months. If something breaks, see [support and repair](/en/support.md)
