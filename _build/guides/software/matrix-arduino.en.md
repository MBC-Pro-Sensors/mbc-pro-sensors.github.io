### What you need

- **Sensor**: {{product}}, **MATRIX edition**.
- **Controller**: MATRIX Mini R4 (its main board is an Arduino UNO R4 WiFi).
- **Cable**: the stock MATRIX 4-pin sensor cable.
- **Software**: the Arduino IDE, the original **MatrixMiniR4** library, and the ZIP on this page.

### Install the Arduino IDE and the original library

1. Download the Arduino IDE from the [Arduino website](https://www.arduino.cc/en/software), install it and open it.
2. In the Boards Manager on the left, search for `Arduino UNO R4 Boards` and click Install.
3. In the Library Manager on the left, search for `MatrixMiniR4` and click Install. This is the original MATRIX library and is installed separately; our library does not change its files.
4. Connect the Mini R4 with a USB cable. Choose **Arduino UNO R4 WiFi** under Tools → Board, and the Mini R4 under Tools → Port.

### Put the library in place

1. Click the download button on this page to get `MBC_MiniR4_Sensors-1.0.0.zip`. **Do not unzip it.**
2. In the Arduino IDE choose Sketch → Include Library → Add .ZIP Library… and pick the ZIP.
3. When **MBC_MiniR4_Sensors** shows up at the bottom of File → Examples, it is installed.

### Wiring

1. Switch the Mini R4 off first.
2. Connect the sensor to **I2C1** with the 4-pin cable (I2C2 to I2C4 also work).
3. In `{{cls}} {{obj}}(1);` the number in the brackets is the port: 1 = I2C1, 2 = I2C2. Use the port you plugged into.

### First test

1. Open File → Examples → MBC_MiniR4_Sensors → {{example}} and click Upload.
2. Open the Serial Monitor and set it to **115200** baud.
3. If the numbers keep updating, everything works. If you see a message instead, go to "When reading fails" below.
