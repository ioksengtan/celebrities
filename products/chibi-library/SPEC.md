# 名人 Q 版圖資庫規格（2026-12-05 定稿）

## 1. 儲存位置
- 最終位置：公開倉庫 ioksengtan/celebrities 的 `products/chibi-library/`。
- 只推送 ioksengtan 看過的圖（review_status 為 owner_seen 或 approved）。
- 草稿、原圖與繪製紀錄只放在本機暫存區，不推送。
- 因為最終倉庫是公開倉庫，`raw/`、暫存區的預覽圖與 `source-logs/` 一律不推送。`source-logs/` 整夾（提示詞、工具執行紀錄、繪製過程紀錄等文字檔，以及查證用參考照片 `source-logs/refs/`）都只留在本機暫存區。
- 從暫存區打包、複製到公開倉庫準備拉取請求時，必須排除每位人物的 `raw/` 與 `source-logs/` 整夾；推送前在倉庫內確認 `products/chibi-library/` 沒有 `source-logs/`，且文字檔不含共用電腦的內部絕對路徑。

## 2. 目錄結構
```
SPEC.md                         規格本文
index.json                      總目錄（每位人物一筆摘要，各專案從這裡查）
preview-contact-sheet.png       全體總覽（僅暫存區使用，不推送）
tools/build_library.py          由 raw/ 產生正式檔案的腳本（可重跑）
people/<英文全名-kebab>/          例：people/jensen-huang/
  profile.json                  人物 metadata
  sheet.png                     角色表（正面、側面、背面）
  base.png                      標準站姿底圖（平靜表情）
  avatar.png                    頭像（從 base 裁頭到胸口）
  expressions/<表情>.png         smile、thinking、surprised、serious
  gestures/<手勢>.png            wave、presenting
  thumb/<同主圖檔名>.png          512×512 縮圖，例：thumb/smile.png、thumb/avatar.png
  raw/                          Codex 原圖 1254×1254（僅暫存區，不推送；子資料夾為舊版或退件）
  source-logs/                  繪製提示詞、工具紀錄與參考照片（僅暫存區，整夾不推送）
```

## 3. 每人變體（共 8 張＋頭像）
| 變體 | 檔案 | 說明 |
|---|---|---|
| sheet | `sheet.png` | 角色表：正面、側面、背面 |
| base | `base.png` | 標準站姿，平靜表情 |
| smile | `expressions/smile.png` | 微笑 |
| thinking | `expressions/thinking.png` | 思考 |
| surprised | `expressions/surprised.png` | 驚訝 |
| serious | `expressions/serious.png` | 嚴肅 |
| wave | `gestures/wave.png` | 揮手 |
| presenting | `gestures/presenting.png` | 簡報手勢 |
| avatar | `avatar.png` | 從 base 裁胸上，給 Celebrities 圓框使用 |

## 4. 檔名與圖檔規則
- 全小寫英文、連字號分隔；人物用英文全名（不縮寫），變體用上列固定字彙。
- 改版加日期尾碼：smile-20261205.png；index 只指向目前版本。
- 主圖：PNG、透明背景、正方形 2048×2048、RGBA。
- avatar.png：PNG、透明背景、正方形 1024×1024；胸上構圖，給內切圓框使用。從 base 依 alpha 邊界框，頭頂上方留 7% 空間，下緣到人物高度 57% 處（含肩膀與上衣領口），以該區段水平置中，裁成正方形。臉、頭髮、眼鏡必須落在內切圓內。
- 縮圖：`thumb/` 下每張主圖與 avatar 各一張 512×512，檔名與主圖相同；縮小後再做一次 alpha 清理（alpha<16 設為 0、alpha≥240 設為 255）。
- 後製流程（tools/build_library.py）：原圖 1254×1254 以 LANCZOS 放大到 2048×2048；alpha 正規化：alpha≥240 設為 255，alpha<16 設為 0，其餘邊緣抗鋸齒值保留。
- 同一人物所有圖頭身比、線條、配色一致（以角色表為準）。
- 不重新繪製人物；後製只做檔案整理、縮放、裁切與 metadata。

## 5. metadata 欄位（profile.json）
- full_name（原文全名）、full_name_zh（台灣常用中文名）
- role（身分，例：輝達共同創辦人暨執行長）、category（科技／商業／政治／學術）
- role_sources（查證 role 的公開來源網址陣列，以官方頁為主）、role_verified_date（查證日期）
- drawn_date（繪製日期）
- tool（例：「OpenAI Codex 命令列 codex-cli 0.166.0 內建 image_gen（底層圖像模型未回報）；後製 Claude Code」）
- artist_agent（例：「OpenAI Codex 命令列」）
- variants（已有檔案的相對路徑清單）
- review_status：draft → owner_seen → approved
- usable_projects（可用專案清單；approved 前一律空白）
- usage_label：「插畫示意」（使用時必標）
- notes（禁忌或特別注意事項）

index.json 每位人物欄位：id、full_name、full_name_zh、status（已畫者為 review_status；未開始者為 not_started）、profile（profile.json 路徑）。尚未繪製（not_started）的人物沒有 profile.json，另在 index.json 記錄 role、role_sources、role_verified_date、notes。

full_name_zh：台灣有穩定通用譯名才填（例：黃仁勳、蘇姿丰、陳立武）；台灣媒體沒有穩定通用的全名譯名時留空字串，不自造譯名。

## 6. 畫風與界線
友善 Q 版，不醜化、不嘲諷、不性化；不仿照片或寫實肖像；不畫商標、標誌、旗幟、政黨符號；圖上不放文字（台詞由各專案以原始出處逐字原話另外疊上）；不放私人人物或未成年人。所有使用處必須標示「插畫示意」。

## 7. 審查流程
ioksengtan 於 2026-12-05 02:18（台北時間）指示：「開始畫其他 11 位 不用法律顧問審查」。因此取消法律顧問審查，改為 ioksengtan 看過即可標為可用。
1. OpenAI Codex 執行員畫角色表、標準底圖與各變體（draft）。
2. PM 驗收畫風與界線，由 tools/build_library.py 產生正式檔案。
3. ioksengtan 看過（owner_seen）。只有 owner_seen 以上的圖可推送到 ioksengtan/celebrities 的 `products/chibi-library/`。
4. 確定給哪些專案使用時標為 approved，並填 usable_projects；有問題就修圖，回到 draft。

## 8. 第一批人物（12 位）
| 順序 | id | 人物 | 狀態（2026-12-05） |
|---|---|---|---|
| 1 | jensen-huang | 黃仁勳（Jensen Huang） | owner_seen |
| 2 | elizabeth-warren | Elizabeth Warren 參議員 | owner_seen |
| 3 | satya-nadella | Satya Nadella | owner_seen |
| 4 | reid-hoffman | Reid Hoffman | owner_seen |
| 5 | alan-kay | Alan Kay | owner_seen |
| 6 | lisa-su | 蘇姿丰（Lisa Su） | owner_seen |
| 7 | sam-altman | Sam Altman | owner_seen |
| 8 | tim-cook | Tim Cook | owner_seen |
| 9 | elon-musk | Elon Musk | owner_seen |
| 10 | mark-zuckerberg | Mark Zuckerberg | owner_seen |
| 11 | jeff-bezos | Jeff Bezos | owner_seen |
| 12 | lip-bu-tan | 陳立武（Lip-Bu Tan） | owner_seen |

每位都做完整 8 張變體與 avatar（見第 3 節）。
