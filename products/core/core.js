(function (global) {
  const SPEAKERS = {
    jh: { key: "jh", db: "jensen_huang", name: "Jensen Huang", short: "黃仁勳", company: "NVIDIA" },
    em: { key: "em", db: "elon_musk", name: "Elon Musk", short: "馬斯克", company: "Tesla / xAI" },
    sa: { key: "sa", db: "sam_altman", name: "Sam Altman", short: "奧特曼", company: "OpenAI" },
    sp: { key: "sp", db: "sundar_pichai", name: "Sundar Pichai", short: "皮查伊", company: "Google" },
    sn: { key: "sn", db: "satya_nadella", name: "Satya Nadella", short: "納德拉", company: "Microsoft" },
    mz: { key: "mz", db: "mark_zuckerberg", name: "Mark Zuckerberg", short: "祖克柏", company: "Meta" },
    lbt: { key: "lbt", db: "lip_bu_tan", name: "Lip-Bu Tan", short: "陳立武", company: "Intel" },
    jb: { key: "jb", db: "jeff_bezos", name: "Jeff Bezos", short: "貝佐斯", company: "Amazon" },
    es: { key: "es", db: "eric_schmidt", name: "Eric Schmidt", short: "施密特", company: "Relativity Space" },
    yl: { key: "yl", db: "yann_lecun", name: "Yann LeCun", short: "楊立昆", company: "Advanced Machine Intelligence" },
    rh: { key: "rh", db: "reid_hoffman", name: "Reid Hoffman", short: "霍夫曼", company: "LinkedIn / Greylock" },
    ak: { key: "ak", db: "alan_kay", name: "Alan Kay", short: "艾倫·凱", company: "Xerox PARC" },
    hl: { key: "hl", db: "howard_lutnick", name: "Howard Lutnick", short: "盧特尼克", company: "U.S. Department of Commerce" },
    ls: { key: "ls", db: "lisa_su", name: "Lisa Su", short: "蘇姿丰", company: "AMD" },
    dh: { key: "dh", db: "demis_hassabis", name: "Demis Hassabis", short: "哈薩比斯", company: "Google DeepMind" },
    da: { key: "da", db: "dario_amodei", name: "Dario Amodei", short: "阿莫迪", company: "Anthropic" }
  };

  const QUOTE_LANG_NAMES = {
    fr: "法文"
  };

  const FEATURED_SPEECH_IDS = [
    "JH-2026-005",
    "JH-2026-002",
    "EM-2026-006",
    "EM-2026-001",
    "SA-2026-003",
    "SP-2026-001",
    "SP-2025-001"
  ];

  const HOLD_SPEECH_IDS = ["EM-2026-005", "SA-2026-001"];

  const SPEECH_ALIASES = {
    "EM-2026-003": "EM-2026-002"
  };

  function resolvePaths() {
    const configured = global.CORE_PATHS || {};
    const inCore = /\/products\/core\/[^/]*$/.test(location.pathname);
    const prefix = inCore ? "../../" : "";
    const corePrefix = inCore ? "" : "products/core/";
    return {
      quotes: configured.quotes || prefix + "references/quotes_index.json",
      flags: configured.flags || prefix + "references/content_review_flags.json",
      speechesDb: configured.speechesDb || prefix + "references/speeches_database.json",
      healthy: configured.healthy || prefix + "references/healthy_seven_feed.json",
      summaries: configured.summaries || prefix + "references/prod001_summary_zh_draft.json",
      aliases: configured.aliases || prefix + "references/speech_aliases.json",
      home: configured.home || (inCore ? "../../index.html" : "index.html"),
      speech: configured.speech || corePrefix + "speech.html",
      wall: configured.wall || (inCore ? "quotes-wall.html" : "products/core/quotes-wall.html"),
      lexicon: configured.lexicon || (inCore ? "../vocabulary-cards/keynote-lexicon.html" : "products/vocabulary-cards/keynote-lexicon.html"),
      ee: configured.ee || (inCore ? "../general-vocab/executive-english.html" : "products/general-vocab/executive-english.html")
    };
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function normalizeSpeaker(value) {
    if (!value) return "";
    const raw = String(value).toLowerCase();
    if (SPEAKERS[raw]) return raw;
    for (const meta of Object.values(SPEAKERS)) {
      if (meta.db === raw) return meta.key;
    }
    return raw;
  }

  function speakerMeta(value) {
    return SPEAKERS[normalizeSpeaker(value)] || {
      key: normalizeSpeaker(value) || "unknown",
      name: value || "Unknown",
      short: value || "",
      company: ""
    };
  }

  function speakerLabel(value) {
    const meta = speakerMeta(value);
    return meta.short ? meta.name + "（" + meta.short + "）" : meta.name;
  }

  function yearOf(date) {
    if (!date) return "";
    return String(date).slice(0, 4);
  }

  function formatDate(value) {
    if (!value) return "";
    const parts = String(value).split("-");
    if (parts.length !== 3) return value;
    return parts[0] + "年" + Number(parts[1]) + "月" + Number(parts[2]) + "日";
  }

  // Displays an entry's date, flagging it when the stored date is a publish date
  // (date_kind === "publish") rather than the event/recording date. Falls back to
  // plain formatDate so other entries keep showing their activity date unchanged.
  function formatEntryDate(entry) {
    if (!entry || !entry.date) return "";
    const base = formatDate(entry.date);
    if (!base) return "";
    if (entry.date_label_zh) return String(entry.date_label_zh);
    if (entry.date_kind === "publish") return base + "發布";
    return base;
  }

  function attributionLine(entry) {
    const meta = speakerMeta(entry.speaker);
    return [meta.name, entry.event, yearOf(entry.date)].filter(Boolean).join(" · ");
  }

  function copyPayload(body, entry) {
    const sourceLabel = entry && entry.source_label_zh ? String(entry.source_label_zh).trim() : "";
    const line = [attributionLine(entry), sourceLabel].filter(Boolean).join(" · ");
    return String(body || "").trim() + (line ? "\n\n" + line : "");
  }

  function flaggedSpeechIds(flagRows) {
    const ids = new Set(HOLD_SPEECH_IDS);
    (flagRows || []).forEach((row) => {
      if (row && row.speech_id) ids.add(row.speech_id);
    });
    return ids;
  }

  function isShowableQuote(entry) {
    if (!entry) return false;
    // 節目頁筆記（host_page_note）已標示來源為主持人節目頁整理句，即使狀態尚未升級也可呈現
    if (entry.source_type === "host_page_note") return true;
    return entry.status === "verified";
  }

  function isWallQuote(entry, flaggedIds) {
    if (!isShowableQuote(entry)) return false;
    if (entry.content_review_flag) return false;
    if (flaggedIds && flaggedIds.has(entry.speech_id)) return false;
    return true;
  }

  function isSpeechQuote(entry) {
    if (!isShowableQuote(entry)) return false;
    if (entry.content_review_flag) return false;
    return true;
  }

  function canonicalSpeechId(speechId, aliasMap) {
    const map = aliasMap || SPEECH_ALIASES;
    if (!speechId) return "";
    return map[speechId] || speechId;
  }

  function speechHoldNote(speechId) {
    if (speechId === "SA-2026-001") {
      return "此場語錄仍為 draft（待對 YouTube 校聽），未核實、不上語錄牆。";
    }
    if (speechId === "EM-2026-005") {
      return "此場仍無公開完整英文逐字稿，不上語錄牆。";
    }
    if (HOLD_SPEECH_IDS.indexOf(speechId) !== -1) {
      return "此場暫緩上語錄牆。";
    }
    return "";
  }

  function speechAliasNote(speechId, aliasData) {
    if (!speechId) return "";
    if (aliasData && aliasData.notes_by_id && aliasData.notes_by_id[speechId]) {
      return aliasData.notes_by_id[speechId];
    }
    if (SPEECH_ALIASES[speechId]) {
      return (aliasData && aliasData.note_zh) || "此場與 " + SPEECH_ALIASES[speechId] + " 同一場；語錄掛在正本。";
    }
    const reverse = Object.keys(SPEECH_ALIASES).filter((alias) => SPEECH_ALIASES[alias] === speechId);
    if (reverse.length) {
      return reverse.join("、") + " 是同一場；語錄只掛本場。";
    }
    return "";
  }

  async function fetchJson(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error("無法讀取 " + url + "（HTTP " + res.status + "）");
    return res.json();
  }

  function quoteAnchor(entry) {
    return "quote-" + (entry.quote_id || entry.speech_id || "unknown");
  }

  function speechHref(paths, speechId, quoteId) {
    const base = paths.speech + "?id=" + encodeURIComponent(speechId || "");
    return quoteId ? base + "#quote-" + encodeURIComponent(quoteId) : base;
  }

  function getSpeechIdFromLocation() {
    const params = new URLSearchParams(location.search);
    if (params.get("id")) return params.get("id").trim();
    const hash = decodeURIComponent((location.hash || "").slice(1));
    if (hash && !hash.startsWith("quote-")) return hash.trim();
    return "";
  }

  function getQuoteHashId() {
    const hash = decodeURIComponent((location.hash || "").slice(1));
    if (hash.indexOf("quote-") === 0) return hash.slice("quote-".length);
    return "";
  }

  async function copyText(text) {
    const value = String(text || "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-999px";
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
  }

  function bindCopyButtons(root) {
    root.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-copy]");
      if (!btn) return;
      let text = btn.getAttribute("data-copy") || "";
      try { text = decodeURIComponent(text); } catch (err) { /* keep raw */ }
      copyText(text).then(() => {
        const prev = btn.textContent;
        btn.textContent = "已複製";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = prev;
          btn.classList.remove("copied");
        }, 1400);
      }).catch(() => {
        btn.textContent = "複製失敗";
      });
    });
  }

  function highlightQuoteFromHash() {
    const id = getQuoteHashId();
    if (!id) return false;
    const el = document.getElementById("quote-" + id);
    if (!el) return false;
    document.querySelectorAll(".quote-card.highlight").forEach((node) => node.classList.remove("highlight"));
    el.classList.add("highlight");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    return true;
  }

  function scheduleHighlight() {
    const tryHighlight = () => highlightQuoteFromHash();
    requestAnimationFrame(() => {
      if (!tryHighlight()) setTimeout(tryHighlight, 60);
    });
  }

  function quoteLang(entry) {
    return entry.quote_lang || "en";
  }

  function quoteLangName(code) {
    return QUOTE_LANG_NAMES[code] || code;
  }

  function quoteCardHtml(entry, paths, opts) {
    const options = opts || {};
    const speaker = normalizeSpeaker(entry.speaker);
    const meta = speakerMeta(speaker);
    const qid = entry.quote_id || "";
    const anchor = quoteAnchor(entry);
    const attr = attributionLine(entry);
    const lang = quoteLang(entry);
    const nonEnglish = lang !== "en";
    const copyOriginal = copyPayload(entry.quote, entry);
    const copyEnTranslation = copyPayload(entry.quote_en, entry);
    const copyZh = copyPayload(entry.quote_zh, entry);
    const speechLink = entry.speech_id
      ? speechHref(paths, entry.speech_id, qid)
      : "";
    const source = entry.source_url
      ? '<a class="btn action source" href="' + escapeHtml(entry.source_url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(entry.source_link_label_zh || "原文") + '</a>'
      : "";
    const speechBtn = speechLink && !options.hideSpeech
      ? '<a class="btn action" href="' + escapeHtml(speechLink) + '">單場</a>'
      : "";
    const originalLabel = nonEnglish ? "複製原文（" + quoteLangName(lang) + "）" : "複製英文";
    const quoteClass = nonEnglish ? "quote-original" : "quote-en";

    return (
      '<article class="quote-card" id="' + escapeHtml(anchor) + '" data-speaker="' + escapeHtml(speaker) + '" data-quote-id="' + escapeHtml(qid) + '">' +
        "<blockquote class=\"" + quoteClass + "\" lang=\"" + escapeHtml(lang) + "\">" + escapeHtml(entry.quote) + "</blockquote>" +
        (nonEnglish && entry.quote_en
          ? "<p class=\"quote-translation\" lang=\"en\">英文譯文：" + escapeHtml(entry.quote_en) + "</p>"
          : "") +
        (entry.quote_zh
          ? "<p class=\"quote-zh" + (nonEnglish ? " is-translation" : "") + "\">" +
              (nonEnglish ? "中文譯文：" : "") + escapeHtml(entry.quote_zh) + "</p>"
          : "") +
        '<div class="quote-meta">' +
          '<span class="speaker-name">' + escapeHtml(meta.name) + "</span>" +
          (entry.event ? "<span>" + escapeHtml(entry.event) + "</span>" : "") +
          (entry.date ? "<span>" + escapeHtml(formatEntryDate(entry)) + "</span>" : "") +
        "</div>" +
        (entry.source_label_zh
          ? "<p class=\"quote-source-note\">" + escapeHtml(entry.source_label_zh) + "</p>"
          : "") +
        (entry.why_notable_zh
          ? "<details class=\"why\"><summary>備註</summary><p>" + escapeHtml(entry.why_notable_zh) + "</p></details>"
          : "") +
        '<div class="card-actions">' +
          source +
          '<button type="button" class="btn action" data-copy="' + encodeURIComponent(copyOriginal) + '">' + originalLabel + "</button>" +
          (nonEnglish && entry.quote_en
            ? '<button type="button" class="btn action" data-copy="' + encodeURIComponent(copyEnTranslation) + '">複製英文譯文</button>'
            : "") +
          (entry.quote_zh
            ? '<button type="button" class="btn action" data-copy="' + encodeURIComponent(copyZh) + '">複製中文</button>'
            : "") +
          speechBtn +
        "</div>" +
        '<p class="sr-only">出處：' + escapeHtml(attr) + "</p>" +
      "</article>"
    );
  }

  global.CoreUI = {
    SPEAKERS,
    FEATURED_SPEECH_IDS,
    HOLD_SPEECH_IDS,
    SPEECH_ALIASES,
    resolvePaths,
    escapeHtml,
    normalizeSpeaker,
    speakerMeta,
    speakerLabel,
    yearOf,
    formatDate,
    formatEntryDate,
    attributionLine,
    copyPayload,
    flaggedSpeechIds,
    isWallQuote,
    isSpeechQuote,
    canonicalSpeechId,
    speechHoldNote,
    speechAliasNote,
    fetchJson,
    quoteAnchor,
    speechHref,
    getSpeechIdFromLocation,
    getQuoteHashId,
    copyText,
    bindCopyButtons,
    highlightQuoteFromHash,
    scheduleHighlight,
    quoteCardHtml
  };
})(window);
