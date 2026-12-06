# 名人 Q 版圖資庫：瀏覽網站

純靜態網站（原生 HTML／CSS／JavaScript，無框架、無建置、無外部資源）。

## 檔案
- `index.html`：頁面骨架（頂欄、左側人物列、主要內容、頁尾、燈箱）
- `styles.css`：樣式（含 390 像素寬手機版）
- `app.js`：讀取資料、hash 路由、首頁（發言動態／圖庫）、個人頁、燈箱
- `config.js`：資料根路徑設定

## 路由
- `#/`、`#/feed`：首頁「發言動態」分頁（預設）
- `#/gallery`：首頁「圖庫」分頁（原本的人物卡片動態）
- `#/people/<id>`、`#/people/<id>/photos`：個人頁「相片」分頁（預設）
- `#/news/<id>`：單則公共新聞頁
- `#/people/<id>/posts`：個人頁「發言」分頁（本人的發言＋對別人發言的反應＋在公共新聞下的回應）
- `#/people/<id>/about`：個人頁「關於」分頁

## 修改資料根路徑
所有資料與圖片網址都由 `config.js` 的 `window.CHIBI_LIBRARY_ROOT` 組出：

```js
window.CHIBI_LIBRARY_ROOT = "../";   // 網站在 site/ 子資料夾，index.json 在上一層
window.CHIBI_LIBRARY_ROOT = "./";    // 網站檔案與 index.json 放在同一層
```

網站會讀取 `<根路徑>index.json`，再依每筆的 `profile` 欄位讀取 `<根路徑>people/<id>/profile.json`，
圖片則是 `<根路徑>people/<id>/<變體>` 與 `<根路徑>people/<id>/thumb/<檔名>`。

## 在 products/chibi-library/ 的位置
目前網站放在 `products/chibi-library/site/`，`index.json`、`people/`、`feed/` 在上一層 `products/chibi-library/`，
所以 `config.js` 保持 `"../"`。

必須透過網頁伺服器開啟（`fetch` 無法讀取 `file://`），例如在倉庫根目錄執行
`python3 -m http.server 8765` 後開啟 `http://localhost:8765/products/chibi-library/site/`。
GitHub Pages 網址：https://ioksengtan.github.io/celebrities/products/chibi-library/site/

## 發言動態
資料在 `<根路徑>feed/posts.json`，格式見 `feed/SCHEMA.md`，核對紀錄見 `feed/VERIFY.md`。
讀不到時發言動態分頁顯示「目前沒有發言動態」，圖庫照常運作。
搜尋與分類篩選對發言動態也有效：發言者或任一回應者符合就顯示。
讚與倒讚只呈現現實中其他公眾人物的公開表態，網站沒有按讚功能。

公共新聞資料在 `<根路徑>feed/news.json`（格式見 `feed/SCHEMA.md` 後半），與個人發言在首頁時間軸依日期混排。
動態牆頁面（首頁「發言動態」、公共新聞頁、個人頁「發言」分頁）頂欄與頁面標題顯示站名「名人塗鴉牆 Class of Celebrities」；
圖庫、相片、關於分頁仍顯示「名人 Q 版圖資庫」。

## 資料隨時增加
人數、分類、是否已有圖片都在載入時才判斷：圖片載入失敗會換成灰色佔位或隱藏該格；
單一 `profile.json` 讀取失敗會改用 `index.json` 內的資料。

全站人物圖像皆為「插畫示意」。
