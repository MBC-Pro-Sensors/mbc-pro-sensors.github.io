<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/ps4.json 產生（mblock），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/ps4/mblock/mblock5.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/ps4/mblock/mblock5.md">Controller PS4/PS5 › mBlock › mBlock 5</a></p>

# Gamepad Receiver PS4/PS5 × mBlock 5 (Makeblock edition)

[🔙 Back to Gamepad Receiver PS4/PS5](/en/sensors/ps4/index.md)

The Makeblock edition of the Gamepad Receiver PS4/PS5 plugs into an RJ25 port on mBot, Ranger, Orion or MegaPi and is read with the **MBC Pro Sensors extension v2** blocks. Installation and usable ports per board: [Makeblock extension](/en/makeblock.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/ps4/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/ps4/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/ps4/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock current" href="/en/sensors/ps4/mblock.md">mBlock</a><a class="chip chip-matrix" href="/en/sensors/ps4/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/en/sensors/ps4/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-mbot.svg" alt="Gamepad Receiver PS4/PS5 × mBot" loading="lazy"></figure>

Sensor → mBot adapter → RJ25 port on the board (S1 = host TX, S2 = host RX). UART 38400 8N1.

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| Controller port [port] 16 buttons | 0~65535 bit | [`01`](/en/sensors/ps4/reference.md#v01) | all buttons in one 16-bit word (PSX layout): bit0 SELECT(SHARE), 1 L3, 2 R3, 3 START(OPTIONS), 4 up, 5 right, 6 down, 7 left, 8 L2, 9 R2, 10 L1, 11 R1, 12 triangle, 13 circle, 14 cross, 15 square; 1 = pressed; 0 when not connected |
| Controller port [port] D-pad | 0~15 bit | [`02`](/en/sensors/ps4/reference.md#v02) | up 1, right 2, down 4, left 8, added when pressed together (0~15) |
| Controller port [port] shape buttons | 0~15 bit | [`03`](/en/sensors/ps4/reference.md#v03) | triangle 1, circle 2, cross 4, square 8, added when pressed together (0~15) |
| Controller port [port] shoulder buttons | 0~15 bit | [`04`](/en/sensors/ps4/reference.md#v04) | L2 1, R2 2, L1 4, R1 8, added when pressed together (0~15) |
| Controller port [port] function buttons | 0~15 bit | [`05`](/en/sensors/ps4/reference.md#v05) | SELECT(SHARE) 1, L3 2, R3 4, START(OPTIONS) 8, added when pressed together (0~15) |
| Controller port [port] gamepad connected? | 0~1 | [`06`](/en/sensors/ps4/reference.md#v06) | 1 = gamepad connected and data seen within 300 ms, 0 = not connected (buttons 0, sticks centred while disconnected) |
| Controller port [port] battery | 0~100 % | [`07`](/en/sensors/ps4/reference.md#v07) | gamepad battery 0~100 (always 0 on the PS2 receiver) |
| Controller port [port] L2 analog | 0~255 | [`08`](/en/sensors/ps4/reference.md#v08) | L2 trigger depth 0~255 (0 when not connected) |
| Controller port [port] R2 analog | 0~255 | [`09`](/en/sensors/ps4/reference.md#v09) | R2 trigger depth 0~255 (0 when not connected) |
| Controller port [port] system buttons | 0~3 bit | [`0A`](/en/sensors/ps4/reference.md#v0a) | b0 PS button, b1 capture (PS5 mute) button; 0 when not connected (always 0 on PS2) |
| Controller port [port] gamepad type | 0~4 | [`0B`](/en/sensors/ps4/reference.md#v0b) | 0 none, 1 PS2 digital, 2 PS2 analog, 3 PS4, 4 PS5 (or other) |
| Controller port [port] stick [axis] | -100~+100 | [`10~13`](/en/sensors/ps4/reference.md#v10) | 10 LX, 11 LY, 12 RX, 13 RY: −100 to +100, 0 = centre, right/up positive; 0 when not connected |
| Controller port [port] [button] pressed? | true/false | [`01`](/en/sensors/ps4/reference.md#v01) | one button split out of 16 buttons 01 (PSX order); menu: ✕ ● ▲ ■ up down left right L1 R1 L2 R2 L3 R3 SELECT START |

## Command blocks

| Block | Id | Meaning |
| :--- | :--- | :--- |
| Controller port [port] rumble [strength] | [`E5`](/en/sensors/ps4/reference.md#ce5) | [strength 0~255], 0 = stop; 200 ms per call (ignored by PS2) |
| Controller port [port] light bar colour [R] [G] [B] | [`E6`](/en/sensors/ps4/reference.md#ce6) | [R][G][B] each 0~255, exactly 3 bytes; remembered until connected; default blue (0,0,255) (ignored by PS2) |
| Controller port [port] update all values | `FD` | reads the whole value table into a cache (FD pack-all); reporter blocks within the next 10 ms use the cache instead of asking one by one |

## Status blocks

The extension exposes each `F3` bit as a boolean block:

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | always 1 |
| b1 | gamepad connected (`connected`) | same as value 06 (linkActive) |

## Packet format (for your own decoder)

<figure class="ref-fig"><img src="/images/figures/common/packet-mblock.svg" alt="mBlock 3-byte packet" loading="lazy"></figure>

| Action | Format |
| :--- | :--- |
| Read one value | send [id] → reply [low][high][id^low^high] |
| Write command | E0~EE: once all parameters arrive the sensor replies [00][00][id], then runs the command; an incomplete command is dropped after 20 ms |
| Unknown id | [00][80][id^0x80] (= -32768) |
| Pack all (FD) | Send `[FD]` → reply `[AA][0F][15 × int16 LE][xor]`, xor = AA ^ N ^ all data bytes; content = this value table in ascending id order (shared ids and commands excluded). The extension fetches it once and serves blocks from a 10 ms cache. |
| Shared ids | `F0` device ID, `F1` protocol version, `F2` firmware version, `F3` status flags |

<figure class="ref-fig"><img src="/images/figures/common/packet-fd.svg" alt="FD pack-all packet" loading="lazy"></figure>
