# 名人 Q 版圖資庫與名人塗鴉牆（Class of Celebrities）

- **名人 Q 版圖資庫**：12 位公眾人物的友善 Q 版插畫，每位 8 張（角色表、標準站姿、4 種表情、2 種手勢）加 1 張頭像，另附 512×512 縮圖。
- **名人塗鴉牆（Class of Celebrities）**：用這些插畫呈現的發言動態牆，收錄 10 則個人公開發言與 2 則公共新聞，引語都逐字核對過原始出處。

規格見 [`SPEC.md`](SPEC.md)；發言與新聞的資料格式見 [`feed/SCHEMA.md`](feed/SCHEMA.md)，核對紀錄見 [`feed/VERIFY.md`](feed/VERIFY.md)。

## 開啟網站

GitHub Pages：https://ioksengtan.github.io/celebrities/products/chibi-library/site/

本機（網站用 `fetch` 讀資料，不能直接用 `file://` 開）：

```sh
# 在倉庫根目錄
python3 -m http.server 8765
# 開啟 http://localhost:8765/products/chibi-library/site/
```

| 頁面 | 網址（hash 路由） |
| --- | --- |
| 首頁「發言動態」（個人發言與公共新聞依日期混排） | `site/#/` |
| 首頁「圖庫」 | `site/#/gallery` |
| 個人頁（相片／發言／關於） | `site/#/people/jensen-huang`、`.../posts`、`.../about` |
| 單則公共新聞 | `site/#/news/news-2026-12-03-huang-senate-banking` |

## 根路徑常數

所有資料與圖片網址都由 [`site/config.js`](site/config.js) 的 `window.CHIBI_LIBRARY_ROOT` 組出。
網站在 `site/` 子資料夾，`index.json`、`people/`、`feed/` 在上一層，所以是：

```js
window.CHIBI_LIBRARY_ROOT = "../";
```

只有把 `index.html` 與 `index.json` 放同一層時才改成 `"./"`（結尾保留斜線）。

## 目錄

```
SPEC.md                   規格
index.json                總目錄（12 位，皆為 owner_seen）
people/<id>/
  profile.json            人物資料（身分、查證來源、注意事項）
  sheet.png base.png avatar.png
  expressions/            smile、thinking、surprised、serious
  gestures/               wave、presenting
  thumb/                  512×512 縮圖
  source-logs/            繪製提示詞與工具紀錄（只有文字檔）
feed/
  posts.json              個人發言（10 則）
  news.json               公共新聞（2 則）
  SCHEMA.md               資料格式
  VERIFY.md               引語逐字核對紀錄
site/                     瀏覽網站（純 HTML／CSS／JavaScript，無建置）
tools/                    圖檔後製與預覽腳本（需要暫存區的原圖，倉庫內不附原圖）
docs/screenshots/         網站截圖
```

## 使用規範

- 所有人物圖像都是**插畫示意**，使用時必須標示「插畫示意」；不是照片或寫實肖像。
- 發言與留言必須標示「依公開發言整理，非本人貼文／留言」。
- 引言逐字引用，並附原始出處連結；圖上不放文字，台詞由使用端依原始出處另外疊上。
- 不得在圖上加商標、標誌、旗幟或政黨符號；不得醜化、嘲諷或性化。
- 讚與倒讚只呈現現實中其他公眾人物的公開表態；網站沒有按讚功能。
- 人物身分可能變動（例如 profile.json 註明的黃仁勳職務變動），使用前請再確認。

## 不收錄的內容

- 原圖（`raw/`）、退件稿、預覽圖、查證用參考照片（`source-logs/refs/`）都不放在公開倉庫。
- 尚未看過的草稿人物不列入 `index.json`。
