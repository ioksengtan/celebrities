# 每日一字（Word of the Day）

每天只學一個詞，但要很全面地認識它。字從 [名人詞彙（Executive English）](../general-vocab) 卡池挑，每個字都有語錄牆已查證的名人原句當情境。

- 頁面：[`word-of-the-day.html`](word-of-the-day.html)（單頁直向捲動，手機約 390 像素寬可讀）
- 資料：[`entries.json`](entries.json)（唯一內容來源；每個字一筆，不要複製進名人詞彙的 `cards_data.json`）
- 每日行程：[`daily_schedule.json`](daily_schedule.json)（日期 → 恰好 1 個條目 id，天天都要有；第一波 2026-12-07 至 2026-12-20 共 14 天，第二波 2026-12-21 至 2027-01-03 共 14 天，第三波 2027-01-04 至 2027-01-17 共 14 天，第四波 2027-01-18 至 2027-01-31 共 14 天）

## 每個字的欄位

發音（英式與美式國際音標，並保留名人詞彙卡既有的 KK 音標）、義項（中英）、名人原句（逐字取自 `references/quotes_index.json`，附講者、場次、日期、時間點與來源類型，可連到單場頁）、**8 至 10 句**雙語生活例句（不含名人原句）、常見搭配、字族、同義字與反義字的細微差異、字源、常見誤用與易混字、1 題小測驗。

## 規則

- 未到日期不可見：頁面用 `LearningCore.isViewableDailyDate` 判斷，今天以後的日子顯示「尚未公布」。這和其他每日產品一樣是前端判斷，資料檔本身是公開的。
- 名人原句必須與 `quotes_index.json` 逐字相同（`status` 為 `verified`），由 `npm run validate` 比對；例句不得混入名人原句。
- 音標查 Cambridge Dictionary，字源查 Online Etymology Dictionary；內容用自己的話寫，不整段照抄詞典。無法確認的地方寫進該字的 `uncertain_zh`，並標明查證日期。
- KK 音標必須與名人詞彙卡一致；卡上是空的就留空，不另行補寫。
- 加新字：在 `entries.json` 新增一筆（id 連續、單字不重複、每個名人詞彙卡 id 只用一次），再到 `daily_schedule.json` 排日期，最後跑 `npm run validate`。

## 預覽未到日期

不要在正式程式加測試後門。本機要看某一天，請在預覽用的副本裡先覆寫瀏覽器的日期，再開頁面，不要改動倉庫內的檔案。
