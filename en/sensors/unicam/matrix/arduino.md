<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（unicam × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
# SharpShot Vision × MATRIX Mini R4: Arduino library

Write C++ in the Arduino IDE and call a function to get the position of a colour, the angle of the line or the shape of an object. No need to split the ten numbers yourself.

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 47 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Test status: the data format of every sensor was checked and everything compiles. The library has not been tested with every sensor on a real Mini R4 yet, and the line-following examples have not been run on a robot. If something goes wrong, please [tell us](/en/contact.md).

## Which edition and how to connect

1. Get the **MATRIX edition** of the SharpShot Vision.
2. Connect it to the **UART port** of the Mini R4 (the mVision camera port), **not I2C**.
3. The host name in the top-left corner of the camera screen turns green when it is connected.
4. Choose the mode in the **MODE** menu on the camera. The camera does not report its mode, so your program must name the same one.

> [!NOTE]
> The MATRIX edition of this product has not been tested on a Mini R4 yet. Please [ask us](/en/contact.md) before you order.

## Install

### Install the Arduino IDE and the original library

1. Download the Arduino IDE from the [Arduino website](https://www.arduino.cc/en/software), install it and open it.
2. In the Boards Manager on the left, search for `Arduino UNO R4 Boards` and click Install.
3. In the Library Manager on the left, search for `MatrixMiniR4` and click Install. This is the original MATRIX library and is installed separately; our library does not change its files.
4. Connect the Mini R4 with a USB cable. Choose **Arduino UNO R4 WiFi** under Tools → Board, and the Mini R4 under Tools → Port.

### Put the library in place

1. Click the download button on this page to get `MBC_MiniR4_Sensors-1.0.0.zip`. **Do not unzip it.**
2. In the Arduino IDE choose Sketch → Include Library → Add .ZIP Library… and pick the ZIP.
3. When **MBC_MiniR4_Sensors** shows up at the bottom of File → Examples, it is installed.

## Shortest program

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_SmartCam cam;

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!cam.begin(MBC_CAM_TRACK_5COLORS_AREA)) {   // same mode as on the camera: colour tracking ③
    Serial.println(cam.errorText());
    delay(500);
  }
}

void loop() {
  if (!cam.update()) return;        // read new data; do not use the values if it fails
  if (cam.colorFound(1)) Serial.println(cam.colorX(1));   // where colour 1 is, 0 .. 159
}
```

1. Call `begin()` after `MiniR4.begin()`.
2. Call `update()` every time you want new values.
3. The same sketch can use the `MiniR4` motors, buttons and screen.

## Functions for each mode

Call `update()` first and use these when it returns `true`. All numbers in brackets start at 1. Coordinates are 160×120 pixels: X 0–159 from left to right, Y 0–119 from top to bottom, 0 = not seen.

| Camera menu | Put in `begin()` | Functions | Meaning |
| :--- | :--- | :--- | :--- |
| Colour tracking ① | `MBC_CAM_TRACK_16COLORS` | `foundColors()` `colorFound(c)` `colorGridX(c)` `colorGridY(c)` | 16 colours on an 8×6 grid, X 1–8, Y 1–6 |
| Colour tracking ② | `MBC_CAM_TRACK_10COLORS` | `colorFound(c)` `colorX(c)` `colorY(c)` | Position of 10 colours |
| Colour tracking ③ | `MBC_CAM_TRACK_5COLORS_AREA` | `colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)` | 5 colours, plus area % and number of blobs |
| Colour tracking ④ | `MBC_CAM_TRACK_3COLORS_SIZE` | `foundColors()` `colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)` `colorWidth(c)` `colorHeight(c)` | 3 colours, plus width and height |
| Colour at points ① | `MBC_CAM_SAMPLE_20HUE` | `sampleHue(p)` | Hue code 0–255 of 20 points |
| Colour at points ② | `MBC_CAM_SAMPLE_10HS` | `sampleHue(p)` `sampleSaturation(p)` | 10 points, saturation 0–100 |
| Colour at points ③ | `MBC_CAM_SAMPLE_6HSV` | `sampleHue(p)` `sampleSaturation(p)` `sampleValue(p)` | 6 points, value 0–100 |
| Colour order | `MBC_CAM_COLOR_ORDER` | `blockCount()` `blockHue(n)` | Number of blocks 0–32; hue code of the first 18 from left to right |
| Line following | `MBC_CAM_LINE` | `lineNear()` `lineMiddle()` `lineFar()` `lineAngle()` `lineJunction()` `lineSeen()` `lineWidth()` `lineFarWidth()` `junctionDistance()` `lineLeftEdge()` `lineRightEdge()` `markerColor()` `markerCount()` `lineLostSide()` | Offset -100 to +100 (line on the left = negative), angle -90 to +90; junctions, width and markers below |
| Objects ① | `MBC_CAM_OBJECT_LIST` | `objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)` | 4 objects, number 1 is the largest |
| Objects ② | `MBC_CAM_OBJECT_DETAIL` | `objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)` `objectWidth(n)` `objectHeight(n)` | 3 objects, plus width and height |

- **Hue code**: 0–240 is the hue (red 0, yellow 40, green 80, cyan 120, blue 160, purple 200), 241–248 white to grey, 249–255 black.
- **Object shape** `objectShape(n)`: 0 other, 1 circle, 2 ellipse, 3 triangle, 4 square, 5 rectangle, 6 pentagon, 7 hexagon, 8 star, 9 trapezoid.
- **Object code** `objectCode(n)`: colour × 10 + shape, 0 = none.
- Values the current mode does not send return `MBC_MINIR4_NO_DATA`.

### Line-following functions

| Function | Range | Meaning |
| :--- | :--- | :--- |
| `lineNear()` `lineMiddle()` `lineFar()` | -100 ~ +100 | Offset near, middle and far; line on the left = negative |
| `lineAngle()` | -90 ~ +90 deg | Angle of the line, leaning right = positive |
| `lineJunction()` | 0 ~ 5 | 0 none, 1 cross, 2 T, 3 left, 4 right, 5 end |
| `junctionDistance()` | 0 ~ 100 % | Distance to the junction, 0 near, 100 far |
| `lineSeen()` | 0 ~ 7 | Where the line is visible: near 1, middle 2, far 4, added up |
| `lineWidth()` `lineFarWidth()` | % | Line width near and far |
| `lineLeftEdge()` `lineRightEdge()` | -100 ~ +100 | Left and right edge of the line, near |
| `markerColor()` | 0 ~ 16 | Colour of the last coloured marker crossed, 0 = none yet |
| `markerCount()` | 0 ~ 99 | Number of markers crossed |
| `lineLostSide()` | 0 ~ 2 | Side where the line disappeared: 0 still visible, 1 left, 2 right |

### Functions for every mode

| Function | Meaning |
| :--- | :--- |
| <span class="nw">`begin(MBC_CAM_LINE)`</span> | Start receiving, waits up to 5 seconds; put the current camera mode in the brackets |
| <span class="nw">`update()`</span> | `true` = there is data from the last 200 ms |
| <span class="nw">`newFrame()`</span> | Did this `update()` receive a new packet |
| <span class="nw">`setMode(MBC_CAM_LINE)`</span> | After changing the mode on the camera, set the same one here |
| <span class="nw">`raw(0)`</span> | The ten raw numbers, put 0–9 in the brackets; same as "mVision data 0–9" in the blocks |
| <span class="nw">`ok()`</span> | Did the last `update()` succeed |
| <span class="nw">`errorText()`</span> | Why it failed |
| <span class="nw">`lastError()`</span> | Why it failed, as a code |
| <span class="nw">`errorCount()`</span> | Number of damaged packets |
| <span class="nw">`dataAge()`</span> | Milliseconds since the last good data |

## When reading fails

When `begin()` or `update()` returns `false`, no data arrived. Number functions then return `MBC_MINIR4_NO_DATA` (-32768) and yes / no functions return `false`. You never get old data. **Stop the robot in that case.**

Print `errorText()` to see the reason:

| Message | Meaning | What to do |
| :--- | :--- | :--- |
| `no sensor on this port` | No data from the camera | Use the UART port, not I2C; the host name in the top-left corner of the camera screen should be green |
| `begin() has not succeeded` | You are reading before the sensor was found | Wait until `begin()` returns `true` |
| `checksum error` | The data arrived damaged | Once in a while is fine; if it keeps coming, check the cable |

## Examples

Once the library is installed, open these from File → Examples → MBC_MiniR4_Sensors in the Arduino IDE and upload.

### Colour tracking <small>SmartCam_TrackColor</small>

Choose colour tracking ③ on the camera first. Prints the position and area of 5 colours.

```cpp
/*
 * SmartCam_TrackColor - 神攝手通用版：顏色追蹤 / universal smart camera: colour tracking
 *
 * 接線 Wiring : 相機（MATRIX 版）接 Mini R4 的 UART 埠（mVision 攝影機那一個），不是 I2C
 *               plug the camera (MATRIX edition) into the UART port (the mVision camera port), not I2C
 * 相機 Camera : MODE 選單選「顏色追蹤」的「標準（XY＋面積）」/ MODE menu: colour tracking, standard (XY + area)
 * 板子 Board  : Arduino UNO R4 WiFi      看結果 See : Serial Monitor 115200
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_SmartCam cam;

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  // 這裡的模式要跟相機上選的一樣 / must match the mode chosen on the camera
  while (!cam.begin(MBC_CAM_TRACK_5COLORS_AREA)) {
    Serial.print("Camera: ");
    Serial.println(cam.errorText());
  }
}

void loop() {
  if (!cam.update()) {              // 失敗就不要用下面的數值 / do not use the values if it fails
    Serial.println(cam.errorText());
    delay(200);
    return;
  }
  for (int c = 1; c <= 5; c++) {    // 相機上教好的第 1~5 個顏色 / colours 1..5 taught on the camera
    if (!cam.colorFound(c)) continue;
    Serial.print("color");
    Serial.print(c);
    Serial.print(" x=");            // 1 ~ 159，左到右 left to right
    Serial.print(cam.colorX(c));
    Serial.print(" y=");            // 1 ~ 119，上到下 top to bottom
    Serial.print(cam.colorY(c));
    Serial.print(" area=");         // 佔畫面 % of the picture
    Serial.print(cam.colorArea(c));
    Serial.print(" count=");
    Serial.print(cam.colorCount(c));
    Serial.print("   ");
  }
  Serial.println();
  delay(50);
}
```

### The other modes <small>SmartCam_AllModes</small>

Change `MODE` in the sketch to the mode chosen on the camera and it prints the values of that mode.

```cpp
/*
 * SmartCam_AllModes - 神攝手通用版：其他模式怎麼讀 / universal smart camera: how to read the other modes
 *
 * 把下面的 MODE 改成相機上選的模式 / change MODE below to the mode chosen on the camera
 * 接線 Wiring : 相機接 Mini R4 的 UART 埠（mVision 攝影機那一個）/ camera on the UART (mVision) port
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

const MBC_MiniR4_CamMode MODE = MBC_CAM_LINE;
// MBC_CAM_TRACK_16COLORS  MBC_CAM_TRACK_10COLORS  MBC_CAM_TRACK_5COLORS_AREA  MBC_CAM_TRACK_3COLORS_SIZE
// MBC_CAM_SAMPLE_20HUE    MBC_CAM_SAMPLE_10HS     MBC_CAM_SAMPLE_6HSV
// MBC_CAM_COLOR_ORDER     MBC_CAM_LINE            MBC_CAM_OBJECT_LIST         MBC_CAM_OBJECT_DETAIL

MBC_MiniR4_SmartCam cam;

void show(const char *name, int value) {
  Serial.print(name);
  Serial.print('=');
  Serial.print(value);
  Serial.print(' ');
}

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!cam.begin(MODE)) Serial.println(cam.errorText());
}

void loop() {
  if (!cam.update()) {
    Serial.println(cam.errorText());
    delay(200);
    return;
  }
  switch (MODE) {
    case MBC_CAM_LINE:              // 循線：線在左 = 負 / line following: line on the left = negative
      show("near", cam.lineNear());
      show("middle", cam.lineMiddle());
      show("far", cam.lineFar());
      show("angle", cam.lineAngle());
      show("junction", cam.lineJunction());   // 0 無 none 1 十字 cross 2 T 3 左 left 4 右 right 5 盡頭 end
      show("seen", cam.lineSeen());           // 近 near 1 + 中 middle 2 + 遠 far 4
      show("marker", cam.markerColor());
      break;
    case MBC_CAM_COLOR_ORDER:       // 由左到右的顏色 / colours from left to right
      for (int i = 1; i <= cam.blockCount() && i <= 18; i++) show("hue", cam.blockHue(i));
      break;
    case MBC_CAM_SAMPLE_6HSV:       // 取樣點的顏色 / colour at the sample points
      for (int i = 1; i <= 6; i++) {
        show("h", cam.sampleHue(i));
        show("s", cam.sampleSaturation(i));
        show("v", cam.sampleValue(i));
      }
      break;
    case MBC_CAM_OBJECT_DETAIL:     // 最大的 3 個物體 / the 3 largest objects
      show("objects", cam.objectCount());
      for (int i = 1; i <= 3 && cam.objectCode(i) > 0; i++) {
        show("color", cam.objectColor(i));
        show("shape", cam.objectShape(i));
        show("x", cam.objectX(i));
        show("y", cam.objectY(i));
        show("w", cam.objectWidth(i));
        show("h", cam.objectHeight(i));
      }
      break;
    default:                        // 其他模式先看 10 格原始值 / other modes: show the 10 raw cells
      for (int i = 0; i < 10; i++) show("cell", cam.raw(i));
      break;
  }
  Serial.println();
  delay(50);
}
```

## More questions

- **Does it affect MATRIXblock?** No, it does not change any file of the original MatrixMiniR4 library. The Mini R4 holds one program at a time, so a new upload replaces the last one.
- **Can my program change the camera mode?** No, choose it in the MODE menu on the camera, then call `setMode()` with the same mode.
- **Does it work with the legacy SharpShot Vision (school or WRO edition)?** No, those send their data in a different order.
- **Is this made by MATRIX?** No, it is made by MBC Robot and released under the MIT licence.

## Downloads

- [Arduino library for the Mini R4 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [Download centre (libraries, firmware, catalogue for every product)](/en/downloads.md)

