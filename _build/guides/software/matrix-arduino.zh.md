### 你需要

- **感應器**：{{product}}，**MATRIX 版**。
- **主機**：MATRIX Mini R4（主控是 Arduino UNO R4 WiFi）。
- **連接線**：MATRIX 原廠 4 pin 感應器線。
- **軟體**：Arduino IDE、原廠函式庫 **MatrixMiniR4**，還有這一頁的 ZIP。

### 安裝 Arduino IDE 和原廠函式庫

1. 到 [Arduino 官網](https://www.arduino.cc/en/software) 下載 Arduino IDE，安裝好打開。
2. 左邊的「開發板管理員」搜尋 `Arduino UNO R4 Boards`，按安裝。
3. 左邊的「程式庫管理員」搜尋 `MatrixMiniR4`，按安裝。這是 MATRIX 原廠的函式庫，要另外裝；我們這包不會改到它的檔案。
4. Mini R4 用 USB 線接電腦，「工具 → 開發板」選 **Arduino UNO R4 WiFi**，「工具 → 序列埠」選 Mini R4。

### 放進函式庫

1. 按這一頁的下載按鈕，拿到 `MBC_MiniR4_Sensors-1.0.0.zip`，**不用解壓縮**。
2. Arduino IDE 選單「草稿碼 → 匯入程式庫 → 加入 .ZIP 程式庫…」，選這個 ZIP。
3. 「檔案 → 範例」最下面出現 **MBC_MiniR4_Sensors**，就是裝好了。

### 接線

1. 先關掉 Mini R4 的電源。
2. 用 4 pin 線把感應器接到 **I2C1**（I2C2～I2C4 也可以）。
3. 程式裡的 `{{cls}} {{obj}}(1);`，括號裡的數字就是埠號：1 = I2C1、2 = I2C2，照實際插的填。

### 第一次測試

1. 打開「檔案 → 範例 → MBC_MiniR4_Sensors → {{example}}」，按上傳。
2. 打開序列埠監控視窗，右下角的鮑率選 **115200**。
3. 數字一直更新，就是接好了。如果出現英文訊息，看下面的「讀不到資料怎麼辦」。
