/* 名人 Q 版圖資庫：原生 JavaScript，無框架、無建置 */
(function () {
  "use strict";

  var ROOT = (typeof window.CHIBI_LIBRARY_ROOT === "string" ? window.CHIBI_LIBRARY_ROOT : "../");
  if (ROOT && ROOT.charAt(ROOT.length - 1) !== "/") ROOT += "/";

  var DEFAULT_USAGE_LABEL = "插畫示意";
  var DEFAULT_VARIANTS = [
    "sheet.png", "base.png", "avatar.png",
    "expressions/smile.png", "expressions/thinking.png",
    "expressions/surprised.png", "expressions/serious.png",
    "gestures/wave.png", "gestures/presenting.png"
  ];
  var VARIANT_NAMES = {
    sheet: "角色表", base: "標準站姿", avatar: "頭像",
    smile: "微笑", thinking: "思考", surprised: "驚訝", serious: "嚴肅",
    wave: "揮手", presenting: "簡報"
  };
  var GROUPS = [
    { key: "standard", title: "標準站姿與頭像" },
    { key: "expressions", title: "表情" },
    { key: "gestures", title: "手勢" },
    { key: "sheet", title: "角色表" },
    { key: "other", title: "其他" }
  ];
  var STATUS_LABELS = {
    owner_seen: "已看過",
    draft: "草稿",
    approved: "已核可",
    not_started: "繪製中"
  };
  var FEED_DISCLAIMER = "依公開發言整理，非本人貼文";
  var LIBRARY_NAME = "名人 Q 版圖資庫";
  var WALL_NAME_ZH = "名人塗鴉牆";
  var WALL_NAME_EN = "Class of Celebrities";
  var NEWS_LABEL = "站方整理的公共新聞";
  var COMMENT_DISCLAIMER = "依公開發言整理，非本人留言";
  var PREVIEW_ORDER = ["base.png", "expressions/smile.png", "gestures/wave.png", "gestures/presenting.png",
    "expressions/thinking.png", "expressions/surprised.png", "expressions/serious.png"];

  var state = {
    people: [],
    byId: {},
    updated: "",
    usageLabel: DEFAULT_USAGE_LABEL,
    query: "",
    category: "",
    photoCache: {},
    renderToken: 0,
    firstRender: true,
    posts: [],
    feedLoaded: false,
    feedError: false,
    feedDisclaimer: FEED_DISCLAIMER,
    news: [],
    newsError: false,
    wallNameZh: WALL_NAME_ZH,
    wallNameEn: WALL_NAME_EN,
    newsLabel: NEWS_LABEL,
    commentDisclaimer: COMMENT_DISCLAIMER
  };

  var mainEl = document.getElementById("main");
  var listEl = document.getElementById("people-list");
  var searchEl = document.getElementById("search");
  var categoryEl = document.getElementById("category");
  var brandEl = document.querySelector(".brand");

  /* 站名：動態牆頁面（發言動態、公共新聞、個人頁「發言」）顯示「名人塗鴉牆」，其餘顯示圖資庫名稱 */
  function setSiteName(isWall, pageTitle) {
    var name = isWall ? state.wallNameZh : LIBRARY_NAME;
    document.title = (pageTitle ? pageTitle + "｜" : "") + name;
    if (!brandEl) return;
    brandEl.innerHTML = "";
    brandEl.classList.toggle("brand-wall", !!isWall);
    if (isWall) {
      brandEl.setAttribute("href", "#/feed");
      append(brandEl, [h("span", { class: "brand-zh" }, state.wallNameZh),
        h("span", { class: "brand-en", lang: "en" }, state.wallNameEn)]);
    } else {
      brandEl.setAttribute("href", "#/");
      brandEl.textContent = LIBRARY_NAME;
    }
  }

  /* ---------- 小工具 ---------- */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") el.className = v;
        else if (k === "text") el.textContent = v;
        else if (k.slice(0, 2) === "on" && typeof v === "function") el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? "" : v);
      });
    }
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, child) {
    if (child === null || child === undefined || child === false) return;
    if (Array.isArray(child)) { child.forEach(function (c) { append(el, c); }); return; }
    el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  function url(path) { return ROOT + path; }
  function personPath(p, file) { return url("people/" + encodeURIComponent(p.id) + "/" + file); }
  function baseName(variant) { return variant.split("/").pop(); }
  function thumbPath(p, variant) { return personPath(p, "thumb/" + baseName(variant)); }
  function variantKey(variant) { return baseName(variant).replace(/\.[a-z0-9]+$/i, ""); }
  function variantName(variant) { var k = variantKey(variant); return VARIANT_NAMES[k] || k; }
  function variantGroup(variant) {
    var k = variantKey(variant);
    if (k === "base" || k === "avatar") return "standard";
    if (k === "sheet") return "sheet";
    if (variant.indexOf("expressions/") === 0) return "expressions";
    if (variant.indexOf("gestures/") === 0) return "gestures";
    return "other";
  }
  function groupTitle(key) {
    for (var i = 0; i < GROUPS.length; i++) if (GROUPS[i].key === key) return GROUPS[i].title;
    return key;
  }
  function displayName(p) { return p.nameZh || p.nameEn || p.id; }
  function altText(p, variant) { return displayName(p) + "的 Q 版插畫：" + variantName(variant); }
  function statusLabel(s) { return STATUS_LABELS[s] || s || "未知"; }
  function isNotStarted(p) { return p.status === "not_started"; }

  function fetchJson(path) {
    return fetch(path, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  /* 圖片探測：依序嘗試網址，回傳第一個載得到的 */
  function probe(urls) {
    return new Promise(function (resolve) {
      var i = 0;
      function next() {
        if (i >= urls.length) { resolve(null); return; }
        var u = urls[i++];
        var img = new Image();
        img.onload = function () { if (img.naturalWidth > 0) resolve(u); else next(); };
        img.onerror = next;
        img.src = u;
      }
      next();
    });
  }

  /* 頭像：載入失敗換成灰色剪影佔位 */
  function avatarEl(p, extraClass) {
    var placeholder = h("span", { class: "avatar-placeholder " + (extraClass || ""), role: "img", "aria-label": displayName(p) + "的頭像（繪製中）" });
    var img = h("img", {
      class: "avatar " + (extraClass || ""),
      src: personPath(p, "avatar.png"),
      alt: altText(p, "avatar.png"),
      loading: "lazy",
      decoding: "async"
    });
    img.addEventListener("error", function () {
      if (img.parentNode) img.parentNode.replaceChild(placeholder, img);
    });
    return img;
  }

  /* 一般圖片：先試 srcs[0]，失敗再試下一個，全失敗就交給 onFail */
  function imgWithFallback(srcs, attrs, onFail) {
    var idx = 0;
    attrs = attrs || {};
    attrs.src = srcs[0];
    var img = h("img", attrs);
    img.addEventListener("error", function () {
      idx++;
      if (idx < srcs.length) { img.src = srcs[idx]; return; }
      onFail(img);
    });
    return img;
  }

  /* ---------- 資料載入 ---------- */
  function normalize(entry, profile) {
    profile = profile || {};
    var pick = function (k) {
      var v = profile[k];
      if (v === undefined || v === null || v === "") v = entry[k];
      return v;
    };
    var status = profile.review_status || entry.status || "";
    if (entry.status === "not_started" && !profile.review_status) status = "not_started";
    return {
      id: entry.id,
      nameEn: pick("full_name") || entry.id,
      nameZh: pick("full_name_zh") || "",
      role: pick("role") || "",
      roleSources: Array.isArray(pick("role_sources")) ? pick("role_sources") : [],
      category: (profile.category || entry.category || "").trim() || "未分類",
      drawnDate: profile.drawn_date || "",
      tool: profile.tool || "",
      status: status,
      usableProjects: Array.isArray(profile.usable_projects) ? profile.usable_projects : null,
      usageLabel: profile.usage_label || null,
      variants: Array.isArray(profile.variants) && profile.variants.length ? profile.variants : DEFAULT_VARIANTS.slice(),
      notes: pick("notes") || ""
    };
  }

  function loadData() {
    return fetchJson(url("index.json")).then(function (index) {
      state.updated = index.updated || "";
      state.usageLabel = index.usage_label || DEFAULT_USAGE_LABEL;
      var entries = Array.isArray(index.people) ? index.people.filter(function (e) { return e && e.id; }) : [];
      return Promise.all(entries.map(function (e) {
        var profilePath = e.profile ? url(e.profile) : url("people/" + encodeURIComponent(e.id) + "/profile.json");
        return fetchJson(profilePath).then(function (prof) { return normalize(e, prof); }, function () { return normalize(e, null); });
      }));
    }).then(function (people) {
      state.people = people;
      state.byId = {};
      people.forEach(function (p) { state.byId[p.id] = p; });
    });
  }

  /* ---------- 篩選 ---------- */
  function matches(p) {
    if (state.category && p.category !== state.category) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (p.nameEn + " " + p.nameZh + " " + p.id).toLowerCase().indexOf(q) !== -1;
  }

  function fillCategories() {
    var cats = [];
    state.people.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });
    cats.sort(function (a, b) {
      if (a === "未分類") return 1;
      if (b === "未分類") return -1;
      return a.localeCompare(b, "zh-Hant");
    });
    categoryEl.innerHTML = "";
    categoryEl.appendChild(h("option", { value: "", text: "全部分類" }));
    cats.forEach(function (c) { categoryEl.appendChild(h("option", { value: c, text: c })); });
    categoryEl.value = state.category;
  }

  /* ---------- 左側欄 ---------- */
  function renderSidebar(currentId) {
    listEl.innerHTML = "";
    var shown = state.people.filter(function (p) { return matches(p) || p.id === currentId; });
    if (!shown.length) {
      listEl.appendChild(h("li", { class: "muted", style: "padding:8px 12px" }, "沒有符合的人物"));
      return;
    }
    shown.forEach(function (p) {
      var a = h("a", {
        class: "people-link",
        href: "#/people/" + encodeURIComponent(p.id),
        "aria-current": p.id === currentId ? "page" : null,
        title: p.nameZh ? p.nameZh + "（" + p.nameEn + "）" : p.nameEn
      },
        avatarEl(p),
        h("span", { class: "people-name" }, displayName(p), p.nameZh ? h("small", null, p.nameEn) : null)
      );
      listEl.appendChild(h("li", null, a));
    });
    var active = listEl.querySelector('[aria-current="page"]');
    if (active && window.matchMedia("(max-width: 820px)").matches) {
      var li = active.parentNode;
      listEl.scrollLeft = Math.max(0, li.offsetLeft - 12);
    }
  }

  /* ---------- 首頁 ---------- */
  function statusBadge(status) {
    return h("span", { class: "badge badge-" + String(status).replace(/[^a-z_]/gi, "") }, statusLabel(status));
  }

  function galleryCount() {
    var shown = state.people.filter(matches);
    var drawn = state.people.filter(function (p) { return !isNotStarted(p); }).length;
    return { shown: shown, text: "共 " + state.people.length + " 位人物，其中 " + drawn + " 位已有插畫；目前顯示 " + shown.length + " 位。" };
  }

  function fillGallery(container, summary) {
    var info = galleryCount();
    container.innerHTML = "";
    info.shown.forEach(function (p) { container.appendChild(card(p)); });
    if (!info.shown.length) container.appendChild(h("p", { class: "empty-state" }, "沒有符合搜尋或分類條件的人物。"));
    summary.textContent = info.text;
  }

  function renderHome(tab) {
    tab = tab === "gallery" ? "gallery" : "feed";
    setSiteName(tab !== "gallery", tab === "gallery" ? "圖庫" : "發言動態");
    var tabs = h("nav", { class: "tabs home-tabs", "aria-label": "首頁分頁" },
      h("a", { class: "tab", href: "#/feed", "aria-current": tab === "feed" ? "page" : null }, "發言動態"),
      h("a", { class: "tab", href: "#/gallery", "aria-current": tab === "gallery" ? "page" : null }, "圖庫")
    );
    var summary = h("p", { class: "feed-summary", role: "status", "aria-live": "polite" });
    mainEl.innerHTML = "";
    if (tab === "gallery") {
      var feed = h("div", { class: "feed" });
      append(mainEl, [h("h1", { class: "feed-heading", tabindex: "-1" }, "圖庫"), tabs, summary, feed]);
      fillGallery(feed, summary);
    } else {
      var list = h("div", { class: "post-list" });
      append(mainEl, [
        h("h1", { class: "feed-heading", tabindex: "-1" }, "發言動態"),
        tabs,
        h("p", { class: "feed-note" },
          h("strong", null, state.feedDisclaimer), "。每則都是名人在公開場合說過的話，附原文出處；「" + state.newsLabel + "」由站方整理事件，底下的留言是名人針對該事件公開說過的話，" + state.commentDisclaimer + "。「讚」與「倒讚」是公眾人物在現實中公開表示的支持或反對，本站不提供留言或按讚功能。"),
        summary,
        list
      ]);
      fillPosts(list, summary);
    }
    renderSidebar(null);
  }

  function card(p) {
    var href = "#/people/" + encodeURIComponent(p.id);
    var el = h("article", { class: "card" });
    el.addEventListener("click", function (ev) {
      if (ev.target.closest("a")) return;
      location.hash = href;
    });
    var title = h("h2", { class: "card-title" },
      h("a", { href: href }, p.nameZh ? [p.nameZh, " ", h("span", { class: "card-en" }, p.nameEn)] : p.nameEn)
    );
    var meta = h("p", { class: "card-meta" },
      statusBadge(p.status),
      h("span", { class: "badge badge-category" }, p.category),
      p.drawnDate ? h("span", null, "繪製日期：" + p.drawnDate) : null
    );
    append(el, h("div", { class: "card-head" }, avatarEl(p), h("div", { style: "min-width:0" }, title, meta)));
    if (p.role) append(el, h("p", { class: "card-role" }, p.role));

    if (isNotStarted(p)) {
      append(el, h("p", { class: "card-pending" }, "圖片繪製中，完成後會出現在這裡"));
    } else {
      var previews = h("div", { class: "card-previews" });
      var list = PREVIEW_ORDER.filter(function (v) { return p.variants.indexOf(v) !== -1; }).slice(0, 4);
      if (list.length < 4) {
        p.variants.forEach(function (v) {
          if (list.length < 4 && list.indexOf(v) === -1 && v !== "sheet.png" && v !== "avatar.png") list.push(v);
        });
      }
      list.forEach(function (v) {
        previews.appendChild(imgWithFallback([thumbPath(p, v), personPath(p, v)], {
          alt: altText(p, v), decoding: "async"
        }, function (img) {
          var ph = h("span", { class: "img-placeholder", role: "img", "aria-label": altText(p, v) + "（尚未完成）" });
          if (img.parentNode) img.parentNode.replaceChild(ph, img);
        }));
      });
      append(el, previews);
    }
    return el;
  }

  /* ---------- 個人頁 ---------- */
  function renderProfile(id, tab) {
    var p = state.byId[id];
    if (!p) {
      mainEl.innerHTML = "";
      append(mainEl, h("div", { class: "empty-state" },
        h("h1", { tabindex: "-1", style: "font-size:1.2rem" }, "找不到這位人物"),
        h("p", null, h("a", { href: "#/" }, "回到首頁"))));
      renderSidebar(null);
      return;
    }
    tab = (tab === "about" || tab === "posts") ? tab : "photos";
    setSiteName(tab === "posts", displayName(p) + (tab === "posts" ? "的發言" : ""));
    var base = "#/people/" + encodeURIComponent(p.id);

    var cover = h("div", { class: "cover" });
    cover.appendChild(imgWithFallback([personPath(p, "sheet.png"), thumbPath(p, "sheet.png")], {
      alt: altText(p, "sheet.png"), decoding: "async"
    }, function (img) { cover.classList.add("cover-empty"); img.remove(); }));

    var roleLine = h("p", { class: "profile-role" },
      h("span", null, p.role || "身分資料尚未提供"),
      p.roleSources.map(function (src, i) {
        return h("a", {
          class: "source-link", href: src, target: "_blank", rel: "noopener",
          "aria-label": "身分來源 " + (i + 1) + "（另開新視窗）"
        }, p.roleSources.length > 1 ? "來源 " + (i + 1) : "來源");
      })
    );

    var header = h("section", { class: "profile-header", "aria-label": "人物資訊" },
      cover,
      h("div", { class: "profile-intro" },
        h("div", { class: "profile-avatar-wrap" }, avatarEl(p)),
        h("div", { class: "profile-names" },
          h("h1", { tabindex: "-1" },
            p.nameZh ? [h("span", { class: "zh" }, p.nameZh), h("span", { class: "en" }, p.nameEn)] : h("span", { class: "zh" }, p.nameEn)),
          roleLine,
          h("div", { class: "profile-badges" }, statusBadge(p.status), h("span", { class: "badge badge-category" }, p.category))
        )
      ),
      h("nav", { class: "tabs", "aria-label": "個人頁分頁" },
        h("a", { class: "tab", href: base + "/photos", "aria-current": tab === "photos" ? "page" : null }, "相片"),
        h("a", { class: "tab", href: base + "/posts", "aria-current": tab === "posts" ? "page" : null }, "發言"),
        h("a", { class: "tab", href: base + "/about", "aria-current": tab === "about" ? "page" : null }, "關於")
      )
    );

    mainEl.innerHTML = "";
    append(mainEl, header);
    append(mainEl, tab === "about" ? aboutPanel(p) : tab === "posts" ? personPostsPanel(p) : photosPanel(p));
    renderSidebar(p.id);
  }

  function aboutPanel(p) {
    var projects = p.usableProjects && p.usableProjects.length ? p.usableProjects.join("、") : "尚未指定";
    var notesCell;
    if (p.notes) {
      var text = h("p", { class: "notes-text" + (p.notes.length > 120 ? " collapsed" : ""), id: "notes-text" }, p.notes);
      notesCell = [text];
      if (p.notes.length > 120) {
        var btn = h("button", { type: "button", class: "link-button", "aria-expanded": "false", "aria-controls": "notes-text", "aria-label": "展開完整備註" }, "展開全部");
        btn.addEventListener("click", function () {
          var collapsed = text.classList.toggle("collapsed");
          btn.textContent = collapsed ? "展開全部" : "收合";
          btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
          btn.setAttribute("aria-label", collapsed ? "展開完整備註" : "收合備註");
        });
        notesCell.push(btn);
      }
    } else {
      notesCell = "（無）";
    }
    function row(label, value) { return h("tr", null, h("th", { scope: "row" }, label), h("td", null, value)); }
    return h("section", { class: "panel", "aria-label": "關於" },
      h("h2", null, "關於"),
      h("table", { class: "meta-table" }, h("tbody", null,
        row("中文名", p.nameZh || "（尚無通用譯名）"),
        row("英文全名", p.nameEn),
        row("身分", p.role || "（尚未提供）"),
        row("分類", p.category),
        row("繪製日期", p.drawnDate || "（尚未繪製）"),
        row("繪製工具", p.tool || "（尚未繪製）"),
        row("審查狀態", statusBadge(p.status)),
        row("可用專案", projects),
        row("使用標示", p.usageLabel || state.usageLabel || DEFAULT_USAGE_LABEL),
        row("備註", notesCell)
      ))
    );
  }

  function loadPhotos(p) {
    if (state.photoCache[p.id]) return state.photoCache[p.id];
    var promise = Promise.all(p.variants.map(function (v) {
      var full = personPath(p, v), thumb = thumbPath(p, v);
      return probe([thumb, full]).then(function (shown) {
        if (!shown) return null;
        return { variant: v, thumb: shown, full: full, fallback: thumb, group: variantGroup(v) };
      });
    })).then(function (items) { return items.filter(Boolean); });
    state.photoCache[p.id] = promise;
    return promise;
  }

  function pendingBox() {
    return h("div", { class: "pending-box" },
      h("span", { class: "avatar-placeholder", "aria-hidden": "true" }),
      h("p", null, "圖片繪製中，完成後會出現在這裡"));
  }

  function photosPanel(p) {
    var panel = h("section", { class: "panel", "aria-label": "相片" }, h("h2", null, "相片"));
    if (isNotStarted(p)) {
      append(panel, pendingBox());
      return panel;
    }
    var loading = h("p", { class: "muted" }, "相片載入中……");
    append(panel, loading);
    var token = state.renderToken;
    loadPhotos(p).then(function (items) {
      if (token !== state.renderToken) return;
      loading.remove();
      if (!items.length) { append(panel, pendingBox()); return; }
      // 依分組排序成燈箱順序
      var ordered = [];
      GROUPS.forEach(function (g) {
        var inGroup = items.filter(function (it) { return it.group === g.key; });
        if (!inGroup.length) return;
        var grid = h("div", { class: "photo-grid" });
        inGroup.forEach(function (it) {
          var index = ordered.length;
          ordered.push(it);
          var btn = h("button", {
            type: "button", class: "photo-item",
            "aria-label": "放大檢視：" + variantName(it.variant)
          },
            imgWithFallback([it.thumb], { alt: altText(p, it.variant), loading: "lazy", decoding: "async" },
              function (img) { var b = img.closest(".photo-item"); if (b) b.hidden = true; }),
            h("span", { class: "photo-caption" }, variantName(it.variant))
          );
          btn.addEventListener("click", function () { lightbox.open(p, ordered, index, btn); });
          grid.appendChild(btn);
        });
        append(panel, h("div", { class: "photo-group" }, h("h3", null, g.title), grid));
      });
    });
    return panel;
  }

  /* ---------- 燈箱 ---------- */
  var lightbox = (function () {
    var root = document.getElementById("lightbox");
    var dialog = root.querySelector(".lightbox-dialog");
    var titleEl = root.querySelector(".lightbox-title");
    var imgEl = root.querySelector(".lightbox-image");
    var metaEl = root.querySelector(".lightbox-meta");
    var labelEl = root.querySelector(".lightbox-label");
    var dlEl = root.querySelector(".lightbox-download");
    var copyBtn = root.querySelector(".lightbox-copy");
    var statusEl = root.querySelector(".copy-status");
    var fallbackBox = root.querySelector(".copy-fallback");
    var fallbackInput = root.querySelector("#copy-fallback-input");
    var prevBtn = root.querySelector(".lightbox-prev");
    var nextBtn = root.querySelector(".lightbox-next");
    var closeBtn = root.querySelector(".lightbox-close");
    var person = null, items = [], idx = 0, opener = null, currentUrl = "", statusTimer = null;

    function show() {
      var it = items[idx];
      var triedFallback = false;
      currentUrl = it.full;
      imgEl.onerror = function () {
        if (!triedFallback) { triedFallback = true; currentUrl = it.fallback; imgEl.src = it.fallback; updateLinks(); }
      };
      imgEl.src = it.full;
      imgEl.alt = altText(person, it.variant);
      titleEl.textContent = displayName(person) + "：" + variantName(it.variant) + "（" + (idx + 1) + " / " + items.length + "）";
      metaEl.textContent = "檔名：" + baseName(it.variant) + "　分類：" + groupTitle(it.group);
      labelEl.textContent = (person.usageLabel || state.usageLabel || DEFAULT_USAGE_LABEL);
      statusEl.textContent = "";
      fallbackBox.hidden = true;
      var single = items.length < 2;
      prevBtn.disabled = single; nextBtn.disabled = single;
      updateLinks();
    }
    function updateLinks() {
      dlEl.href = currentUrl;
      dlEl.setAttribute("download", person.id + "-" + baseName(items[idx].variant));
    }
    function absUrl() { return new URL(currentUrl, location.href).href; }
    function flash(msg) {
      statusEl.textContent = msg;
      clearTimeout(statusTimer);
      statusTimer = setTimeout(function () { statusEl.textContent = ""; }, 2500);
    }
    function legacyCopy(text) {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.top = "0"; ta.style.left = "0"; ta.style.opacity = "0";
        dialog.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        ta.remove();
        copyBtn.focus();
        return ok;
      } catch (e) { return false; }
    }
    function manualCopy(text) {
      fallbackBox.hidden = false;
      fallbackInput.value = text;
      fallbackInput.focus();
      fallbackInput.select();
    }
    function copy() {
      var text = absUrl();
      var done = function () { flash("已複製"); };
      var fail = function () { if (legacyCopy(text)) done(); else manualCopy(text); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        fail();
      }
    }
    function move(d) { if (items.length < 2) return; idx = (idx + d + items.length) % items.length; show(); }
    function focusables() {
      return Array.prototype.filter.call(
        dialog.querySelectorAll("button, a[href], input, [tabindex]:not([tabindex='-1'])"),
        function (el) { return !el.disabled && el.offsetParent !== null; });
    }
    function onKey(ev) {
      if (root.hidden) return;
      if (ev.key === "Escape") { ev.preventDefault(); close(); }
      else if (ev.key === "ArrowLeft" && ev.target !== fallbackInput) { ev.preventDefault(); move(-1); }
      else if (ev.key === "ArrowRight" && ev.target !== fallbackInput) { ev.preventDefault(); move(1); }
      else if (ev.key === "Tab") {
        var f = focusables();
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    }
    function open(p, list, index, trigger) {
      person = p; items = list; idx = index; opener = trigger || document.activeElement;
      show();
      root.hidden = false;
      document.body.classList.add("lightbox-open");
      closeBtn.focus();
    }
    function close() {
      if (root.hidden) return;
      root.hidden = true;
      imgEl.removeAttribute("src");
      document.body.classList.remove("lightbox-open");
      if (opener && document.contains(opener)) opener.focus();
    }
    prevBtn.addEventListener("click", function () { move(-1); });
    nextBtn.addEventListener("click", function () { move(1); });
    closeBtn.addEventListener("click", close);
    copyBtn.addEventListener("click", copy);
    root.querySelector(".lightbox-backdrop").addEventListener("click", close);
    root.addEventListener("click", function (ev) { if (ev.target === root) close(); });
    document.addEventListener("keydown", onKey);
    return { open: open, close: close, isOpen: function () { return !root.hidden; } };
  })();

  /* ---------- 發言動態 ---------- */
  var REACTION_LABELS = { like: "公開支持", dislike: "公開反對" };
  var PRECISION_NOTES = {
    event_start: "活動開始時間",
    day: "僅知日期",
    upload_day: "影片上架日期"
  };

  function loadFeed() {
    return Promise.all([loadPosts(), loadNews()]);
  }

  function loadNews() {
    return fetchJson(url("feed/news.json")).then(function (data) {
      var list = data && Array.isArray(data.news) ? data.news.filter(function (n) { return n && n.id && n.title_zh; }) : [];
      list.forEach(function (n) {
        if (!Array.isArray(n.comments)) n.comments = [];
        if (!Array.isArray(n.reports)) n.reports = [];
        n.comments = n.comments.filter(function (c) { return c && c.quote_original && (c.person_id || c.person_name); });
        // 留言依日期由舊到新；同時間保留資料中的順序
        n.comments = n.comments.map(function (c, i) { return { c: c, i: i }; }).sort(function (a, b) {
          var d = sortKey(a.c).localeCompare(sortKey(b.c));
          return d || a.i - b.i;
        }).map(function (x) { return x.c; });
      });
      state.news = list;
      if (data && data.publisher) {
        if (data.publisher.name_zh) state.wallNameZh = data.publisher.name_zh;
        if (data.publisher.name_en) state.wallNameEn = data.publisher.name_en;
      }
      if (data && data.label) state.newsLabel = data.label;
      if (data && data.comment_disclaimer) state.commentDisclaimer = data.comment_disclaimer;
    }).catch(function () {
      state.news = [];
      state.newsError = true;
    });
  }

  function loadPosts() {
    return fetchJson(url("feed/posts.json")).then(function (data) {
      var posts = data && Array.isArray(data.posts) ? data.posts.filter(function (p) { return p && p.id && p.person_id && p.quote_original; }) : [];
      posts.forEach(function (p) { if (!Array.isArray(p.reactions)) p.reactions = []; });
      posts.sort(function (a, b) { return sortKey(b).localeCompare(sortKey(a)); });
      state.posts = posts;
      if (data && data.disclaimer) state.feedDisclaimer = data.disclaimer;
      state.feedLoaded = true;
    }).catch(function () {
      state.posts = [];
      state.feedError = true;
    });
  }

  function sortKey(post) {
    var d = parseDate(post.datetime);
    return d ? d.iso : String(post.datetime || "");
  }

  /* 解析 ISO 8601：有時刻與偏移就換算 UTC，只有日期就保留日期 */
  function parseDate(str) {
    if (!str) return null;
    var m = String(str).match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2}))?(Z|[+-]\d{2}:?\d{2})?)?$/);
    if (!m) return null;
    if (!m[4]) return { dateOnly: true, date: m[1] + "-" + m[2] + "-" + m[3], iso: m[1] + "-" + m[2] + "-" + m[3] + "T00:00" };
    var offsetMin = 0, offsetLabel = "UTC";
    if (m[7] && m[7] !== "Z") {
      var sign = m[7].charAt(0) === "-" ? -1 : 1;
      var digits = m[7].replace(/[^0-9]/g, "");
      offsetMin = sign * (parseInt(digits.slice(0, 2), 10) * 60 + parseInt(digits.slice(2), 10));
    }
    var utc = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)) - offsetMin * 60000;
    var tpe = new Date(utc + 8 * 3600000);
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    var tpeText = tpe.getUTCFullYear() + "-" + pad(tpe.getUTCMonth() + 1) + "-" + pad(tpe.getUTCDate()) + " " + pad(tpe.getUTCHours()) + ":" + pad(tpe.getUTCMinutes());
    return {
      dateOnly: false,
      local: m[1] + "-" + m[2] + "-" + m[3] + " " + m[4] + ":" + m[5],
      zone: zoneLabel(offsetMin, m[2]),
      taipei: tpeText,
      iso: new Date(utc).toISOString()
    };
  }

  function zoneLabel(offsetMin, month) {
    if (offsetMin === 480) return "台北時間";
    var h2 = offsetMin / 60;
    var utcText = "UTC" + (h2 >= 0 ? "+" : "−") + Math.abs(h2);
    if (offsetMin === -300) return "美東時間，" + utcText;
    if (offsetMin === -240) return "美東夏令時間，" + utcText;
    if (offsetMin === -480) return "美西時間，" + utcText;
    if (offsetMin === -420) return "美西夏令時間，" + utcText;
    return utcText;
  }

  function timeEl(post) {
    var d = parseDate(post.datetime);
    var note = PRECISION_NOTES[post.date_precision] || "";
    if (!d) return h("span", null, String(post.datetime || "日期不明"));
    if (d.dateOnly) {
      return h("time", { datetime: d.date }, d.date + (note ? "（" + note + "）" : ""));
    }
    return h("time", { datetime: post.datetime },
      d.local + "（" + d.zone + (note ? "，" + note : "") + "）",
      d.zone !== "台北時間" ? h("span", { class: "post-time-tpe" }, "＝台北時間 " + d.taipei) : null);
  }

  /* 依人物 id 或名字取得顯示資料 */
  function actor(ref) {
    var p = ref.person_id ? state.byId[ref.person_id] : null;
    if (p) return { person: p, name: displayName(p), nameEn: p.nameZh ? p.nameEn : "", role: "" };
    var zh = ref.person_name_zh || "";
    var en = ref.person_name || ref.person_id || "（未知）";
    return { person: null, name: zh || en, nameEn: zh ? en : "", role: ref.person_role || "" };
  }

  function actorMatches(ref) {
    var a = actor(ref);
    if (a.person) return matches(a.person);
    if (state.category) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (a.name + " " + a.nameEn + " " + (ref.person_name || "")).toLowerCase().indexOf(q) !== -1;
  }

  /* 搜尋與分類：發文者或任一回應者符合即顯示 */
  function postMatches(post) {
    if (actorMatches({ person_id: post.person_id })) return true;
    return post.reactions.some(actorMatches);
  }

  function actorAvatar(a, cls) {
    if (a.person) return avatarEl(a.person, cls);
    return h("span", { class: "avatar-placeholder " + (cls || ""), role: "img", "aria-label": a.name + "（本站尚無插畫，灰色佔位）" });
  }

  function thumbIcon(type) {
    var NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "18");
    svg.setAttribute("height", "18");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("class", "thumb-icon thumb-" + type);
    var path = document.createElementNS(NS, "path");
    // 自繪簡單大拇指：左側手腕方塊＋右側手掌與拇指
    path.setAttribute("d", "M3 10h3.5v10H3z M8.5 20V10.2l4.2-6.4c.4-.6 1.1-.9 1.8-.7 1 .3 1.6 1.3 1.4 2.3L15.2 9H20c1.1 0 2 .9 2 2v1.3c0 .3-.1.6-.2.9l-2.6 5.6c-.3.7-1 1.2-1.8 1.2H8.5z");
    path.setAttribute("fill", "currentColor");
    svg.appendChild(path);
    return svg;
  }

  function sourceLink(href, title, label) {
    if (!href) return null;
    return h("a", { class: "post-source-link", href: href, target: "_blank", rel: "noopener" },
      title || href, h("span", { class: "visually-hidden" }, "（另開新視窗）"));
  }

  function quoteEl(text, lang, cls) {
    return h("blockquote", { class: cls || "post-quote", lang: lang || "en" }, h("p", null, "“" + text + "”"));
  }

  var postSeq = 0;
  function postCard(post) {
    var a = actor({ person_id: post.person_id });
    var personHref = a.person ? "#/people/" + encodeURIComponent(a.person.id) + "/posts" : null;
    var nameNode = h("span", { class: "post-name" },
      personHref ? h("a", { href: personHref }, a.name) : a.name,
      a.nameEn ? h("span", { class: "post-name-en" }, " " + a.nameEn) : null);

    var head = h("header", { class: "post-head" },
      h("div", { class: "post-avatar" }, actorAvatar(a, "post-avatar-img"), h("span", { class: "illus-tag" }, "插畫示意")),
      h("div", { class: "post-head-text" },
        h("h2", { class: "post-title" }, nameNode),
        h("p", { class: "post-meta" }, timeEl(post), h("span", { class: "post-occasion" }, post.occasion || "公開發言")),
        post.occasion_detail ? h("p", { class: "post-occasion-detail" }, post.occasion_detail) : null
      )
    );

    var figure = null;
    if (post.expression && a.person) {
      var img = h("img", {
        src: personPath(a.person, post.expression),
        alt: altText(a.person, post.expression),
        loading: "lazy", decoding: "async"
      });
      figure = h("figure", { class: "post-figure" }, img, h("figcaption", null, "插畫示意"));
      img.addEventListener("error", function () {
        figure.hidden = true;
        if (figure.parentNode) figure.parentNode.classList.remove("has-figure");
      });
    }

    var body = h("div", { class: "post-body" + (figure ? " has-figure" : "") },
      h("div", { class: "post-text" },
        quoteEl(post.quote_original, post.quote_lang),
        h("div", { class: "post-summary" },
          h("p", { class: "post-summary-label" }, "中文摘要（非引語）"),
          h("p", null, post.summary_zh || "（無）"))
      ),
      figure
    );

    var source = h("p", { class: "post-source" },
      h("span", { class: "post-source-label" }, "出處："),
      sourceLink(post.source_url, post.source_title),
      post.timestamp_in_source ? h("span", { class: "post-source-ts" }, "（時間點：" + post.timestamp_in_source + "）") : null);

    var el = h("article", { class: "post-card", id: "post-" + post.id, "aria-label": a.name + " 的發言" },
      h("p", { class: "post-disclaimer" }, state.feedDisclaimer),
      head, body, source, reactionBar(post));
    return el;
  }

  function reactionBar(post) {
    var likes = post.reactions.filter(function (r) { return r.type === "like"; });
    var dislikes = post.reactions.filter(function (r) { return r.type === "dislike"; });
    var listId = "reactions-" + post.id + "-" + (++postSeq);
    var faces = h("span", { class: "reaction-faces", "aria-hidden": "true" },
      post.reactions.slice(0, 5).map(function (r) { return actorAvatar(actor(r), "reaction-face"); }));
    var counts = h("span", { class: "reaction-counts" },
      h("span", { class: "reaction-count count-like", title: "公開支持" }, thumbIcon("like"),
        h("span", { class: "visually-hidden" }, "公開支持 "), String(likes.length)),
      h("span", { class: "reaction-count count-dislike", title: "公開反對" }, thumbIcon("dislike"),
        h("span", { class: "visually-hidden" }, "公開反對 "), String(dislikes.length)));
    var bar = h("footer", { class: "reaction-bar" });
    append(bar, h("div", { class: "reaction-row" }, counts, faces));
    if (!post.reactions.length) {
      append(bar, h("p", { class: "reaction-none" }, "目前沒有查到其他公眾人物明確公開支持或反對這段話。"));
      return bar;
    }
    var list = h("ul", { class: "reaction-list", id: listId, hidden: true },
      post.reactions.map(function (r) { return reactionItem(r); }));
    var btn = h("button", { type: "button", class: "reaction-toggle", "aria-expanded": "false", "aria-controls": listId },
      "查看現實中的反應（" + post.reactions.length + "）");
    btn.addEventListener("click", function () {
      var open = list.hidden;
      list.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = (open ? "收合反應" : "查看現實中的反應") + "（" + post.reactions.length + "）";
    });
    append(bar, [btn, list]);
    return bar;
  }

  function actorName(a) {
    return [a.person ? h("a", { href: "#/people/" + encodeURIComponent(a.person.id) + "/posts" }, a.name) : a.name,
      a.nameEn ? h("span", { class: "post-name-en" }, " " + a.nameEn) : null];
  }

  function reactionItem(r) {
    var a = actor(r);
    return h("li", { class: "reaction-item reaction-" + r.type },
      h("div", { class: "reaction-head" },
        actorAvatar(a, "reaction-avatar"),
        h("div", { class: "reaction-who" },
          h("p", { class: "reaction-name" }, actorName(a)),
          a.role ? h("p", { class: "reaction-role" }, a.role + (a.person ? "" : "（本站尚無插畫）")) : null,
          h("p", { class: "reaction-type" }, thumbIcon(r.type), REACTION_LABELS[r.type] || r.type, r.date ? h("span", { class: "reaction-date" }, "　" + r.date) : null)
        )
      ),
      quoteEl(r.quote_original, r.quote_lang, "post-quote reaction-quote"),
      h("p", { class: "reaction-reason" }, h("strong", null, "判定理由："), r.reason_zh || "（未提供）"),
      h("p", { class: "post-source" }, h("span", { class: "post-source-label" }, "出處："), sourceLink(r.source_url, r.source_title))
    );
  }

  function emptyFeedMessage() {
    return h("p", { class: "empty-state" }, "目前沒有發言動態");
  }

  /* 首頁時間軸：個人發言與公共新聞混排，依日期由新到舊 */
  function timelineItems() {
    var items = [];
    state.posts.forEach(function (post, i) { items.push({ kind: "post", data: post, key: sortKey(post), i: i }); });
    state.news.forEach(function (n, i) { items.push({ kind: "news", data: n, key: sortKey(n), i: -1000 + i }); }); // 同時間時新聞排在前面
    items.sort(function (a, b) { return b.key.localeCompare(a.key) || a.i - b.i; });
    return items;
  }

  function fillPosts(container, summary) {
    container.innerHTML = "";
    var items = timelineItems();
    if (!items.length) {
      container.appendChild(emptyFeedMessage());
      summary.textContent = "";
      return;
    }
    var shown = items.filter(function (it) { return it.kind === "news" ? newsMatches(it.data) : postMatches(it.data); });
    shown.forEach(function (it) { container.appendChild(it.kind === "news" ? newsCard(it.data) : postCard(it.data)); });
    if (!shown.length) container.appendChild(h("p", { class: "empty-state" }, "沒有符合搜尋或分類條件的發言動態。"));
    var shownNews = shown.filter(function (it) { return it.kind === "news"; }).length;
    summary.textContent = "共 " + state.posts.length + " 則個人發言、" + state.news.length + " 則公共新聞；目前顯示 " +
      (shown.length - shownNews) + " 則發言、" + shownNews + " 則新聞（依日期由新到舊）。";
  }

  /* 個人頁「發言」分頁 */
  function personPostsPanel(p) {
    var panel = h("section", { class: "panel", "aria-label": "發言" }, h("h2", null, "發言"));
    if (state.feedError) { append(panel, emptyFeedMessage()); return panel; }
    var own = state.posts.filter(function (post) { return post.person_id === p.id; });
    var given = [];
    state.posts.forEach(function (post) {
      post.reactions.forEach(function (r) { if (r.person_id === p.id) given.push({ post: post, reaction: r }); });
    });
    append(panel, h("p", { class: "feed-note" }, h("strong", null, state.feedDisclaimer), "。引語附原文出處；中文摘要不是引語。"));
    var ownList = h("div", { class: "post-list" });
    if (own.length) own.forEach(function (post) { ownList.appendChild(postCard(post)); });
    else ownList.appendChild(h("p", { class: "empty-state" }, "目前沒有收錄 " + displayName(p) + " 的公開發言。"));
    append(panel, [h("h3", { class: "posts-subheading" }, displayName(p) + " 的發言（" + own.length + "）"), ownList]);

    var givenList = h("div", { class: "given-list" });
    if (given.length) {
      given.forEach(function (g) { givenList.appendChild(givenCard(p, g.post, g.reaction)); });
    } else {
      givenList.appendChild(h("p", { class: "empty-state" }, "目前沒有收錄 " + displayName(p) + " 對其他人發言的公開支持或反對。"));
    }
    append(panel, [h("h3", { class: "posts-subheading" }, displayName(p) + " 對別人發言的反應（" + given.length + "）"), givenList]);

    var newsGiven = [];
    state.news.forEach(function (n) {
      n.comments.forEach(function (c) { if (c.person_id === p.id) newsGiven.push({ news: n, comment: c }); });
    });
    var newsList = h("div", { class: "given-list" });
    if (newsGiven.length) {
      newsGiven.forEach(function (g) { newsList.appendChild(newsGivenCard(g.news, g.comment)); });
    } else {
      newsList.appendChild(h("p", { class: "empty-state" }, state.newsError ? "公共新聞目前無法載入。" : "目前沒有收錄 " + displayName(p) + " 針對公共新聞的公開回應。"));
    }
    append(panel, [h("h3", { class: "posts-subheading" }, "在公共新聞下的回應（" + newsGiven.length + "）"), newsList]);
    return panel;
  }

  function givenCard(p, post, r) {
    var target = actor({ person_id: post.person_id });
    var verb = r.type === "like" ? "支持" : "反對";
    return h("article", { class: "given-card given-" + r.type },
      h("p", { class: "post-disclaimer" }, state.feedDisclaimer),
      h("h4", { class: "given-title" }, thumbIcon(r.type),
        h("span", null, "對 ", actorName(target), " 的發言表示" + verb)),
      h("p", { class: "given-meta" }, r.date || ""),
      h("div", { class: "given-target" },
        h("p", { class: "given-label" }, target.name + " 的原話"),
        quoteEl(post.quote_original, post.quote_lang, "post-quote given-quote"),
        h("p", { class: "post-source" }, h("span", { class: "post-source-label" }, "出處："), sourceLink(post.source_url, post.source_title))),
      h("div", { class: "given-own" },
        h("p", { class: "given-label" }, displayName(p) + " 的原話"),
        quoteEl(r.quote_original, r.quote_lang, "post-quote reaction-quote"),
        h("p", { class: "reaction-reason" }, h("strong", null, "判定理由："), r.reason_zh || "（未提供）"),
        h("p", { class: "post-source" }, h("span", { class: "post-source-label" }, "出處："), sourceLink(r.source_url, r.source_title)))
    );
  }

  /* ---------- 公共新聞 ---------- */
  var STANCE_LABELS = { like: "公開支持", dislike: "公開反對" };

  function newsHref(n) { return "#/news/" + encodeURIComponent(n.id); }

  function newsMatches(n) {
    if (n.comments.some(actorMatches)) return true;
    if (state.category) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    return (n.title_zh + " " + (n.summary_zh || "")).toLowerCase().indexOf(q) !== -1;
  }

  /* 站方頭像：簡單圓形，不用任何媒體標誌 */
  function siteAvatar() {
    return h("span", { class: "site-avatar", role: "img", "aria-label": state.wallNameZh + "站方頭像" },
      h("span", { "aria-hidden": "true" }, state.wallNameZh.charAt(state.wallNameZh.length - 1)));
  }

  function stanceLine(c) {
    if (c.stance !== "like" && c.stance !== "dislike") return null;
    return h("p", { class: "comment-stance stance-" + c.stance },
      thumbIcon(c.stance),
      h("span", null, STANCE_LABELS[c.stance]),
      c.stance_target_zh ? h("span", { class: "comment-stance-target" }, "對象：" + c.stance_target_zh) : null);
  }

  /* 一則留言的內容（新聞卡與個人頁共用） */
  function commentBody(c) {
    return [
      h("p", { class: "comment-disclaimer" }, state.commentDisclaimer),
      stanceLine(c),
      quoteEl(c.quote_original, c.quote_lang, "post-quote comment-quote"),
      c.summary_zh ? h("div", { class: "post-summary" },
        h("p", { class: "post-summary-label" }, "中文摘要（非引語）"),
        h("p", null, c.summary_zh)) : null,
      c.reason_zh ? h("p", { class: "reaction-reason" }, h("strong", null, c.stance ? "判定理由：" : "未附標籤的原因："), c.reason_zh) : null,
      h("p", { class: "post-source" }, h("span", { class: "post-source-label" }, "出處："), sourceLink(c.source_url, c.source_title))
    ];
  }

  function commentMeta(c) {
    return h("p", { class: "post-meta comment-meta" }, timeEl(c), c.occasion ? h("span", { class: "post-occasion" }, c.occasion) : null);
  }

  function commentItem(c) {
    var a = actor(c);
    return h("li", { class: "news-comment" + (c.stance ? " stance-item-" + c.stance : "") },
      h("div", { class: "comment-head" },
        h("div", { class: "post-avatar comment-avatar" }, actorAvatar(a, "comment-avatar-img"), h("span", { class: "illus-tag" }, "插畫示意")),
        h("div", { class: "comment-who" },
          h("p", { class: "reaction-name" }, actorName(a)),
          a.role ? h("p", { class: "reaction-role" }, a.role + (a.person ? "" : "（本站尚無插畫）")) : null,
          commentMeta(c)
        )
      ),
      h("div", { class: "comment-content" }, commentBody(c))
    );
  }

  var newsSeq = 0;
  function newsCard(n, opts) {
    opts = opts || {};
    var listId = "news-comments-" + n.id + "-" + (++newsSeq);
    var titleId = listId + "-title";
    var head = h("header", { class: "post-head news-head" },
      h("div", { class: "post-avatar" }, siteAvatar()),
      h("div", { class: "post-head-text" },
        h("p", { class: "news-publisher" },
          h("span", { class: "news-publisher-zh" }, state.wallNameZh),
          h("span", { class: "news-publisher-en", lang: "en" }, state.wallNameEn)),
        h("p", { class: "post-meta" }, timeEl(n), h("span", { class: "post-occasion" }, "公共新聞"))
      )
    );
    var title = h(opts.headingLevel || "h2", { class: "news-title", id: titleId },
      opts.linkTitle === false ? n.title_zh : h("a", { href: newsHref(n) }, n.title_zh));
    var summary = h("div", { class: "news-summary" },
      h("p", { class: "post-summary-label" }, "站方摘要（依下列報導整理，非引語）"),
      h("p", null, n.summary_zh || "（無）"));
    var reports = n.reports.length ? h("div", { class: "news-reports" },
      h("p", { class: "post-summary-label" }, "原始報導"),
      h("ul", null, n.reports.map(function (r) {
        return h("li", null,
          h("span", { class: "news-report-source" }, r.source_name || "來源"),
          r.date ? h("span", { class: "news-report-date" }, r.date) : null,
          sourceLink(r.url, r.title));
      }))) : null;

    var comments = n.comments;
    var likes = comments.filter(function (c) { return c.stance === "like"; }).length;
    var dislikes = comments.filter(function (c) { return c.stance === "dislike"; }).length;
    var counts = h("div", { class: "reaction-row" },
      h("span", { class: "reaction-counts" },
        h("span", { class: "news-comment-count" }, "名人留言 " + comments.length + " 則"),
        h("span", { class: "reaction-count count-like", title: "公開支持" }, thumbIcon("like"),
          h("span", { class: "visually-hidden" }, "公開支持 "), String(likes)),
        h("span", { class: "reaction-count count-dislike", title: "公開反對" }, thumbIcon("dislike"),
          h("span", { class: "visually-hidden" }, "公開反對 "), String(dislikes))),
      h("span", { class: "reaction-faces", "aria-hidden": "true" },
        comments.slice(0, 6).map(function (c) { return actorAvatar(actor(c), "reaction-face"); })));

    var section = h("section", { class: "news-comments", "aria-labelledby": titleId });
    append(section, counts);
    if (!comments.length) {
      append(section, h("p", { class: "reaction-none" }, "目前沒有查到名人針對這則新聞的公開回應。"));
    } else {
      var list = h("ol", { class: "news-comment-list", id: listId }, comments.map(commentItem));
      var btn = h("button", { type: "button", class: "reaction-toggle", "aria-expanded": "true", "aria-controls": listId },
        "收合名人留言（" + comments.length + "）");
      btn.addEventListener("click", function () {
        var open = list.hidden;
        list.hidden = !open;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.textContent = (open ? "收合名人留言" : "展開名人留言") + "（" + comments.length + "）";
      });
      append(section, [
        h("p", { class: "news-comment-note" }, "以下是名人針對這則新聞事件本人公開說過的話，依日期由舊到新排列；" + state.commentDisclaimer + "。沒有公開回應的人不列出。"),
        btn, list]);
    }

    return h("article", { class: "post-card news-card", id: "news-" + n.id, "aria-labelledby": titleId },
      h("p", { class: "news-label" }, state.newsLabel),
      head, title, summary, reports, section);
  }

  function renderNewsPage(id) {
    var n = null;
    state.news.forEach(function (x) { if (x.id === id) n = x; });
    mainEl.innerHTML = "";
    if (!n) {
      setSiteName(true, "找不到這則公共新聞");
      append(mainEl, h("div", { class: "empty-state" },
        h("h1", { tabindex: "-1", style: "font-size:1.2rem" }, "找不到這則公共新聞"),
        h("p", null, h("a", { href: "#/feed" }, "回到發言動態"))));
      renderSidebar(null);
      return;
    }
    setSiteName(true, n.title_zh);
    append(mainEl, [
      h("p", { class: "news-back" }, h("a", { href: "#/feed" }, "‹ 回到發言動態")),
      h("h1", { class: "feed-heading", tabindex: "-1" }, state.newsLabel),
      h("div", { class: "post-list" }, newsCard(n, { linkTitle: false }))
    ]);
    renderSidebar(null);
  }

  /* 個人頁：該人物在某則公共新聞下的留言 */
  function newsGivenCard(n, c) {
    return h("article", { class: "given-card news-given" },
      h("p", { class: "news-label" }, state.newsLabel),
      h("h4", { class: "given-title" }, h("a", { href: newsHref(n) }, n.title_zh)),
      commentMeta(c),
      h("div", { class: "given-own" }, commentBody(c)),
      h("p", { class: "news-given-link" }, h("a", { href: newsHref(n) }, "查看這則新聞與其他名人的留言")));
  }

  /* ---------- 路由 ---------- */
  function route() {
    lightbox.close();
    state.renderToken++;
    var hash = location.hash.replace(/^#/, "") || "/";
    var parts = hash.split("/").filter(Boolean).map(function (s) {
      try { return decodeURIComponent(s); } catch (e) { return s; }
    });
    if (parts[0] === "people" && parts[1]) {
      renderProfile(parts[1], parts[2]);
    } else if (parts[0] === "news" && parts[1]) {
      renderNewsPage(parts[1]);
    } else {
      renderHome(parts[0] === "gallery" ? "gallery" : "feed");
    }
    if (!state.firstRender) {
      window.scrollTo(0, 0);
      var heading = mainEl.querySelector("h1");
      if (heading) heading.focus({ preventScroll: true });
    }
    state.firstRender = false;
  }

  function homeTab() {
    var hash = location.hash.replace(/^#/, "").replace(/\/+$/, "");
    if (!hash || hash === "/feed") return "feed";
    if (hash === "/gallery") return "gallery";
    return null;
  }
  function isHome() { return homeTab() !== null; }

  function onFilterChange() {
    state.query = searchEl.value;
    state.category = categoryEl.value;
    var tab = homeTab();
    if (tab) {
      // 只重繪清單，保留輸入焦點
      var summary = mainEl.querySelector(".feed-summary");
      var container = mainEl.querySelector(tab === "gallery" ? ".feed" : ".post-list");
      if (container && summary) {
        if (tab === "gallery") fillGallery(container, summary);
        else fillPosts(container, summary);
      }
      renderSidebar(null);
    } else {
      var m = location.hash.match(/^#\/people\/([^/]+)/);
      renderSidebar(m ? decodeURIComponent(m[1]) : null);
    }
  }

  searchEl.addEventListener("input", onFilterChange);
  categoryEl.addEventListener("change", onFilterChange);
  searchEl.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && !isHome()) location.hash = "#/feed";
  });

  var feedPromise = loadFeed();
  loadData().then(function () {
    return feedPromise;
  }).then(function () {
    fillCategories();
    var note = document.getElementById("updated-note");
    if (note && state.updated) note.textContent = "資料更新日期：" + state.updated;
    window.addEventListener("hashchange", route);
    route();
  }).catch(function (err) {
    mainEl.innerHTML = "";
    append(mainEl, h("div", { class: "empty-state" },
      h("h1", { style: "font-size:1.2rem" }, "資料載入失敗"),
      h("p", null, "無法讀取人物索引檔，請確認 config.js 的資料根路徑設定是否正確。"),
      h("p", { class: "muted" }, String(err && err.message || err))));
  });
})();
