<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/cam_school.json 產生（mblock），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/esp32cam/mblock/mblock5.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/esp32cam/mblock/mblock5.md">SharpShot Vision › mBlock › mBlock 5</a></p>

# Vision Sensor (School Edition) × mBlock 5 (Makeblock edition)

[🔙 Back to Vision Sensor (School Edition)](/en/sensors/esp32cam/index.md)

The Makeblock edition of the Vision Sensor (School Edition) plugs into an RJ25 port on mBot, Ranger, Orion or MegaPi and is read with the **MBC Pro Sensors extension v2** blocks. Installation and usable ports per board: [Makeblock extension](/en/makeblock.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/esp32cam/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/esp32cam/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/esp32cam/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock current" href="/en/sensors/esp32cam/mblock.md">mBlock</a><span class="chip chip-matrix off">MATRIX</span><a class="chip chip-microbit" href="/en/sensors/esp32cam/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/esp32cam/wiring-mbot.svg" alt="Vision Sensor (School Edition) × mBot" loading="lazy"></figure>

Sensor → mBot adapter → RJ25 port on the board (S1 = host TX, S2 = host RX). UART 38400 8N1.

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| SharpShot Vision (legacy) port [port] hue | -1~100 | [`01`](/en/sensors/esp32cam/reference.md#v01) | hue of sample point S1, 0~100 (hue ring 0~240 scaled); −1 = black/white/grey (saturation < 10); 0 when S1 is not set |
| SharpShot Vision (legacy) port [port] saturation | 0~100 | [`02`](/en/sensors/esp32cam/reference.md#v02) | saturation of sample point S1, 0~100 |
| SharpShot Vision (legacy) port [port] brightness | 0~100 | [`03`](/en/sensors/esp32cam/reference.md#v03) | brightness (HSV value) of sample point S1, 0~100 |
| SharpShot Vision (legacy) port [port] motion | 0~100 | [`04`](/en/sensors/esp32cam/reference.md#v04) | whole-frame motion 0~100 (more change = larger) |
| SharpShot Vision (legacy) port [port] blob X | 0~100 | [`05`](/en/sensors/esp32cam/reference.md#v05) | blob centre X 0~100, left = 0; 0 when not found |
| SharpShot Vision (legacy) port [port] blob Y | 0~75 | [`06`](/en/sensors/esp32cam/reference.md#v06) | blob centre Y 0~75, bottom = 0, top = 75; 0 when not found |
| SharpShot Vision (legacy) port [port] blob width | 0~100 | [`07`](/en/sensors/esp32cam/reference.md#v07) | blob width W 0~100; 0 = not found |
| SharpShot Vision (legacy) port [port] blob height | 0~75 | [`08`](/en/sensors/esp32cam/reference.md#v08) | blob height H 0~75; 0 when not found |
| SharpShot Vision (legacy) port [port] blob area | 0~7500 | [`09`](/en/sensors/esp32cam/reference.md#v09) | W×H (0~7500); 0 when not found |
| SharpShot Vision (legacy) port [port] blob found? | 0~1 | [`0A`](/en/sensors/esp32cam/reference.md#v0a) | 1 = a blob of the target colour is in view (W > 0), 0 = none |

## Command blocks

| Block | Id | Meaning |
| :--- | :--- | :--- |
| SharpShot Vision (legacy) port [port] update all values | `FD` | reads the whole value table into a cache (FD pack-all); reporter blocks within the next 10 ms use the cache instead of asking one by one |

## Status blocks

The extension exposes each `F3` bit as a boolean block:

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | always 1 (values freeze while the camera menu is open) |
| b1 | blob found (`found`) | same as value 0A |

## Packet format (for your own decoder)

<figure class="ref-fig"><img src="/images/figures/common/packet-mblock.svg" alt="mBlock 3-byte packet" loading="lazy"></figure>

| Action | Format |
| :--- | :--- |
| Read one value | send [id] → reply [low][high][id^low^high] |
| Write command | E0~EE: once all parameters arrive the sensor replies [00][00][id], then runs the command; an incomplete command is dropped after 20 ms |
| Unknown id | [00][80][id^0x80] (= -32768) |
| Pack all (FD) | Send `[FD]` → reply `[AA][0A][10 × int16 LE][xor]`, xor = AA ^ N ^ all data bytes; content = this value table in ascending id order (shared ids and commands excluded). The extension fetches it once and serves blocks from a 10 ms cache. |
| Shared ids | `F0` device ID, `F1` protocol version, `F2` firmware version, `F3` status flags |

<figure class="ref-fig"><img src="/images/figures/common/packet-fd.svg" alt="FD pack-all packet" loading="lazy"></figure>
