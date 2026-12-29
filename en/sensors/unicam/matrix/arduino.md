<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（unicam × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
# SharpShot Vision × MATRIX Mini R4: Arduino library

Write C++ in the Arduino IDE and call a function to get the position of a colour, the angle of the line or the shape of an object. No need to split the ten numbers yourself.

> [!IMPORTANT]
> **Only for MATRIX-edition sensors on the MATRIX Mini R4.** This is not the library for the "Arduino edition" (Universal I2C edition), and the two cannot be mixed.

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>Download the Arduino library (ZIP, 84 KB)</a></p>

Version 1.0.0. One package for all eight MATRIX-edition sensors, with 12 examples and comments in Chinese and English. MIT licence.

> [!NOTE]
> Status: in testing

## Which edition and how to connect

1. Get the **MATRIX edition** of the SharpShot Vision.
2. Connect it to the **UART port** of the Mini R4 (the mVision camera port), **not I2C**.
3. The host name in the top-left corner of the camera screen turns green when it is connected.
4. Choose the mode in the **MODE** menu on the camera. The camera does not report its mode, so your program must name the same one.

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
  while (!cam.begin(MBC_CAM_TRACK_5COLORS_AREA)) {   // same mode as on the camera: 1-3 Standard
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

| Text on the camera screen | Put in `begin()` | Functions | Meaning |
| :--- | :--- | :--- | :--- |
| Colour tracking, Track: 1-1 Most colors | `MBC_CAM_TRACK_16COLORS` | `foundColors()` `colorFound(c)` `colorGridX(c)` `colorGridY(c)` | 16 colours on an 8×6 grid, X 1–8, Y 1–6 |
| Colour tracking, Track: 1-2 More colors | `MBC_CAM_TRACK_10COLORS` | `colorFound(c)` `colorX(c)` `colorY(c)` | Position of 10 colours |
| Colour tracking, Track: 1-3 Standard | `MBC_CAM_TRACK_5COLORS_AREA` | `colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)` | 5 colours, plus area % and number of blobs |
| Colour tracking, Track: 1-4 Detail | `MBC_CAM_TRACK_3COLORS_SIZE` | `foundColors()` `colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)` `colorWidth(c)` `colorHeight(c)` | 3 colours, plus width and height |
| Colour at points, Spot: 2-1 Hue | `MBC_CAM_SAMPLE_20HUE` | `sampleHue(p)` | Hue code 0–255 of 20 points |
| Colour at points, Spot: 2-2 Hue+Sat | `MBC_CAM_SAMPLE_10HS` | `sampleHue(p)` `sampleSaturation(p)` | 10 points, saturation 0–100 |
| Colour at points, Spot: 2-3 Hue+Sat+Val | `MBC_CAM_SAMPLE_6HSV` | `sampleHue(p)` `sampleSaturation(p)` `sampleValue(p)` | 6 points, value 0–100 |
| Colour order, Order | `MBC_CAM_COLOR_ORDER` | `blockCount()` `blockHue(n)` | Number of blocks 0–32; hue code of the first 18 from left to right |
| Line following, Line: 4-1 black, 4-2 white, 4-3 colour line | `MBC_CAM_LINE` | `lineNear()` `lineMiddle()` `lineFar()` `lineAngle()` `lineJunction()` `lineSeen()` `lineWidth()` `lineFarWidth()` `junctionDistance()` `lineLeftEdge()` `lineRightEdge()` `markerColor()` `markerCount()` `lineLostSide()` | Offset -100 to +100 (line on the left = negative), angle -90 to +90; junctions, width and markers below |
| Object detection, Object: 5-1 Object list | `MBC_CAM_OBJECT_LIST` | `objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)` | 4 objects, number 1 is the largest |
| Object detection, Object: 5-2 Object detail | `MBC_CAM_OBJECT_DETAIL` | `objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)` `objectWidth(n)` `objectHeight(n)` | 3 objects, plus width and height |

- **Hue code**: 0–240 is the hue (red 0, yellow 40, green 80, cyan 120, blue 160, purple 200), 241–248 grey to white (larger = whiter), 249–255 black (larger = darker).
- **Object shape** `objectShape(n)`: 0 other, 1 circle, 2 ellipse, 3 triangle, 4 square, 5 rectangle, 6 pentagon, 7 hexagon, 8 star, 9 trapezoid.
- **Object code** `objectCode(n)`: colour × 10 + shape, 0 = none.
- Values the current mode does not send return `MBC_MINIR4_NO_DATA`.

### Line-following functions

| Function | Range | Meaning |
| :--- | :--- | :--- |
| `lineNear()` `lineMiddle()` `lineFar()` | -100 ~ +100 | Offset near, middle and far; line on the left = negative |
| `lineAngle()` | -90 ~ +90 deg | Angle of the line, leaning right = positive |
| `lineJunction()` | 0 ~ 5 | 0 none, 1 cross, 2 T, 3 branch left, 4 branch right, 5 end of the line |
| `junctionDistance()` | 0 ~ 100 % | Distance to the junction, 0 near, 100 far |
| `lineSeen()` | 0 ~ 7 | Where the line is visible: near 1, middle 2, far 4, added up; 0 = no line. Without a line the offsets are 0 as well, so check this first |
| `lineWidth()` `lineFarWidth()` | % | Line width near and far |
| `lineLeftEdge()` `lineRightEdge()` | -100 ~ +100 | Left and right edge of the line, near |
| `markerColor()` | 0 ~ 16 | Colour of the last coloured marker crossed, 0 = none yet |
| `markerCount()` | 0 ~ 99 | Number of markers crossed |
| `lineLostSide()` | 0 ~ 2 | 0 line visible near the robot, 1 the line left on the left, 2 on the right |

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

Choose 1-3 Standard on the camera and teach the colours first. Prints the position and area of 5 colours.

```cpp
/*
 * SmartCam_TrackColor
 * 神攝手通用版：顏色追蹤。
 * Smart camera, universal version: colour tracking.
 *
 * 做什麼：把相機看到的 5 種顏色的位置、面積、塊數印到電腦上
 * 需要：MATRIX Mini R4、神攝手通用版（MATRIX 版）、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：相機接 Mini R4 的 UART 埠（接 mVision 攝影機的那一個），不是 I2C
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 相機設定：在 MODE 選單選顏色追蹤「Track」，再選標準「1-3 Standard」，並先教好要找的顏色
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200，
 *   把有教過的顏色放到相機前面，看 x、y 怎麼變
 *
 * What it does: prints the position, area and number of blobs of the 5 colours seen by the camera to the PC
 * You need: a MATRIX Mini R4, a smart camera, universal version (MATRIX edition),
 *   the original MatrixMiniR4 library and this library
 * Wiring: camera on the UART port of the Mini R4 (the mVision camera port), not I2C
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * Camera setting: in the MODE menu choose colour tracking "Track", then "1-3 Standard", and teach the colours first
 * See the result: after uploading, open the Serial Monitor at 115200 baud,
 *   then hold a taught colour in front of the camera and watch x and y
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 相機固定接 UART 埠，所以不用填埠號。
// The camera always uses the UART port, so there is no port number.
MBC_MiniR4_SmartCam cam;

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 這裡填的模式要跟相機上選的一樣。每次最多等 5 秒，等不到就印出原因再等。
  // The mode here must match the mode chosen on the camera. Wait up to 5 seconds each time; if nothing arrives,
  // print the reason and wait again.
  while (!cam.begin(MBC_CAM_TRACK_5COLORS_AREA)) {
    Serial.print("Camera: ");
    Serial.println(cam.errorText());
  }
}

void loop() {
  // 收新資料。失敗時印出原因並重來，不使用下面的數值。
  // Receive new data. If it fails, print the reason and start over; the values below are not used.
  if (!cam.update()) {
    Serial.println(cam.errorText());
    delay(200);
    return;
  }
  // 逐一檢查相機上教好的第 1~5 種顏色，沒看到的就跳過。
  // Go through colours 1 to 5 taught on the camera and skip those that are not visible.
  for (int c = 1; c <= 5; c++) {
    if (!cam.colorFound(c)) continue;
    Serial.print("color");
    Serial.print(c);
    // X 位置，1~159 像素，由左到右變大。
    // X position, 1..159 pixels, growing from left to right.
    Serial.print(" x=");
    Serial.print(cam.colorX(c));
    // Y 位置，1~119 像素，由上到下變大。
    // Y position, 1..119 pixels, growing from top to bottom.
    Serial.print(" y=");
    Serial.print(cam.colorY(c));
    // 面積，佔整個畫面的百分比。
    // Area as a percentage of the whole picture.
    Serial.print(" area=");
    Serial.print(cam.colorArea(c));
    // 這種顏色看到幾塊。
    // How many separate blobs of this colour are visible.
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
 * SmartCam_AllModes
 * 神攝手通用版：其他模式怎麼讀。
 * Smart camera, universal version: how to read the other modes.
 *
 * 做什麼：依照 MODE 設定的模式，把相機的數值印到電腦上：循線、照順序給色號、座標取色、物體偵測；
 *   其他模式印 10 格原始值
 * 需要：MATRIX Mini R4、神攝手通用版（MATRIX 版）、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：相機接 Mini R4 的 UART 埠（接 mVision 攝影機的那一個），不是 I2C
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 設定：把下面的 MODE 改成跟相機 MODE 選單選的一樣
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200
 *
 * What it does: prints the camera values of the mode set in MODE to the PC: line following, colour order, colour
 *   picker, object detection; the other modes print the 10 raw cells
 * You need: a MATRIX Mini R4, a smart camera, universal version (MATRIX edition),
 *   the original MatrixMiniR4 library and this library
 * Wiring: camera on the UART port of the Mini R4 (the mVision camera port), not I2C
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * Setting: change MODE below to the mode chosen in the MODE menu on the camera
 * See the result: after uploading, open the Serial Monitor at 115200 baud
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 相機的模式，可以改成下面任何一個名稱。
// The camera mode; it can be any of the names below.
const MBC_MiniR4_CamMode MODE = MBC_CAM_LINE;
// MBC_CAM_TRACK_16COLORS  MBC_CAM_TRACK_10COLORS  MBC_CAM_TRACK_5COLORS_AREA  MBC_CAM_TRACK_3COLORS_SIZE
// MBC_CAM_SAMPLE_20HUE    MBC_CAM_SAMPLE_10HS     MBC_CAM_SAMPLE_6HSV
// MBC_CAM_COLOR_ORDER     MBC_CAM_LINE            MBC_CAM_OBJECT_LIST         MBC_CAM_OBJECT_DETAIL

MBC_MiniR4_SmartCam cam;

// 印出「名稱=數字」。
// Prints "name=number".
void show(const char *name, int value) {
  Serial.print(name);
  Serial.print('=');
  Serial.print(value);
  Serial.print(' ');
}

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 等相機送資料來，每次最多等 5 秒，等不到就印出原因再等。
  // Wait for camera data, up to 5 seconds each time; if nothing arrives, print the reason and wait again.
  while (!cam.begin(MODE)) Serial.println(cam.errorText());
}

void loop() {
  // 收新資料。失敗時印出原因並重來，不使用下面的數值。
  // Receive new data. If it fails, print the reason and start over; the values below are not used.
  if (!cam.update()) {
    Serial.println(cam.errorText());
    delay(200);
    return;
  }
  switch (MODE) {
    // 循線：近、中、遠三處的偏移和角度，線在左邊 = 負數。
    // Line following: offsets near, in the middle and far, and the angle; line on the left = negative.
    case MBC_CAM_LINE:
      show("near", cam.lineNear());
      show("middle", cam.lineMiddle());
      show("far", cam.lineFar());
      show("angle", cam.lineAngle());
      // 路口：0 = 沒有，1 = 十字，2 = T 字，3 = 左邊有路，4 = 右邊有路，5 = 線的盡頭。
      // Junction: 0 = none, 1 = cross, 2 = T, 3 = branch left, 4 = branch right, 5 = end of the line.
      show("junction", cam.lineJunction());
      // 哪幾段看得到線：近處 1、中段 2、遠處 4，加起來。
      // Where the line is visible: near 1, middle 2, far 4, added together.
      show("seen", cam.lineSeen());
      // 最近穿過的彩色標記線是第幾種顏色，0 = 還沒有。
      // Colour number of the last coloured marker line that was crossed, 0 = none yet.
      show("marker", cam.markerColor());
      break;
    // 照順序給色號：由左到右印出每一塊的色相碼，最多 18 塊。
    // Colour order: the hue code of every block from left to right, up to 18 blocks.
    case MBC_CAM_COLOR_ORDER:
      for (int i = 1; i <= cam.blockCount() && i <= 18; i++) show("hue", cam.blockHue(i));
      break;
    // 座標取色：6 個取樣點的色相、飽和度、明度。
    // Colour picker: hue, saturation and value (brightness) of the 6 sample points.
    case MBC_CAM_SAMPLE_6HSV:
      for (int i = 1; i <= 6; i++) {
        show("h", cam.sampleHue(i));
        show("s", cam.sampleSaturation(i));
        show("v", cam.sampleValue(i));
      }
      break;
    // 物體偵測：最大的 3 個物體的顏色、形狀、位置、寬、高。
    // Object detection: colour, shape, position, width and height of the 3 largest objects.
    case MBC_CAM_OBJECT_DETAIL:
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
    // 其他模式：先印出 10 格原始值，每一格的意思請看函式庫的 .h 檔，改用對應的函式。
    // Other modes: print the 10 raw cells. See the .h file of the library for the functions of each mode.
    default:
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

