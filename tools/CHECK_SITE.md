# 網站自動檢查（tools/check_site.py）

兩項檢查：

1. **每日挑戰排程**（`--schedule`）：名人詞彙與金句的 `daily_schedule.json` 在「今天（台北時間）起 N 天」是否都有卡片；若檢查日就是真實的今天，另外用瀏覽器（寬 390）打開兩個產品頁，確認每日面板沒有顯示「尚未公布」、進度不是「0 / 0」。日曆圖例與日曆格子裡的「尚未公布」不會被誤判。
2. **手機版版面**（`--mobile`）：寬 390 / 360 / 320 下，檢查首頁、演講頁、語錄牆、名人詞彙全部 5 個分頁、金句全部 4 個分頁：
   - 水平捲動（`scrollWidth` 超過視窗寬度）
   - 可點元素（按鈕、連結、分頁、表單、chip／pill／filter）互相重疊超過 1px
   - JS 錯誤、console error、HTTP ≥ 400、破圖

有任何問題時 exit code 不為 0，並以 PASS / FAIL 列出摘要。

需求：Python 3 + `playwright` 套件，以及 Chrome（`/usr/bin/google-chrome`；找不到時改用 Playwright 內建 Chromium）。不需要安裝 npm 套件。

## 合併前（本機）

會自動用內建 http.server 在空閒埠服務 repo 根目錄：

```bash
npm run validate          # 內容驗證
npm run check:schedule    # 今天起 3 天的排程 + 今天頁面
npm run check:mobile      # 手機版重疊／版面
npm run check:site        # 上面兩項都跑
```

常用選項（直接呼叫 Python）：

```bash
# 新排程上線前，先確認某天起的 JSON（日期不是今天時只檢查 JSON，不開瀏覽器，
# 因為頁面使用真實時鐘）
python3 tools/check_site.py --schedule --date 2026-12-18 --days 1

# 檢查未來 7 天是否都已排好
python3 tools/check_site.py --schedule --days 7

# 存下每個頁面／分頁／寬度的截圖
python3 tools/check_site.py --mobile --screenshot-dir /tmp/site-shots
```

## 部署後（線上）

GitHub Pages 部署完成後，對線上網站跑同樣的檢查；排程 JSON 也會從線上抓取：

```bash
python3 tools/check_site.py --schedule --mobile --url https://ioksengtan.github.io/celebrities
```

## 備註

- 「今天」以 `Asia/Taipei` 計算，瀏覽器也模擬台北時區。
- `--days N` 代表今天加上之後 N−1 天（預設 3）。
- 網站沒有 favicon，Chrome 自動請求 `/favicon.ico` 的 404 只列為「註」，不算失敗。
