<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# MBC Servo4 4-Port Servo Expander (for LEGO® SPIKE™) (In Development)

## Before you buy

The hardware is still being made and is not on sale yet. Pinout, examples and specifications may change before release. For early access or the release date, [contact us](/en/support.md).

- Works with SPIKE Prime only. Robot Inventor (51515) and EV3 are not supported
- The official app works in Python text mode only, with no blocks
- Pybricks needs firmware v4.0 or later. On the first run, press **Y** in the console to allow power
- Servos run from the hub battery, about 0.7 A in total for all four. Check the running current of high-torque servos first

## Software

| Hub | Software |
|---|---|
| SPIKE Prime | [Official app](/en/sensors/servo6/spike-official.md) (Python text mode), [Pybricks](/en/sensors/servo6/spike-pybricks.md) (v4.0 or later, both sync and async styles) |
| Robot Inventor (51515), EV3 | Not supported |

## Which servos you can use

| Item | Details |
|---|---|
| Quantity | Four 3-wire servos |
| Voltage | Must tolerate about 8.4 V, the hub battery when fully charged, for example high-voltage (HV) servos |
| Do not use | Servos rated 4.8 to 6 V such as the SG90, because the voltage is too high for them |
| Signal | 500 to 2500 µs, and each port can be calibrated |
| Positional servos | Use "move to angle". Speed 1 to 99 is 6 to 594 degrees per second, and 100 is immediate |
| 360° continuous servos | Use "run", −100 to 100 |

## Wiring and start-up

1. Plug the SPIKE cable of the expander into any hub port (A to F)
2. Plug the 3-pin servo connectors into CN1 to CN4 as marked (signal, VCC, GND)
3. No battery needed. Once the hub recognizes the expander it sends power, and the green LED changes from fast blinking to steady
4. Start coding with the guide for the [official app](/en/sensors/servo6/spike-official.md) or [Pybricks](/en/sensors/servo6/spike-pybricks.md)

At power-on the expander sends no pulses, so the servos do not twitch. The first angle command moves straight to the target, and later commands use the speed you set.

## Commands

The function names are the same in the official app and Pybricks.

| Function | What it does |
| :--- | :--- |
| `servo_angle(port, angle, speed=100)` | Move to 0-180° (within calibration); `speed` 1-99 = `speed×6` °/s, 100 = immediate |
| `servo_wait(port, timeout_ms=10000)` | Wait until the channel reaches the target |
| `servo_run(port, speed)` | 360° continuous servo: -100 to 100, 0 stops |
| `servo_pulse(port, pulse_us)` | Raw pulse width 500-2500 µs (calibration or special servos) |
| `servo_release(port)` / `stop_all()` | Release one channel / all channels (stop pulses) |
| `servo_calibrate(port, min_us, max_us, range_deg)` | Pulse and angle range for the channel |
| `servo_stall_config(port, current_ma, time_ms, auto_release)` | Stall threshold (default 400 mA for 300 ms, auto release; final values to be confirmed on hardware) |
| `get_current(port)` / `get_total_current()` | Channel current / total current in mA |
| `is_moving(port)` / `is_stalled(port)` / `is_active(port)` | Moving / stall flag / pulses active |
| `is_power_fault()` | Whether the eFuse has tripped |

## Protection

- **Stall protection**: each port measures its own current. If it stays above the threshold for a set time, the port counts as stalled and can release by itself to protect the servo and gears
- **Isolation**: the signal and the controller supply are isolated from the hub, so a short or spike on the servo side cannot reach it
- **Overcurrent**: when the total current is over the limit, an electronic fuse cuts power to the servos

## Specifications

<!-- specs -->

## Libraries and examples

- [Official app library and examples (.zip)](/downloads/MBC_Servo6_Official_App_Lib.zip)
- [Pybricks library and examples (.zip)](/downloads/MBC_Servo6_Pybricks_Lib.zip)

## Questions

### The servos stay stiff after the program ends

They hold their last position instead of running away. To release them, add `stop_all()` as the last line of your program.

### SPIKE has no servo motors of its own

Grippers, turntables and arms that turn to an angle and hold take less space with a servo than with a motor, and they leave the other hub ports free.
