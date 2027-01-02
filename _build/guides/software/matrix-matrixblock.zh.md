### 你需要

- **感應器**：{{product}}（{{edition}}）。
- **主機**：MATRIX Mini R4。
- **連接線**：MATRIX 原廠 4 pin 感應器線。
- **軟體**：**MATRIXblock**（MATRIX 原廠積木軟體）。這個用法**不用另外裝函式庫**。

### 安裝軟體

1. 安裝 MATRIXblock（預設裝在 `C:\matrixblock-r4\`）。
<!-- hide:hideMatrixBigChannel -->
2. 如果之前裝過「LauMo 大通道」函式庫，要先把原廠的 `MiniR4ColorSensorExt.cpp`／`.h` 兩個檔放回去，原廠積木才會照下面的方式讀。
<!-- /hide -->

### 讓軟體認得感應器

感應器在 Mini R4 上會被當成原廠 **顏色感應器**（I2C 位址 `0x22`），直接用內建積木讀，不用裝擴充：

- 積木「**顏色感應器 → R／G／B／C／M／Y／K**」各讀 1 個 `0 ~ 255` 的數，韌體把產品資料塞在這七格，每一格代表什麼看下面的讀值。
- MATRIXblock 的 Arduino 模式也能讀：`MiniR4.I2C1.MXColor.getColor(R)`。

> [!WARNING]
> **不要用 H／S／V、顏色辨識（ColorID）積木**：那是主機拿 R、G、B 自己算的，對 MBC 產品沒有意義。灰階、顏色編號積木已被 MATRIX 拿掉，所以只有這七格能用。

### 接線

1. 用 MATRIX 原廠 4 pin 感應器線，接 Mini R4 的 **I2C1** 或 **I2C2** 孔。
2. 積木裡選你接的那個孔（例如 `I2C1`）。
3. 5 V 直接接，不需要準位轉換。

### 第一次測試

1. 用「顏色感應器 → R」積木把讀到的數字顯示出來。
2. {{move}}，數字跟著變，就是接好了。

### 常見問題

- **讀到的數字看不懂？** 確認用的是 R／G／B／C／M／Y／K 七格，不是 H／S／V 或顏色辨識積木。
<!-- hide:hideMatrixBigChannel -->
- **想讀更多資料（mm、位元圖、狀態）？** 原廠七格只放得下 7 個 0~255 的數；換成「大通道函式庫」一次拿 30 byte。
<!-- /hide -->
<!-- hide:hideMatrixBigChannel -->
- **原廠積木和大通道可以一起用嗎？** 不行。兩種要裝**不同的函式庫檔**，同一台電腦一次只能用一種；感應器韌體兩種都支援，換用法**不用重燒感應器**。
<!-- /hide -->
