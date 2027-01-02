<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-reference.mjs 從 _build/protocol/tof2.json 產生（mblock），請勿手改；改內容請改 JSON 後重跑 node _build/gen-reference.mjs -->
<!-- moved: /en/sensors/tof2/mblock/mblock5.md -->
<p class="moved-note">This page has moved into the new guide: <a href="/en/sensors/tof2/mblock/mblock5.md">Ranger 2-Way › mBlock › mBlock 5</a></p>

# Laser Ranger 2-ch × mBlock 5 (Makeblock edition)

[🔙 Back to Laser Ranger 2-ch](/en/sensors/tof2/index.md)

The Makeblock edition of the Laser Ranger 2-ch plugs into an RJ25 port on mBot, Ranger, Orion or MegaPi and is read with the **MBC Pro Sensors extension v2** blocks. Installation and usable ports per board: [Makeblock extension](/en/makeblock.md).

<p class="chips"><a class="chip chip-spike" href="/en/sensors/tof2/index.md">SPIKE</a><a class="chip chip-ev3" href="/en/sensors/tof2/index.md">EV3</a><a class="chip chip-arduino" href="/en/sensors/tof2/arduino-i2c.md">Arduino I2C</a><a class="chip chip-mblock current" href="/en/sensors/tof2/mblock.md">mBlock</a><a class="chip chip-matrix" href="/en/sensors/tof2/matrix.md">MATRIX</a><a class="chip chip-microbit" href="/en/sensors/tof2/microbit.md">micro:bit</a></p>

## Wiring

<figure class="ref-fig"><img src="/images/figures/tof2/wiring-mbot.svg" alt="Laser Ranger 2-ch × mBot" loading="lazy"></figure>

Sensor → mBot adapter → RJ25 port on the board (S1 = host TX, S2 = host RX). UART 38400 8N1.

## Reporter blocks

| Block | Returns | Id | Meaning |
| :--- | :--- | :--- | :--- |
| Ranger 2 port [port] left distance cm | 0~120 cm | [`01`](/en/sensors/tof2/reference.md#v01) | distance from the left sensor, 0~120 cm (left = sensor 0 seen from behind the robot); 120 = nothing in range / sensor failed |
| Ranger 2 port [port] right distance cm | 0~120 cm | [`02`](/en/sensors/tof2/reference.md#v02) | distance from the right sensor, 0~120 cm (right = sensor 1); 120 = nothing in range / sensor failed |
| Ranger 2 port [port] nearer distance cm | 0~120 cm | [`03`](/en/sensors/tof2/reference.md#v03) | the smaller of left and right, 0~120 cm |
| Ranger 2 port [port] left distance mm | 0~1200 mm | [`04`](/en/sensors/tof2/reference.md#v04) | left sensor distance 0~1200 mm; 1200 = nothing in range / sensor failed |
| Ranger 2 port [port] right distance mm | 0~1200 mm | [`05`](/en/sensors/tof2/reference.md#v05) | right sensor distance 0~1200 mm; 1200 = nothing in range / sensor failed |
| Ranger 2 port [port] init bitmap | 0~3 bit | [`06`](/en/sensors/tof2/reference.md#v06) | bit0 = left, bit1 = right; 1 = that sensor initialised at power-on (no retry); 3 = both OK |
| Ranger 2 port [port] fault bitmap | 0~3 bit | [`07`](/en/sensors/tof2/reference.md#v07) | bit0 = left, bit1 = right; 1 = that sensor is currently failing (I2C error or no update for 200 ms); its distance reads 120 / 1200 |
| Ranger 2 port [port] average distance mm | 0~1200 mm | [`08`](/en/sensors/tof2/reference.md#v08) | (left mm + right mm) / 2, 0~1200; same number as EV3 mode 3 and the 3rd value of SPIKE mode 6 |

## Command blocks

| Block | Id | Meaning |
| :--- | :--- | :--- |
| Ranger 2 port [port] update all values | `FD` | reads the whole value table into a cache (FD pack-all); reporter blocks within the next 10 ms use the cache instead of asking one by one |

## Status blocks

The extension exposes each `F3` bit as a boolean block:

| bit | Name | Meaning |
| :--- | :--- | :--- |
| b0 | ready (`ready`) | 1 once both sensors are initialised and snapshots are running |
| b1 | any sensor failed (`fault`) | 1 if any sensor failed to initialise, has an I2C error or no update for 200 ms (07 ≠ 0 or 06 ≠ 3) |

## Packet format (for your own decoder)

<figure class="ref-fig"><img src="/images/figures/common/packet-mblock.svg" alt="mBlock 3-byte packet" loading="lazy"></figure>

| Action | Format |
| :--- | :--- |
| Read one value | send [id] → reply [low][high][id^low^high] |
| Write command | E0~EE: once all parameters arrive the sensor replies [00][00][id], then runs the command; an incomplete command is dropped after 20 ms |
| Unknown id | [00][80][id^0x80] (= -32768) |
| Pack all (FD) | Send `[FD]` → reply `[AA][08][8 × int16 LE][xor]`, xor = AA ^ N ^ all data bytes; content = this value table in ascending id order (shared ids and commands excluded). The extension fetches it once and serves blocks from a 10 ms cache. |
| Shared ids | `F0` device ID, `F1` protocol version, `F2` firmware version, `F3` status flags |

<figure class="ref-fig"><img src="/images/figures/common/packet-fd.svg" alt="FD pack-all packet" loading="lazy"></figure>
