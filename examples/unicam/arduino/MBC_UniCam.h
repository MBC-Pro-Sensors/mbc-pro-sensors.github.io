// MBC 神攝手（韌體 v1）：Arduino 小幫手（I2C 0x4C，MBC 通用 I2C 協議 v2）
// MBC SharpShot Vision Camera Sensor (firmware v1): Arduino helpers (I2C 0x4C, MBC common I2C protocol v2)
// 版本 v1.0　2026-10-28　（v1 尚未上機驗證 / not yet hardware-verified）
// 2026-12-29：註解補齊中英並列，程式沒有改 / comments now in Chinese and English, code unchanged
//
// 網站上的範例（examples/unicam/arduino/）都是「單一檔案」：這個檔案的內容原封不動貼在每支 .ino 的最下面，
// 所以範例不用安裝任何函式庫。想自己寫程式的人，可以把這個檔案放進草稿碼資料夾，然後 #include "MBC_UniCam.h"。
// Website examples are single files: this exact code is pasted at the bottom of every .ino.
// For your own sketch you can also put this file next to it and #include "MBC_UniCam.h".
//
// 最短的用法（顏色追蹤 ③，讀目標色 1）：
// Shortest use (colour tracking 3, read target colour 1):
//   void setup() { Serial.begin(9600); mbcBegin(); mbcWaitReady(ADDR, 5000); ucSetMode(1, 3); }
//   void loop() {
//     UcBlob b;
//     if (ucReadBlob(13, 1, b) && b.x > 0) { Serial.print(b.x); Serial.print(' '); Serial.println(b.y); }
//     delay(50);
//   }
//
// 共同規則 / common rules：
//   座標是像素：X 0~159（左到右）、Y 0~119（上到下）；(0, 0) = 沒找到。編號（顏色、取樣點、物體）都從 1 開始。
//   讀取函式回傳 false = 沒讀到，你給的變數維持原來的值；回傳數值的函式，讀不到時回 MBC_NONE（-32768）。
//   函式的 mode 要填相機現在的模式編號；填錯會把別的值當成答案。
//   Coordinates are pixels: X 0~159 (left to right), Y 0~119 (top to bottom); (0, 0) = not found.
//   Colours, sample points and objects are numbered from 1.
//   Read functions that return false got no data and leave your variable unchanged; functions that return a number give
//   MBC_NONE (-32768) when nothing could be read.
//   The mode argument must be the mode number the camera is in now; a wrong one makes you read other values as the answer.
//
// 值編號（讀）/ value ids (read)：0x01 模式編號（相機模式×10＋子選項）、0x02 子選項、0x03 已教幾色、0x04 這一層給幾個；
//   0x10 起＝這個模式的值（照規格第 5 節 I2C 表的順序）；F0 裝置 ID（0x4C｜3<<8）、F2 韌體版、
//   F3 狀態（bit0＝準備好、bit1＝目前模式有找到東西、bit2＝命令還在做）。相機沒有的編號會讀到 -32768。
//   0x01 mode number (camera mode x 10 + option), 0x02 option, 0x03 number of taught colours, 0x04 how many items this option gives;
//   0x10 and up = values of the current mode, in the order used by the functions below; F0 device id (0x4C | 3<<8), F2 firmware version,
//   F3 status (bit0 = ready, bit1 = the current mode found something, bit2 = a command is still running).
//   An id the camera does not have reads as -32768.
// 寫命令 / commands：E0 [相機模式 1~5, 子選項]（切模式，例 [5, 1]＝物體清單）、E1 [第幾點 1~20, X 0~159, Y 0~119]（改取樣點）。
//   E0 [camera mode 1~5, option] (switch mode, e.g. [5, 1] = object list), E1 [point 1~20, X 0~159, Y 0~119] (move a sample point).
// 模式編號 / mode numbers：11~14 顏色追蹤、21~23 座標取色、30 照順序給色號、41~43 循線、51／52 物體偵測（清單／詳細）。
//   11~14 colour tracking, 21~23 colour at sample points, 30 colour order (left to right), 41~43 line following (black/white/coloured line),
//   51/52 object detection (list/detail).
#ifndef MBC_UNICAM_H
#define MBC_UNICAM_H
#include <Arduino.h>
#include <Wire.h>

// ==== MBC_UNICAM_TOP_BEGIN ====
// 神攝手的 I2C 位址（門牌號碼）
// I2C address of the camera
const uint8_t ADDR = 0x4C;
// 「讀不到／沒有這個值」的代號
// Marks "could not read" or "no such value"
const int16_t MBC_NONE = -32768;
// 小幫手的宣告（實作和說明在最下面）
// Declaration only (code and explanation are at the bottom)
bool mbcWrite(uint8_t addr, uint8_t id, const uint8_t *p = NULL, uint8_t n = 0);

// 一個色塊（顏色追蹤，模式 11~14）：x 0~159、y 0~119 外框中心像素（0 = 沒找到）、w、h 寬高像素、
//   count 這個顏色有幾塊、area 佔畫面面積 %（有找到至少是 1）；這個模式沒給的值是 -1
// One colour blob (colour tracking, modes 11~14): x 0~159, y 0~119 = centre of its box in pixels (0 = not found),
//   w, h = box size in pixels, count = number of blobs of this colour, area = % of the picture (at least 1 when found);
//   values this mode does not give are -1
struct UcBlob { int16_t x, y, w, h, count, area; };

// 一個取樣點（座標取色，模式 21~23）：h 色相碼 0~255、s 飽和度 0~100、v 明度 0~100；這個模式沒給的是 -1，沒設定位置的點都是 0
//   色相碼：0~240 色相（紅 0、黃 40、綠 80、青 120、藍 160、紫 200）、241~248 灰到白（248＝白）、249~255 黑
// One sample point (modes 21~23): h = hue code 0~255, s = saturation 0~100, v = brightness 0~100;
//   values this mode does not give are -1, a point without a position gives all 0
//   Hue code: 0~240 hue (red 0, yellow 40, green 80, cyan 120, blue 160, purple 200), 241~248 grey to white (248 = white), 249~255 black
struct UcSpot { int16_t h, s, v; };

// 循線 14 個值（模式 41~43），線在左 = 負：
//   nearOff、midOff、farOff 近／中／遠偏移 -100~100（沒看到線是 0，要配合 flags 看）
//   angle 線的角度 -90~90（往右前方斜 = 正）、width 近處線寬 0~100 %、flags 哪幾段看得到線：近 1＋中 2＋遠 4（0~7）
//   junction 路口：0 無、1 十字、2 T、3 左、4 右、5 盡頭；junctionDist 路口距離 0~100 %（0 = 近、100 = 畫面最上緣，沒路口也是 0）
//   leftEdge、rightEdge 近處線的左緣、右緣 -100~100；farWidth 遠處線寬 0~100 %
//   marker 最近穿過的彩色標記線是目標色幾號 1~16（0 = 還沒有）、markerCount 穿過幾條 0~99（99 之後回 0）
//   lost 線從哪邊不見：0 線還在、1 左、2 右
// Line following, 14 values (modes 41~43), line on the left = negative:
//   nearOff, midOff, farOff = near / middle / far offset -100~100 (0 when no line is seen, so check flags too)
//   angle = line angle -90~90 (leaning to the front right = positive), width = near line width 0~100 %,
//   flags = where the line is visible: near 1 + middle 2 + far 4 (0~7)
//   junction: 0 none, 1 cross, 2 T, 3 left, 4 right, 5 end of line; junctionDist = 0~100 % (0 = near, 100 = top of the picture, 0 if no junction)
//   leftEdge, rightEdge = left / right edge of the near line -100~100; farWidth = far line width 0~100 %
//   marker = target colour number 1~16 of the last coloured marker line crossed (0 = none yet), markerCount = markers crossed 0~99 (back to 0 after 99)
//   lost = which side the line left: 0 still visible, 1 left, 2 right
struct UcLine { int16_t nearOff, midOff, farOff, angle, width, flags, junction, junctionDist,
                leftEdge, rightEdge, farWidth, marker, markerCount, lost; };

// 一個物體（模式 51／52）：code 物體代碼＝色號×10＋形狀（0 = 沒有）、color 目標色 1~8、
//   shape 形狀：0 其他、1 圓、2 橢圓、3 三角、4 正方、5 長方、6 五邊、7 六邊、8 星、9 梯形
//   x、y 質心像素、w、h 外框寬高像素、area 佔畫面面積 %、angle 長邊的角度 0~179（往右 = 0、往畫面下方轉為正）
//   vertices 頂點數（圓、橢圓是 0）、trackId 追蹤編號 1~255（同一個物體不會變）；模式 51 沒給的是 -1
// One object (modes 51/52): code = colour x 10 + shape (0 = none), color = target colour 1~8,
//   shape: 0 other, 1 circle, 2 ellipse, 3 triangle, 4 square, 5 rectangle, 6 pentagon, 7 hexagon, 8 star, 9 trapezoid
//   x, y = centre of mass in pixels, w, h = box size in pixels, area = % of the picture,
//   angle = angle of the long side 0~179 (right = 0, turning toward the bottom of the picture = positive),
//   vertices = number of corners (0 for circle and ellipse), trackId = 1~255, stays the same for the same object;
//   values mode 51 does not give are -1
struct UcObject { int16_t code, color, shape, x, y, w, h, area, angle, vertices, trackId; };
// ==== MBC_UNICAM_TOP_END ====

// ==== MBC_UNICAM_HELPERS_BEGIN ====
// ============================================================
// 以下是「通訊小幫手」（MBC I2C 協議 v2）＋「神攝手小幫手」。所有範例都一樣，不用改。
//   讀法：寫 [編號] → 等 2 ms → 讀 2×k 個 byte = 從該編號起連續 k 個 int16（小端）
// Communication helpers (MBC I2C protocol v2) + SharpShot Vision helpers. The same in every example, no need to change them.
//   Read: write [id] -> wait 2 ms -> read 2 x k bytes = k int16 values in a row from that id (low byte first)
// ============================================================

// 開始 I2C 通訊（setup 裡呼叫一次）。UNO/Nano：SDA=A4、SCL=A5；ESP32 開發板：GPIO21／22
// Start I2C (call once in setup). UNO/Nano: SDA=A4, SCL=A5; ESP32 board: GPIO21/22
void mbcBegin() {
  Wire.begin();
#if defined(WIRE_HAS_TIMEOUT)
  Wire.setWireTimeout(25000, true);      // 線沒接好時不會卡住 / does not hang when a wire is loose
#endif
}

// 從編號 id 起連續讀 k 個值放進 out。addr = I2C 位址（神攝手填 ADDR）、k = 1~16、out 至少要有 k 格
//   全部讀到回傳 true；沒讀到回傳 false，out 不變
// Read k values in a row, starting at id, into out. addr = I2C address (use ADDR for the camera), k = 1~16, out needs room for k values
//   Returns true if all were read; false if not, and out is unchanged
bool mbcReadMany(uint8_t addr, uint8_t id, uint8_t k, int16_t *out) {
  if (k < 1) k = 1;
  if (k > 16) k = 16;                    // 一次最多 16 個值（32 byte） / at most 16 values (32 bytes) at a time
  Wire.beginTransmission(addr);
  Wire.write(id);
  if (Wire.endTransmission() != 0) return false;
  delay(2);                              // 相機一定要等 2 ms 再讀 / the camera needs a 2 ms wait before the read
  uint8_t n = (uint8_t)(2 * k);
  if (Wire.requestFrom(addr, n) != n) return false;
  for (uint8_t i = 0; i < k; i++) {
    uint16_t lo = Wire.read();
    uint16_t hi = Wire.read();
    out[i] = (int16_t)(uint16_t)(lo | (hi << 8));
  }
  return true;
}

// 讀編號 id 的一個值；讀不到、或相機沒有這個編號，回傳 MBC_NONE
// Read the single value of id; returns MBC_NONE if nothing was read or the camera has no such id
int16_t mbcRead(uint8_t addr, uint8_t id) {
  int16_t v;
  return mbcReadMany(addr, id, 1, &v) ? v : MBC_NONE;
}

// 送命令：寫 [id][參數…]。p = 參數陣列、n = 參數個數（沒有參數可以不填）
//   相機有收到回傳 true，沒接好回傳 false；true 不代表命令成功
// Send a command: write [id][parameters...]. p = parameter array, n = number of parameters (leave both out if there are none)
//   Returns true if the camera received it, false if it is not connected; true does not mean the command succeeded
bool mbcWrite(uint8_t addr, uint8_t id, const uint8_t *p, uint8_t n) {
  Wire.beginTransmission(addr);
  Wire.write(id);
  for (uint8_t i = 0; i < n; i++) Wire.write(p[i]);
  return Wire.endTransmission() == 0;
}

// 等感應器準備好（F3 的 bit0 = 1），最多等 ms 毫秒。準備好回傳 true；時間到還沒好、或讀不到，回傳 false
// Wait until the sensor is ready (bit0 of F3 = 1), at most ms milliseconds. Returns true when ready; false on timeout or no connection
bool mbcWaitReady(uint8_t addr, uint16_t ms) {
  unsigned long start = millis();
  while (millis() - start < ms) {
    int16_t f = mbcRead(addr, 0xF3);
    if (f != MBC_NONE && (f & 1)) return true;
    delay(50);
  }
  return false;
}

// ---------- 神攝手 / SharpShot Vision ----------

// 切相機模式（E0）：camMode 1~5、sub 子選項。會存進相機（值沒變不會重寫）
//   camMode 1 顏色追蹤（sub 1~4）、2 座標取色（1~3）、3 照順序給色號（填 0）、4 循線（1 黑線、2 白線、3 色線＝目標色 1）、
//   5 物體偵測（1 清單、2 詳細）。讀值函式的 mode 填 camMode×10＋sub（例 ucSetMode(1, 3) 之後用 13）
//   相機有收到回傳 true，沒接好回傳 false；要確認有沒有切成功，用 ucModeNumber() 讀回來看
// Switch the camera mode (E0): camMode 1~5, sub = option. Saved in the camera (not rewritten if nothing changed)
//   camMode 1 colour tracking (sub 1~4), 2 colour at sample points (1~3), 3 colour order (use 0), 4 line following
//   (1 black, 2 white, 3 coloured line = target colour 1), 5 object detection (1 list, 2 detail).
//   The read functions take mode = camMode x 10 + sub (e.g. 13 after ucSetMode(1, 3)).
//   Returns true if the camera received it, false if it is not connected; to check that the mode changed, read ucModeNumber()
bool ucSetMode(uint8_t camMode, uint8_t sub) {
  uint8_t p[2] = { camMode, sub };
  bool ok = mbcWrite(ADDR, 0xE0, p, 2);
  delay(50);                             // 給相機一點時間換模式 / give the camera a moment to switch
  return ok;
}

// 改取樣點位置（E1）：n 第幾點 1~20、x 0~159、y 0~119。會存進相機。相機有收到回傳 true，沒接好回傳 false
// Move a sample point (E1): n = point 1~20, x 0~159, y 0~119. Saved in the camera. Returns true if the camera received it, false if it is not connected
bool ucSetPoint(uint8_t n, uint8_t x, uint8_t y) {
  uint8_t p[3] = { n, x, y };
  return mbcWrite(ADDR, 0xE1, p, 3);
}

// 相機目前的模式編號（例 13 = 顏色追蹤 ③）；讀不到回傳 MBC_NONE
// The mode number the camera is in now (e.g. 13 = colour tracking 3); MBC_NONE if it cannot be read
int16_t ucModeNumber() {
  return mbcRead(ADDR, 0x01);
}

// 顏色追蹤每色佔幾個值：mode 11 → 2、12 → 3、13 → 4、14 → 6；其他模式回傳 0
// Colour tracking, number of values per colour: mode 11 -> 2, 12 -> 3, 13 -> 4, 14 -> 6; any other mode returns 0
uint8_t ucStride(uint8_t mode) {
  if (mode == 11) return 2;              // X Y
  if (mode == 12) return 3;              // X Y 數量 / X Y count
  if (mode == 13) return 4;              // X Y 面積 數量 / X Y area count
  if (mode == 14) return 6;              // X Y 寬 高 數量 面積 / X Y width height count area
  return 0;
}

// 讀目標色 color（1~16）的色塊放進 b；mode = 你切的模式編號 11~14。讀到回傳 true，沒看到這個顏色時 b.x、b.y 是 0
//   沒讀到、mode 或 color 不對，回傳 false，b 不變
// Read the blob of target colour color (1~16) into b; mode = the mode you set, 11~14. Returns true if it was read;
//   b.x and b.y are 0 when the colour is not in view. Returns false if nothing was read or mode / color is wrong, and b is unchanged
bool ucReadBlob(uint8_t mode, uint8_t color, UcBlob &b) {
  uint8_t k = ucStride(mode);
  if (k == 0 || color < 1 || color > 16) return false;
  int16_t d[6];
  if (!mbcReadMany(ADDR, 0x10 + (color - 1) * k, k, d)) return false;
  b.x = d[0]; b.y = d[1];
  b.w = -1; b.h = -1; b.count = -1; b.area = -1;
  if (mode == 12) b.count = d[2];
  if (mode == 13) { b.area = d[2]; b.count = d[3]; }
  if (mode == 14) { b.w = d[2]; b.h = d[3]; b.count = d[4]; b.area = d[5]; }
  return true;
}

// 16 個目標色裡找到幾色 0~16（mode 11~14）；讀不到或 mode 不對回傳 MBC_NONE
// How many of the 16 target colours are in view, 0~16 (mode 11~14); MBC_NONE if it cannot be read or mode is wrong
int16_t ucColorsFound(uint8_t mode) {
  uint8_t k = ucStride(mode);
  if (k == 0) return MBC_NONE;
  return mbcRead(ADDR, 0x10 + 16 * k);
}

// 讀取樣點 point（1~16）放進 p；mode = 21（色相）、22（＋飽和度）、23（＋明度）。讀到回傳 true
//   沒讀到、mode 或 point 不對，回傳 false，p 不變
// Read sample point point (1~16) into p; mode = 21 (hue), 22 (+ saturation), 23 (+ brightness). Returns true if it was read
//   Returns false if nothing was read or mode / point is wrong, and p is unchanged
bool ucReadSpot(uint8_t mode, uint8_t point, UcSpot &p) {
  if (mode < 21 || mode > 23 || point < 1 || point > 16) return false;
  uint8_t k = mode - 20;                 // 21 → 1 個值、22 → 2、23 → 3 / 21 -> 1 value, 22 -> 2, 23 -> 3
  int16_t d[3];
  if (!mbcReadMany(ADDR, 0x10 + (point - 1) * k, k, d)) return false;
  p.h = d[0];
  p.s = (k >= 2) ? d[1] : -1;
  p.v = (k >= 3) ? d[2] : -1;
  return true;
}

// 照順序給色號（模式 30）：hues 放由左到右每塊的色相碼（最多 maxN 個、≤16，陣列至少要有 maxN 格），回傳放了幾個
//   total = 畫面裡的總塊數，可能比放進去的多；讀不到時 total = MBC_NONE、回傳 0
// Colour order (mode 30): hues gets the hue code of each blob from left to right (at most maxN, up to 16; the array needs room for maxN).
//   Returns how many were stored. total = number of blobs in the picture, can be more than were stored;
//   if nothing can be read, total = MBC_NONE and 0 is returned
uint8_t ucReadOrder(int16_t *hues, uint8_t maxN, int16_t &total) {
  int16_t d[16];
  total = mbcRead(ADDR, 0x20);
  if (total == MBC_NONE || !mbcReadMany(ADDR, 0x10, 16, d)) { total = MBC_NONE; return 0; }
  uint8_t n = (total < 16) ? (uint8_t)total : 16;
  if (n > maxN) n = maxN;
  for (uint8_t i = 0; i < n; i++) hues[i] = d[i];
  return n;
}

// 循線（模式 41~43）：一次讀 14 個值放進 l（每個值的意思看最上面的 UcLine）。讀到回傳 true；沒讀到回傳 false，l 不變
//   這個函式不檢查相機模式，要先切到 41~43
// Line following (modes 41~43): read all 14 values into l (see UcLine at the top for their meaning). Returns true if they were read;
//   false if not, and l is unchanged. The camera mode is not checked here, so switch to 41~43 first
bool ucReadLine(UcLine &l) {
  int16_t d[14];
  if (!mbcReadMany(ADDR, 0x10, 14, d)) return false;
  l.nearOff = d[0]; l.midOff = d[1]; l.farOff = d[2]; l.angle = d[3];
  l.width = d[4]; l.flags = d[5]; l.junction = d[6]; l.junctionDist = d[7];
  l.leftEdge = d[8]; l.rightEdge = d[9]; l.farWidth = d[10];
  l.marker = d[11]; l.markerCount = d[12]; l.lost = d[13];
  return true;
}

// 物體偵測每個物體佔幾個值：mode 51 → 4（色號 形狀 X Y）、52 → 10（再加 寬 高 面積 角度 頂點數 追蹤編號）；其他模式回傳 0
// Object detection, number of values per object: mode 51 -> 4 (colour shape X Y), 52 -> 10 (plus width height area angle vertices track id);
//   any other mode returns 0
uint8_t ucObjStride(uint8_t mode) {
  if (mode == 51) return 4;
  if (mode == 52) return 10;
  return 0;
}

// 讀物體 i（1~8，1 = 面積最大）放進 o；mode = 51 或 52。讀到回傳 true，沒有這個物體時 o.code 是 0
//   沒讀到、mode 或 i 不對，回傳 false，o 不變
// Read object i (1~8, 1 = largest area) into o; mode = 51 or 52. Returns true if it was read; o.code is 0 when there is no such object
//   Returns false if nothing was read or mode / i is wrong, and o is unchanged
bool ucReadObject(uint8_t mode, uint8_t i, UcObject &o) {
  uint8_t k = ucObjStride(mode);
  if (k == 0 || i < 1 || i > 8) return false;
  int16_t d[10];
  if (!mbcReadMany(ADDR, 0x10 + (i - 1) * k, k, d)) return false;
  o.color = d[0]; o.shape = d[1]; o.x = d[2]; o.y = d[3];
  o.code = (d[0] > 0) ? d[0] * 10 + d[1] : 0;
  o.w = -1; o.h = -1; o.area = -1; o.angle = -1; o.vertices = -1; o.trackId = -1;
  if (mode == 52) { o.w = d[4]; o.h = d[5]; o.area = d[6]; o.angle = d[7]; o.vertices = d[8]; o.trackId = d[9]; }
  return true;
}

// 畫面裡有幾個物體 0~8（mode 51 或 52）；讀不到或 mode 不對回傳 MBC_NONE
// Number of objects in the picture 0~8 (mode 51 or 52); MBC_NONE if it cannot be read or mode is wrong
int16_t ucObjectCount(uint8_t mode) {
  uint8_t k = ucObjStride(mode);
  if (k == 0) return MBC_NONE;
  return mbcRead(ADDR, 0x10 + 8 * k);
}

// 形狀編號 s（0~9）→ 英文名稱：0 其他、1 圓、2 橢圓、3 三角、4 正方、5 長方、6 五邊、7 六邊、8 星、9 梯形；其他數字回傳 "?"
// Shape number s (0~9) -> English name: 0 other 1 circle 2 ellipse 3 triangle 4 square 5 rectangle 6 pentagon 7 hexagon 8 star 9 trapezoid;
//   any other number returns "?"
const char *ucShapeName(int16_t s) {
  switch (s) {
    case 0: return "other";    case 1: return "circle";    case 2: return "ellipse";  case 3: return "triangle";
    case 4: return "square";   case 5: return "rectangle"; case 6: return "pentagon"; case 7: return "hexagon";
    case 8: return "star";     case 9: return "trapezoid";
  }
  return "?";
}

// 色相碼 h（0~255）→ 顏色代號：1 紅 2 橙 3 黃 4 綠 5 青 6 藍 7 紫 8 白／灰 9 黑
//   先確認有讀到再用：MBC_NONE、-1 和沒設定的取樣點（0）都會算成 1 紅
// Hue code h (0~255) -> colour number: 1 red 2 orange 3 yellow 4 green 5 cyan 6 blue 7 purple 8 white/grey 9 black
//   Check that the value was really read first: MBC_NONE, -1 and a sample point without a position (0) all come out as 1 red
uint8_t ucColorCode(int16_t h) {
  if (h > 248) return 9;
  if (h > 240) return 8;
  if (h < 12 || h >= 220) return 1;
  if (h < 28) return 2;
  if (h < 56) return 3;
  if (h < 100) return 4;
  if (h < 140) return 5;
  if (h < 180) return 6;
  return 7;
}
// ==== MBC_UNICAM_HELPERS_END ====

#endif
