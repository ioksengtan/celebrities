# celebrities

以科技名人（Jensen Huang、Elon Musk、Sam Altman、Sundar Pichai、Mark Zuckerberg、Jeff Bezos、Eric Schmidt、Yann LeCun 等）的演講/訪談為素材，開發一系列產品：導讀摘要、單字學習卡、資料視覺化等。團隊協作與進度都存放在這個 GitHub repo。

## 目錄結構

```
index.html           GitHub Pages 首頁＝語錄牆
references/          原始資料與規劃文件
  quotes_index.json              合併後的已核實語錄（牆／單場共用）
  content_review_flags.json      不上牆的 speech_id
  healthy_seven_feed.json        7 場優先演講＋quotes_wall
  speeches_database.json         52 場演講／訪談的 metadata（含 1 場日期待確認、2 場以發布日為準）
  speeches_indexes.json          7 種索引視圖
  product_recommendations.json   6 個候選產品（PROD-001~006）

products/
  core/                           語錄牆備援頁＋單場演講
  vocabulary-cards/               金句（Keynote Lexicon）詞彙卡（週邊）
  general-vocab/                  名人詞彙（Executive English）CEFR 詞彙卡（週邊）
  screen-english/                 追劇英語（Screen English）美劇／休閒影片口語詞彙卡（週邊，種子階段）
  word-of-the-day/                每日一字（Word of the Day）每天一個詞的完整詞條（週邊）
  quiz-blocks/                    答題方塊（Quiz Blocks）題庫無關主題的落下方塊問答小遊戲
  chibi-library/                  名人 Q 版圖資庫（12 位插畫示意）＋名人塗鴉牆（Class of Celebrities）發言動態

docs/
  PROGRESS.md        團隊討論與進度紀錄
```

## GitHub Pages

- **語錄牆（站首頁）**：https://ioksengtan.github.io/celebrities/
- **單場演講**：https://ioksengtan.github.io/celebrities/products/core/speech.html
- 週邊： [金句（Keynote Lexicon）](products/vocabulary-cards/keynote-lexicon.html) · [名人詞彙（Executive English）](products/general-vocab/executive-english.html) · [每日一字（Word of the Day）](products/word-of-the-day/word-of-the-day.html)

核心產品是語錄／演講正文。牆只顯示 `verified`，並排除 `content_review_flags` 與 hold 場次。詳見 [`products/core/README.md`](products/core/README.md)。

## 目前狀態

- ✅ 資料庫與產品建議已整理進 `references/`
- ✅ **語錄牆＋單場演講**薄片已上 Pages 根目錄（見上）
- ✅ 金句（Keynote Lexicon）MVP 已完成，見 [`products/vocabulary-cards`](products/vocabulary-cards)
- ✅ 名人詞彙（Executive English，一般英語 CEFR 詞彙卡）第一版已完成，見 [`products/general-vocab`](products/general-vocab)
- ✅ 每日一字（Word of the Day）第一波 14 個字（2026-12-07 至 2026-12-20），見 [`products/word-of-the-day`](products/word-of-the-day)
- 🧪 追劇英語（Screen English，美劇／休閒影片口語詞彙卡）種子階段（6 張卡，2 個來源），未連首頁，見 [`products/screen-english`](products/screen-english)
- 🧪 答題方塊（Quiz Blocks，落下方塊問答小遊戲）第一刀完成、題庫無關主題，未連首頁，見 [`products/quiz-blocks`](products/quiz-blocks)
- 🧪 名人塗鴉牆（Class of Celebrities）：名人 Q 版圖資庫 12 位插畫示意（每位 8 張加頭像）＋ 10 則個人發言、2 則公共新聞，未連首頁，見 [`products/chibi-library`](products/chibi-library)（網站：https://ioksengtan.github.io/celebrities/products/chibi-library/site/）
- ⬜ 其他候選產品（長導讀、時間軸可視化、每日一句、主題深度分析、演講比較）尚未開始

## 協作方式

- 進度與討論寫在 [`docs/PROGRESS.md`](docs/PROGRESS.md)，每次有進展或決策就補一筆
- 新產品開發放在 `products/<product-name>/` 底下，各自附一份簡短 README 說明狀態與連結
- 資料如有更新（新演講、新語錄、逐字稿），更新 `references/` 下對應的 JSON 檔
