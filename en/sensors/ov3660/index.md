<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
# Long-Range Color Sensor OV3660 (In Development)

## Progress

| Item | Status |
|---|---|
| Circuit, power and pinout | Final (2026-07) |
| Capture and color firmware | Being verified on a development board |
| Circuit board | Not made yet |
| EV3, SPIKE and I2C communication | After the board is made |
| Release date and price | Not decided |

To take part in testing, [contact us](/en/support.md).

## Why we are making it

The LEGO color sensor has to be within 1 to 2 cm of an object to read reliably, and colors wash out at a distance. On competition fields the colored blocks are often 10 to 30 cm ahead, so the robot has to drive up before it knows the color.

This sensor uses a 3-megapixel image sensor and reads only a small area in the center of the picture (20×20 or 40×40 pixels). A distant block fills that area with one even color, so there is no need to analyze the whole picture.

## Planned features

- **Color at a distance**: you can set the size of the area it reads
- **120 updates per second**: the image sensor crops and scales first, so the controller handles only the small center area
- **Color and evenness together**: the evenness tells you whether you are really pointing at the block
- **Separately filtered power**: the three supplies of the image sensor are regulated on their own, which reduces misreadings from noise
- **Powered by the hub**: no extra battery

## Planned hosts

| Host | How to read it |
|---|---|
| EV3 | Appears as a LEGO sensor, read with the built-in blocks |
| SPIKE Prime, Robot Inventor (51515) | Appears as a LEGO color sensor, with libraries for the official app and Pybricks |
| SPIKE Essential | Not supported |
| Arduino, ESP32, Raspberry Pi | [MBC universal I2C protocol](/en/i2c-protocol.md) |

## If you need color now

Try the [SharpShot Vision](/en/sensors/unicam/index.md) camera. You set the color to track on its own screen, and it reports the position and area of each block. It can also read the color at a point and follow lines.
