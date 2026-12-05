/*
 * 名人 Q 版圖資庫：資料根路徑設定
 * 所有資料（index.json、people/<id>/profile.json）與圖片網址都由這個常數組出。
 * - 網站放在 products/chibi-library/site/ 子資料夾時（目前做法）：保持 "../"
 * - 網站檔案與 index.json 放在同一層時：改成 "./"
 * 結尾務必保留斜線。
 */
window.CHIBI_LIBRARY_ROOT = "../";
