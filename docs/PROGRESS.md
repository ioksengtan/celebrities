# 進度與討論紀錄

團隊共用的進度日誌，每次有新進展、決策或討論結論，往下新增一筆（新的在最上面）。

---

## 2026-12-31（哈薩比斯 MIT 對談 DH-2026-001、馬斯克 TomorrowX Summit 對談 EM-2026-008、阿莫迪 60 Minutes 延長版專訪 DA-2026-001 入庫）

- 新增 3 場，總場次 56→59，`updated_date` 2026-12-31；`speeches_indexes.json` 的主題、時間、類型、產品標籤、語錄、長度（DH medium、EM medium、DA long）與講者摘要已同步。
- `DH-2026-001`：MIT McGovern Institute for Brain Research 主辦，Demis Hassabis 與 MIT 校長 Sally Kornbluth 對談，官方影片 https://www.youtube.com/watch?v=G7MF3xXwti8 。MIT News 載明活動 2026-12-03 舉行，影片 2026-12-08 發布；`date` 採活動日。新增講者 `demis_hassabis`（代碼 `dh`，色票淺 `#8A4B08`／深 `#E3A45A`）。核對依據是官方影片 YouTube 上傳版英文字幕，`source_type: uploaded_captions`；`products/shared/content-schema.json` 的語錄來源類型清單與每日一字頁的來源類型中文對照補上此值。
- `EM-2026-008`：iConnections 主辦的 TomorrowX Summit 2026，Elon Musk 從中國以視訊連線，與 Gavin Baker、Antonio Gracias 對談，官方影片 https://www.youtube.com/watch?v=DY8clym2-jQ ，2026-11-18 發布。主持人談到個人私事的片段與片尾談到其他公司人事的段落不引用、不轉述。
- `DA-2026-001`：CBS《60 Minutes》延長版專訪〈Extended Interview: Anthropic CEO Dario Amodei〉，官方影片 https://www.youtube.com/watch?v=drOg1MMECHI ，2026-12-13 發布。新增講者 `dario_amodei`（代碼 `da`，色票淺 `#0B5CAD`／深 `#7FB8F0`）。開頭約 0:00–5:32 談童年與家人，不收。
- **語錄**：每場 3 則，共 9 則，以程式比對為字幕的逐字子字串、各出現 1 次，`verified`，時間碼為字幕段起點，未對影片全片校聽。EM、DA 依平台自動字幕（`platform_auto_captions`）。
- 詞彙卡：Keynote Lexicon id 135–143；Executive English id 302–316，例句都是該場語錄的逐字句或片段。**不排程**，未改任何 `daily_schedule.json`。
- 未建立 `references/transcripts/` 檔案、未加入人物圖片。

---

## 2026-12-31（蘇姿丰 TomorrowX Summit 對談 LS-2026-001、黃仁勳 No Priors 特別集 JH-2026-010 入庫）

- 新增 2 場，總場次 54→56，`updated_date` 2026-12-31；`speeches_indexes.json` 的主題、時間、類型、產品標籤、語錄、長度（LS short、JH medium）與講者摘要已同步。
- `LS-2026-001`：AMD 董事長暨執行長 Lisa Su 與 T. Rowe Price 的 Dom Rizzo 在 TomorrowX Summit 2026（Austin）對談，官方影片 https://www.youtube.com/watch?v=MtFNcfB4JEU 。2026-11-18 發布、活動 11 月 17–18 日，確切對談日未載明（`date_note_zh`）。新增講者 `lisa_su`（代碼 `ls`，色票淺 `#4A6B00`／深 `#B8E35A`）。
- `JH-2026-010`：No Priors 特別集〈A Conversation with Jensen Huang: Rebuilding Trust Through Action〉，官方影片 https://www.youtube.com/watch?v=RW2ExRs1U3o ，2026-12-22 發布；音訊 `audio_url`。開頭約 0:34–2:02 的個人與家庭私事不收。
- **語錄**：每場 3 則，依官方影片 YouTube 平台自動字幕程式比對為逐字子字串、各出現 1 次，`verified`，時間碼為字幕段起點，未對影片全片校聽。`LS-2026-001-Q01` 派工原文不是字幕子字串（大小寫、句點與片頭 [music] 標記），改收正片原樣，時間碼由 8:24 改為起始字所在的 8:16。
- 詞彙卡：金句 id 129–134（Generational, Not Cyclical／The Right Compute for the Right Workload／The Year of Agents／Rebuild Trust Through Action／A Country of Builders／The Machine That Builds All the Machines）；名人詞彙 id 292–301（cyclical、generational、firm believer、compute、workload、rebuild trust、through action、builder、have an opportunity to、source of pride），例句都是該場語錄的逐字句或片段。**不排程**，未改任何 `daily_schedule.json`。
- 未建立 `references/transcripts/` 檔案、未加入人物圖片；名人塗鴉牆（`chibi-library`）未新增 Lisa Su。

---

## 2026-12-28（Sundar Pichai AI Impact Summit 致詞 SP-2026-001 導讀與語錄）

- **選題**：沒有導讀也沒有語錄的場次，只剩 hold／避開／需審名單上的（以及與 EM-2026-002 同場的 EM-2026-003），所以改從「有語錄、沒有導讀」的場次挑出 `SP-2026-001`，也是 Pichai 的第一篇導讀。總場次不變（54）。
- **出處追查**：原始出處是 Google 官方部落格講稿 https://blog.google/company-news/inside-google/message-ceo/sundar-pichai-ai-impact-summit-2026/ ，編者註標明 as prepared for delivery，不是現場逐字記錄。原 `video_url` 是 CNN-News18 直播轉播（保留）；主辦方 IndiaAI 頻道影片存於新欄位 `host_channel_video_url`，片長標示 4:18，應非完整致詞。
- **場次欄位更正**：`word_count_estimate` 4500→976（官方講稿實際字數）、`duration_minutes` 30→8（依字數推估）、補 `location`、`key_quotes`，主題新增 3 個並同步索引。
- **語錄**：新增 `SP-2026-001-q06`…`q08`，既有 q01–q05 重新比對並補上來源標示；8 則都是官方講稿逐字子字串，`verified`。
- **修正舊卡**（原本的引文或例句不是 Pichai 的原話）：
  - 金句卡 20：引文是站方轉述，改為講稿原句，標題改為 Everyone Has Access。
  - 名人詞彙 68、74：例句出自官方頁面上 Google AI 產生的摘要，且 regulate、generational 不在講稿中，改收講稿用過的 regulator、glimmer；`quiz-blocks/word_bank.json` 同步。
  - 名人詞彙 73、80、96、98：例句是改寫，改回講稿原文。
- 詞彙卡：金句 id 126–128（In a Whole New Light／An Audacious Question／The Capability and the Will）、名人詞彙 id 287–291（blind spot、compress、navigate、upwards of、step up），排 2026-12-30。
- **待人工處理**：YouTube 擋自動化存取，未校聽、無時間碼、片長未實測。`SA-2026-001`、`EM-2026-005` 是否解除 hold 待決定。

---

## 2026-12-22（黃仁勳 2026 年終員工信 JH-2026-009 導讀與語錄）

- 新增場次 `JH-2026-009`：NVIDIA 執行長黃仁勳於美東時間 2026-12-21 寄給全體員工的年終信。總場次 53→54。
- **來源性質**：多家主流媒體取得並交叉核對的員工內部信（非官方公開部落格文章），NVIDIA 沒有公開發布。Business Insider 與 GamesBeat 刊登全文（空白正規化後逐字相同），CNN Business 節錄並寫明 The New York Times 最先報導；Bloomberg 有相關報導，但本環境回應 HTTP 403，未取得其刊登內容。網址存於 `coverage_urls`，來源性質存於 `source_nature_zh`。
- **不收全文**，只收 6 則短句（原 `JH-2026-009-Q01`…`Q06`，合計 77 詞，約占全文 15.5%）；同日依法律顧問審查刪除 Q01、Q03、Q05，只保留 `JH-2026-009-Q02`、`JH-2026-009-Q04`、`JH-2026-009-Q06`（合計 29 詞，約占全文 5.8%），程式比對為兩家全文的逐字子字串、各出現 1 次；`source_type: third_party_transcript_news_checked`、`status: verified`。
- `type` 暫設 `null`：這是書面內部信，現有類別沒有對應項目，為避免單場頁顯示不精確的類別名稱，`type` 暫設 `null`，待決定書面信件的類別顯示方式。
- 導讀 `references/editorials/JH-2026-009.md`，短摘要列入 `prod001_summary_zh_draft.json`。
- 詞彙卡：金句 id 123–125（A Privilege I Do Not Take for Granted／From Scrappy Startup to Essential Infrastructure／I'm All In）、名人詞彙原 id 282–286（humbling、privilege、scrappy、oversight、take for granted），排 2026-12-29。原規劃的 transparency 不在 6 則短句內，而名人詞彙頁會把例句顯示為講者署名的引文，自編例句會造成誤植，因此改收出自 Q02 的 take for granted。

- 同日依法律顧問審查修正（拉取請求第 67 號）：刪除語錄 Q01、Q03、Q05；導讀改為站方中文概述。名人詞彙刪除 humbling 與 oversight，保留 privilege、scrappy、take for granted 並改編為 282、283、284；名人詞彙每日排程規定恰好 5 張，因此從 Q04 逐字句補 essential（285）與 startup（286），2026-12-29 仍排 282–286 共 5 張；金句 123–125 不變（分別出自 Q02、Q04、Q06）。導讀「背景與來源性質」與保留語錄的 `source_label_zh` 補註：「此為媒體取得並報導的公司內部信，NVIDIA 未在官方網站或官方部落格公開發表。」單場頁「原始來源」對本場改標「媒體刊登全文（Business Insider）」。`event` 改為「NVIDIA 年終員工信」。背景描述依 CNN 頁面改為：CNN 報導他在 12 月初曾在國會山莊接受議員提問；CNN 頁面圖片說明寫他於 2026 年 12 月 10 日赴美國眾議院常設情報委員會接受訪談。

---

## 2026-12-21（Sam Altman × David Senra 訪談 SA-2026-004 導讀與語錄）

- 從尚未處理的場次（沒有導讀、沒有語錄，且不在避開／需審／hold 名單）中挑出上次留下的 `SA-2026-004`。總場次不變（53）。
- **出處追查**：本庫原記為「Dealroom.co Interview」、2026-08-24，連結是 Dealroom 需登入的新聞摘要頁（403），不是訪談本身。循 Zeniteq 報導（引用 David Senra 在 X 分享的片段）追到原始出處：David Senra 訪談節目〈Sam Altman on Building OpenAI & Betting on the Impossible〉，官方節目頁 https://www.davidsenra.com/episode/sam-altman （2026-08-23，附章節與標示說話人的完整逐字稿），官方 YouTube https://www.youtube.com/watch?v=kG8AoExkX40 （oEmbed 確認頻道 David Senra）。
- **場次欄位更正**：`date` 2026-08-24→2026-08-23（節目發布日）、`event` 改為節目名稱、`transcript_url` 改為官方節目頁、`video_url` 補上官方影片，Dealroom 頁移到 `secondary_coverage_url`；新增 `interlocutor`（David Senra）。`duration_minutes` 45→76（依官方章節表）、`word_count_estimate` 7000→16600（依官方逐字稿），長度分類 medium→very_long。主題新增 compute、research management、non-consensus bets、ai risks、entrepreneurship、ai adoption，索引同步。
- **收 6 則語錄**（`SA-2026-004-Q01`…`Q06`）：英文為官方逐字稿 Sam Altman 段落的逐字子字串（程式比對各出現 1 次），`source_type: official_transcript`。YouTube 本輪擋自動化存取，未對影片／字幕校聽、無時間碼，`status: pending_human_check`，暫不上語錄牆。
- **待人工處理**：對影片校聽補時間碼後可升級為 verified；另請確認 Altman 說「last year, for example, we killed Sora」的「last year」（Sora 於 2026-03 停止服務，與節目同年）。談權力集中風險時批評同業的段落不收。
- **修正舊卡**：金句卡 9（Platform, Not a Product）原本的 quote 是 Dealroom 標題式轉述、不是原話，改為官方逐字稿原句（Q06），event／date 同步更新。
- 導讀 `references/editorials/SA-2026-004.md`，短摘要列入 `prod001_summary_zh_draft.json`。
- 詞彙卡：金句 id 99–101（Harder Than the Tech Nerds Realize／Kill Good Ideas／The Power Law）、名人詞彙 id 242–246（conviction、emulate、veneer、subsume、precipice），排 2026-12-21，例句皆為官方逐字稿逐字子字串。`inertia`、`outperform` 已有卡，未重複新增。內容驗證通過（Executive English 246 張、Keynote Lexicon 101 張）。

---

## 2026-12-18（Howard Lutnick 參議院銀行委員會聽證會 HL-2026-001 導讀與語錄）

- 新增場次 `HL-2026-001` 與新講者 `howard_lutnick`：美國商務部長 Howard Lutnick 於 2026-12-17 出席美國參議院銀行、住宅及都市事務委員會聽證會「Oversight of U.S. Export Controls」，就人工智慧晶片出口管制接受質詢。總場次 52→53。
- **出處追查**：委員會官方聽證會頁確認名稱、日期、時間、地點與證人；官方書面證詞由聽證會頁「Download Testimony」連結取得。影片用 CNBC Television 頻道影片（oEmbed 確認頻道）。正式印刷紀錄尚未公布。
- **收 6 則語錄**：Q01–Q04 取自官方書面證詞原文（verified）；Q05–Q06 為問答口頭回答，依 Tech Policy Press 第三方逐字稿，Q05 並對照洛杉磯時報（pending_human_check，暫不上語錄牆）。書面證詞與口頭開場用字不同，書面語錄不當作口頭原話。
- 導讀 `references/editorials/HL-2026-001.md`，短摘要列入 `prod001_summary_zh_draft.json`。
- 詞彙卡：金句 id 96–98（National Security Is Personal／Do Not Wait for the Attack／Competition Must Not Turn into Conflict）、名人詞彙 id 237–241（reshore、reliant、consequential、slogan、vet），排 2026-12-21。講者對照新增 `hl`。

---

## 2026-12-14（Sam Altman G20 創新部長會議爐邊對談 SA-2026-005 導讀與語錄）

- 從尚未處理的場次（沒有導讀、沒有語錄，且不在避開／需審／hold 名單）中挑出 `SA-2026-005`：G20 創新部長會議（2026-09-01 至 09-02，Chapel Hill The Carolina Inn，美國商務部與白宮 OSTP 主辦）第二天午餐時段，商務部長 Howard Lutnick 與 Sam Altman 的一對一爐邊對談。剩下的另一場 `SA-2026-004`（Dealroom）原 `transcript_url` 被擋（403），留待下次。
- **出處追查**：白宮官方新聞稿 https://www.whitehouse.gov/releases/2026/09/g20-innovation-ministerial-concludes-with-consensus-statement/ 確認日期、地點、主辦與對談安排（商務部同名新聞稿被 Cloudflare 擋下）。原 `video_url` 是 DRM News 頻道的轉播上傳，移到新欄位 `alternate_video_url`；`video_url` 改為 CNBC Television 當天直播錄影 https://www.youtube.com/watch?v=69bkImSpZ7Q （oEmbed 確認頻道）。主辦方沒有逐字稿，`transcript_url` 設 `null`；The Singju Post 第三方逐字稿列為 `third_party_transcript_url`，只作參考。
- **場次欄位更正**：`event` 由「G20 Innovation Summit」改為「G20 Innovation Ministerial — Fireside Chat with Howard Lutnick」；`type` 由 `panel` 改為 `interview`（一對一爐邊對談，本庫無 fireside 類別），Lutnick 記在 `interlocutor`；`duration_minutes` 45→32、`word_count_estimate` 7000→5000（依第三方逐字稿，未對影片核對）。索引同步：類型（panel 3→2、interview 37→38）、主題新增 entrepreneurship／ai risks／compute、語錄索引、長度（仍為 medium）。總場次不變（52）。
- **收 6 則語錄**（`SA-2026-005-Q01`…`Q06`）：英文為第三方逐字稿的逐字子字串（程式比對各出現 1 次），並逐則對照 ABC11、Fortune、法新社（Hürriyet Daily News 轉載）、The News；有出入處寫在 `verification_note`。新增 `source_type` 值 `third_party_transcript_news_checked`（已加入 `products/shared/content-schema.json`），`status: pending_human_check`。依 `core.js` 現行規則，這 6 則**暫不上語錄牆、也不顯示在單場頁語錄區**。
- **待人工處理**：YouTube 本輪擋下自動化存取，沒有對 CNBC 影片校聽、沒有時間碼、片長未核對。建議校聽後補時間碼、修正與 ABC11 版本不一致的 Q02 用字，再決定是否升級為 verified。政策性內容（美方推動的政策框架等）不收。
- 導讀 `references/editorials/SA-2026-005.md`（含英文學習小筆記與中文短摘要），短摘要列入 `prod001_summary_zh_draft.json`。
- 詞彙卡：金句 id 93–95（It Is Non-Negotiable／Intelligence in a Bottle／Worry Is Warranted）排 2026-12-14；名人詞彙 id 232–236（non-negotiable、warranted、anticipate、ingenuity、flourish）排 2026-12-14，例句皆為第三方逐字稿逐字子字串。`mitigate`、`abundant`、`commodity`、`sovereignty` 已有卡，未重複新增。內容驗證通過（Executive English 236 張、Keynote Lexicon 95 張）。

---

## 2026-12-07（黃仁勳 GTC 2024 主題演講 JH-2024-001 導讀與語錄）

- 從尚未處理的場次（沒有導讀、沒有語錄，且不在避開／需審／hold 名單）中挑出 `JH-2024-001`：NVIDIA GTC 2024 主題演講，2024-03-18（星期一）太平洋時間下午 1 點，San Jose SAP Center。發表 Blackwell 的那一場。
- **出處追查**：原始出處是主辦方 NVIDIA 官方部落格 https://blogs.nvidia.com/blog/2024-gtc-keynote/ （2024-03-18 刊出）與 NVIDIA 官方 YouTube 影片 https://www.youtube.com/watch?v=Y2F8yisiS6E （oEmbed 確認頻道 NVIDIA）。原 `transcript_url` 與 `video_url` 都指向 NVIDIA On-Demand 場次頁（只有影片、沒有逐字稿），`transcript_url` 改設 `null`，On-Demand 頁移到新欄位 `official_session_url`；本場未找到官方逐字稿。
- **收 6 則語錄**（`JH-2024-001-Q01`…`Q06`），英文取自官方部落格以引號呈現的原話，已用程式比對逐字一致（拆段引號依序相連、段尾逗號改句號）。`source_type: host_page_note`，標示「據 NVIDIA 官方部落格現場報導」，`status: pending_human_check`。新聞稿中的書面聲明不收。
- **待人工處理**：YouTube 本輪擋下自動化存取，沒有對影片校聽、沒有時間碼，片長 90 分鐘也沒有核對。建議對影片校聽後補時間碼，再決定是否升級為 verified。
- 導讀 `references/editorials/JH-2024-001.md`（含英文學習小筆記與中文短摘要），短摘要列入 `prod001_summary_zh_draft.json`；`topics` 新增 ai factories、humanoid robots 並同步主題與語錄索引，總場次不變（52）。
- 詞彙卡：金句 id 90–92（A Processor for the Generative AI Era／Assemble a Team of AIs／A Gym for Robots）排 2026-12-07；名人詞彙 id 227–231（run out of steam、from scratch、assemble、goldmine、sustainable）排 2026-12-07。`AI Factories` 已有金句卡 14、`tipping point` 已有名人詞彙卡，未重複新增。內容驗證通過（Executive English 231 張、Keynote Lexicon 92 張）。

---

## 2026-12-04（黃仁勳美國參議院聽證會證詞 JH-2026-008 入庫）

- 新增場次 `JH-2026-008`：美國參議院銀行、住宅及都市事務委員會聽證會「Protecting America’s AI Advantage: Oversight of U.S. Export Controls」，2026-12-03 上午 10:00（美東時間），Washington D.C. 哈特參議院辦公大樓 216 室，證人僅黃仁勳一人。總場次 51 → 52。
- **type 決定**：本場是國會聽證會證詞，原本希望標 `testimony`，但現有演講庫類別（`metadata.categories`：keynote、interview、panel、town_hall）沒有 testimony，`tools/validate-content.mjs` 也沒有這個值，因此改標 `interview`（宣誓證詞加委員問答），未新增類別、未改驗證工具。
- **出處**：主要出處為委員會聽證會頁 https://www.banking.senate.gov/hearings/protecting-americas-ai-advantage-oversight-of-us-export-controls 與官方書面證詞 PDF https://www.banking.senate.gov/imo/media/doc/huang_testimony_12-3-26.pdf 。影片時間點來源為 C-SPAN 全場節目頁字幕面板（未校正的隱藏式字幕）。Tech Policy Press 媒體整理逐字稿只列為參考，不採其用字。
- **收 8 則語錄**（`JH-2026-008-Q01`…`Q08`，皆 `verified`）：Q01–Q06 用字以官方書面證詞原文為準（`official_transcript`）；Q07、Q08 依 C-SPAN 字幕用字（`platform_auto_captions`）。時間碼為字幕段落起點：Q01–Q05 16:50、Q06 22:43、Q07 26:59、Q08 1:51:47。書面證詞中關於私生活的段落不收。
- **待補**：書面證詞印刷頁碼（目前以全文段落序標定）、聽證會正式印刷紀錄、全場長度（`duration_minutes` 暫設 `null`）；`word_count_estimate` 9000 為概估。
- 導讀 `references/editorials/JH-2026-008.md`、時間戳記索引 `references/transcripts/JH-2026-008.txt`，短摘要列入 `prod001_summary_zh_draft.json`。
- 詞彙卡：金句 id 87–89（No Company Alone Can Stop Smuggling／America’s National Security Comes First／NVIDIA’s Place in Geopolitics）排 2026-12-04；名人詞彙 id 217–221（diversion、comply、smuggling、due diligence、imperative）排 2026-12-04。內容驗證通過（Executive English 221 張、Keynote Lexicon 89 張）。

---

## 2026-11-30（黃仁勳 GTC 華府場主題演講 JH-2025-002 導讀與語錄）

- 從尚未處理的場次（沒有導讀、沒有語錄）中挑出 `JH-2025-002`：NVIDIA GTC Washington, D.C. 主題演講，2025-10-28 美東 12:00，Walter E. Washington Convention Center。
- **出處追查**：原始出處是主辦方 NVIDIA 官方部落格現場報導頁 https://blogs.nvidia.com/blog/nvidia-gtc-washington-dc-2025-news/ 與 NVIDIA 官方 YouTube 影片 https://www.youtube.com/watch?v=lQHK61IDFH4 。原 `transcript_url` 指向第三方轉寫站 singjupost.com，而且網址標題是三月的 GTC 2025，不是華府場，已改設 `null`；本場未找到官方逐字稿。
- **收 5 則語錄**（`JH-2025-002-Q01`…`Q05`），英文取自官方部落格以引號呈現的原話，已用程式比對逐字一致。`source_type: host_page_note`，標示「據 NVIDIA 官方部落格現場報導」，`status: pending_human_check`。
- **待人工處理**：YouTube 本輪擋下自動化存取（導向 google.com/sorry），所以沒有對影片校聽、沒有時間碼，片長 75 分鐘也沒有核對。建議對影片校聽後補時間碼，再決定是否升級為 verified。
- 依避開政治議題原則，不收政治語句；部落格「This virtual cycle」疑為 virtuous cycle 之誤記，不收。
- 導讀 `references/editorials/JH-2025-002.md`（含英文學習小筆記與中文短摘要），短摘要列入 `prod001_summary_zh_draft.json`。
- 詞彙卡：金句 id 84–86（AI Is Not a Tool. AI Is Work.／Extreme Codesign／The Treasure of Our Company）排 2026-11-30；名人詞彙 id 212–216（fragile、essentially、general-purpose、be dedicated to、treasure）排 2026-12-01。`orchestrate` 已有卡 198，改收 fragile。內容驗證通過（EE 216 張、Keynote 86 張）。

---

## 2026-11-28（Alan Kay《The Peterman Pod》訪談場次 AK-2026-001 入庫）

- 新增講者 `alan_kay`（本庫新講者；代碼 `ak`，色票淺 `#7B3F96`／深 `#E0A6F0`）的場次 `AK-2026-001`：Ryan Peterman 的節目 The Peterman Pod 第 E076 集，官方影片 https://www.youtube.com/watch?v=GR9i8o4FwGw ，頁面標題〈Alan Kay (Turing Award Winner): Xerox PARC, Steve Jobs, Dijkstra〉；集數頁 https://www.developing.dev/p/e076-alan-kay 與 Apple Podcasts 另用〈Alan Kay: Steve Jobs, Xerox PARC, Marijuana〉，記為 `alternate_title`。
- **色票調整**：派工原擬 `#5B4A8C`／`#A99BD6`，但與 Sundar Pichai 的 `sp`（`#6B5B95`／`#A996D8`）過近（深色幾乎同色），改用鄰近的紫羅蘭色 `#7B3F96`／`#E0A6F0`；在淺、深底色上的對比度皆 > 6:1。
- **日期寫法**：2026-11-23 發布，錄製日期與地點不明。`date` 採發布日 2026-11-23、`date_kind: "publish"`（頁面顯示「2026年11月23日發布」）；新增選填欄位 `date_note_zh: "錄製日期不明"`，`speech.html` 單場詳情 meta 行會顯示它，其他場次不受影響。片長 3940 秒（播放器顯示 1:05:39），記 66 分鐘。
- 對談者 Ryan Peterman 以 `interlocutor`／`interlocutor_title` 記錄，未新增為講者，語錄只收 Alan Kay。
- **收 2 則語錄**：`AK-2026-001-Q01`（33:42＝2022s，《財星》一句話評語「Steve understands desire」與 indomitable、not timid）、`AK-2026-001-Q02`（33:22＝2002s，有錢被等同於聰明，但精明不等於智慧與知識）。文字為官方頁字幕記錄面板平台自動字幕的逐字子字串，Q01 只把重複的「when he」縮成一次，Q02 只去掉 um 與重複的 it；時間碼為字幕段起點，對照面板截圖，未下載影片、音訊或字幕檔。`source_type` 為 `platform_auto_captions`，`verification_status` 為 `transcript_text_verified`。
- 背景：Fortune 2008-03-05 Peter Elkind〈The trouble with Steve Jobs〉只有「Steve understands desire」一句，寫進導讀並註明出處，不另建條目。
- 詞彙卡：金句（Keynote Lexicon）新增 id 81–83（排程 2026-11-29，該日原本沒有金句項目，屬新增）；名人詞彙（Executive English）新增 id 207–211：indomitable、timid、be equated with、clever（與 intelligent 對比）、desire（排程 2026-11-30）。**不改動已排的 2026-11-28、2026-11-29 行程**；`executive-english.html` 與 `keynote-lexicon.html` 補 `ak` 講者色。
- 主資料庫總數 50→51，`updated_date` 2026-11-28；`speeches_indexes.json` 的主題、時間、類型、產品標籤、長度（medium）、講者摘要已更新。時間戳記索引 `references/transcripts/AK-2026-001.txt`（無逐字稿文字）、導讀 `references/editorials/AK-2026-001.md`、短摘要（`prod001_summary_zh_draft.json` 的 `AK-2026-001`）均已新增。

---

## 2026-11-27（Reid Hoffman「AI-Native」對談場次 RH-2026-001 入庫）

- 新增講者 `reid_hoffman`（本庫新講者；代碼 `rh`，色票淺 `#1F5F7A`／深 `#6FB7CC`）的場次 `RH-2026-001`：由 Aishwarya Srinivasan 自己發布的訪談，她在官方 Substack 稱此節目為 podcast「Ctrl + Alt + AI」，官方標題〈How to Future-Proof Your Career and Become AI-Native | Reid Hoffman〉。錄製場合為 Masters of Scale Summit 2026 現場，Reid Hoffman（LinkedIn 共同創辦人、Greylock 合夥人）受訪。
- **日期寫法（專案經理已同意）**：錄於 Masters of Scale Summit 2026（2026-10-20 至 10-22，確切日期不明），2026-11-14 發布。官方活動頁 https://www.summit.mastersofscale.com/info 寫活動日期 2026-10-20 至 2026-10-22、地點舊金山 The Presidio Theatre、邀請與申請制，但三天中確切哪一天錄製查不到。本片 YouTube 觀看頁 `publishDate`／`uploadDate` 為 2026-11-13T23:01:33-08:00（台北時間 2026-11-14 15:01:33），片長 1844 秒（30 分 44 秒，進位 31 分鐘）。機器欄位 `date` 採**已核實的發布日 2026-11-14（非錄製日）**，並新增 `date_kind: "publish"` 讓頁面把此日期顯示成「2026年11月14日發布」（單場列表卡、單場詳情 meta 行、語錄牆／單場語錄卡皆標示；`formatDate` 全局行為不變，其他活動日場次如 `SN-2026-002` 仍顯示純日期）。
- 對談者 Aishwarya Srinivasan 以 `interlocutor`／`interlocutor_title` 記錄，顯示於 `event` 標題與單場頁 meta 行；沒有新增 Aishwarya 為講者，語錄也只收 Reid Hoffman。
- **出處追查結論（親自查證，並與白話科技同片研究一致）**：本場未找到官方逐字稿；有官方說明欄／播放器官方章節與官方 Substack 節目筆記時間點，但官方章節只作場次結構（章節起始與標題），不把章節起始秒數當語錄句子時間點。本片觀看頁字幕軌僅一條 English (auto-generated)（`kind: asr`）平台自動字幕。
- **時間碼採官方頁「字幕記錄」自動字幕面板各句所在字幕段的段起點＋面板截圖對照**：未下載影片、音訊或字幕檔，未請求 YouTube timedtext，未使用第三方轉寫站。據此收錄 **6 則只屬 Reid Hoffman 的語錄**（`RH-2026-001-Q01`…`Q06`），文字為該平台自動字幕的逐字子字串，牆／卡片引文僅去除 uh、you know、um、right? 等贅字並以「…」標省略，未改字；每則時間碼為字幕段起點（Q01=02:17＝137s、Q02=07:39＝459s、Q03=22:45＝1365s、Q04=23:25＝1405s、Q05=25:16＝1516s、Q06=28:56＝1736s）。片頭 0:00–1:04 為剪輯預告，主持人所說不收；Q04 同句雖在預告約 0:54 出現，仍採正片 23:25。
- `source_type` 誠實標 `platform_auto_captions`（唯一存在的字幕來源），不標 `official_transcript`。`verification_status` 為 `transcript_text_verified`，各語錄 `status` 為 `verified`：已對官方頁面板自動字幕逐字核對為子字串，但時間碼僅到字幕段起點、且未對影片全片校聽，非 fully verified；可標 verified 的依據為本庫既有 `JB-2015-001-Q01`（`platform_auto_captions`＋`verified`）同類先例。
- 詞彙卡：金句（Keynote Lexicon）新增 id 78–80（排程 2026-11-28），名人詞彙（Executive English）新增 id 202–206（排程 2026-11-29）。新卡自既有排程之後接續，**不改動已排的 2026-11-27、2026-11-28 行程**；`executive-english.html` 與 `keynote-lexicon.html` 補 `rh` 講者色。
- 主資料庫總數 49→50，`updated_date` 2026-11-27；`speeches_indexes.json` 的時間、類型、產品標籤、長度、講者摘要、主題索引已更新。時間戳記索引 `references/transcripts/RH-2026-001.txt`（含語錄編號、時間碼、官方影片定位連結，無逐字稿文字）、導讀 `references/editorials/RH-2026-001.md`、短摘要（`prod001_summary_zh_draft.json` 的 `RH-2026-001`）均引用這 6 則並標時間碼與來源限制。完整出處對照表另存於工作區草稿目錄，不提交進本庫。
- 本次**只開拉取請求、不合併**（分支會推送到遠端以便開請求，但不合併進 main）；沒有手改首頁場次數（由演講庫自動計算）。

---

## 2026-11-26（Satya Nadella × Young Sohn XTC AI:360 Summit 場次 SN-2026-002 入庫）

- 新增既有講者 Satya Nadella 的場次 `SN-2026-002`：Extreme Tech Challenge（官方簡稱 XTC）2026 年 AI:360 Summit 的開場對談（virtual fireside chat），與 Walden Catalyst Ventures 創始管理合夥人、XTC 共同創辦人 Young Sohn 對談。官方活動頁寫 2026-11-19（星期四）、Palo Alto, California、邀請制，Nadella 標 Virtual（遠距）。`date` 採活動日 2026-11-19。紀錄影片由 Walden Catalyst 官方 YouTube 頻道發布（https://www.youtube.com/watch?v=K5OtollKubk ，上傳 2026-11-23 本地時間／台北時間 2026-11-24 03:54，片長 644 秒＝10 分 44 秒，進位 11 分鐘）。開拉取請求前已重查主線編號，`SN-2026-002` 未撞號。
- 對談者 Young Sohn 以新增的 `interlocutor`／`interlocutor_title` 欄位記錄，並顯示在 `event` 標題與單場頁 meta 行（`products/core/speech.html` metaLine 新增「對談者：…」）。沒有新增 Young Sohn 為講者，語錄也不收 Young Sohn。
- **出處追查結論（親自查證，並與白話科技同片研究一致）**：這支影片是 XTC AI:360 Summit 開場對談，由 Walden Catalyst 頻道發布，不是微軟官方頻道或新聞稿。**沒有官方逐字稿、沒有 YouTube 官方章節、說明欄亦無章節時間戳記**；字幕只有一條 English (auto-generated)（`kind: asr`）平台自動字幕。微軟官方新聞／演講稿庫與 Walden Catalyst 官網查核當日均無本場專文。
- **有沒有只來自官方來源（官方逐字稿／官方章節／說明欄章節）的可核實時間點（不下載字幕）：沒有。** 這三種官方時間點來源本場都不存在。
- **時間碼改採官方頁「字幕記錄」面板的肉眼抄錄＋面板截圖對照**：由 Celebrities 專案經理在瀏覽器內閱讀 YouTube 官方頁自動字幕面板、抄下 10 段候選與時間點（`panel-candidates.md`），並拍下五張面板截圖（`transcript-panel/01-1m18.png`、`05-2m29.png`、`02-4m05.png`、`03-7m44.png`、`04-10m03.png`）；未下載影片、音訊或字幕檔，未請求 YouTube timedtext，未使用第三方轉寫站（如 ceointerviews.ai、blumify.io）。據此收錄 **6 則只屬 Satya Nadella 的語錄**（`SN-2026-002-Q01`…`Q06`），文字為該平台自動字幕的逐字子字串，牆／卡片引文僅去除 uh、you know 等贅字並以「…」標省略，未改字；每則時間碼為該字幕段的「段起點」（Q01=01:52、Q02=02:53、Q03=03:00、Q04=08:17、Q05=09:45、Q06=10:19）。Q03 原暫記 02:53，經 `05-2m29.png` 對照後更正為 03:00；3:00 段後「it's incredible when you made that」與 10:19 段後「Satia, thank you very much」皆為對談者 Young Sohn，未收。
- `source_type` 誠實標 `platform_auto_captions`（唯一存在的字幕來源），不標 `official_transcript`。`verification_status` 為 `transcript_text_verified`，各語錄 `status` 為 `verified`：已對官方頁面板自動字幕逐字核對為子字串，但時間碼僅到字幕段起點、且未對影片全片校聽，非 fully verified；可標 verified 的依據為本庫既有 `JB-2015-001-Q01`（`platform_auto_captions`＋`verified`）同類先例。`key_quotes` 收 6 則，`quotes_index.json` 新增 6 列，語錄／主題／講者索引已更新。
- 詞彙卡：金句（Keynote Lexicon）新增 id 75–77（排程 2026-11-27），名人詞彙（Executive English）新增 id 196–201（196–200 排 2026-11-27、201 排 2026-11-28，當日不足 5 張以既有卡補齊）。新卡自 2026-11-27 起排，不插入既有日期；`executive-english.html` 與 `keynote-lexicon.html` 補 `sn` 講者色。
- 主資料庫總數 48→49，`updated_date` 2026-11-26；`speeches_indexes.json` 的時間、類型（interview 33→34）、產品標籤、長度（short）、講者摘要、主題索引已更新。時間戳記索引 `references/transcripts/SN-2026-002.txt`（含語錄編號、時間碼、官方影片定位連結，無逐字稿文字）、導讀 `references/editorials/SN-2026-002.md`、短摘要（`prod001_summary_zh_draft.json`）均引用這 6 則並標時間碼與來源限制。完整出處對照表另存於工作區草稿目錄，不提交進本庫。
- 沒有新增講者（Young Sohn 仍只記於 `interlocutor`），沒有手改首頁場次數（由演講庫自動計算）。

---

## 2026-11-23（Mark Zuckerberg Acquired Live 訪談導讀與中文短摘要）

- 新增導讀檔 `references/editorials/MZ-2024-001.md`（六段，含詞彙與文末中文短摘要），並在 `references/prod001_summary_zh_draft.json` 最後加上 MZ-2024-001 中文短摘要一列（271 字）；`speeches_database.json` 的 MZ-2024-001 加上 `editorial_path`。
- 出處追溯：原始出處是 Acquired 官網節目頁〈The Mark Zuckerberg Interview〉（附全文逐字稿，2024-09-18 發布；頁面寫明現場錄製於 2024-09-10、Chase Center、約六千名觀眾）與官方 YouTube 影片（oEmbed 確認頻道為 Acquired）。官網逐字稿無時間碼，導讀不標時間碼。導讀引號內英文 16 處全部直接取自官網逐字稿，已用程式比對逐字一致。談 2016 年後政治環境的段落依避開政治議題原則不展開。
- **待人工處理**：本庫 MZ-2024-001 十則 verified 語錄的 `source_url` 都指向第三方自動轉寫 Happy Scribe，不是原始出處。與官網逐字稿比對，十則內容都找得到，但只有片段逐字一致：Q03 官網作「I define our strategies. We can learn faster than every other company. We're going to win.」；Q05 官網作「…outside of your company than inside your company.」；Q01、Q02、Q04、Q06–Q10 有標點、連字號（trade-offs、full-scale）或口語詞（kind of、like I don't know、right）差異。本次沒有改語錄或 `source_url`，建議對影片校聽後決定改用官網逐字稿文字並把 `source_url` 改指 acquired.fm。另：演講庫 `duration_minutes` 記 120，官網頁面結構化資料標 1 小時 30 分，未改。
- 沒有改語錄、卡片、排程或程式。

---

## 2026-11-16（Sam Altman CNBC DevDay 專訪導讀與中文短摘要）

- 新增導讀檔 `references/editorials/SA-2026-008.md`（五段，含文末中文短摘要），並在 `references/prod001_summary_zh_draft.json` 最後加上 SA-2026-008 中文短摘要一列（200 字）；`speeches_database.json` 的 SA-2026-008 加上 `editorial_path`。
- 出處追溯：原始出處是 CNBC 官網逐字稿頁（2026-09-29 美東 13:25 刊出，自稱 unofficial transcript）與兩段 CNBC 官方影片頁（第 1 段 4:17、美東 12:17 上線；第 2 段 5:18、美東 12:28 上線）。命令列直接下載被 CNBC 擋（403），改用網頁擷取工具開啟頁面，確認標題、時長、上線時間，以及 Q01–Q05 原句都在逐字稿內。導讀引號內英文只取已核實的 Q01–Q05 與本庫節錄，已用程式比對節錄逐字一致；另引的「abundance of caution」已確認出現在逐字稿。第 03 段（責任分層、開發者訴求、競爭）沒有核實語錄，只做轉述、不加引號與時間碼。總統、華府、IPO 段落依資料庫備註不採用。
- 沒有改語錄、卡片、排程或程式。

---

## 2026-11-12（Sam Altman Cheeky Pint 場次 SA-2026-009 入庫）

- 新增既有講者 Sam Altman 的場次 SA-2026-009，官方標題〈Why Sam Altman is against a single superintelligence〉，Cheeky Pint 播客（主持 John Collison），2026-10-29 發布，片長 52:45，記為 53 分鐘。入庫前已在最新主線重查，SA-2026-009 未被占用。
- 六則語錄全部為 verified，英文原文是 Cheeky Pint 官方 Substack 逐字稿的逐字子字串，照草案寫入，沒有改任何一個字；六則都是 `quote_lang: "en"`，不帶 `quote_en`。節錄檔（2026-11-20 起本庫只存時間戳記索引） `references/transcripts/SA-2026-009.txt`；導讀 `references/editorials/SA-2026-009.md`，導讀引號內英文已與官方逐字稿比對；`prod001_summary_zh_draft.json` 加上本場中文短摘要一列。
- 主資料庫總數 46→47，`updated_date` 改為 2026-11-12；主題、時間、類型、產品標籤、長度、講者摘要索引已更新。本場 `key_quotes` 為空，quotes 索引不新增列。語錄索引 162→168。
- 沒有新增講者、沒有改講者色、沒有做詞彙卡，沒有手改首頁場次數（由演講庫自動計算）。

---

## 2026-11-09（Sam Altman Vanity Fair 專訪導讀與中文短摘要）

- 新增導讀檔 `references/editorials/SA-2026-007.md`（五段），並在 `references/prod001_summary_zh_draft.json` 最後加上 SA-2026-007 中文短摘要一列（284 字）；`speeches_database.json` 的 SA-2026-007 加上 `editorial_path`。
- 出處追溯：原始出處是 Vanity Fair 官方頁面（2026-10-05 刊出，含全文逐字稿，註明經輕度編輯）與官方 YouTube 頻道 Fair Game by Vanity Fair（oEmbed 確認頻道與標題）。官方頁面這次可以開啟；導讀引號內的英文全部與官方逐字稿程式比對過，時間碼只標已核實的 Q01–Q05。官方影片標題與頁面標題不同，已在導讀中註明。頁面另談到其他人物、公司治理、薪酬、高階主管離職等，依資料庫備註不採用。
- 沒有改語錄、卡片、排程或程式。

---

## 2026-11-03（更正 SA-2026-007、SA-2026-008 進度紀錄與節錄）

- 更正下方 2026-10-17 那一節。第三十三號拉取請求有改首頁 `index.html`：「場公開演講與訪談」的備用數字由 43 改為 45。
- `references/transcripts/SA-2026-008.txt` 裡，SA-2026-008-Q01 與 SA-2026-008-Q02 原本各貼同一段。現在只留一份，兩則都指向這一份。各則節錄只留語錄，加上前面一句與後面一句。語錄索引與演講資料庫的原文、時間碼、來源都沒有改。（2026-11-20 起本庫只存時間戳記索引）

---

## 2026-11-02（Yann LeCun Sciences Po 演講導讀與中文短摘要）

- 新增導讀檔 `references/editorials/YL-2026-001.md`（六段），並在 `references/prod001_summary_zh_draft.json` 最後加上 YL-2026-001 中文短摘要一列；`speeches_database.json` 的 YL-2026-001 加上 `editorial_path`。
- 出處追溯：原始出處是 Sciences Po 官方活動頁與官方 YouTube 直播錄影（oEmbed 確認頻道為 Sciences Po、標題〈Yann Le Cun : où va l’intelligence artificielle ?〉）。活動時間、地點、主持、全程法語以活動頁為準。無官方逐字稿，法文引句取自自動字幕、只用本庫已核實的 Q01–Q06 與節錄；沒有看過影片全程，導讀只談這些節錄點，已在文中註明。
- 沒有改語錄、卡片、排程或程式。

---

## 2026-10-26（Mark Zuckerberg Cheeky Pint 訪談導讀與中文短摘要）

- 新增導讀檔 `references/editorials/MZ-2026-001.md`（七段），並在 `references/prod001_summary_zh_draft.json` 最後加上 MZ-2026-001 中文短摘要一列（307 字）；`speeches_database.json` 的 MZ-2026-001 加上 `editorial_path`。
- 出處追溯：原始出處是 Cheeky Pint 官方 Substack 逐字稿與官方 YouTube 影片。官方頁面這次可以開啟，章節標題與時間碼取自頁面上的官方 Timestamps；導讀引號內的英文全部與官方逐字稿程式比對過，且只用已核實的 Q01–Q06 與少數詞彙。頁面下方的讀者留言不是節目內容，沒有採用。
- 沒有改語錄、卡片、排程或程式。

## 2026-10-17（Sam Altman 兩場入庫：SA-2026-007、SA-2026-008）

- 新增既有講者 Sam Altman 的兩場。SA-2026-007 是 Vanity Fair「Fair Game」〈Sam Altman Sees the Future. Are We In It? (Part 1 of 2)〉，日期 2026-10-05，片長 49:29，記為 49 分鐘。SA-2026-008 是 CNBC「Halftime Report」記者 Kate Rooney 於 OpenAI DevDay 2026 的專訪，日期 2026-09-29，長度記 10 分鐘。沒有新增講者，沒有改講者色，沒有做詞彙卡，也沒有導讀或中文短摘要。
- 十則語錄全部為 verified（各五則）。英文原文照交付檔逐字寫入，沒有改任何一個字。SA-2026-007 的來源類型維持既有的 `official_transcript`。SA-2026-008 使用新值 `broadcaster_unofficial_transcript`：廣播媒體自己的逐字稿，並標示為非官方，語錄已對音訊逐字核對。時間碼精度維持既有的 `caption_word_alignment`。節錄檔（2026-11-20 起本庫只存時間戳記索引）是 `references/transcripts/SA-2026-007.txt` 與 `references/transcripts/SA-2026-008.txt`。SA-2026-008 影片分兩段，第 1 段放 `video_url`，第 2 段放既有欄位 `audio_url`；每則語錄的 `source_url` 指向所在那一段，`timestamp` 為該段內時間。
- 主資料庫總數 44→46，`time_range` 維持 2001-05 to 2026-10，`updated_date` 改為 2026-10-17。主題、時間、類型、產品標籤、長度、講者摘要索引已加入兩場。這兩場的 `key_quotes` 是空的，所以 `speeches_indexes.json` 的 quotes 索引沒有新增列。內容驗證器只對追劇英語卡片列舉 `source_type`，這次沒有改驗證器。
- 語錄索引 152→162。已核實語錄牆 145→155（增加 10 則）。這兩場不在內容審核排除名單，也不在暫緩名單。
- 首頁「場公開演講與訪談」的 `index.html` 備用數字由 43 改為 45。拉取請求 #31 已經合併：頁面載入時依演講庫計算有日期的場次，標記裡的數字是讀取、解析或計算失敗時的備用。有日期的場次是 43→45（總數 46 仍含 1 場日期待確認）。

## 2026-10-17（Mark Zuckerberg 名人詞彙卡 6 張，id 188–193）

- 名人詞彙（Executive English）187→193。新增 Mark Zuckerberg 6 張卡，id 188–193（ante、product-market fit、home run、business in a box、full-stack、discretion）。每個欄位照交付檔原樣寫入，沒有改任何一個字，也沒有改舊卡。出處檔沒有加入倉庫。
- 講者代號 `mz`（Mark Zuckerberg／祖克柏）加入 `executive-english.html` 的講者表。淺色 `#4A5D8A`、深色 `#8FA6E0`，三處講者色都加上 `--mz`。講者篩選由講者表產生，會一併出現。
- 每日挑戰在 2026-11-15 之後新增 6 天，一天一張新卡，排程 2026-11-16 到 2026-11-21。2026-11-15 及以前沒有改。每天其餘 4 張取自 2026-10-17 到 2026-11-15 沒出現過、且全行程只出現過一次的既有卡，同一天不重複，也沒有和前一天重複。
- 2026-11-16：29、51、85、100、188。2026-11-17：127、130、136、146、189。2026-11-18：147、148、149、150、190。2026-11-19：151、152、153、154、191。2026-11-20：155、156、157、158、192。2026-11-21：159、160、161、162、193。
- 首頁備用數字與產品說明的名人詞彙卡數改為 193。根目錄說明的講者清單本來就有 Mark Zuckerberg，沒有寫死卡數，所以沒改。

## 2026-10-15（Mark Zuckerberg Cheeky Pint 場次 MZ-2026-001 入庫）

- 新增既有講者 Mark Zuckerberg 的場次 MZ-2026-001。場次名稱採官方標題〈Muse Wonder: Zuckerberg and Wang's $100B AI〉。主持是 Stripe 共同創辦人 John Collison，來賓是 Mark Zuckerberg 與 Meta 首席人工智慧長 Alexandr Wang。發布日 2026-10-12。沒有新增講者，沒有改講者色，沒有做詞彙卡，也沒有導讀或中文短摘要。
- 六則語錄全部為 verified。英文原文照交付檔逐字寫入，沒有改任何一個字。來源類型維持既有的 `official_transcript`，時間碼精度維持既有的 `caption_word_alignment`。節錄檔（2026-11-20 起本庫只存時間戳記索引）是 `references/transcripts/MZ-2026-001.txt`。
- 主資料庫總數 43→44，`time_range` 改為 2001-05 to 2026-10，`updated_date` 改為 2026-10-15。主題、時間、類型、產品標籤、長度、講者摘要索引已更新。這一場的 `key_quotes` 是空的，所以 `speeches_indexes.json` 的 quotes 索引沒有新增列。
- 語錄索引 146→152。已核實語錄牆增加 6 則。這一場不在內容審核排除名單，也不在暫緩名單。
- 首頁「場公開演講與訪談」計的是有日期的場次，日期待確認的 SN-UNDATED-001 不計。有日期的場次 42→43（總數 44 仍含 1 場日期待確認）。首頁這個數字目前是寫死的，詞彙與金句張數仍由卡片資料在載入時計算。

## 2026-10-12（Jeff Bezos 普林斯頓畢業前演講導讀與中文短摘要）

- 新增導讀檔 `references/editorials/JB-2010-001.md`，並在 `references/prod001_summary_zh_draft.json` 最後加上 JB-2010-001 中文短摘要一列（258 字）；`speeches_database.json` 的 JB-2010-001 加上 `editorial_path`。
- 出處追溯：原始出處是普林斯頓官方頁面（2010-05-30 Baccalaureate Remarks）與官方 YouTube 影片。官方頁面這次在作業環境回傳 403，無法重新開啟；導讀引號只用 `quotes_index.json` 已核實的 Q01–Q05 與本庫節錄內的原文，開場祖父母故事只依 Rev、James Clear 兩個第三方轉錄頁摘要轉述（不加引號、不加時間碼）。
- 沒有改語錄、卡片、排程或程式。

---

## 2026-10-08（Eric Schmidt 訪談導讀與中文短摘要）

- 新增導讀檔 `references/editorials/ES-2026-001.md`。
- `references/prod001_summary_zh_draft.json` 在陣列最後加上 ES-2026-001 中文短摘要一列，字數 253。
- `references/speeches_database.json` 的 ES-2026-001 在 `transcript_path` 後面加上 `"editorial_path": "references/editorials/ES-2026-001.md"`。
- 依 Blackstone 官方逐字稿整理，時間碼取自 YouTube 自動字幕逐詞對齊；引號只用六則已核實語錄。
- 沒有改語錄、卡片、排程或程式。

## 2026-10-04（第八波：Eric Schmidt 金句與名人詞彙）

- Keynote Lexicon 70→74（id 71–74）、Executive English 183→187（id 184–187）。講者一律 `es`（Eric Schmidt／施密特）。色票與講者表在上一批已加上（淺色 `#9E3B3B`、深色 `#EE8A80`），這次沒有改色。原文句子照交付檔原樣寫入，沒有改任何一個字。`provenance.json` 不是 repo 檔，沒有加入。
- 每日挑戰各新 id 只出現一次，行程仍到 2026-11-15，每天張數不變。沒有改 2026-10-08 之前的日期。金句 71–74 排在 2026-10-12..10-15，沒有動第七波 65–70（2026-10-06..10-11）或第六波 59–64。名人詞彙 184–187 排在 2026-10-08..10-11，沒有拿掉第七波 178–183 或第五波 171–177。
- 金句替換：10-12 用 71 換 39、10-13 用 72 換 40、10-14 用 73 換 1、10-15 用 74 換 9。這四張換下後都還留在另外 3 天。10-12 沒有換 9，因為 9 同一天也在 10-15，留給 10-15 換下後才仍有 3 天。
- 名人詞彙替換：10-08 用 184 換 53、10-09 用 185 換 138、10-10 用 186 換 58、10-11 用 187 換 81。這四天裡，出現次數最多的可換舊卡也只有 3 或 2 次（全行程沒有出現 4 次以上的 id），換下之後 53 還留 2 天，138、58、81 各留 1 天。沒有拿掉只出現一次的卡。
- 產品 README 張數改為金句 74、名人詞彙 187。首頁備用數字改為 187 與 74；實際顯示仍由 `cards_data.json` 載入時計算。

## 2026-10-04（Eric Schmidt、Yann LeCun 入庫，非英語語錄）

- 新增講者 Eric Schmidt（`eric_schmidt`／語錄牆代碼 `es`，中文短名施密特，Relativity Space，CEO & Chair）與 Yann LeCun（`yann_lecun`／`yl`，中文短名楊立昆，Advanced Machine Intelligence，Executive Chairman），以及 2 場原始演講 ES-2026-001、YL-2026-001。本批沒有導讀也沒有中文短摘要。
- 12 則語錄全部 verified，原文、譯文與狀態未改。ES 用 `official_transcript`；YL 用法文自動字幕（`platform_auto_captions`，轉錄輔助比對），沒有新增 `source_type`。ES-2026-001 的 `duration_minutes` 維持 33（全集長度）。
- 非英語語錄欄位定案：`quote_lang`（BCP 47，缺席＝en）、`quote_en`（非 en 時必填，en 時不可出現）。YL 六則 `quote_lang` 為 `fr`，`quote` 存法文原句。語錄牆與單場頁共用的 `quoteCardHtml`：blockquote 帶 `lang`；非英語顯示原句、`英文譯文：`、`中文譯文：`，複製鈕為「複製原文（法文）」與「複製英文譯文」。英文語錄版面與複製鈕維持原樣。`YL-2026-001` 沒有放進 `HOLD_SPEECH_IDS`。
- 講者色：施密特淺色 `#9E3B3B`、深色 `#EE8A80`；楊立昆淺色 `#5A5F66`、深色 `#B4BAC2`。核心頁、金句與名人詞彙的色票與 SPEAKERS 一併加上。
- 主資料庫總數 43，`time_range` 仍為 2001-05 to 2026-09。主題／時間／類型／標籤／長度／講者索引已更新。首頁講者名單加入兩人；公開演講與訪談場次 40→42（總數 43 仍含 1 場日期待確認）。已核實語錄牆 127→139 則、30→32 場。
- 金句 README 的卡片數改為目前卡池 70，名人詞彙 README 改為 183。沒有改 `cards_data.json` 或 `daily_schedule`。

## 2026-10-01（答題方塊：多格造型＋補洞後下降方塊要接著掉）

- 使用者回饋兩點：①補答把下面的方塊消掉騰出空間後，正在下降的方塊應該要接著往下掉，不能卡在原本算好的位置上方留一塊空；②為什麼全部都是 1×1，應該要有 2×2、1×2、2×1
- 棋盤格子運算（`landingRow`／`gridPlace`／`gridClear`／`canDrop`）從單格改成支援寬高的造型，跟名人詞彙「疊字方塊」同一套邏輯；新增 `shapeFor(cefr)`：A2/B1→1×1、B2→隨機 1×2 或 2×1、C1→2×2（這裡棋盤有 8 欄，比疊字方塊的 6 欄寬裕，所以兩種 1×2 方向都做）
- 新增 `retargetFallingPiece()`：補答消除方塊、`settle()` 補洞之後，重新用目前棋盤算一次正在下降方塊的落點；如果比原本算的更低，就凍結目前位置、用同樣的下落速率接著往目標掉，不會卡在半空
- 瀏覽器實測：畫面上同時看到 1×2（63×30px）跟 2×2（63×63px）方塊正確落下堆疊；補答消除＋補洞＋接續下降整條路徑跑過一次沒有報錯

## 2026-10-01（答題方塊：兩個獨立答題區＋方塊改無字造型）

- 使用者實測回饋兩點：①方塊上的題目文字太小看不清楚，應該移到答題按鈕上方；②下降中跟已落底補答應該是兩個獨立答題區，不要共用一組
- 移除方塊上的文字，改成純造型方塊（原創的圓角漸層「豆腐塊」質感：對角漸層＋內陰影＋輕微落地陰影＋生成時的彈跳動畫），題目文字移到各自答題區的按鈕正上方
- 拆成「下降中」與「補答」兩個完全獨立的答題區：下降中的題目永遠在跑、永遠可答（鍵盤 ← → 固定對應它），點井裡已落底的方塊會另外開一個補答答題區，兩邊互不暫停、互不影響；原本「暫停下降方塊等補答」的邏輯整個移除，改寫更簡單
- 瀏覽器實測：補答開啟時下降中的題目不受影響、可以同時各自作答；補答答對一樣消除＋補洞＋拿半分；CSS 的 `[hidden]` 要補一條規則，不然 `.qb-answer-block{ display:flex }` 會蓋掉瀏覽器預設的隱藏效果（已修正）

## 2026-10-01（新小遊戲：答題方塊 Quiz Blocks，獨立產品）

- 使用者帶來自己點子清單裡已經寫好的完整玩法規格（idea repo 第 43 條），這次不是加進名人詞彙的小遊戲分頁，而是獨立成一個新產品 `products/quiz-blocks/`——題庫無關主題，不屬於任何一個現有產品線
- 玩法照規格：8 欄 × 14 列直式棋盤、單格方塊（多格造型留到之後）、固定速度下落（不是玩家答題速度）、每答對 10 題加速一級、二選一（點擊或 ← →）、英猜中／中猜英隨機
- 落底方塊可以點一下補答（跟名人詞彙的疊字方塊同一套暫停／救援／Puyo 式補洞邏輯，獨立實作一份，因為這個產品不掛 `products/shared/learning-core.js`）；補答只拿一半分數
- 計分：基礎分隨等級提升、連續答對加成；結算畫面有總分、答對率、最高等級、答錯單字清單（複習用）、一鍵再玩
- 跟規格文件的落差：干擾答案改成跑時依詞性動態挑同類別干擾項，而不是每個字預先綁定一個干擾答案——詳細理由寫在 [`products/quiz-blocks/README.md`](../products/quiz-blocks/README.md)
- 題庫 `word_bank.json`（183 字）衍生自 `general-vocab/cards_data.json` 的 word/zh/pos/cefr 四欄；之後要換主題題庫可直接換這份檔案
- 瀏覽器實測：連續答對分數／連勝／等級計算正確、答錯落底、補答答對消除＋補洞＋半分、補答答錯維持原樣、堆到頂結算畫面正確；桌面與 375px 手機寬度都驗收過版面
- 未連首頁，未收進 `npm run validate`（不是卡片資料型產品，沒有 `daily_schedule.json`）

## 2026-09-30（名人詞彙小遊戲新增「疊字方塊」）

- 使用者從自己的點子清單（idea repo 第 43 條「問答版俄羅斯方塊」）帶來的點子，定案後只加進 `executive-english.html` 現有的「小遊戲」分頁，不另開新產品/新頁面
- 玩法：不斷落下的方塊、玩家不能左右移動或旋轉；每個方塊＝一題二選一（點擊或 ← →），CEFR 越難方塊形狀越大（A2/B1→1×1、B2→1×2、C1→隨機 2×2 或 1×4），答對消除、答錯或來不及答就疊進井裡；疊到頂（第 0 列被佔滿）遊戲結束
- 井從原本 3 欄加寬到 6 欄（使用者要求「一排可以放的方塊多一些」）
- **已經疊住的方塊也可以點一下重新作答**（使用者明確要求的救援機制）：點一下疊住的方塊會重新出一題（同一個字、新的干擾選項），答對就消除並讓上面的方塊像 Puyo Puyo 一樣往下墜落補洞（不是 Tetris 的整排消除——沒有玩家可操控的擺放位置，整排剛好湊滿是巧合而非策略，所以用「逐格檢查能否下墜」的貼齊式下墜取代整排消除）；答錯就維持疊住、晃動提示後恢復原本掉落中的題目
- 救援期間會暫停當下正在掉落的方塊（凍結 CSS transition、記住剩餘距離與時間），处理完救援後從暫停點接续掉落，不會因為救援而白白損失掉落中的方塊
- 沿用名人詞彙既有的 `filteredCards()`／`isMastered()`／`applyKnowMark`／`applyUnknownMark`，答題會計入既有間隔複習進度；最佳分數存 `exec-vocab-blocks-best`
- 瀏覽器實測：一般答題消除、救援答對消除＋補洞、救援答錯維持疊住、疊到頂遊戲結束，皆正常；`npm run validate` 通過

## 2026-09-29（第七波：Jeff Bezos 金句與名人詞彙）

- Keynote Lexicon 64→70（id 65–70）、Executive English 177→183（id 178–183）。講者一律 `jb`（Jeff Bezos／貝佐斯），色票與語錄牆相同（淺色 `#9A7B12`、深色 `#E6C35C`）。
- 卡面：68–70 來自平台自動字幕。依 PM 決定，quote 只做首字大寫並在缺句點時補上句點，不改任何單字。第 68 張維持前半句，結尾仍是 “slow is smooth and smooth is fast.”。`provenance.json` 不是 repo 檔，沒有加入。
- 每日挑戰各新 id 只出現一次，行程仍到 2026-11-15，每天張數不變。金句 65–70 排在 2026-10-06..10-11，沒有改 2026-09-30..10-05（59–64）。名人詞彙 178–183 排在 2026-10-02..10-07，沒有拿掉第五波 171–177。被換下的 id 都還留在其他日子。
- 金句替換：10-06 用 65 換 36、10-07 用 66 換 37、10-08 用 67 換 38、10-09 用 68 換 44、10-10 用 69 換 11、10-11 用 70 換 7。名人詞彙替換：10-02 用 178 換 131、10-03 用 179 換 101、10-04 用 180 換 48、10-05 用 181 換 50、10-06 用 182 換 135、10-07 用 183 換 136。
- 名人詞彙在這六天裡，出現次數最多的舊卡也只有 2 或 3 次，換下之後分別還留 1 或 2 天（全行程沒有出現 4 次以上的 id）。沒有拿掉只出現一次的卡。
- 首頁規模數字與兩張產品卡的張數改由 `cards_data.json` 在載入時計算（名人詞彙 183、金句 70）。HTML 裡的數字是抓取失敗時的備用值。演講場次 40 維持原樣。

## 2026-09-30（Jeff Bezos 九場演講入庫）

- 新增講者 Jeff Bezos（`jeff_bezos`／語錄牆代碼 `jb`）與 9 場原始演講 JB-2001-001 至 JB-2020-001，以及 17 則語錄。本批沒有導讀（editorials）也沒有中文短摘要；單場頁在沒有 `summary_zh` 時本來就顯示「此場尚無短摘要」，驗證器也不要求這兩項。
- 16 則為 verified（節錄檔逐字子字串）（2026-11-20 起本庫只存時間戳記索引）；JB-2017-002-Q03 維持 draft（自動字幕含填充詞 um，斷句未校聽），不上已核實語錄牆。語錄原文與狀態未改。
- 同步主資料庫總數 41、主題／時間／類型／標籤／長度／講者索引；`time_range` 改為 2001-05 to 2026-09。Vanity Fair（JB-2016-001）日期維持活動日 2016-10-20。
- 新增值 `source_type`：`official_transcript`、`platform_auto_captions`；`timestamp_precision`：`caption_word_alignment`。既有驗證器只列舉追劇英語卡片的 `source_type`，演講與語錄沒有允許值清單，無需改 schema。
- 核心頁加入講者 `jb` 與獨立講者色（淺色金 `#9A7B12`、深色金 `#E6C35C`）；首頁講者名單加入 Jeff Bezos，公開演講與訪談場次 31→40（總數 41 仍含 1 場日期待確認）。已核實的 16 則可上語錄牆。

## 2026-09-29（追劇英語補第二類來源：casual_video）

- 補上 `source_type: casual_video` 的第一批 3 字（riddled with、unanimous、charred），來源是遊戲節目 *MAFIA the GAME* 第一集，使用者提供 YouTube 連結，逐字稿由使用者貼上
- 核對出處時發現使用者給的連結是中文字幕轉載頻道（fOx Hsiao），改引用官方頻道 *MAFIA the GAME* 的原始影片，上片日期 2026-06-04（用瀏覽器讀取 YouTube 頁面 metadata 核實，不是憑印象）
- 逐字稿裡玩家台詞沒有標記是誰說的，且參與者是真人（Sam Altman、Palmer Luckey、Bryan Johnson）——為了不把台詞誤植到真人名下，這批只取主持人「Mike」的旁白宣布台詞，玩家自己的對話先不做卡；主持人姓氏也未經一手來源證實，卡片只標「Mike」
- 卡池 3→6 張、角色 1→2 位（Jared Dunn、Mike）、來源類型 tv_drama／casual_video 都驗證跑得通；`daily_schedule.json` 重新洗牌成 6 選 3、一輪內不重複的排程；`npm run validate` 通過（EE 177／金句 64／追劇英語 6）
- 仍是種子階段，未連首頁

## 2026-09-29（新產品：追劇英語 Screen English，種子階段）

- 新增第三個 `LearningCore` 產品 `products/screen-english/`：名人詞彙的姐妹作，素材改成**美劇台詞與休閒影片**（`source_type`：`tv_drama` / `casual_video`），教口語／俚語，跟名人詞彙的正式場合進階字互為對照
- 版權立場（Yu-Sheng 決定）：短句引用＋標明出處，比照現有語錄牆／名人詞彙的作法；不逐字轉載整段劇本或長對白，非商業教育用途
- 第一批 3 張種子卡來自 *Silicon Valley*（HBO）第 5 季一段虛構 Bloomberg 訪談橋段（manure、flocking、obliterate），使用者提供 YouTube 剪輯逐字稿；`date` 欄位用該剪輯的 YouTube 發布日期（2018-04-24）而非原劇集播出日——原集數未逐一核對，不冒充已核實事實
- 機制與名人詞彙共用同一套 `learning-core.js`（每日挑戰排程、連續天數、同步代碼、間隔複習），但**不含小遊戲**（沿用「小遊戲只在名人詞彙」的既有範圍決定）；`content-schema.json` 與 `tools/validate-content.mjs` 已擴充成同時驗證三個產品
- 目前只是種子／框架驗證：3 張卡、1 個角色、1 部作品，`daily_schedule.json` 每天都排同一組 `[1,2,3]`。**未連首頁導覽**，先確認框架能跑再決定要不要擴充、要不要上線
- 待辦：擴充到 10–15 張再評估上首頁；補第二類來源（casual_video）驗證 schema 通用；`npm run validate` 已通過（EE 177 張／金句 64 張／追劇英語 3 張）

## 2026-09-29（Lip-Bu Tan 訪談入庫）

- 新增 LBT-2026-001、Lip-Bu Tan（Intel CEO）講者資料、Substack 自動轉錄逐字稿、繁體中文導讀與摘要，以及 6 則附段落時間碼的語錄。
- Q01、Q02、Q03、Q04、Q06 為 verified（逐字稿逐字子字串）（2026-11-20 起本庫只存時間戳記索引）；Q05 維持 draft（轉述導師之言），不上已核實語錄牆。語錄原文與狀態未改。
- 同步主資料庫總數 32、主題／類型／標籤／長度／講者索引；speech date 維持 2026-09-24。`source_type` 使用 `publisher_auto_transcript`（既有驗證器沒有 source_type 列舉，無需改 schema）。
- 核心頁加入講者 `lbt` 與獨立講者色；首頁講者名單加入 Lip-Bu Tan。已核實的 5 則可上語錄牆。

## 2026-09-24（每日挑戰排程延長到 11 月中）

- 原排程只到 2026-10-12；因為 09-18 改版後排程用完**不會**回退成日期種子隨機抽（會顯示「尚未公布」），10-13 起會直接斷開，所以先延長，不等快到期才補
- 兩產品的 `daily_schedule.json` 都補到 2026-11-15（新增 34 天：名人詞彙每天 5 張、金句每天 3 張）
- 產生方式：卡池洗牌後照組距發，一輪洗完（名人詞彙 145 張／5＝29 天、金句 45 張／3＝15 天）才重洗，保證同一張字卡在一輪內不會再出現；只新增日期，沒動 09-15～10-12 既有排程
- `npm run validate` 通過
- 待辦：11 月中前要再延；之後可以考慮排程自動化或拉長一次排更久，減少手動補的頻率

## 2026-09-18（新手上路產品名：中文為主、英文為輔）

- Yu-Sheng 決定給新手上路用中文產品名，英文名單獨不夠直覺
- **金句**＝Keynote Lexicon；**名人詞彙**＝Executive English（不是「名人詞庫」）
- 首頁路徑卡、站內導覽、兩個產品頁標題／`<title>`／分享標題改成中文主標、英文小字副標；檔名、路徑、URL、localStorage key、資料夾名稱都不改，舊連結繼續有效

## 2026-09-18（每日挑戰改為編輯排程，不再用日期種子）

- 金句（每天 3 張）與名人詞彙（每天 5 張）的每日挑戰改由產品內的 `daily_schedule.json` 指定：日期 → 卡片 id 清單。打開當天就顯示該日排程，不再用 `hash`／`mulberry32` 從卡池抽
- **日曆**：已排程且日期已到（含今天、過去）可點開；未來已排程日顯示「尚未開放」、不能提前開包。沒排到的日子顯示「尚未公布」，不回退成種子洗牌。過去若已有完成／開卡紀錄仍可回看
- **固定性**：過去某日的牌就是 JSON 裡那組 id；之後卡池變大變小也不會重抽那天。id 若已不在 `CARDS`，略過缺卡、不整日重抽
- **金句封存**：排程是編輯決定的，產生時不再過濾封存。當天已排進挑戰的卡即使中途封存，當日牌組仍留著讓你開完；封存只影響滑卡／整理瀏覽。之後若不想讓某張再出現，請改行程而不是靠封存來抽掉
- **同步代碼**：牌組來自 shipped JSON，不必再傳鎖定 id。金句維持 `v: 2`（完成日 `d`、今日已開卡 `o`、封存 `a` 聯集合併）；名人詞彙維持 `v: 1`（`d`＋`o`）。舊代碼仍可匯入
- **編輯怎麼加下個月**：在各產品的 `daily_schedule.json` 加上 `"YYYY-MM-DD": [id, …]`，每天恰好 3 或 5 個不重複且存在的 id；可先排約一個月。改完跑 `npm run validate`（張數不對、id 不存在、同一天重複會失敗）
- 目前已排 2026-09-15～2026-10-12（四週），Pages 可直接玩

---

## 2026-09-18（共用核心、內容驗證、間隔複習）

- 新增 `products/shared/learning-core.js`，兩個產品共用日期、每日固定抽卡、洗牌、連續天數、同步代碼與複習排程邏輯；仍維持純前端、免建置部署
- 新增 `products/shared/content-schema.json` 作為兩套卡片資料的欄位契約，並新增 `npm run validate`：驗證必填欄位、ID、重複詞條、日期、講者、分類、CEFR／稀有度、HTML／JSON 同步及間隔排程
- Executive English 的測驗改成間隔複習：記得後依 1、3、7 天再逐步拉長；忘記則隔天再出現。沿用 `exec-vocab-known` 並自動遷移舊格式，不清除既有進度
- 本機瀏覽器驗收兩個產品均能載入，Executive English 答題後今日待複習數會減少，瀏覽器主控台無錯誤
- 修正 Keynote Lexicon README 的舊卡片數（20→45）
- 兩個產品的卡片都改由各自的 `cards_data.json` 載入，JSON 成為唯一資料來源；HTML 不再維護重複副本
- 新增 GitHub Actions，在每次 push／pull request 自動執行 `npm run validate`

---

## 2026-09-18（日曆可查看所有歷史挑戰）

- 修正 Keynote Lexicon 與 Executive English 日曆：所有今天以前的日期都可點擊，不再只限今天或已有完成／開卡紀錄的日期
- 過去未完成日期會依日期種子重建固定牌組，並以已揭示的唯讀狀態顯示；查看歷史不會寫入完成紀錄、不會回補連續天數
- 未來日期維持不可點擊

## 2026-09-18（首頁改為服務入口）

- 首頁不再直接顯示語錄牆，改為說明整體服務定位：「從科技領袖的真實演講學英語與觀點」
- 第一屏加入明確價值主張、主要 CTA，以及 30 場演講／145 個進階詞彙／45 張科技主題卡的內容規模
- 新增 Executive English、Keynote Lexicon、已核實語錄三條使用路徑，補充真實語境、來源核實與間隔複習的差異化說明
- 語錄牆保留為 `products/core/quotes-wall.html` 獨立頁面，並修正導覽與 `CoreUI` 的語錄牆連結
- 已以桌面與 390×844 手機 viewport 驗收首頁資訊層級與響應式排版

## 2026-09-16（EE 測驗：認識了／還不熟即時連勝回饋）

- 只改 `products/general-vocab/executive-english.html` 測驗模式。`MASTERY_STREAK=3`、`exec-vocab-known` schema、小遊戲、每日挑戰、篩選、重置熟練、Keynote Lexicon 都不動
- 按「認識了」／「還不熟」後立刻 toast：連勝 n／3、連勝已歸零、剛熟練則「已熟練，下一輪測驗會移出」。本輪仍留在牌組，下一輪 `resetQuiz` 才依既有 `quizPool()` 移出
- 剛達熟練時「已熟練 N 張」HUD 會跳一下。測驗 chrome 多「這張連勝 n／3」，方便看到目前這張的進度

---

## 2026-09-16（每日挑戰：點日曆可回看當天牌組）

- Keynote Lexicon 與 Executive English：日曆格子原本只顯示 ✓／今天框、沒有 click handler；`renderDaily()` 也一律畫「今天」。現在可點**今天**，或點有紀錄的過去日期，在每日挑戰 UI 看該日牌組
- 沿用既有本機 key，沒加新 schema：完成日 `keynote-lexicon-daily` / `exec-vocab-daily`（`{ "YYYY-MM-DD": true }`）；已開卡 `keynote-lexicon-daily-opened` / `exec-vocab-daily-opened`（`{ "YYYY-MM-DD": [id, …] }`）。牌組仍用日期種子（`hashStr(date) + mulberry32`）重建
- 未來日、從未開過也從未完成的日子：格子維持不可點。點「每日挑戰」會回到今天（今日抽卡、連續天數、同步匯出/匯入不變）
- **無法還原的日期**：沒有完成旗標、也沒有 `daily-opened` 的日子無法回看。同步代碼的 `o` 只帶「今天已開卡」；從別台合併進來的歷史完成日若沒有開卡 id，會用**當前卡池**的日期種子重建（Keynote 會再排除目前已封存的卡）。卡池之後有增減、或封存集合變了，重建結果可能和當天實際抽到的不一樣；若該日有留下 `daily-opened`，Keynote 會優先用那些 id

---

## 2026-09-15（Keynote Lexicon：個人封存／左滑退出牌組）

- 只改 `products/vocabulary-cards/keynote-lexicon.html`：單機個人管理薄片，無帳號、無後端。CARDS 資料不刪；Executive English／語錄牆不動
- **滑卡左滑** = 封存（可還原）。滑動時卡片左移、右側露出「封存」。本機 key：`keynote-lexicon-archived`（id 陣列）。既有 `keynote-lexicon-daily`／`keynote-lexicon-daily-opened`／`keynote-lexicon-known` 不改
- **整理瀏覽**多「進行中／已封存」；誤滑可在「已封存」按「還原」。封存卡立刻退出預設滑卡牌組
- **每日挑戰規則**：抽卡池排除已封存。若某張卡**當天已經抽進今日牌組**（本頁 session 快取）或**今天已經開過**，即使隨後封存，今天仍留在每日挑戰讓你開完並計入進度；明天起不再進入抽卡池。預設滑卡則立刻不再出現
- **同步代碼**升為 `v: 2`，多一個 `a`（封存 id 清單）。舊 `v: 1` 仍可匯入。合併用聯集：完成日、今日已開卡、封存 id 都是 union，不會清掉另一台裝置的封存

---

## 2026-09-15（語錄牆：入庫 week3 ×20；SA-2026-001 僅 draft）

- `week3_quotes_verified_for_wall` 20 則寫入 `quotes_index.json`，`status=verified`，可上牆：MZ-2024-001×5（加厚）、MZ-2025-001×5（加厚）、SA-2026-002×5、JH-2026-006×5。依 `quote_id`／英文原句去重，無碰撞
- `week3_quotes_draft_hold` 的 SA-2026-001×4 **只**放 sidecar（`status=draft`），**未**標 verified、**不上**語錄牆。EM-2026-005 仍排除（0 則）
- Hold 未動：`EM-2026-005`、`SA-2026-001`。牆篩選仍只收 `verified`，並排除 `content_review_flags`／hold
- `quotes_index` 86→106；牆 82→102 則／17→19 場。本 PR 未改 Keynote Lexicon／Executive English 產品 HTML

## 2026-09-13（語錄牆：入庫 week2 ×15，去重 EM-2026-003）

- `week2_quotes_to_merge_verified` 15 則（EM-2026-002×5、MZ-2024-001×5、SP-2025-002×5）寫入 `quotes_index.json`，`status=verified`，可上牆
- **未**加入 EM-2026-003 複本；`speech_aliases.json` 記同一場達沃斯對談（語錄只掛 EM-2026-002）。單場頁會顯示這則說明
- Hold 未動：`EM-2026-005`、`SA-2026-001`。牆篩選仍只收 `verified`，並排除 `content_review_flags`／hold
- `quotes_index` 71→86；牆 67→82 則／14→17 場。本 PR 未改 Keynote Lexicon／Executive English 產品 HTML

## 2026-09-13（語錄牆 PR #5：rebase + 入庫 w1_continue×10）

- 分支 rebase 到最新 `main`（`9861293`，含已合併的 EE 小遊戲 PR #6）
- `w1_continue` 10 則（JH-2025-001×5、EM-2026-004×5）draft→verified 寫入 `quotes_index.json` 且可上牆；未拿掉、未編造替換句
- `quotes_index` 61→71；牆 57→67 則／13→14 場。JH-2025-001 另保留既有 KQ×1（共 6）；EM-2026-004 = 5
- 本 PR 未改 `executive-english.html`／Keynote

## 2026-09-12（每日挑戰連續天數跨裝置同步：匯出/匯入代碼）

- Keynote Lexicon 與 Executive English 都加了「同步」按鈕（在日曆按鈕旁），純前端方案、不加後端／不用註冊帳號
- 代碼內容：已完成的日期清單 + 今天已開的卡片 id，`JSON.stringify` 後 `btoa` 成一段文字；貼到另一台裝置按「合併」，用聯集方式合併（已完成的日期用聯集，不會蓋掉任一邊的紀錄），可重複匯入不會重複計算
- 兩產品各自獨立（不同 localStorage key，沿用原本各自為政的設計），沒有做成「跨產品共用 streak」；純匯出/匯入，不是自動同步，換裝置要手動做一次
- 待評估：如果之後要做「自動」跨裝置同步（不用手動複製貼上），需要導入帳號＋後端（Firebase/Supabase 等），目前先用零基礎設施的方案起步

## 2026-09-12（EE 卡池擴充：G20 爐邊對談 + 分支同步）

- Executive English 卡池 130→145：新增 Jensen Huang 在 2026-09-02 G20 Innovation Ministerial 爐邊對談的 15 個字（逐字稿來源改為 YouTube 新聞英語頻道，因原本慣用的 rev.com/singjupost.com 等站尚未收錄這場）
- 這批字是在本機分支落後 origin/main 12 個 commit 時累積的離線改動，與同期合併的三個 PR（小遊戲、測驗熟練、手機卡片加大）撞到同一批 id（101–115 重複），rebase 時手動把新字重新編號到 131–145，已確認全卡池 id 連續無重複
- 同步更新 README 字數統計（115→145，改成合併後的正確值）

## 2026-09-06（小遊戲加「不熟」）

- 只改 Executive English 小遊戲（看英選中／看中選英）：每題在四個選項旁加「不熟」，不必硬猜錯
- 按「不熟」不計分、短暫標出正確答案後進下一題，連勝走既有 `applyUnknownMark`（歸 0）；結算分開計 對／錯／不熟
- 測驗模式「還不熟」未改；CARDS、每日挑戰、深連結、稀有度、80% 卡面未動

## 2026-09-06（核心薄片：語錄牆＋單場）

- Pages **根目錄就是語錄牆**（`index.html`），單場在 `products/core/speech.html?id=…#quote-<id>`
- 卡片：英文＋短中文＋講者／場合／日期；「複製英文／複製中文」帶一行出處（speaker · event · year）；「原文」與「單場」分開
- 牆上篩選：`verified` 且 `speech_id` 不在 `content_review_flags`（避開／需審）也不在 hold（`EM-2026-005`、`SA-2026-001`）。EM-2026-001 可進單場、不上牆
- 合併：healthy_seven 35 + KQ 7 + P0 16 + SA-2025-001 5（draft→verified）；MZ 以 MZ-2025-001 部分收錄。`w1_continue` 10 則（JH-2025-001×5、EM-2026-004×5）已於 2026-09-13 入庫（見上）
- 單場：短中文摘要（有 `prod001_summary_zh_draft` 的四場）＋語錄＋一條外連，不內嵌逐字稿。未改 CARDS／EE／Keynote 邏輯
- UX：卡片以「原文」為主按鈕，複製英／中次之；頁首／頁尾去掉說明文，方便短掃＋點來源

## 2026-09-06（EE 小遊戲 MVP：看英選中／看中選英）

- 只在 `products/general-vocab/executive-english.html` 加模式「小遊戲」；Keynote Lexicon 不動
- 第一波兩款選擇題：看英選中、看中選英；題庫用 `filteredCards()`（CEFR／講者篩選），優先抽尚未熟練的卡，每輪最多 10 題
- 干擾項優先同 CEFR，不夠再從篩選池／全卡池補；答對走既有 `applyKnowMark`（連勝＋1，滿 `MASTERY_STREAK` 熟練），答錯 `applyUnknownMark`（連勝歸 0），與測驗共用 `exec-vocab-known`
- 題目 UI 獨立，不套用滑卡／每日挑戰的 80% 手機卡面佈局；每日挑戰、深連結、稀有度、CARDS 資料未改

## 2026-09-06（測驗熟練：僅 Executive English）

- **只做 EE**：`products/general-vocab/executive-english.html` 測驗連續按「認識了」**3 次**（`MASTERY_STREAK`）才標成熟練並移出預設測驗牌組；「還不熟」連勝歸零，已熟練則取消並回到牌組
- **Keynote Lexicon 刻意不做**：那是收藏／瀏覽產品，不是測驗學習，不實作 streak／熟練移出（`keynote-lexicon.html` 維持 main 原測驗行為）
- EE 本機 key `exec-vocab-known`：舊 boolean `true` 遷移成 `{ streak: 1, mastered: false }`（不視為已熟練）；進度旁「已熟練 x 張」＋「重置熟練進度」；篩選範圍全熟練時有空狀態＋重置入口
- 每日挑戰／滑卡／整理瀏覽仍顯示全部卡片

## 2026-09-06（手機卡片加大）

- Keynote Lexicon 與 Executive English：窄螢幕（≤480px）滑卡／每日挑戰用 flex + `dvh`/`svh` 讓卡片吃掉 chrome 以外的空間
- 390×844 實測：每日挑戰卡片 **83.9%** viewport、滑卡 **89%**；430×932 每日 **85.4%**。桌面／整理瀏覽卡高仍為 230px
- 正面詞彙約 35px、解釋 18px／行高 1.55；長文仍可在卡片內捲動
- 未改 CARDS、localStorage key、`#card-<id>`、翻面／開卡／稀有度、DAILY_SIZE

## 2026-09-06（卡池擴充／Pages 上線）

- GitHub Pages 已上線，可直接給社群用這三個網址：
  - https://ioksengtan.github.io/celebrities/
  - https://ioksengtan.github.io/celebrities/products/vocabulary-cards/keynote-lexicon.html
  - https://ioksengtan.github.io/celebrities/products/general-vocab/executive-english.html
- 卡池擴充：Keynote CARDS 20→45；Executive English 100→130（並同步 `cards_data.json`）
- 新建 `references/quotes_index.json`（33 則 `status === "verified"` 且尚未入庫的語錄；此檔為新建，repo 原本沒有 `quotes_index`）
- Executive English 補上 Sam Altman（`sa`）講者色票與 SPEAKERS，與 Keynote Lexicon 的綠色系一致

## 2026-09-06（晚上）

- 修掉一個 bug：分享出去的連結重新打開時會停在上次滑到的卡片（瀏覽器快取捲動位置），現在強制每次開啟都回到第一張，除非帶著 `#card-<id>` 深連結
- 加入「每日挑戰」：仿 Pokemon 開卡包體驗，每天固定 3 張卡（用日期算出，同一天大家看到一樣的卡），點擊開卡才翻開，全部開完算完成一天，累積連續天數＋月曆檢視歷史（存在本機瀏覽器）
- 加入卡片稀有度（普通／稀有／傳說），傳說卡（例如黃仁勳「Very good to be home」、馬斯克「Let's enjoy the ride」）有金色鑲邊＋開卡金光特效
- 卡片從兩面擴充成三面：詞彙 → 解釋＋原句 → 出處與延伸背景（場合、日期、為什麼這段話重要）
- 加了 `.claude/launch.json`，之後要在本機測試互動功能可以用 Claude Code 內建瀏覽器直接跑（`python -m http.server`），不用只靠 `file://` 打開
- 待決定：連續天數目前只存在單一裝置本機，換裝置會歸零。GitHub Pages 已上線（見上方 2026-09-06 卡池擴充紀錄）

## 2026-09-06（下午）

- 討論定調：單字卡適合「零碎時間瀏覽」的資訊載體（通勤、排隊等），先以社群引流 + 網頁滑卡為主，暫緩原生 App，之後視使用量再評估做成 PWA
- 把單字卡預設畫面改成手機版滑卡動態（上滑切下一張、點卡翻面、每張卡可一鍵分享），整理瀏覽/測驗模式移到切換鈕裡
- GitHub Pages 已上線：https://ioksengtan.github.io/celebrities/（含 Keynote Lexicon 與 Executive English；不再只靠 Claude Artifact）

## 2026-09-06

- 建立 repo 結構：`references/`（原始資料）、`products/`（各產品原型）、`docs/`（本檔案）
- 匯入資料庫：30 場演講/訪談（Jensen Huang ×10、Elon Musk ×8、Sam Altman ×7、Sundar Pichai ×3、Mark Zuckerberg ×2），時間範圍 2024-03 至 2026-09
- 完成 **PROD-002 名人單字卡** 第一版雛形（20 張卡，4 類詞彙，瀏覽 + 測驗模式），見 [`products/vocabulary-cards`](../products/vocabulary-cards)
- 討論方向：導讀（PROD-001）、單字卡（PROD-002）、可視化（PROD-003）三個是目前主要想做的產品；報告建議優先做 PROD-002 或 PROD-005（每日一句），因為資料需求最低
- 待決定：下一個要做哪個產品？資料補齊（更多語錄；本庫不存逐字稿）誰來負責？

## 2026-09-19（Nadella 訪談入庫）

- 新增 SN-UNDATED-001、Satya Nadella 講者資料、完整使用者逐字稿、繁體中文導讀與摘要，以及 5 則附段落時間碼的 draft 語錄。
- 同步主資料庫總數 31、主題／類型／標籤／長度／講者索引；時間索引放在 unknown，未以匯入日冒充訪談日。
- 核心頁加入講者名稱對應；單場深連結可載入摘要，語錄待影片校聽，尚不上已核實語錄牆。未發布至遠端。
