#!/usr/bin/env python3
"""自動網站檢查：每日挑戰排程 (--schedule) 與手機版重疊／版面 (--mobile)。

用法範例：
  python3 tools/check_site.py --schedule
  python3 tools/check_site.py --schedule --date 2026-12-18 --days 1
  python3 tools/check_site.py --mobile --screenshot-dir /tmp/shots
  python3 tools/check_site.py --schedule --mobile --url https://ioksengtan.github.io/celebrities

預設會用內建 http.server 在空閒埠服務 repo 根目錄（本機模式）；
加 --url 則改檢查線上網站（排程 JSON 也從線上抓取）。
有任何問題時以非零 exit code 結束。
"""
from __future__ import annotations

import argparse
import datetime as dt
import functools
import http.server
import json
import os
import re
import socket
import sys
import threading
import unicodedata
import urllib.request
from zoneinfo import ZoneInfo

REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
TZ = ZoneInfo("Asia/Taipei")
CHROME = "/usr/bin/google-chrome"
UA_IPHONE = (
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 "
    "(KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1"
)

SCHEDULE_PRODUCTS = [
    {
        "name": "名人詞彙 Executive English",
        "page": "products/general-vocab/executive-english.html",
        "schedule": "products/general-vocab/daily_schedule.json",
    },
    {
        "name": "金句 Keynote Lexicon",
        "page": "products/vocabulary-cards/keynote-lexicon.html",
        "schedule": "products/vocabulary-cards/daily_schedule.json",
    },
]

MOBILE_PAGES = [
    {"name": "首頁", "path": "index.html", "tabs": []},
    {"name": "演講頁", "path": "products/core/speech.html?id=HL-2026-001", "tabs": []},
    {"name": "語錄牆", "path": "products/core/quotes-wall.html", "tabs": []},
    {
        "name": "名人詞彙",
        "path": "products/general-vocab/executive-english.html",
        "tabs": [("#btn-daily", "每日挑戰"), ("#btn-feed", "滑卡"), ("#btn-browse", "整理瀏覽"),
                 ("#btn-quiz", "測驗"), ("#btn-games", "小遊戲")],
    },
    {
        "name": "金句",
        "path": "products/vocabulary-cards/keynote-lexicon.html",
        "tabs": [("#btn-daily", "每日挑戰"), ("#btn-feed", "滑卡"), ("#btn-browse", "整理瀏覽"),
                 ("#btn-quiz", "測驗")],
    },
]

MOBILE_WIDTHS = [390, 360, 320]
MOBILE_HEIGHT = 844


# --------------------------------------------------------------------------- server

class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):  # 不輸出存取紀錄
        pass


def start_local_server():
    sock = socket.socket()
    sock.bind(("127.0.0.1", 0))
    port = sock.getsockname()[1]
    sock.close()
    handler = functools.partial(_QuietHandler, directory=REPO_ROOT)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{port}"


def join_url(base: str, path: str) -> str:
    return base.rstrip("/") + "/" + path.lstrip("/")


def launch_browser(p):
    kwargs = {"headless": True}
    if os.path.exists(CHROME):
        kwargs["executable_path"] = CHROME
    return p.chromium.launch(**kwargs)


# --------------------------------------------------------------------------- schedule

def load_schedule(base_url: str, rel: str, live: bool) -> dict:
    if live:
        url = join_url(base_url, rel)
        req = urllib.request.Request(url, headers={"User-Agent": "site-check/1.0", "Cache-Control": "no-cache"})
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    with open(os.path.join(REPO_ROOT, rel), encoding="utf-8") as fh:
        return json.load(fh)


DAILY_STATE_JS = r"""
() => {
  const panel = document.getElementById('daily-panel');
  const empty = document.getElementById('daily-empty');
  const prog = document.getElementById('daily-progress-text');
  const scroll = document.getElementById('daily-scroll');
  const vis = (el) => {
    if (!el || el.hidden) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  return {
    panelVisible: vis(panel),
    emptyVisible: vis(empty),
    emptyText: empty ? empty.textContent.trim() : '',
    progress: prog ? prog.textContent.trim() : '',
    slides: scroll ? scroll.children.length : 0,
  };
}
"""


def check_schedule(base_url: str, live: bool, date: dt.date, days: int, real_today: dt.date) -> list[str]:
    failures: list[str] = []
    dates = [(date + dt.timedelta(days=i)).isoformat() for i in range(days)]
    print(f"\n== 每日挑戰排程檢查（日期 {dates[0]} 起 {days} 天，Asia/Taipei）==")

    for prod in SCHEDULE_PRODUCTS:
        try:
            sched = load_schedule(base_url, prod["schedule"], live)
        except Exception as exc:  # noqa: BLE001
            failures.append(f"[{prod['name']}] 無法讀取排程 {prod['schedule']}：{exc}")
            continue
        keys = sorted(k for k in sched if not k.startswith("_"))
        last = keys[-1] if keys else "（無）"
        for d in dates:
            ids = sched.get(d)
            if not isinstance(ids, list) or not [x for x in ids if x]:
                failures.append(f"[{prod['name']}] {d} 沒有排程卡片（排程最後日期：{last}）")
                print(f"  FAIL {prod['name']} {d}：無排程")
            else:
                print(f"  OK   {prod['name']} {d}：{len(ids)} 張 {', '.join(map(str, ids))}")

    if date != real_today:
        print(f"  註：--date {date} 不是台北時間的今天 ({real_today})；頁面使用真實時鐘，略過瀏覽器檢查，只檢查 JSON。")
        return failures

    from playwright.sync_api import sync_playwright

    print("  瀏覽器檢查（寬 390，時區 Asia/Taipei）：")
    with sync_playwright() as p:
        browser = launch_browser(p)
        ctx = browser.new_context(viewport={"width": 390, "height": MOBILE_HEIGHT}, timezone_id="Asia/Taipei",
                                  user_agent=UA_IPHONE, device_scale_factor=2)
        for prod in SCHEDULE_PRODUCTS:
            page = ctx.new_page()
            url = join_url(base_url, prod["page"])
            try:
                page.goto(url, wait_until="networkidle", timeout=45000)
                # 等待每日面板渲染完成：出現卡片或顯示空狀態
                try:
                    page.wait_for_function(
                        "() => { const s=document.getElementById('daily-scroll'); const e=document.getElementById('daily-empty');"
                        " return (s && s.children.length>0) || (e && !e.hidden); }",
                        timeout=15000,
                    )
                except Exception:  # noqa: BLE001
                    pass
                st = page.evaluate(DAILY_STATE_JS)
            except Exception as exc:  # noqa: BLE001
                failures.append(f"[{prod['name']}] 頁面載入失敗：{exc}")
                page.close()
                continue
            problems = []
            if not st["panelVisible"]:
                problems.append("每日挑戰面板未顯示")
            if st["emptyVisible"]:
                problems.append(f"每日面板顯示「{st['emptyText'] or '尚未公布'}」")
            if re.fullmatch(r"0\s*/\s*0", st["progress"]):
                problems.append("進度顯示「0 / 0」")
            if st["slides"] == 0 and not problems:
                problems.append("每日面板沒有任何卡片")
            if problems:
                for pr in problems:
                    failures.append(f"[{prod['name']}] 頁面（{real_today}）：{pr}")
                print(f"  FAIL {prod['name']}：{'；'.join(problems)}")
            else:
                print(f"  OK   {prod['name']}：{st['slides']} 張卡片，進度 {st['progress']}")
            page.close()
        browser.close()
    return failures


# --------------------------------------------------------------------------- mobile

LAYOUT_JS = r"""
() => {
  const vw = window.innerWidth;
  const de = document.documentElement, body = document.body;
  const SEL = 'button, a[href], [role=button], [role=tab], select, input:not([type=hidden]), textarea, summary, label, ' +
              '[class*="pill"], [class*="chip"], [class*="filter"]';

  function hiddenByAncestor(el) {
    for (let n = el; n && n !== document.documentElement; n = n.parentElement) {
      if (n.hidden || n.getAttribute('aria-hidden') === 'true' || n.inert) return true;
      const cs = getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return true;
      if (parseFloat(cs.opacity) === 0) return true;
      if (cs.contentVisibility === 'hidden') return true;
    }
    return false;
  }
  // 依祖先的 overflow 裁切計算可見矩形；完全被裁掉者回傳 null
  function visibleRect(el) {
    const r = el.getBoundingClientRect();
    let x1 = r.left, y1 = r.top, x2 = r.right, y2 = r.bottom;
    for (let n = el.parentElement; n && n !== document.body && n !== document.documentElement; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.position === 'fixed') break;
      if (/(hidden|clip|auto|scroll)/.test(cs.overflowX + cs.overflowY)) {
        const pr = n.getBoundingClientRect();
        if (/(hidden|clip|auto|scroll)/.test(cs.overflowX)) { x1 = Math.max(x1, pr.left); x2 = Math.min(x2, pr.right); }
        if (/(hidden|clip|auto|scroll)/.test(cs.overflowY)) { y1 = Math.max(y1, pr.top); y2 = Math.min(y2, pr.bottom); }
      }
      if (x2 - x1 <= 0 || y2 - y1 <= 0) return null;
    }
    return { x1, y1, x2, y2 };
  }
  function label(el) {
    let s = el.tagName.toLowerCase();
    if (el.id) s += '#' + el.id;
    const cls = (typeof el.className === 'string' ? el.className : '').trim().split(/\s+/).filter(Boolean).slice(0, 2);
    if (cls.length) s += '.' + cls.join('.');
    return s;
  }
  function text(el) {
    const t = (el.innerText || el.value || el.getAttribute('aria-label') || el.getAttribute('title') || '').replace(/\s+/g, ' ').trim();
    return t.length > 30 ? t.slice(0, 30) + '…' : t;
  }

  let els = Array.from(document.querySelectorAll(SEL));
  // label 只在包住或 for 指向表單控制項時才算
  els = els.filter(el => el.tagName !== 'LABEL' || el.control);
  const items = [];
  for (const el of els) {
    if (hiddenByAncestor(el)) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    const vr = visibleRect(el);
    if (!vr) continue;
    items.push({ el, r: vr });
  }
  const overlaps = [];
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
      // label 與其控制項（或控制項在 label 內）不算
      if (a.el.tagName === 'LABEL' && a.el.control === b.el) continue;
      if (b.el.tagName === 'LABEL' && b.el.control === a.el) continue;
      const w = Math.min(a.r.x2, b.r.x2) - Math.max(a.r.x1, b.r.x1);
      const h = Math.min(a.r.y2, b.r.y2) - Math.max(a.r.y1, b.r.y1);
      if (w > 1 && h > 1) {
        overlaps.push({ a: label(a.el), at: text(a.el), b: label(b.el), bt: text(b.el),
                        w: Math.round(w), h: Math.round(h) });
      }
    }
  }
  const brokenImages = Array.from(document.images)
    .filter(img => img.complete && img.naturalWidth === 0 && (img.currentSrc || img.src))
    .map(img => img.currentSrc || img.src);
  // 找出造成水平捲動的元素（最多 5 個）
  const wide = [];
  if (de.scrollWidth > vw || body.scrollWidth > vw) {
    for (const el of document.body.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.right > vw + 1 && r.width > 0 && !hiddenByAncestor(el)) {
        wide.push(label(el) + ' (right=' + Math.round(r.right) + ')');
        if (wide.length >= 5) break;
      }
    }
  }
  return { vw, docSW: de.scrollWidth, bodySW: body.scrollWidth, overlaps, brokenImages, wide,
           interactiveCount: items.length };
}
"""


def _settle(page):
    try:
        page.wait_for_load_state("networkidle", timeout=10000)
    except Exception:  # noqa: BLE001
        pass
    page.wait_for_timeout(600)


def _on_console(msg, errors: list[str], notes: set[str]) -> None:
    if msg.type != "error":
        return
    url = (msg.location or {}).get("url", "")
    if msg.text.startswith("Failed to load resource"):
        # Chrome 會自動請求 /favicon.ico（站上沒有 <link rel=icon>），Playwright 不會發出對應的
        # response 事件；這不是頁面本身的資源，列為附註而非失敗。
        if url.endswith("/favicon.ico"):
            notes.add(f"瀏覽器自動請求的 {url} 失敗（網站沒有 favicon，不計入失敗）")
            return
        errors.append(f"console.error: {msg.text[:120]} [{url}]")
        return
    errors.append(f"console.error: {msg.text[:160]}")


def _dedupe_errors(errs: list[str]) -> list[str]:
    """去除重複；若同一 URL 已有 HTTP 狀態錯誤，略過 console 的「Failed to load resource」。"""
    http_urls = {e.split(": ", 1)[1] for e in errs if e.startswith("HTTP ")}
    out = []
    for e in dict.fromkeys(errs):
        m = re.match(r"console\.error: Failed to load resource.*\[(.*)\]$", e)
        if m and m.group(1) in http_urls:
            continue
        out.append(e)
    return out


def check_mobile(base_url: str, screenshot_dir: str | None) -> list[str]:
    from playwright.sync_api import sync_playwright

    print("\n== 手機版版面／重疊檢查 ==")
    failures: list[str] = []
    rows = []  # (page, tab, width, overflow, overlaps, errors, status)
    notes: set[str] = set()
    if screenshot_dir:
        os.makedirs(screenshot_dir, exist_ok=True)

    with sync_playwright() as p:
        browser = launch_browser(p)
        for width in MOBILE_WIDTHS:
            ctx = browser.new_context(viewport={"width": width, "height": MOBILE_HEIGHT}, device_scale_factor=2,
                                      is_mobile=True, has_touch=True, user_agent=UA_IPHONE,
                                      timezone_id="Asia/Taipei")
            for pg in MOBILE_PAGES:
                page = ctx.new_page()
                errors: list[str] = []
                page.on("pageerror", lambda e, errors=errors: errors.append(f"pageerror: {e}"))
                page.on("console", lambda m, errors=errors: _on_console(m, errors, notes))
                page.on("response", lambda r, errors=errors: errors.append(f"HTTP {r.status}: {r.url}")
                        if r.status >= 400 else None)
                page.on("requestfailed", lambda r, errors=errors: errors.append(
                    f"request failed: {r.url} ({r.failure})"))
                url = join_url(base_url, pg["path"])
                try:
                    page.goto(url, wait_until="networkidle", timeout=45000)
                except Exception as exc:  # noqa: BLE001
                    errors.append(f"載入失敗：{exc}")
                _settle(page)
                tabs = pg["tabs"] or [(None, "-")]
                seen = 0  # 已回報的錯誤數；每個分頁只回報自上次以來新出現的錯誤
                for sel, tab_name in tabs:
                    if sel:
                        try:
                            page.click(sel, timeout=5000)
                        except Exception as exc:  # noqa: BLE001
                            errors.append(f"無法點擊分頁 {sel}：{exc}")
                        _settle(page)
                    try:
                        res = page.evaluate(LAYOUT_JS)
                    except Exception as exc:  # noqa: BLE001
                        failures.append(f"[{pg['name']}/{tab_name}/{width}] 檢查腳本失敗：{exc}")
                        continue
                    where = f"[{pg['name']} / {tab_name} / {width}px]"
                    issues = 0
                    overflow = max(res["docSW"], res["bodySW"]) > res["vw"]
                    if overflow:
                        issues += 1
                        failures.append(f"{where} 水平捲動：documentElement.scrollWidth={res['docSW']}，"
                                        f"body.scrollWidth={res['bodySW']} > {res['vw']}；"
                                        f"超出元素：{', '.join(res['wide']) or '未知'}")
                    for o in res["overlaps"]:
                        issues += 1
                        failures.append(f"{where} 重疊 {o['w']}x{o['h']}px：{o['a']}「{o['at']}」 ↔ {o['b']}「{o['bt']}」")
                    for src in res["brokenImages"]:
                        issues += 1
                        failures.append(f"{where} 圖片破圖：{src}")
                    new_errors = _dedupe_errors(errors[seen:])
                    seen = len(errors)
                    for e in new_errors:
                        issues += 1
                        failures.append(f"{where} {e}")
                    rows.append((pg["name"], tab_name, width, "超出" if overflow else "OK",
                                 len(res["overlaps"]), len(res["brokenImages"]),
                                 len(new_errors), "FAIL" if issues else "PASS"))
                    if screenshot_dir:
                        safe = re.sub(r"[^\w-]+", "_", f"{pg['path'].split('/')[-1]}_{tab_name}_{width}")
                        page.screenshot(path=os.path.join(screenshot_dir, safe + ".png"), full_page=True)
                page.close()
            ctx.close()
        browser.close()

    print(f"{_pad('頁面', 10)}{_pad('分頁', 10)}{_pad('寬度', 6)}{_pad('水平捲動', 10)}"
          f"{_pad('重疊', 6)}{_pad('破圖', 6)}{_pad('錯誤', 6)}結果")
    for r in rows:
        print("".join(_pad(v, w) for v, w in zip(r[:7], (10, 10, 6, 10, 6, 6, 6))) + r[7])
    for n in sorted(notes):
        print(f"  註：{n}")
    return failures


def _pad(value, width: int) -> str:
    """以終端機顯示寬度（中日韓字元算 2 格）補空白。"""
    text = str(value)
    shown = sum(2 if unicodedata.east_asian_width(ch) in "WF" else 1 for ch in text)
    return text + " " * max(1, width - shown)


# --------------------------------------------------------------------------- main

def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description="網站自動檢查：每日挑戰排程與手機版版面")
    ap.add_argument("--schedule", action="store_true", help="檢查每日挑戰排程")
    ap.add_argument("--mobile", action="store_true", help="檢查手機版重疊與版面")
    ap.add_argument("--url", help="檢查線上網站（例如 https://ioksengtan.github.io/celebrities）；省略則服務本機 repo")
    ap.add_argument("--date", help="覆寫「今天」(YYYY-MM-DD，預設為台北時間今天)")
    ap.add_argument("--days", type=int, default=3, help="檢查今天起連續幾天（預設 3）")
    ap.add_argument("--screenshot-dir", help="將手機版截圖存到此資料夾")
    args = ap.parse_args(argv)

    if not args.schedule and not args.mobile:
        args.schedule = args.mobile = True
    if args.days < 1:
        ap.error("--days 必須 >= 1")

    real_today = dt.datetime.now(TZ).date()
    try:
        date = dt.date.fromisoformat(args.date) if args.date else real_today
    except ValueError:
        ap.error("--date 格式須為 YYYY-MM-DD")

    server = None
    if args.url:
        base_url, live = args.url.rstrip("/"), True
        print(f"模式：線上 {base_url}")
    else:
        server, base_url = start_local_server()
        live = False
        print(f"模式：本機 {base_url}（服務 {REPO_ROOT}）")
    print(f"台北時間今天：{real_today}")

    results = {}
    try:
        if args.schedule:
            results["每日挑戰排程"] = check_schedule(base_url, live, date, args.days, real_today)
        if args.mobile:
            results["手機版版面"] = check_mobile(base_url, args.screenshot_dir)
    finally:
        if server:
            server.shutdown()

    print("\n== 總結 ==")
    any_fail = False
    for name, fails in results.items():
        if fails:
            any_fail = True
            print(f"FAIL {name}：{len(fails)} 個問題")
            for f in fails:
                print(f"  - {f}")
        else:
            print(f"PASS {name}")
    print("整體結果：" + ("FAIL ❌" if any_fail else "PASS ✅"))
    return 1 if any_fail else 0


if __name__ == "__main__":
    sys.exit(main())
