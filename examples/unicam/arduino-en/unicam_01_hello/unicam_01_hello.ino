/*
 * SharpShot Vision x Arduino  Example 1: Is it connected?
 * ------------------------------------------------------------
 * Camera menu: camera mode 1 Colour tracking, option 3 Standard (the sketch also switches it with E0)
 *
 * What does this example do?
 *   1. Read F0 device ID: low byte = 0x4C (address), high byte hw0 = 3 means "current SharpShot Vision"
 *      (hw0 = 1 is the School version, 2 is the WRO version; they read differently)
 *   2. Read F2 firmware version (100 = 1.0)
 *   3. Switch the camera to "mode 13" with the E0 command, then read 0x01 to confirm
 *   4. Then print the current mode number every second (it follows the camera menu too)
 *
 * Mode number = camera mode x 10 + option:
 *   11~14 colour tracking, 21~23 spot colour, 30 colour order, 41~43 line following, 51/52 object detection
 *
 * You need: SharpShot Vision (I2C firmware), Arduino UNO / Nano / UNO R4 or ESP32.
 *
 * Wiring (the I2C pins are provisional until bench testing):
 *   camera 5V  -> external 5V (power bank or adapter, 2 A or more; do not draw it from the Arduino 5V pin)
 *   camera GND -> Arduino GND (the external supply GND too)
 *   camera IO3 (SDA) -> A4   camera IO1 (SCL) -> A5      (UNO / Nano)
 *   UNO R4: SDA / SCL pins; ESP32: GPIO 21 (SDA) / GPIO 22 (SCL)
 *   Note: use the "I2C" firmware. IO1/IO3 are shared with the LEGO serial version; the firmware is one or the other.
 *
 * How to see the result: after uploading, open the Serial Monitor at 115200 baud.
 */

#include <Wire.h>                        // built-in Arduino I2C library

// ==== MBC_UNICAM_TOP_BEGIN ====
// I2C address of the camera
const uint8_t ADDR = 0x4C;
// Marks "could not read" or "no such value"
const int16_t MBC_NONE = -32768;
// Declaration only (code and explanation are at the bottom)
bool mbcWrite(uint8_t addr, uint8_t id, const uint8_t *p = NULL, uint8_t n = 0);

// One colour blob (colour tracking, modes 11~14): x 0~159, y 0~119 = centre of its box in pixels (0 = not found),
//   w, h = box size in pixels, count = number of blobs of this colour, area = % of the picture (at least 1 when found);
//   values this mode does not give are -1
struct UcBlob { int16_t x, y, w, h, count, area; };

// One sample point (modes 21~23): h = hue code 0~255, s = saturation 0~100, v = brightness 0~100;
//   values this mode does not give are -1, a point without a position gives all 0
//   Hue code: 0~240 hue (red 0, yellow 40, green 80, cyan 120, blue 160, purple 200), 241~248 grey to white (248 = white), 249~255 black
struct UcSpot { int16_t h, s, v; };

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

// One object (modes 51/52): code = colour x 10 + shape (0 = none), color = target colour 1~8,
//   shape: 0 other, 1 circle, 2 ellipse, 3 triangle, 4 square, 5 rectangle, 6 pentagon, 7 hexagon, 8 star, 9 trapezoid
//   x, y = centre of mass in pixels, w, h = box size in pixels, area = % of the picture,
//   angle = angle of the long side 0~179 (right = 0, turning toward the bottom of the picture = positive),
//   vertices = number of corners (0 for circle and ellipse), trackId = 1~255, stays the same for the same object;
//   values mode 51 does not give are -1
struct UcObject { int16_t code, color, shape, x, y, w, h, area, angle, vertices, trackId; };
// ==== MBC_UNICAM_TOP_END ====

unsigned long lastPrint = 0;

void setup() {
  Serial.begin(115200);
  mbcBegin();
  delay(500);
  if (!mbcWaitReady(ADDR, 8000)) {        // wait up to 8 s for the camera to boot
    Serial.println(F("Camera not found! Please check:"));
    Serial.println(F(" 1. The camera has external 5V and its GND is joined to the Arduino GND"));
    Serial.println(F(" 2. IO3 goes to SDA, IO1 goes to SCL (swap them if reversed)"));
    Serial.println(F(" 3. The camera runs the I2C firmware"));
    while (true) {}                      // stop here
  }

  // Read F0~F3 at once: [0] device ID [1] protocol version [2] firmware version [3] status flags
  int16_t id[4];
  if (!mbcReadMany(ADDR, 0xF0, 4, id)) { Serial.println(F("Cannot read F0~F3")); while (true) {} }
  uint8_t addrLow = id[0] & 0xFF;        // low byte: factory address
  uint8_t hw0 = (id[0] >> 8) & 0xFF;     // high byte: which version (3 = current SharpShot Vision)
  Serial.print(F("Address 0x")); Serial.print(addrLow, HEX);
  Serial.print(F("  hw0=")); Serial.print(hw0);
  if (addrLow == 0x4C && hw0 == 3) Serial.println(F("  -> SharpShot Vision OK"));
  else if (hw0 == 1) Serial.println(F("  -> this is the School version, use the School examples"));
  else if (hw0 == 2) Serial.println(F("  -> this is the WRO version (HUE12), use the WRO examples"));
  else Serial.println(F("  -> unknown version"));
  Serial.print(F("Protocol version ")); Serial.print(id[1]);
  Serial.print(F("  Firmware ")); Serial.print(id[2] / 100);
  Serial.print('.'); Serial.println(id[2] % 100);

  // E0 switch: camera mode 1 (colour tracking), option 3 (standard XY + area) -> mode number 13
  ucSetMode(1, 3);                       // 👉 You can change this: e.g. ucSetMode(4, 1) = black line
  delay(200);
  Serial.print(F("Mode number after switching: "));
  Serial.println(ucModeNumber());        // should print 13
}

void loop() {
  if (millis() - lastPrint >= 1000) {    // print once per second
    lastPrint = millis();
    // 0x01~0x04: [0] mode number [1] option [2] colours taught [3] values in this layer
    int16_t m[4];
    if (!mbcReadMany(ADDR, 0x01, 4, m)) { Serial.println(F("Cannot read the camera")); return; }
    Serial.print(F("Mode number ")); Serial.print(m[0]);
    Serial.print(F("  option ")); Serial.print(m[1]);
    Serial.print(F("  taught ")); Serial.print(m[2]);
    Serial.print(F(" colours  values in this layer ")); Serial.println(m[3]);
  }
  delay(20);
}

// ==== MBC_UNICAM_HELPERS_BEGIN ====
// ============================================================
// Communication helpers (MBC I2C protocol v2) + SharpShot Vision helpers. The same in every example, no need to change them.
//   Read: write [id] -> wait 2 ms -> read 2 x k bytes = k int16 values in a row from that id (low byte first)
// ============================================================

// Start I2C (call once in setup). UNO/Nano: SDA=A4, SCL=A5; ESP32 board: GPIO21/22
void mbcBegin() {
  Wire.begin();
#if defined(WIRE_HAS_TIMEOUT)
  Wire.setWireTimeout(25000, true);      // does not hang when a wire is loose
#endif
}

// Read k values in a row, starting at id, into out. addr = I2C address (use ADDR for the camera), k = 1~16, out needs room for k values
//   Returns true if all were read; false if not, and out is unchanged
bool mbcReadMany(uint8_t addr, uint8_t id, uint8_t k, int16_t *out) {
  if (k < 1) k = 1;
  if (k > 16) k = 16;                    // at most 16 values (32 bytes) at a time
  Wire.beginTransmission(addr);
  Wire.write(id);
  if (Wire.endTransmission() != 0) return false;
  delay(2);                              // the camera needs a 2 ms wait before the read
  uint8_t n = (uint8_t)(2 * k);
  if (Wire.requestFrom(addr, n) != n) return false;
  for (uint8_t i = 0; i < k; i++) {
    uint16_t lo = Wire.read();
    uint16_t hi = Wire.read();
    out[i] = (int16_t)(uint16_t)(lo | (hi << 8));
  }
  return true;
}

// Read the single value of id; returns MBC_NONE if nothing was read or the camera has no such id
int16_t mbcRead(uint8_t addr, uint8_t id) {
  int16_t v;
  return mbcReadMany(addr, id, 1, &v) ? v : MBC_NONE;
}

// Send a command: write [id][parameters...]. p = parameter array, n = number of parameters (leave both out if there are none)
//   Returns true if the camera received it, false if it is not connected; true does not mean the command succeeded
bool mbcWrite(uint8_t addr, uint8_t id, const uint8_t *p, uint8_t n) {
  Wire.beginTransmission(addr);
  Wire.write(id);
  for (uint8_t i = 0; i < n; i++) Wire.write(p[i]);
  return Wire.endTransmission() == 0;
}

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

// SharpShot Vision ----------

// Switch the camera mode (E0): camMode 1~5, sub = option. Saved in the camera (not rewritten if nothing changed)
//   camMode 1 colour tracking (sub 1~4), 2 colour at sample points (1~3), 3 colour order (use 0), 4 line following
//   (1 black, 2 white, 3 coloured line = target colour 1), 5 object detection (1 list, 2 detail).
//   The read functions take mode = camMode x 10 + sub (e.g. 13 after ucSetMode(1, 3)).
//   Returns true if the camera received it, false if it is not connected; to check that the mode changed, read ucModeNumber()
bool ucSetMode(uint8_t camMode, uint8_t sub) {
  uint8_t p[2] = { camMode, sub };
  bool ok = mbcWrite(ADDR, 0xE0, p, 2);
  delay(50);                             // give the camera a moment to switch
  return ok;
}

// Move a sample point (E1): n = point 1~20, x 0~159, y 0~119. Saved in the camera. Returns true if the camera received it, false if it is not connected
bool ucSetPoint(uint8_t n, uint8_t x, uint8_t y) {
  uint8_t p[3] = { n, x, y };
  return mbcWrite(ADDR, 0xE1, p, 3);
}

// The mode number the camera is in now (e.g. 13 = colour tracking 3); MBC_NONE if it cannot be read
int16_t ucModeNumber() {
  return mbcRead(ADDR, 0x01);
}

// Colour tracking, number of values per colour: mode 11 -> 2, 12 -> 3, 13 -> 4, 14 -> 6; any other mode returns 0
uint8_t ucStride(uint8_t mode) {
  if (mode == 11) return 2;              // X Y
  if (mode == 12) return 3;              // X Y count
  if (mode == 13) return 4;              // X Y area count
  if (mode == 14) return 6;              // X Y width height count area
  return 0;
}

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

// How many of the 16 target colours are in view, 0~16 (mode 11~14); MBC_NONE if it cannot be read or mode is wrong
int16_t ucColorsFound(uint8_t mode) {
  uint8_t k = ucStride(mode);
  if (k == 0) return MBC_NONE;
  return mbcRead(ADDR, 0x10 + 16 * k);
}

// Read sample point point (1~16) into p; mode = 21 (hue), 22 (+ saturation), 23 (+ brightness). Returns true if it was read
//   Returns false if nothing was read or mode / point is wrong, and p is unchanged
bool ucReadSpot(uint8_t mode, uint8_t point, UcSpot &p) {
  if (mode < 21 || mode > 23 || point < 1 || point > 16) return false;
  uint8_t k = mode - 20;                 // 21 -> 1 value, 22 -> 2, 23 -> 3
  int16_t d[3];
  if (!mbcReadMany(ADDR, 0x10 + (point - 1) * k, k, d)) return false;
  p.h = d[0];
  p.s = (k >= 2) ? d[1] : -1;
  p.v = (k >= 3) ? d[2] : -1;
  return true;
}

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

// Object detection, number of values per object: mode 51 -> 4 (colour shape X Y), 52 -> 10 (plus width height area angle vertices track id);
//   any other mode returns 0
uint8_t ucObjStride(uint8_t mode) {
  if (mode == 51) return 4;
  if (mode == 52) return 10;
  return 0;
}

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

// Number of objects in the picture 0~8 (mode 51 or 52); MBC_NONE if it cannot be read or mode is wrong
int16_t ucObjectCount(uint8_t mode) {
  uint8_t k = ucObjStride(mode);
  if (k == 0) return MBC_NONE;
  return mbcRead(ADDR, 0x10 + 8 * k);
}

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
