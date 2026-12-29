<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（ps4 × matrix × arduino），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: ps4/matrix/arduino -->
# 掌控者 PS4/PS5 × MATRIX × Arduino 函式庫

> [!IMPORTANT]
> **這包只給「MATRIX 版感應器＋MATRIX Mini R4」用。** 它跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>下載 Arduino 函式庫（ZIP，84 KB）</a></p>

版本 1.0.0。8 款 MATRIX 版感應器共用這一包，附 12 支範例和中英文註解，MIT 授權。

> [!NOTE]
> 測試狀態：測試中

## 要買哪個版本、怎麼接

買 **MATRIX 版**的掌控者 PS4/PS5，用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 **I2C1～I2C4** 任一個埠。

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-matrix.svg" alt="掌控者 PS4/PS5 × MATRIX Mini R4" loading="lazy"></figure>

## 安裝與設定

<!-- setup: _build/guides/software/matrix-arduino.zh.md + _build/guides/product/ps4/matrix-arduino.zh.md {"product":"掌控者 PS4/PS5","edition":"MATRIX 版","port":"I2C1","lib":"","libUrl":"","addr":"0x42","cls":"MBC_MiniR4_PS4","obj":"pad","example":"PS4_Read"} -->

## 最短的程式

```cpp
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

MBC_MiniR4_PS4 pad(1);              // 1 = I2C1，可以改 2、3、4

void setup() {
  Serial.begin(115200);
  MiniR4.begin();
  while (!pad.begin()) {            // 找到感應器才往下走
    Serial.println(pad.errorText());
    delay(500);
  }
}

void loop() {
  if (!pad.update()) return;        // 讀新資料；失敗就不要用
  if (pad.padConnected()) Serial.println(pad.leftY());   // 左搖桿上下，-100 ～ +100
}
```

1. `begin()` 要寫在 `MiniR4.begin()` 後面。
2. 每次要新的數字，就先叫一次 `update()`。
3. 同一支程式可以一起用 `MiniR4` 的馬達、按鈕和螢幕。

## 讀不到資料怎麼辦

`begin()` 或 `update()` 回 `false`，就是這次沒拿到資料。這時數字函式都回 `MBC_MINIR4_NO_DATA`（-32768），是／否的函式回 `false`，不會給你舊資料。**機器人請在這時停車。**

把 `errorText()` 印出來，就知道原因：

| 訊息 | 意思 | 怎麼辦 |
| :--- | :--- | :--- |
| `no sensor on this port` | 這一埠沒有感應器回應 | 檢查埠號和接線；確認買的是 MATRIX 版 |
| `a different sensor is connected` | 接到別款感應器 | 改用那一款的類別，或換成正確的埠號 |
| `sensor firmware is too old` | 感應器比較早出貨，沒有這個功能 | 看 [較早出貨的感應器](#較早出貨的感應器)，或跟我們聯絡 |
| `begin() has not succeeded` | 還沒找到感應器就先讀了 | 等 `begin()` 回 `true` 再叫 `update()` |
| `port must be 1, 2, 3 or 4` | 程式裡的埠號寫錯 | 改成 1～4 |
| `Mini R4 I2C ports do not answer` | Mini R4 的 I2C 埠沒有回應 | `MiniR4.begin()` 要寫在前面；再重開電源 |
| `incomplete data` | 資料沒收完整 | 偶爾一次沒關係；一直出現就檢查線 |
| `checksum error` | 資料傳錯了 | 同上 |

## 讀值

先叫 `update()`，回 `true` 之後再用下面的函式。

### 掌控者 PS4/PS5的函式

手把沒連上接收器時，按鍵都是放開、搖桿都是 0。遙控機器人請先看 `padConnected()`，沒連上就停車。

| 函式 | 範圍 | 說明 |
| :--- | :--- | :--- |
| `padConnected()` | 是／否 | 手把有沒有連上接收器 |
| `leftX()` `leftY()` `rightX()` `rightY()` | -100 ~ +100 | 左搖桿、右搖桿；右、上 = 正 |
| `up()` `down()` `left()` `right()` | 是／否 | 方向鍵，按著 = `true` |
| `triangle()` `circle()` `cross()` `square()` | 是／否 | ▲ ● ✕ ■ |
| `l1()` `l2()` `l3()` `r1()` `r2()` `r3()` | 是／否 | 肩鍵；L3、R3 是把搖桿往下按 |
| `select()` `start()` | 是／否 | SHARE = `select()`、OPTIONS = `start()` |
| `battery()` | 0 ~ 100 % | 手把電量 |
| `pairing()` `paired()` | 是／否 | 正在配對、已經記住手把 |
| `leftXRaw()` `leftYRaw()` `rightXRaw()` `rightYRaw()` | 0 ~ 99 | 搖桿原始值，50 = 中間 |
| `buttons()` | 0 ~ 65535 | 16 個按鍵合成一個數 |
| `pressed(MBC_PAD_UP)` | 是／否 | 單獨問一個按鍵 |

### 每一款都有的函式

| 函式 | 說明 |
| :--- | :--- |
| <span class="nw">`begin()`</span> | 找感應器，最多等 3 秒；回 `true` = 找到這一款 |
| <span class="nw">`update()`</span> | 讀一次新資料；回 `true` = 成功。資料有錯會自動重讀，最多 3 次 |
| <span class="nw">`ok()`</span> | 最近一次 `update()` 有沒有成功 |
| <span class="nw">`errorText()`</span> | 失敗的原因（英文） |
| <span class="nw">`lastError()`</span> | 失敗的原因（代碼） |
| <span class="nw">`errorCount()`</span> | 失敗了幾次 |
| <span class="nw">`dataAge()`</span> | 上次讀到資料，到現在幾 ms |
| <span class="nw">`isOldFirmware()`</span> | `true` = 較早出貨的感應器，有些數值沒有 |
| `port()` `rawFrame()` | 埠號、最近一包原始資料（除錯用） |

### 較早出貨的感應器

函式庫會自己處理，程式不會卡住。差別如下：

- `errorText()` 出現 `sensor firmware is too old`，表示接收器的韌體比較早，不能用這包，請跟我們聯絡。

## 範例

裝好函式庫之後，Arduino IDE 的「檔案 → 範例 → MBC_MiniR4_Sensors」裡就有這些範例，打開就能上傳。

### 讀按鍵和搖桿 <small>PS4_Read</small>

按哪個鍵、搖桿推到哪，都印在序列埠監控視窗。

```cpp
/*
 * PS4_Read
 * 掌控者 PS4：讀手把的按鍵和搖桿。
 * PS4 gamepad receiver: read the buttons and sticks.
 *
 * 做什麼：每 0.05 秒讀一次接收器，把搖桿的位置、手把電量和按著的鍵印到電腦上
 * 需要：MATRIX Mini R4、掌控者 PS4 接收器（MATRIX 版）、PS4 手把、
 *   原廠 MatrixMiniR4 函式庫和這一包函式庫
 * 接線：接收器接 Mini R4 的 I2C1 埠
 * 板子：在 Arduino IDE 選 Arduino UNO R4 WiFi
 * 看結果：上傳後打開序列埠監控視窗，速度選 115200，
 *   推搖桿、按按鍵，看數字和文字怎麼變
 *
 * What it does: reads the receiver every 0.05 seconds and prints the stick positions, the battery level and the pressed
 *   buttons to the PC
 * You need: a MATRIX Mini R4, a PS4 gamepad receiver (MATRIX edition), a PS4 gamepad,
 *   the original MatrixMiniR4 library and this library
 * Wiring: receiver on port I2C1 of the Mini R4
 * Board: select Arduino UNO R4 WiFi in the Arduino IDE
 * See the result: after uploading, open the Serial Monitor at 115200 baud,
 *   then move the sticks and press buttons and watch the output
 */
#include <MatrixMiniR4.h>
#include <MBC_MiniR4_Sensors.h>

// 1 = 接在 I2C1；接別的埠就改成 2、3、4。
// 1 = port I2C1; use 2, 3 or 4 for another port.
MBC_MiniR4_PS4 pad(1);

void setup() {
  // 開啟序列埠，用來在電腦上看數字；再啟動 Mini R4。
  // Open the serial port to see the numbers on the PC, then start the Mini R4.
  Serial.begin(115200);
  MiniR4.begin();
  // 找不到接收器就印出原因，每 0.5 秒再試一次。
  // If the receiver is not found, print the reason and try again every 0.5 seconds.
  while (!pad.begin()) {
    Serial.print("Receiver: ");
    Serial.println(pad.errorText());
    delay(500);
  }
}

void loop() {
  // 讀不到接收器：印出原因並重來。用在機器人上時，這裡要停車。
  // The receiver cannot be read: print the reason and start over. On a robot, stop the motors here.
  if (!pad.update()) {
    Serial.println(pad.errorText());
    delay(200);
    return;
  }
  // 接收器正常，但手把沒連上。用在機器人上時，這裡也要停車。
  // The receiver works, but the gamepad is not linked. On a robot, stop the motors here too.
  if (!pad.padConnected()) {
    Serial.println("Gamepad not connected");
    delay(200);
    return;
  }

  // 左右搖桿，-100~+100，放開 = 0；往右、往上 = 正。
  // Both sticks, -100..+100, released = 0; right and up = positive.
  Serial.print("LX=");
  Serial.print(pad.leftX());
  Serial.print(" LY=");
  Serial.print(pad.leftY());
  Serial.print(" RX=");
  Serial.print(pad.rightX());
  Serial.print(" RY=");
  Serial.print(pad.rightY());
  // 手把電量，0~100 %。
  // Battery level of the gamepad, 0..100 %.
  Serial.print(" battery=");
  Serial.print(pad.battery());
  // 印出現在按著的每一個鍵：方向鍵、形狀鍵、肩鍵、搖桿往下按、功能鍵。
  // Print every button that is pressed now: direction, shape, shoulder, stick-press and function buttons.
  if (pad.up()) Serial.print(" UP");
  if (pad.down()) Serial.print(" DOWN");
  if (pad.left()) Serial.print(" LEFT");
  if (pad.right()) Serial.print(" RIGHT");
  if (pad.triangle()) Serial.print(" TRIANGLE");
  if (pad.circle()) Serial.print(" CIRCLE");
  if (pad.cross()) Serial.print(" CROSS");
  if (pad.square()) Serial.print(" SQUARE");
  if (pad.l1()) Serial.print(" L1");
  if (pad.r1()) Serial.print(" R1");
  if (pad.l2()) Serial.print(" L2");
  if (pad.r2()) Serial.print(" R2");
  if (pad.l3()) Serial.print(" L3");
  if (pad.r3()) Serial.print(" R3");
  if (pad.select()) Serial.print(" SELECT");
  if (pad.start()) Serial.print(" START");
  Serial.println();
  delay(50);
}
```

## 其他問題

- **會影響 MATRIXblock 嗎？** 不會，這包不會改到原廠 MatrixMiniR4 的檔案。Mini R4 一次只能放一支程式，後上傳的會蓋掉前一支。
- **可以接好幾個感應器嗎？** 可以，一個埠接一個，四個 I2C 埠可以接四個，不用改位址。
- **手上的是「Arduino 版」（通用 I2C 版）？** 那要用另一套程式，看 [Arduino 的說明](/sensors/ps4/arduino/ide.md)。
- **程式偶爾卡住 1 秒？** 執行時拔插感應器會這樣。先關電源，再插或拔。
- **這是 MATRIX 原廠出的嗎？** 不是，這包由 MBC Robot 製作，MIT 授權。

## 下載

- [Mini R4 的 Arduino 函式庫 MBC_MiniR4_Sensors-1.0.0.zip](/downloads/MBC_MiniR4_Sensors-1.0.0.zip)
- [下載中心（全部產品的函式庫、韌體、型錄）](/downloads.md)

