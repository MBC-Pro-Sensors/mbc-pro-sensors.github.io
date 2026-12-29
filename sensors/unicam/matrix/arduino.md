<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（unicam × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
# 神攝手 × MATRIX Mini R4：Arduino 函式庫

用 Arduino IDE 寫 C++，叫函式就拿到顏色的位置、線的角度、物體的形狀，不用自己拆 10 格資料。

> [!IMPORTANT]
> **這包只給「MATRIX 版感應器＋MATRIX Mini R4」用。** 它跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>下載 Arduino 函式庫（ZIP，84 KB）</a></p>

版本 1.0.0。8 款 MATRIX 版感應器共用這一包，附 12 支範例和中英文註解，MIT 授權。

> [!NOTE]
> 測試狀態：測試中

## 要買哪個版本、怎麼接

1. 買 **MATRIX 版**的神攝手。
2. 接 Mini R4 的 **UART 埠**（接 mVision 攝影機的那一個），**不是 I2C**。
3. 相機螢幕左上角的主機名稱變綠色，就是連上了。
4. 在相機的 **MODE** 選單選模式。相機不會告訴程式現在是哪個模式，所以程式裡要填一樣的。

## 安裝

### 安裝 Arduino IDE 和原廠函式庫

1. 到 [Arduino 官網](https://www.arduino.cc/en/software) 下載 Arduino IDE，安裝好打開。
2. 左邊的「開發板管理員」搜尋 `Arduino UNO R4 Boards`，按安裝。
3. 左邊的「程式庫管理員」搜尋 `MatrixMiniR4`，按安裝。這是 MATRIX 原廠的函式庫，要另外裝；我們這包不會改到它的檔案。
4. Mini R4 用 USB 線接電腦，「工具 → 開發板」選 **Arduino UNO R4 WiFi**，「工具 → 序列埠」選 Mini R4。

### 放進函式庫

1. 按這一頁的下載按鈕，拿到 `MBC_MiniR4_Sensors-1.0.0.zip`，**不用解壓縮**。
2. Arduino IDE 選單「草稿碼 → 匯入程式庫 → 加入 .ZIP 程式庫…」，選這個 ZIP。
3. 「檔案 → 範例」最下面出現 **MBC_MiniR4_Sensors**，就是裝好了。

## 最短的程式

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_SmartCam cam;

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!cam.begin(MBC_CAM_TRACK_5COLORS_AREA)) {   // 跟相機上選的一樣：1-3 Standard（標準）
    Serial.println(cam.errorText());
    delay(500);
  }
}

void loop() {
  if (!cam.update()) return;        // 讀新資料；失敗就不要用
  if (cam.colorFound(1)) Serial.println(cam.colorX(1));   // 第 1 個顏色在哪裡，0 ～ 159
}
```

1. `begin()` 要寫在 `MiniR4.begin()` 後面。
2. 每次要新的數字，就先叫一次 `update()`。
3. 同一支程式可以一起用 `MiniR4` 的馬達、按鈕和螢幕。

## 每個模式能用的函式

先叫 `update()`，回 `true` 之後再用。編號都從 1 開始。座標是 160×120 像素：X 由左到右 0～159，Y 由上到下 0～119，0 = 沒看到。

| 相機螢幕上的選項 | `begin()` 裡填 | 函式 | 說明 |
| :--- | :--- | :--- | :--- |
| 顏色追蹤 Track：1-1 Most colors（最多色） | `MBC_CAM_TRACK_16COLORS` | `foundColors()` `colorFound(c)` `colorGridX(c)` `colorGridY(c)` | 16 色；畫面分成 8×6 格，X 1～8、Y 1～6 |
| 顏色追蹤 Track：1-2 More colors（多色） | `MBC_CAM_TRACK_10COLORS` | `colorFound(c)` `colorX(c)` `colorY(c)` | 10 色的位置 |
| 顏色追蹤 Track：1-3 Standard（標準） | `MBC_CAM_TRACK_5COLORS_AREA` | `colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)` | 5 色，多了面積 % 和塊數 |
| 顏色追蹤 Track：1-4 Detail（精細） | `MBC_CAM_TRACK_3COLORS_SIZE` | `foundColors()` `colorFound(c)` `colorX(c)` `colorY(c)` `colorArea(c)` `colorCount(c)` `colorWidth(c)` `colorHeight(c)` | 3 色，多了寬和高 |
| 座標取色 Spot：2-1 Hue（色相） | `MBC_CAM_SAMPLE_20HUE` | `sampleHue(p)` | 20 個點的色相碼 0～255 |
| 座標取色 Spot：2-2 Hue+Sat（色相＋飽和） | `MBC_CAM_SAMPLE_10HS` | `sampleHue(p)` `sampleSaturation(p)` | 10 個點，飽和 0～100 |
| 座標取色 Spot：2-3 Hue+Sat+Val（再加明度） | `MBC_CAM_SAMPLE_6HSV` | `sampleHue(p)` `sampleSaturation(p)` `sampleValue(p)` | 6 個點，明度 0～100 |
| 照順序給色號 Order | `MBC_CAM_COLOR_ORDER` | `blockCount()` `blockHue(n)` | 總塊數 0～32；由左到右，前 18 塊有色相碼 |
| 循線 Line：4-1 黑線、4-2 白線、4-3 色線 | `MBC_CAM_LINE` | `lineNear()` `lineMiddle()` `lineFar()` `lineAngle()` `lineJunction()` `lineSeen()` `lineWidth()` `lineFarWidth()` `junctionDistance()` `lineLeftEdge()` `lineRightEdge()` `markerColor()` `markerCount()` `lineLostSide()` | 偏移 -100～+100（線在左 = 負）、角度 -90～+90；路口、線寬、標記看下面 |
| 物體偵測 Object：5-1 Object list（物體清單） | `MBC_CAM_OBJECT_LIST` | `objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)` | 4 個物體，第 1 個最大 |
| 物體偵測 Object：5-2 Object detail（物體詳細） | `MBC_CAM_OBJECT_DETAIL` | `objectCount()` `objectCode(n)` `objectColor(n)` `objectShape(n)` `objectArea(n)` `objectX(n)` `objectY(n)` `objectWidth(n)` `objectHeight(n)` | 3 個物體，多了寬和高 |

- **色相碼**：0～240 是色相（紅 0、黃 40、綠 80、青 120、藍 160、紫 200），241～248 灰到白（越大越白），249～255 黑（越大越黑）。
- **物體形狀** `objectShape(n)`：0 其他、1 圓、2 橢圓、3 三角、4 正方、5 長方、6 五邊、7 六邊、8 星、9 梯形。
- **物體代碼** `objectCode(n)`：色號 × 10 ＋ 形狀，0 = 沒有。
- 現在的模式沒有的數值，會回 `MBC_MINIR4_NO_DATA`。

### 循線模式的函式

| 函式 | 範圍 | 說明 |
| :--- | :--- | :--- |
| `lineNear()` `lineMiddle()` `lineFar()` | -100 ~ +100 | 近、中、遠三段的偏移，線在左 = 負 |
| `lineAngle()` | -90 ~ +90 度 | 線的角度，往右前方斜 = 正 |
| `lineJunction()` | 0 ~ 5 | 0 沒有、1 十字、2 T 字、3 左邊有路、4 右邊有路、5 線的盡頭 |
| `junctionDistance()` | 0 ~ 100 % | 路口多遠，0 最近、100 最遠 |
| `lineSeen()` | 0 ~ 7 | 哪裡看得到線：近 1、中 2、遠 4，加起來；0 = 沒看到線。沒看到線時偏移也是 0，請先看這個 |
| `lineWidth()` `lineFarWidth()` | % | 近處、遠處的線寬 |
| `lineLeftEdge()` `lineRightEdge()` | -100 ~ +100 | 近處線的左緣、右緣 |
| `markerColor()` | 0 ~ 16 | 最近穿過的彩色標記線是哪個色號，0 = 還沒有 |
| `markerCount()` | 0 ~ 99 | 穿過幾條標記線 |
| `lineLostSide()` | 0 ~ 2 | 0 近處有線、1 線從左邊離開、2 從右邊離開 |

### 每個模式都能用的函式

| 函式 | 說明 |
| :--- | :--- |
| <span class="nw">`begin(MBC_CAM_LINE)`</span> | 開始收資料，最多等 5 秒；括號裡填相機現在的模式 |
| <span class="nw">`update()`</span> | 回 `true` = 有 200 ms 內的新資料 |
| <span class="nw">`newFrame()`</span> | 這次 `update()` 有沒有收到新的一包 |
| <span class="nw">`setMode(MBC_CAM_LINE)`</span> | 相機換了模式，程式也要換成一樣的 |
| <span class="nw">`raw(0)`</span> | 10 格原始值，括號裡填 0～9，跟積木「mVision 資料 0～9」一樣 |
| <span class="nw">`ok()`</span> | 最近一次 `update()` 有沒有成功 |
| <span class="nw">`errorText()`</span> | 失敗的原因（英文） |
| <span class="nw">`lastError()`</span> | 失敗的原因（代碼） |
| <span class="nw">`errorCount()`</span> | 收到幾包壞掉的資料 |
| <span class="nw">`dataAge()`</span> | 上次讀到資料，到現在幾 ms |

## 讀不到資料怎麼辦

`begin()` 或 `update()` 回 `false`，就是這次沒拿到資料。這時數字函式都回 `MBC_MINIR4_NO_DATA`（-32768），是／否的函式回 `false`，不會給你舊資料。**機器人請在這時停車。**

把 `errorText()` 印出來，就知道原因：

| 訊息 | 意思 | 怎麼辦 |
| :--- | :--- | :--- |
| `no sensor on this port` | 沒收到相機的資料 | 確認插的是 UART 埠，不是 I2C；看相機螢幕左上角的主機名稱是不是綠色 |
| `begin() has not succeeded` | 還沒找到感應器就先讀了 | 等 `begin()` 回 `true` 再叫 `update()` |
| `checksum error` | 資料傳錯了 | 偶爾一次沒關係；一直出現就檢查線 |

## 範例

裝好函式庫之後，Arduino IDE 的「檔案 → 範例 → MBC_MiniR4_Sensors」裡就有這些範例，打開就能上傳。

### 顏色追蹤 <small>SmartCam_TrackColor</small>

相機先選「1-3 Standard（標準）」，並教好要找的顏色。序列埠監控視窗會印出 5 個顏色的位置和面積。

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

### 其他模式 <small>SmartCam_AllModes</small>

把程式裡的 `MODE` 改成相機上選的模式，就會印出那個模式的數值。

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

## 其他問題

- **會影響 MATRIXblock 嗎？** 不會，這包不會改到原廠 MatrixMiniR4 的檔案。Mini R4 一次只能放一支程式，後上傳的會蓋掉前一支。
- **可以用程式切換相機模式嗎？** 不行，模式在相機的 MODE 選單選。換了模式，程式要叫 `setMode()` 改成一樣的。
- **神攝手舊版（學校版、WRO 版）能用嗎？** 不能，舊版送的資料排法不同。
- **這是 MATRIX 原廠出的嗎？** 不是，這包由 MBC Robot 製作，MIT 授權。

## 下載

- [Mini R4 的 Arduino 函式庫 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [下載中心（全部產品的函式庫、韌體、型錄）](/downloads.md)

