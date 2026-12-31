# References

Source data and planning docs behind the CEO/celebrity-speech products.

## Core feed (week1 / P0)

| File | Role | On this branch |
| --- | --- | --- |
| `healthy_seven_feed.json` | 7 speeches + `quotes_wall` 35 | Y |
| `quotes_index_key_quotes_migration.json` | 7 KQ → verified | Y |
| `content_review_flags.json` | 4 `speech_id` excluded from wall | Y |
| `p0_quotes_draft.json` | 16 drafts, written as verified | Y |
| `w1_continue_quotes_draft.json` | 10 drafts (JH-2025-001×5, EM-2026-004×5) | **Y — draft→verified** |
| `week2_quotes_to_merge_verified.json` | 15 verified (EM-2026-002×5, MZ-2024-001×5, SP-2025-002×5) | **Y — merged** |
| `week3_quotes_to_merge_verified.json` | 20 verified (MZ-2024-001×5, MZ-2025-001×5, SA-2026-002×5, JH-2026-006×5) | **Y — merged** |
| `week3_quotes_draft_hold.json` | 4 drafts (SA-2026-001×4)；未 verified、不上牆 | **Y — draft only** |
| `speech_aliases.json` | EM-2026-003 → EM-2026-002（同一場，不重複上架） | **Y** |
| `sa_2025_001_quotes_draft.json` | 5 Bloomberg drafts → verified | Y |
| `prod001_summary_zh_draft.json` | 4 Chinese speech summaries | Y |
| `quotes_index.json` | Merged wall/speech feed (upsert by `quote_id` or `speech_id`+quote) | Y |

Hold this round (never verified on the wall): `EM-2026-005`, `SA-2026-001`.

## Other

- `speeches_database.json` — 49 speeches/interviews (including one undated interview) metadata.
- `speeches_indexes.json` — 7 derived index views.
- `product_recommendations.json` — candidate product ideas.
- `美國大學畢業典禮名人演講專案報告（完整版）.docx` — full project report.

## Satya Nadella interview import (2026-09-19)

- `SN-UNDATED-001`: user-provided transcript; event date unknown, not the import date. Speech `verification_status` is `transcript_text_verified` (checked against a user-provided transcript, no longer stored in this repository; not video-verified).
- Timestamp index (no transcript text): `transcripts/SN-UNDATED-001.txt`; Traditional Chinese editorial: `editorials/SN-UNDATED-001.md`.
- Five timestamped quotes are in `quotes_index.json`. `SN-UNDATED-001-Q01`, `Q02`, `Q03`, and `Q04` are `verified` after matching the user-provided transcript (no longer stored in this repository) at timestamps 26:27, 11:31, 09:49, and 08:13. Q02’s English quote now includes the capability-overhang continuation. `Q05` remains `draft` (`why_notable_zh` strengthened; English quote and `quote_zh` unchanged) and stays off the verified wall. No full YouTube re-listen.
- Speech page: `products/core/speech.html?id=SN-UNDATED-001`. The default list includes featured speeches and speeches with verified quotes, so this interview now appears there via Q01 / Q02 / Q03 / Q04.

## Lip-Bu Tan interview import (2026-09-29)

- `LBT-2026-001`: A Bit Personal podcast (Jodi Shelton), published 2026-09-24. `source_type` is `publisher_auto_transcript` (Substack auto-transcript; not fully audio-verified).
- Timestamp index (no transcript text): `transcripts/LBT-2026-001.txt`; Traditional Chinese editorial: `editorials/LBT-2026-001.md`.
- Six timestamped quotes are in `quotes_index.json`. `LBT-2026-001-Q01`, `Q02`, `Q03`, `Q04`, and `Q06` are `verified` as exact substrings of the Substack auto-transcript on the episode page. `Q05` stays `draft` (reported speech from a mentor) and stays off the verified wall. Quote text and status were not edited.
- Speech page: `products/core/speech.html?id=LBT-2026-001`. Verified quotes appear on the quotes wall under speaker `lbt`.

## Jeff Bezos speeches import (2026-09-30)

- Nine original speeches, `JB-2001-001` through `JB-2020-001`. Timestamp indexes are in `transcripts/JB-*.txt`. This batch has no editorials and no Chinese summaries; the speech page already shows「此場尚無短摘要」when `summary_zh` is absent.
- `source_type` `official_transcript` (host or publisher transcript) and `platform_auto_captions` (YouTube auto-captions), plus `timestamp_precision` `caption_word_alignment`, are accepted. The content validator enumerates `source_type` only for Screen English cards (`tv_drama`, `casual_video`), not for speeches or quotes, so the schema was not changed.
- Seventeen quotes are in `quotes_index.json`. Sixteen are `verified` as exact substrings of the excerpt used at import time (the repository now keeps only timestamp indexes). `JB-2017-002-Q03` stays `draft` (filler “um”; sentence boundary not re-listened) and stays off the verified wall. Quote text and status were not edited.
- Vanity Fair (`JB-2016-001`) uses the event date 2016-10-20.
- Speech pages: `products/core/speech.html?id=JB-2010-001` (and the other `JB-*` ids). Verified quotes appear on the quotes wall under speaker `jb`.

## Eric Schmidt and Yann LeCun import (2026-10-04)

- Two original speeches: `ES-2026-001` (Inside Blackstone, 2026-09-29, `duration_minutes` 33) and `YL-2026-001` (Sciences Po Grande Conférence, 2026-09-16, French). Timestamp indexes are in `transcripts/ES-2026-001.txt` and `transcripts/YL-2026-001.txt`. `ES-2026-001` now has a Traditional Chinese editorial at `editorials/ES-2026-001.md` and a Chinese short summary (added 2026-10-08). `YL-2026-001` still has no editorial and no Chinese summary.
- Twelve quotes are in `quotes_index.json`, all `verified`, and each quote was a verbatim substring of its excerpt at import time (now replaced by a timestamp index). Quote text, translations, and status were not edited.
- Eric Schmidt quotes use `source_type` `official_transcript`. Yann LeCun quotes use `source_type` `platform_auto_captions` (French auto-captions cross-checked with a transcription). No new `source_type` value was added.
- Non-English quotes may set `quote_lang` (BCP 47; absent means `en`) and `quote_en` (required when `quote_lang` is not `en`, and absent when it is `en`). The six Yann LeCun quotes are `quote_lang: "fr"`; `quote` is the French original, and `quote_en` / `quote_zh` are translations. `tools/validate-content.mjs` checks that pair of rules.
- Speech pages: `products/core/speech.html?id=ES-2026-001` and `products/core/speech.html?id=YL-2026-001`. Verified quotes appear on the quotes wall under speakers `es` and `yl`.

## Mark Zuckerberg Cheeky Pint 入庫（2026-10-15）

- `MZ-2026-001`：Cheeky Pint 播客當集，官方標題〈Muse Wonder: Zuckerberg and Wang's $100B AI〉。YouTube 官方頻道於 2026-10-12（美國太平洋時間 14:10）發布，官方 Substack 同日刊出全文逐字稿。主持是 Stripe 共同創辦人 John Collison。來賓是 Mark Zuckerberg 與 Meta 首席人工智慧長 Alexandr Wang（領導 Meta Superintelligence Labs）。錄製日期與地點未載明。分享時流傳的標題「How Zuckerberg is building superintelligence」官方未見，只寫在 `notes_zh`，不是正式名稱。
- 時間戳記索引：`transcripts/MZ-2026-001.txt`。本批沒有導讀，也沒有中文短摘要。長度記為 135 分鐘（片長 2:14:31），`word_count_estimate` 27000 是整份逐字稿三人合計。
- 六則語錄都在 `quotes_index.json`，狀態都是 `verified`，原文照交付檔逐字寫入，沒有改任何一個字。來源類型用既有的 `official_transcript`，時間碼精度用既有的 `caption_word_alignment`。沒有新增 `source_type`。六則都不帶 `quote_lang`，等同英文。
- Mark Zuckerberg 是既有講者，沒有新增講者、沒有改講者色、沒有做詞彙卡。Alexandr Wang 本批不新增為講者。
- 單場頁：`products/core/speech.html?id=MZ-2026-001`。已核實語錄出現在語錄牆，講者代碼沿用既有的 `mz`。

## Sam Altman Vanity Fair 與 CNBC 入庫（2026-10-17）

- `SA-2026-007`：Vanity Fair「Fair Game」〈Sam Altman Sees the Future. Are We In It? (Part 1 of 2)〉。官方頁面於 2026-10-05 刊出影片與全文逐字稿（頁面註明經輕度編輯）。官方說明有 9/11 與 10/2 兩次錄製，第一集未註明是哪一次。YouTube 片長 49:29，記為 49 分鐘。時間戳記索引：`transcripts/SA-2026-007.txt`。`source_type` 用既有的 `official_transcript`。五則語錄全部 `verified`，原文照交付檔逐字寫入。
- `SA-2026-008`（2026-11-16 補上導讀 `editorials/SA-2026-008.md` 與中文短摘要）：CNBC「Halftime Report」記者 Kate Rooney 於 OpenAI DevDay 2026 現場專訪，日期 2026-09-29，長度記 10 分鐘。CNBC 網站同日刊出的逐字稿標示為 unofficial transcript。影片分兩段：第 1 段放 `video_url`，第 2 段放既有欄位 `audio_url`。時間戳記索引：`transcripts/SA-2026-008.txt`。五則語錄全部 `verified`，原文照交付檔逐字寫入。每則 `source_url` 指向所在那一段，`timestamp` 為該段影片內時間。
- 新增值 `source_type`：`broadcaster_unofficial_transcript`。意思是廣播媒體自己的逐字稿，並標示為非官方，語錄已對音訊逐字核對（a broadcaster's own transcript labelled unofficial, with quotes verified word for word against the audio）。SA-2026-008 使用這個值。內容驗證器目前只對追劇英語卡片檢查 `source_type` 列舉，演講庫與語錄索引沒有列舉檢查，因此這次沒有改 `tools/validate-content.mjs`。
- Sam Altman 是既有講者（`sam_altman`／語錄牆代碼 `sa`）。沒有新增講者，沒有改講者色，沒有做詞彙卡。
- 單場頁：`products/core/speech.html?id=SA-2026-007`、`products/core/speech.html?id=SA-2026-008`。已核實語錄出現在語錄牆，講者代碼沿用既有的 `sa`。

## Sam Altman Cheeky Pint 入庫（2026-11-12）

- `SA-2026-009`：Cheeky Pint 播客當集，官方標題〈Why Sam Altman is against a single superintelligence〉。YouTube 官方頻道與官方 Substack 於 2026-10-29（美國發布日）刊出影片與全文逐字稿。主持是 Stripe 共同創辦人 John Collison，來賓是 OpenAI 執行長 Sam Altman。錄製日期與地點未載明。片長 52:45，記為 53 分鐘；逐字稿約 10000 詞。
- 時間戳記索引：`transcripts/SA-2026-009.txt`。導讀：`editorials/SA-2026-009.md`（五段，含文末中文短摘要），`prod001_summary_zh_draft.json` 最後加上本場中文短摘要一列。
- 六則語錄都在 `quotes_index.json`，狀態都是 `verified`，原文照交付檔逐字寫入，沒有改任何一個字。六則都是 `quote_lang: "en"`，不帶 `quote_en`。來源類型用既有的 `official_transcript`，時間碼精度用既有的 `caption_word_alignment`。沒有新增 `source_type`。
- Sam Altman 是既有講者（`sam_altman`／語錄牆代碼 `sa`）。沒有新增講者，沒有改講者色，沒有做詞彙卡。
- 單場頁：`products/core/speech.html?id=SA-2026-009`。

## Satya Nadella The Pragmatic Engineer 入庫（2026-11-19）

- `SN-2026-001`：The Pragmatic Engineer 播客當集，官方標題〈Software engineering after code becomes cheap with Satya Nadella〉，Gergely Orosz 主持，來賓 Microsoft 執行長 Satya Nadella。官方節目頁日期 2026-11-16，註記錄製於 Redmond；片長約 62 分 40 秒，記為 63 分鐘。主要出處為官方節目頁 https://newsletter.pragmaticengineer.com/p/software-engineering-after-code-becomes 與官方影片 https://www.youtube.com/watch?v=0NE89Nzfk20 。合併前已重查主線編號，主線先前只有 `SN-UNDATED-001`，未撞號。
- 講者 `satya_nadella` 主檔與索引職稱由「Chairman & CEO (as identified in supplied transcript)」改為「Chairman & CEO」，依據官方節目頁。沒有新增講者、沒有改講者色、本場未做詞彙卡。
- 本輪語錄牆只收兩則：`SN-2026-001-Q02`、`SN-2026-001-Q06`。文字取自官方節目頁 takeaways 第 11、12 點中、由主持人 Gergely Orosz 以引號整理呈現的句子（Q06 的 talk／do 依官方頁用 curly 引號、句尾為「I would.」），屬節目頁筆記而非講者逐字口語，卡片標示「據 The Pragmatic Engineer 節目頁筆記」。`source_url` 指向官方節目頁；`timestamp` 與影片 `&t=` 連結僅供定位對應段落。`status` 為 `pending_human_check`。
- 新增 `source_type` 值 `host_page_note`（主持人節目頁筆記）。這次更新了內容驗證器：`products/shared/content-schema.json` 新增 `quotesIndex.sourceTypes` 列舉，`tools/validate-content.mjs` 對 `quotes_index.json` 的 `source_type` 逐筆檢查並附自我測試（`host_page_note` 應收、未知值應擋、未填不報錯）。既有五種語錄來源類型維持不變。
- Q01、Q03、Q04、Q05 本輪不進 `quotes_index.json`；`transcripts/SN-2026-001.txt` 只存時間戳記索引（語錄編號、時間碼、官方章節與連結），不含逐字稿文字；導讀：`editorials/SN-2026-001.md`（六段，含文末中文短摘要）。
- 單場頁：`products/core/speech.html?id=SN-2026-001`。兩則語錄出現在語錄牆，講者代碼沿用既有的 `sn`。語錄牆與單場頁的呈現條件放寬：`host_page_note` 語錄即使狀態尚未升級，只要已標示來源即可呈現（`products/core/core.js`）。

## Satya Nadella × Young Sohn XTC AI:360 Summit 入庫（2026-11-26）

- `SN-2026-002`：Extreme Tech Challenge（官方簡稱 XTC）2026 年 AI:360 Summit 的開場對談（virtual fireside chat），Microsoft 董事長暨執行長 Satya Nadella 與 Walden Catalyst Ventures 創始管理合夥人、XTC 共同創辦人 Young Sohn 對談。官方活動頁 https://extremetechchallenge.org/news/introducing-the-ai360-summit/ 寫日期 Thursday, November 19, 2026、地點 Palo Alto, California、邀請制，Nadella 標 Virtual（遠距）。`date` 採活動日 2026-11-19。紀錄影片由 Walden Catalyst 官方 YouTube 頻道發布（https://www.youtube.com/watch?v=K5OtollKubk ，上傳 2026-11-23 本地時間、台北時間 2026-11-24 03:54，片長 644 秒＝10 分 44 秒，進位 11 分鐘）。開拉取請求前已重查主線編號，主線先前只有 `SN-UNDATED-001`、`SN-2026-001`，`SN-2026-002` 未撞號。
- 對談者 Young Sohn 以新增的 `interlocutor` 欄位記錄（另有 `interlocutor_title`），並顯示在 `event` 標題與單場頁 meta 行（`products/core/speech.html` 的 metaLine 新增「對談者：…」）。沒有把 Young Sohn 新增為講者，語錄也不收 Young Sohn。
- **本場收 6 則只屬 Satya Nadella 的語錄**（`SN-2026-002-Q01`…`Q06`）：沒有官方逐字稿、沒有 YouTube 官方章節、說明欄亦無章節時間戳記；唯一字幕為 English (auto-generated)（`kind: asr`）平台自動字幕。時間碼改採「官方頁『字幕記錄』面板的肉眼抄錄＋面板截圖對照」（未下載影片、音訊或字幕檔，未請求 YouTube timedtext，未使用第三方轉寫站）；每則時間碼為該語錄所在自動字幕段的「段起點」（Q01=01:52、Q02=02:53、Q03=03:00、Q04=08:17、Q05=09:45、Q06=10:19）。語錄文字為該平台自動字幕的逐字子字串，牆／卡片引文僅去除 uh、you know 等贅字並以「…」標省略，未改字。據此另做詞彙卡：金句（Keynote Lexicon）3 張、名人詞彙（Executive English）6 張。
- `source_type` 誠實標 `platform_auto_captions`（唯一存在的字幕來源），不標 `official_transcript`。`verification_status` 為 `transcript_text_verified`：6 則已對官方頁面板自動字幕逐字核對為子字串，但時間碼僅到字幕段起點、且未對影片全片校聽，非 fully verified。平台自動字幕可標 verified 的依據：本庫既有 `JB-2015-001-Q01`（`source_type` 同為 `platform_auto_captions` 且 `status` 為 `verified`）為同類先例。
- 時間戳記索引（只存語錄編號、時間碼、官方影片定位連結，無逐字稿文字）：`transcripts/SN-2026-002.txt`；繁體中文導讀：`editorials/SN-2026-002.md`（引用這 6 則並標時間碼與來源限制）；短摘要：`prod001_summary_zh_draft.json` 的 `SN-2026-002`。
- 單場頁：`products/core/speech.html?id=SN-2026-002`（顯示 6 則語錄與時間碼）。逐則牆／卡片引文、自動字幕原文、時間點、來源網址（含 `&t=`）與查核時間的完整出處對照表另存於工作區草稿目錄，不提交進本庫。

## Reid Hoffman「AI-Native」對談入庫（2026-11-27）

- `RH-2026-001`：由 Aishwarya Srinivasan 自己發布的訪談（非轉載合輯），她在官方 Substack 稱此節目為 podcast「Ctrl + Alt + AI」，官方標題〈How to Future-Proof Your Career and Become AI-Native | Reid Hoffman〉。錄製場合為 Masters of Scale Summit 2026 現場，受訪者 Reid Hoffman（LinkedIn 共同創辦人、Greylock 合夥人）。官方活動頁 https://www.summit.mastersofscale.com/info 寫活動日期 2026-10-20 至 2026-10-22、地點舊金山 The Presidio Theatre、邀請與申請制。**日期寫法：錄於 Masters of Scale Summit 2026（2026-10-20 至 10-22，確切日期不明），2026-11-14 發布。** 本片 YouTube 觀看頁 `publishDate`／`uploadDate` 為 2026-11-13T23:01:33-08:00（台北時間 2026-11-14 15:01:33），片長 1844 秒＝30 分 44 秒（進位 31 分鐘）。`date` 採**已核實的發布日 2026-11-14（非錄製日）**；新增 `date_kind: "publish"`，頁面據此把此日期顯示成「2026年11月14日發布」（單場列表卡、單場詳情 meta、語錄牆／單場語錄卡），`formatDate` 全局行為不變、其他活動日場次不受影響。入庫前已重查主線編號，`RH-2026-001` 未撞號。
- 新增講者 `reid_hoffman`（本庫新講者）：代碼 `rh`，色票淺 `#1F5F7A`／深 `#6FB7CC`；`executive-english.html` 與 `keynote-lexicon.html` 補 `rh` 講者色。對談者 Aishwarya Srinivasan 以 `interlocutor`／`interlocutor_title` 記錄，顯示於 `event` 標題與單場頁 meta 行，未新增為講者，語錄也只收 Reid Hoffman。
- **本場收 6 則只屬 Reid Hoffman 的語錄**（`RH-2026-001-Q01`…`Q06`）：本場未找到官方逐字稿；有官方說明欄／播放器官方章節與官方 Substack 節目筆記時間點，但官方章節只作場次結構，不把章節起始秒數當語錄句子時間點。本片觀看頁字幕軌僅一條 English (auto-generated)（`kind: asr`）平台自動字幕。時間碼採「官方頁『字幕記錄』自動字幕面板各句所在字幕段的段起點＋面板截圖對照」（未下載影片、音訊或字幕檔，未請求 YouTube timedtext，未使用第三方轉寫站）；每則時間碼為字幕段起點（Q01=02:17＝137s、Q02=07:39＝459s、Q03=22:45＝1365s、Q04=23:25＝1405s、Q05=25:16＝1516s、Q06=28:56＝1736s）。語錄文字為該平台自動字幕的逐字子字串，牆／卡片引文僅去除 uh、you know、um、right? 等贅字並以「…」標省略，未改字；片頭 0:00–1:04 為剪輯預告（主持人所說不收，Q04 同句雖在預告約 0:54 出現仍採正片 23:25）。據此另做詞彙卡：金句（Keynote Lexicon）3 張、名人詞彙（Executive English）5 張。
- `source_type` 誠實標 `platform_auto_captions`（唯一存在的字幕來源），不標 `official_transcript`。`verification_status` 為 `transcript_text_verified`：6 則已對官方頁面板自動字幕逐字核對為子字串，但時間碼僅到字幕段起點、且未對影片全片校聽，非 fully verified。平台自動字幕可標 verified 的依據：本庫既有 `JB-2015-001-Q01`（`source_type` 同為 `platform_auto_captions` 且 `status` 為 `verified`）為同類先例。
- 時間戳記索引（只存語錄編號、時間碼、官方影片定位連結，無逐字稿文字）：`transcripts/RH-2026-001.txt`；繁體中文導讀：`editorials/RH-2026-001.md`（引用這 6 則並標時間碼與來源限制）；短摘要：`prod001_summary_zh_draft.json` 的 `RH-2026-001`。
- 詞彙卡排程：金句 id 78–80 排 2026-11-28，名人詞彙 id 202–206 排 2026-11-29，接續既有排程、不改動已排的 2026-11-27／2026-11-28。
- 單場頁：`products/core/speech.html?id=RH-2026-001`（顯示 6 則語錄與時間碼）。逐則牆／卡片引文、自動字幕原文、時間點、來源網址（含 `&t=`）與查核時間的完整出處對照表另存於工作區草稿目錄，不提交進本庫。本次只開拉取請求、不合併。

## Alan Kay《The Peterman Pod》訪談入庫（2026-11-28）

- `AK-2026-001`：Ryan Peterman 的節目 The Peterman Pod 第 E076 集，受訪者為圖靈獎得主 Alan Kay。YouTube 頁面標題〈Alan Kay (Turing Award Winner): Xerox PARC, Steve Jobs, Dijkstra〉；集數頁 https://www.developing.dev/p/e076-alan-kay 與 Apple Podcasts 另用〈Alan Kay: Steve Jobs, Xerox PARC, Marijuana〉，記於 `alternate_title`。**日期寫法：2026-11-23 發布，錄製日期不明（錄製地點亦不明）。** `date` 採已核實的發布日 2026-11-23（非錄製日），`date_kind: "publish"`，頁面顯示「2026年11月23日發布」；另以 `date_note_zh: "錄製日期不明"` 顯示於單場頁 meta 行（`speech.html` 新增讀取此欄，未設此欄的場次不受影響）。片長 3940 秒（播放器顯示 1:05:39），記 66 分鐘。入庫前已重查主線編號，`AK-2026-001` 未撞號。
- 新增講者 `alan_kay`（本庫新講者）：代碼 `ak`，色票淺 `#7B3F96`／深 `#E0A6F0`（原擬 `#5B4A8C`／`#A99BD6` 與 Sundar Pichai 的 `sp`（`#6B5B95`／`#A996D8`）過近，改用鄰近的紫羅蘭色）；`executive-english.html` 與 `keynote-lexicon.html` 補 `ak` 講者色。對談者 Ryan Peterman 以 `interlocutor`／`interlocutor_title` 記錄，未新增為講者，語錄只收 Alan Kay。
- **本場收 2 則只屬 Alan Kay 的語錄**：`AK-2026-001-Q01`（33:42＝2022s）、`AK-2026-001-Q02`（33:22＝2002s）。本場未找到官方逐字稿；時間碼採官方頁「字幕記錄」自動字幕面板各句所在字幕段的段起點＋面板截圖對照（未下載影片、音訊或字幕檔，未請求 YouTube timedtext，未使用第三方轉寫站）。Q01 只把重複的「when he」縮成一次、不含開頭「Yes, absolutely.」；Q02 只去掉 um 與重複的 it。`source_type` 為 `platform_auto_captions`，`verification_status` 為 `transcript_text_verified`（時間碼僅到字幕段起點、未對影片全片校聽，非 fully verified；同類先例 `JB-2015-001-Q01`）。
- 背景：Q01 提到的《財星》評語見 Fortune 2008-03-05 Peter Elkind〈The trouble with Steve Jobs〉，該文只有「Steve understands desire」一句；只寫進導讀作背景出處，不另建條目。
- 時間戳記索引（只存語錄編號、時間碼、官方影片定位連結，無逐字稿文字）：`transcripts/AK-2026-001.txt`；繁體中文導讀：`editorials/AK-2026-001.md`；短摘要：`prod001_summary_zh_draft.json` 的 `AK-2026-001`。
- 詞彙卡排程：金句 id 81–83 排 2026-11-29，名人詞彙 id 207–211 排 2026-11-30，接續既有排程、不改動已排的 2026-11-28／2026-11-29。
- 單場頁：`products/core/speech.html?id=AK-2026-001`（顯示 2 則語錄與時間碼）。

## 黃仁勳 GTC Washington, D.C. 主題演講導讀與語錄（2026-11-30）

- `JH-2025-002`（既有場次，先前沒有語錄與導讀）：NVIDIA GTC Washington, D.C. 主題演講，2025-10-28（星期二）美東 12:00，Walter E. Washington Convention Center。原始出處為主辦方 NVIDIA 官方部落格〈NVIDIA GTC Washington, DC: Live Updates on What’s Next in AI〉 https://blogs.nvidia.com/blog/nvidia-gtc-washington-dc-2025-news/ （2025-10-28 刊出、2025-11-14 更新，存於新欄位 `official_blog_url`）與 NVIDIA 官方影片 https://www.youtube.com/watch?v=lQHK61IDFH4 （oEmbed 確認頻道 NVIDIA）。
- **出處更正**：原 `transcript_url` 指向第三方轉寫站 singjupost.com，網址標題是三月聖荷西的 GTC 2025，不是華府場，因此改設 `null`。本場未找到官方逐字稿。
- **收 5 則語錄**（`JH-2025-002-Q01`…`Q05`）：英文取自官方部落格以引號呈現的黃仁勳原話，已用程式比對逐字一致。`source_type` 為 `host_page_note`，卡片標示「據 NVIDIA 官方部落格現場報導」，`status` 為 `pending_human_check`（同類先例 `SN-2026-001-Q02`、`Q06`）。YouTube 本輪擋下自動化存取，未對影片校聽、無時間碼，因此沒有建立時間戳記索引檔；片長沿用既有估計 75 分鐘、未核對。
- 依避開政治議題原則，不收「foreign technology」「making America great again」等語句；部落格「This virtual cycle」疑為 virtuous cycle 之誤記，不收。
- 導讀：`editorials/JH-2025-002.md`；短摘要：`prod001_summary_zh_draft.json` 的 `JH-2025-002`。`topics` 新增 accelerated computing、physical AI、open models，並同步主題、語錄、講者索引；總場次不變（51）。
- 詞彙卡排程：金句 id 84–86 排 2026-11-30，名人詞彙 id 212–216（fragile、essentially、general-purpose、be dedicated to、treasure）排 2026-12-01，接續既有排程、不改動已排日期。`orchestrate` 已是既有卡 198，未重複新增。

## 黃仁勳美國參議院聽證會證詞與語錄（2026-12-04）

- 新增場次 `JH-2026-008`：美國參議院銀行、住宅及都市事務委員會聽證會「Protecting America’s AI Advantage: Oversight of U.S. Export Controls」，2026-12-03（星期四）上午 10:00（美東時間），Washington D.C. 哈特參議院辦公大樓 216 室；證人僅黃仁勳一人。總場次 51 → 52。
- **type**：現有演講庫類別只有 keynote、interview、panel、town_hall，內容驗證工具也沒有 testimony，因此標 `interview`，未新增類別。
- **出處**：主要出處為委員會聽證會頁（存於新欄位 `hearing_url`）與官方書面證詞 PDF（`written_testimony_url`）。影片時間點來源為 C-SPAN 全場節目頁（`video_url`）字幕面板。Tech Policy Press 媒體整理逐字稿只列為參考（`reference_transcript_url`）。正式印刷紀錄尚未公布，`transcript_url` 為 `null`。
- **收 8 則語錄**（`JH-2026-008-Q01`…`Q08`，皆 `verified`）：Q01–Q06 出自口頭開場，用字以官方書面證詞為準（`official_transcript`，標示「據委員會官方書面證詞」）；Q07、Q08 出自問答，依 C-SPAN 字幕用字（`platform_auto_captions`，標示「據 C-SPAN 未校正字幕」）。時間碼為字幕段落起點（`caption_segment_start`）：Q01–Q05 16:50、Q06 22:43、Q07 26:59、Q08 1:51:47。
- 時間戳記索引（只存語錄編號、時間碼與說明，無逐字稿文字）：`transcripts/JH-2026-008.txt`；繁體中文導讀：`editorials/JH-2026-008.md`；短摘要：`prod001_summary_zh_draft.json` 的 `JH-2026-008`。`topics` 新增 export controls、national security、chip smuggling、geopolitics，並同步主題、時間軸（新增 2026-12）、類型、產品標籤、語錄、長度與講者索引。
- 詞彙卡排程：金句 id 87–89 排 2026-12-04，名人詞彙 id 217–221（diversion、comply、smuggling、due diligence、imperative）排 2026-12-04，接續既有排程、不改動已排日期。
- 單場頁：`products/core/speech.html?id=JH-2026-008`（顯示 8 則語錄）。

## 黃仁勳 GTC 2024 主題演講導讀與語錄（2026-12-07）

- `JH-2024-001`（既有場次，先前沒有語錄與導讀）：NVIDIA GTC 2024 主題演講，2024-03-18（星期一）太平洋時間下午 1 點，San Jose SAP Center。原始出處為主辦方 NVIDIA 官方部落格〈GTC Wrap-Up: ‘We Created a Processor for the Generative AI Era,’ NVIDIA CEO Says〉 https://blogs.nvidia.com/blog/2024-gtc-keynote/ （存於 `official_blog_url`）與 NVIDIA 官方影片 https://www.youtube.com/watch?v=Y2F8yisiS6E （oEmbed 確認頻道 NVIDIA）。
- **出處更正**：原 `transcript_url`、`video_url` 都指向 NVIDIA On-Demand 場次頁，該頁沒有逐字稿，因此 `transcript_url` 改設 `null`，`video_url` 改為官方 YouTube，On-Demand 頁存於新欄位 `official_session_url`。
- **收 6 則語錄**（`JH-2024-001-Q01`…`Q06`）：英文取自官方部落格以引號呈現的黃仁勳原話，已用程式比對逐字一致。`source_type` 為 `host_page_note`，`status` 為 `pending_human_check`。YouTube 本輪擋下自動化存取，未對影片校聽、無時間碼，因此沒有建立時間戳記索引檔；片長沿用既有估計 90 分鐘、未核對。
- 導讀：`editorials/JH-2024-001.md`；短摘要：`prod001_summary_zh_draft.json` 的 `JH-2024-001`。
- 詞彙卡排程：金句 id 90–92 排 2026-12-07，名人詞彙 id 227–231（run out of steam、from scratch、assemble、goldmine、sustainable）排 2026-12-07。

## Sam Altman G20 創新部長會議爐邊對談導讀與語錄（2026-12-14）

- `SA-2026-005`（既有場次，先前沒有語錄與導讀）：G20 創新部長會議（G20 Innovation Ministerial）第二天，2026-09-02，Chapel Hill The Carolina Inn，美國商務部長 Howard Lutnick 主持的一對一爐邊對談（`interlocutor`）。會議與對談安排依白宮官方新聞稿（存於新欄位 `official_release_url`）。
- **出處更正**：原 `video_url` 是 DRM News 頻道的轉播上傳，移到新欄位 `alternate_video_url`；`video_url` 改為 CNBC Television 直播錄影 https://www.youtube.com/watch?v=69bkImSpZ7Q 。主辦方沒有逐字稿，`transcript_url` 為 `null`；The Singju Post 第三方逐字稿存於新欄位 `third_party_transcript_url`，只作參考。`event` 改為正式會議名稱，`type` 由 `panel` 改為 `interview`。
- 新增值 `source_type`：`third_party_transcript_news_checked`。意思是語錄英文取自第三方轉寫站逐字稿，並逐則對照獨立媒體報導的引文或轉述（quote text taken from a third-party transcript and cross-checked against independent news reports; not checked against the video）。已加入 `products/shared/content-schema.json` 的 `quotesIndex.sourceTypes`。
- **收 6 則語錄**（`SA-2026-005-Q01`…`Q06`），`status` 為 `pending_human_check`，未校聽、無時間碼，因此沒有建立時間戳記索引檔。依 `core.js` 現行規則暫不上語錄牆、也不顯示在單場頁語錄區。
- 導讀：`editorials/SA-2026-005.md`；短摘要：`prod001_summary_zh_draft.json` 的 `SA-2026-005`。
- 詞彙卡排程：金句 id 93–95 排 2026-12-14，名人詞彙 id 232–236（non-negotiable、warranted、anticipate、ingenuity、flourish）排 2026-12-14。

## Howard Lutnick 參議院銀行委員會聽證會導讀與語錄（2026-12-18）

- 新增場次 `HL-2026-001`，新講者 `howard_lutnick`（美國商務部長 Howard Lutnick）：美國參議院銀行、住宅及都市事務委員會聽證會「Oversight of U.S. Export Controls」，2026-12-17，哈特參議院辦公大樓 216 室。聽證會名稱、日期、時間、地點與證人依委員會官方聽證會頁（`hearing_url`）；官方書面證詞存於 `written_testimony_url`；委員會官方錄影存於 `official_webcast_url`。`type` 依 JH-2026-008 先例標 interview。
- `video_url` 為 CNBC Television 頻道影片 https://www.youtube.com/watch?v=8rfPOTqJ6A4 （oEmbed 確認頻道）。正式印刷紀錄尚未公布，`transcript_url` 為 `null`；Tech Policy Press 媒體整理逐字稿存於 `reference_transcript_url`，只作參考。
- **收 6 則語錄**（`HL-2026-001-Q01`…`Q06`）：Q01–Q04 取自官方書面證詞原文（`official_transcript`，`verified`）；Q05–Q06 為問答口頭回答，依第三方逐字稿（`third_party_transcript_news_checked`，`pending_human_check`），Q05 並對照洛杉磯時報。未校聽、無時間碼。
- 講者對照：`products/core/core.js`、金句與名人詞彙頁的 `SPEAKERS` 新增 `hl`，並補講者顏色。
- 導讀：`editorials/HL-2026-001.md`；短摘要：`prod001_summary_zh_draft.json` 的 `HL-2026-001`。
- 詞彙卡排程：金句 id 96–98 排 2026-12-21，名人詞彙 id 237–241（reshore、reliant、consequential、slogan、vet）排 2026-12-21。

## Sam Altman × David Senra 訪談導讀與語錄（2026-12-21）

- `SA-2026-004`（既有場次，先前沒有語錄與導讀）：原記為「Dealroom.co Interview」2026-08-24，追到原始出處為 David Senra 訪談節目〈Sam Altman on Building OpenAI & Betting on the Impossible〉，2026-08-23 發布。官方節目頁（含完整逐字稿）存於 `transcript_url` 與新欄位 `official_episode_url`，官方 YouTube 存於 `video_url`，Dealroom 摘要頁移到新欄位 `secondary_coverage_url`；主持人記在 `interlocutor`。
- **收 6 則語錄**（`SA-2026-004-Q01`…`Q06`），`source_type` 為 `official_transcript`，`status` 為 `pending_human_check`（未對影片校聽、無時間碼，因此沒有建立時間戳記索引檔）。依 `core.js` 現行規則暫不上語錄牆。
- 金句卡 9 的 quote 由 Dealroom 轉述改為官方逐字稿原句。
- 導讀：`editorials/SA-2026-004.md`；短摘要：`prod001_summary_zh_draft.json` 的 `SA-2026-004`。
- 詞彙卡排程：金句 id 99–101 排 2026-12-21，名人詞彙 id 242–246（conviction、emulate、veneer、subsume、precipice）排 2026-12-21。

## 黃仁勳 2026 年終員工信導讀與語錄（2026-12-22）

- 新增場次 `JH-2026-009`：NVIDIA 執行長黃仁勳於美東時間 2026-12-21 寄給全體員工的年終信（`event`：NVIDIA 年終員工信；公開報導未載明信件主旨；信末祝福語為 Happy Holidays）。總場次 53→54。
- **來源性質**（`source_nature_zh`）：多家主流媒體取得並交叉核對的員工內部信（非官方公開部落格文章），NVIDIA 沒有公開發布。報導網址存於新欄位 `coverage_urls`（Business Insider、GamesBeat 刊登全文；CNN Business 節錄，寫明 The New York Times 最先報導；Bloomberg 有相關報導，但本環境回應 HTTP 403，未取得其刊登內容）。此為媒體取得並報導的公司內部信，NVIDIA 未在官方網站或官方部落格公開發表。GamesBeat 刊登的是信件全文，不是逐字稿，因此不設 `reference_transcript_url`；單場頁「原始來源」退回第一則語錄的 `source_url`，依演講庫與語錄的 `source_link_label_zh` 標為「媒體刊登全文（Business Insider）」。
- `type` 暫設 `null`：這是書面內部信，現有類別沒有對應項目，為避免單場頁顯示不精確的類別名稱，`type` 暫設 `null`，待決定書面信件的類別顯示方式（單場頁在 `type` 為空時不顯示類別）。`transcript_url`、`video_url`、`duration_minutes` 為 `null`；`word_count_estimate` 496（依媒體刊登全文、含稱謂與署名，以空白分隔計算）。
- **不收全文**，也不建立 `transcripts/` 檔案。依法律顧問審查**只收 3 則短句**（`JH-2026-009-Q02`、`JH-2026-009-Q04`、`JH-2026-009-Q06`，合計 29 詞，約占全文 5.8%），英文以程式比對為 Business Insider 與 GamesBeat 刊登全文的逐字子字串、各出現 1 次；`source_type` 為 `third_party_transcript_news_checked`，`status` 為 `verified`（書面信件，沒有口語校聽問題，無時間碼）。
- 導讀：`editorials/JH-2026-009.md`；短摘要：`prod001_summary_zh_draft.json` 的 `JH-2026-009`。
- 詞彙卡排程：金句 id 123–125 排 2026-12-29，名人詞彙 id 282–286（privilege、scrappy、take for granted、essential、startup）排 2026-12-29。
- 2026-12-22 依法律顧問審查修正：刪除 `JH-2026-009-Q01`、`JH-2026-009-Q03`、`JH-2026-009-Q05`，只保留 CNN Business 已逐字引用的 Q02、Q04 與結尾極短句 Q06；導讀原引用這三句的位置改為站方中文概述。名人詞彙刪除 humbling（原 282，例句為 Q01）與 oversight（原 285，例句為 Q05），保留的 privilege、scrappy、take for granted 改編為 282、283、284；因名人詞彙每日排程規定恰好 5 張，從 Q04 逐字句補 essential（285）與 startup（286），例句都是 Q02 或 Q04 的逐字句或片段。保留語錄的 `source_label_zh` 補上來源性質標示；`event` 改為「NVIDIA 年終員工信」。

## Sundar Pichai AI Impact Summit 致詞導讀與語錄（2026-12-28）

- `SP-2026-001`（既有場次，先前有 5 則語錄、沒有導讀）：2026-02-19，新德里 Bharat Mandapam。原始出處為 Google 官方部落格講稿（`transcript_url`），是事先備妥稿，不是現場逐字記錄。官方頁面上的 Google AI 摘要不是 Pichai 的話，不得當作語錄或例句。
- `video_url` 為 CNN-News18 直播轉播；主辦方 IndiaAI 頻道短片存於新欄位 `host_channel_video_url`。
- 語錄共 8 則（`q01`…`q08`），`source_type` 為 `official_transcript`，`status` 為 `verified`，無時間碼。
- 導讀：`editorials/SP-2026-001.md`；短摘要：`prod001_summary_zh_draft.json` 的 `SP-2026-001`。
- 詞彙卡排程：金句 id 126–128、名人詞彙 id 287–291 排 2026-12-30；另更正金句卡 20 與名人詞彙 68、73、74、80、96、98。

## 蘇姿丰 TomorrowX Summit 對談與黃仁勳 No Priors 特別集入庫（2026-12-31）

- 新增場次 `LS-2026-001`：iConnections 主辦的 TomorrowX Summit 2026，AMD 董事長暨執行長 Lisa Su（蘇姿丰）與 T. Rowe Price 的 Dom Rizzo 台上對談。官方影片為主辦方 iConnections 頻道〈Lisa Su on Nvidia, China and the American AI Stack | TomorrowX Summit〉https://www.youtube.com/watch?v=MtFNcfB4JEU 。**日期寫法：2026-11-18 發布；活動 11 月 17–18 日在 Austin 舉行，確切對談日未載明。** `date` 採發布日、`date_kind: "publish"`，`date_note_zh` 記活動日期。`location` 寫 Austin（說明欄寫 in her hometown of Austin）。片長 1445 秒（24 分 5 秒），記 24 分鐘。對談者 Dom Rizzo 以 `interlocutor` 記錄，語錄只收 Lisa Su。
- 新增講者 `lisa_su`（本庫新講者）：代碼 `ls`，色票淺 `#4A6B00`／深 `#B8E35A`（萊姆綠，現有色票沒有這個色相；在淺、深底色上的對比度約 5.5:1 與 12.4:1）。`products/core/core.js`、`site.css`、`keynote-lexicon.html`、`executive-english.html` 與 `word-of-the-day.html` 補 `ls`。追劇英語的 `SPEAKERS` 是劇中角色，不適用。
- 新增場次 `JH-2026-010`：No Priors 播客（Sarah Guo 與 Gavin Baker 主持）特別集〈A Conversation with Jensen Huang: Rebuilding Trust Through Action〉，官方影片 https://www.youtube.com/watch?v=RW2ExRs1U3o （2026-12-22 發布，片長 2356 秒，記 39 分鐘），官方 podcast 音訊存於 `audio_url`。錄製日期不明。本集開頭約 0:34–2:02 談個人與家庭私事，導讀、語錄與卡片一律不提、不引用。
- **兩場都沒有官方逐字稿**，核對依據是官方影片 YouTube 觀看頁「轉錄稿」面板的平台自動字幕（`source_type: platform_auto_captions`，`verification_status: transcript_text_verified`）。字幕全文由專案經理提供、存於倉庫外；不建立 `transcripts/` 檔案，不存字幕或逐字稿全文。LS-2026-001 的第三方逐字稿（singjupost.com）只當參考。
- **每場收 3 則語錄**，都以程式比對為自動字幕的逐字子字串（區分大小寫）、各出現 1 次，大小寫與標點照字幕原樣、不自行補句點；`status: verified`（同類先例 `JB-2015-001-Q01`、`AK-2026-001-Q01`）。時間碼為引文起始字所在字幕段的起點：`LS-2026-001-Q01` 8:16、`Q02` 17:08、`Q03` 18:20；`JH-2026-010-Q01` 13:01、`Q02` 4:23、`Q03` 24:21。
  - `LS-2026-001-Q01`：派工文字為大寫開頭、句末加句點，但字幕正片是小寫「we're」開頭、generational 後接「in terms of …」沒有句點，片頭預告的相近句子又夾有 [music] 標記，派工原文不是字幕子字串；改收正片原樣「we're not seeing something that looks cyclical. We're seeing something that looks generational」。派工原記 8:24（504 秒），因起始字在 8:16 字幕段，依 AK-2026-001 前例改記 8:16（496 秒）。
- 導讀：`editorials/LS-2026-001.md`、`editorials/JH-2026-010.md`；短摘要：`prod001_summary_zh_draft.json` 的 `LS-2026-001`、`JH-2026-010`。
- 詞彙卡：金句 id 129–134、名人詞彙 id 292–301，**本次不排程**（每日排程另案處理，未改任何 `daily_schedule.json`）。`quiz-blocks/word_bank.json` 是固定題庫，前例新增場次都沒有同步，本次也不改。

## 哈薩比斯 MIT 對談、馬斯克 TomorrowX Summit 對談與阿莫迪 60 Minutes 延長版專訪入庫（2026-12-31）

- 新增場次 `DH-2026-001`：MIT McGovern Institute for Brain Research 主辦，Demis Hassabis（哈薩比斯）與 MIT 校長 Sally Kornbluth 對談。官方影片為主辦方 McGovern Institute 頻道〈Demis Hassabis in Conversation with MIT President Sally Kornbluth (December, 2026)〉https://www.youtube.com/watch?v=G7MF3xXwti8 。**日期寫法：MIT News 報導載明活動於 2026-12-03 在 MIT Kresge Auditorium 舉行，`date` 採活動日；影片 2026-12-08 發布。** 本庫 `date_kind` 目前只有 `publish`，活動日的場次依前例不設 `date_kind`。片長 2894 秒（48 分 14 秒），記 48 分鐘。對談者 Sally Kornbluth 以 `interlocutor` 記錄。
- 新增講者 `demis_hassabis`（代碼 `dh`，色票淺 `#8A4B08`／深 `#E3A45A`）與 `dario_amodei`（代碼 `da`，色票淺 `#0B5CAD`／深 `#7FB8F0`）。`products/core/core.js`、`site.css`、`keynote-lexicon.html`、`executive-english.html` 與 `word-of-the-day.html` 補上兩個代碼。
- `DH-2026-001` 沒有官方逐字稿，核對依據是官方影片 YouTube 提供的上傳版英文字幕（字幕軌 en-US，列在 Available subtitles，非自動產生），`source_type: uploaded_captions`，不標 `platform_auto_captions`。`products/shared/content-schema.json` 的語錄來源類型清單加入 `uploaded_captions`，每日一字頁的來源類型中文對照加入「官方影片上傳字幕」。
- 新增場次 `EM-2026-008`：iConnections 主辦的 TomorrowX Summit 2026，Elon Musk（馬斯克）從中國以視訊連線，與 Gavin Baker（Atreides）、Antonio Gracias（Valor Equity Partners）對談。官方影片 https://www.youtube.com/watch?v=DY8clym2-jQ （2026-11-18 發布，片長 3303 秒，記 55 分鐘）。`date` 採發布日、`date_kind: "publish"`，活動 11 月 17–18 日記於 `date_note_zh`。主持人談到個人私事的片段與片尾談到其他公司人事的段落不引用、不轉述。
- 新增場次 `DA-2026-001`：CBS《60 Minutes》延長版專訪〈Extended Interview: Anthropic CEO Dario Amodei〉，官方影片 https://www.youtube.com/watch?v=drOg1MMECHI （2026-12-13 發布，片長 4861 秒，記 81 分鐘）。`date` 採發布日，錄製日期不明。開頭約 0:00–5:32 談童年與家人，不收。
- EM-2026-008 與 DA-2026-001 沒有官方逐字稿，核對依據是官方影片 YouTube 觀看頁「轉錄稿」面板的平台自動字幕（`source_type: platform_auto_captions`）。
- **每場收 3 則語錄**，都以程式比對為字幕的逐字子字串（區分大小寫）、各出現 1 次，大小寫與標點照字幕原樣；`status: verified`，`verification_status: transcript_text_verified`。時間碼為引文起始字所在字幕段的起點。
- 導讀：`editorials/DH-2026-001.md`、`editorials/EM-2026-008.md`、`editorials/DA-2026-001.md`；短摘要：`prod001_summary_zh_draft.json` 的同名三筆。
- 詞彙卡：Keynote Lexicon id 135–143、Executive English id 302–316，**本次不排程**（每日排程另案處理，未改任何 `daily_schedule.json`）。`quiz-blocks/word_bank.json` 不改。字幕全文只存在倉庫外，不建立 `transcripts/` 檔案。
