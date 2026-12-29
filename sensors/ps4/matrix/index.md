<!-- AI 注意：在此專案的 Markdown 檔案中，直接插入的 HTML 程式碼請勿使用任何縮排，否則會被 Markdown 解析器誤認為程式碼區塊（變成文本視窗）。 -->
<!-- 本頁由 _build/gen-guides.mjs 產生（ps4 × matrix），請勿手改；改內容請改 _build/guides.json、_build/guides/**、_build/protocol/*.json 後重跑 node _build/gen-guides.mjs -->
<!-- guide: ps4/matrix -->
# 掌控者 PS4/PS5 × MATRIX Mini R4

買 **MATRIX 版**的掌控者 PS4/PS5，接到 Mini R4 上。寫程式有兩種方法，選一種就好；感應器和接線都一樣。

> [!NOTE]
> 這款的 MATRIX 版還沒有在 Mini R4 上測試，訂購前請先 [問我們](/contact.md)。

## 選你用的軟體

<!-- sw-grid -->

<p><a class="btn-download" href="/downloads/MBC_MiniR4_Sensors-1.0.0.zip" download>下載 Arduino 函式庫（ZIP，47 KB）</a></p>

這包只給「MATRIX 版感應器＋MATRIX Mini R4」用，跟「Arduino 版」（通用 I2C 版）感應器的函式庫不同，不能混用。

[Arduino 函式庫怎麼安裝、怎麼用](/sensors/ps4/matrix/arduino.md)

<!-- learn-box -->

## 兩種用法差在哪

|  | MATRIXblock 積木 | Arduino 函式庫 |
| :--- | :--- | :--- |
| 適合 | 用積木寫程式 | 用 Arduino IDE 寫 C++ |
| 要裝什麼 | 只要 MATRIXblock | Arduino IDE、原廠 MatrixMiniR4 函式庫、這包 ZIP |
| 拿到的數字 | 按鍵合成兩個數，要自己拆；搖桿 0～99 | 每個按鍵一個函式，按著就是 true；搖桿 -100～+100；還有手把電量 |
| 在 Mini R4 上測過嗎 | 還沒有 | 資料格式對照過、編譯通過，還沒全部測完 |

## 怎麼接

用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 I2C 埠。程式或積木裡選的埠，要跟實際插的一樣。

<figure class="ref-fig"><img src="/images/figures/ps4/wiring-matrix.svg" alt="掌控者 PS4/PS5 × MATRIX Mini R4" loading="lazy"></figure>

## 其他資料

- [掌控者 PS4/PS5產品介紹、規格與校準](/sensors/ps4/index.md)
- [下載中心](/downloads.md)
