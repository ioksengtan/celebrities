import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const schema = JSON.parse(fs.readFileSync(path.join(root, "products/shared/content-schema.json"), "utf8"));

function extractLiteral(source, declaration) {
  const marker = `const ${declaration} = `;
  const start = source.indexOf(marker);
  if (start < 0) throw new Error(`找不到 ${declaration}`);
  const literalStart = start + marker.length;
  const opening = source[literalStart];
  const closing = opening === "[" ? "]" : "}";
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = literalStart; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") { quote = char; continue; }
    if (char === opening) depth += 1;
    if (char === closing) depth -= 1;
    if (depth === 0) return source.slice(literalStart, i + 1);
  }
  throw new Error(`${declaration} 結構不完整`);
}

function readProduct(relativePath, dataPath, schedulePath) {
  const file = path.join(root, relativePath);
  const source = fs.readFileSync(file, "utf8");
  if (!source.includes(`loadCards("./${path.basename(dataPath)}")`)) {
    errors.push(`${relativePath}: 未載入指定的 JSON 單一資料來源`);
  }
  if (!source.includes(`"./${path.basename(schedulePath)}"`)) {
    errors.push(`${relativePath}: 未載入每日挑戰行程 ${path.basename(schedulePath)}`);
  }
  if (/dailySelection\(|ensureDailyPack\(/.test(source)) {
    errors.push(`${relativePath}: 每日挑戰不可再用日期種子抽卡`);
  }
  const sizeMatch = source.match(/const DAILY_SIZE = (\d+)/);
  return {
    file: relativePath,
    source,
    cards: JSON.parse(fs.readFileSync(path.join(root, dataPath), "utf8")),
    schedule: JSON.parse(fs.readFileSync(path.join(root, schedulePath), "utf8")),
    speakers: vm.runInNewContext(`(${extractLiteral(source, "SPEAKERS")})`),
    dailySize: sizeMatch ? Number(sizeMatch[1]) : null,
  };
}

function scheduleIssues(schedule, cards, size, label) {
  const issues = [];
  if (!schedule || typeof schedule !== "object" || Array.isArray(schedule)) {
    issues.push(`${label}: daily_schedule.json 必須是日期對 id 陣列的物件`);
    return issues;
  }
  const cardIds = new Set(cards.map(card => card.id));
  const dates = Object.keys(schedule).filter(key => !key.startsWith("_")).sort();
  if (dates.length < schema.dailySchedule.minDays) {
    issues.push(`${label}: 行程至少應排 ${schema.dailySchedule.minDays} 天（目前 ${dates.length} 天）`);
  }
  dates.forEach(date => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(`${date}T00:00:00Z`))) {
      issues.push(`${label}: 無效日期鍵 ${date}`);
      return;
    }
    const ids = schedule[date];
    if (!Array.isArray(ids)) {
      issues.push(`${label}: ${date} 應為 id 陣列`);
      return;
    }
    if (ids.length !== size) {
      issues.push(`${label}: ${date} 應有恰好 ${size} 張，實際 ${ids.length}`);
    }
    const seen = new Set();
    ids.forEach(id => {
      if (!Number.isInteger(id) || id <= 0) issues.push(`${label}: ${date} 無效 id ${id}`);
      else if (!cardIds.has(id)) issues.push(`${label}: ${date} 找不到卡片 id ${id}`);
      else if (seen.has(id)) issues.push(`${label}: ${date} 同一天重複 id ${id}`);
      seen.add(id);
    });
  });
  return issues;
}

function validateSchedule(product, size, label) {
  if (product.dailySize !== size) {
    errors.push(`${product.file}: DAILY_SIZE 應為 ${size}`);
  }
  scheduleIssues(product.schedule, product.cards, size, label).forEach(issue => errors.push(issue));
}

function requireFields(product, fields) {
  product.cards.forEach((card, index) => {
    fields.forEach(field => {
      if (card[field] === undefined || card[field] === null || card[field] === "") {
        errors.push(`${product.file}: 第 ${index + 1} 張卡缺少 ${field}`);
      }
    });
  });
}

function validateCommon(product, labelField) {
  const ids = new Set();
  const labels = new Set();
  product.cards.forEach((card, index) => {
    if (!Number.isInteger(card.id) || card.id <= 0) errors.push(`${product.file}: 無效 id ${card.id}`);
    if (ids.has(card.id)) errors.push(`${product.file}: id ${card.id} 重複`);
    ids.add(card.id);
    const label = String(card[labelField] || "").trim().toLocaleLowerCase();
    if (labels.has(label)) errors.push(`${product.file}: ${labelField}「${label}」重複`);
    labels.add(label);
    if (!product.speakers[card.speaker]) errors.push(`${product.file}: id ${card.id} 使用未知講者 ${card.speaker}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(card.date) || Number.isNaN(Date.parse(`${card.date}T00:00:00Z`))) {
      errors.push(`${product.file}: id ${card.id} 日期格式錯誤：${card.date}`);
    }
    if (index > 0 && card.id !== product.cards[index - 1].id + 1) {
      errors.push(`${product.file}: id ${product.cards[index - 1].id} 後不是連續編號`);
    }
  });
}

const executive = readProduct(
  "products/general-vocab/executive-english.html",
  "products/general-vocab/cards_data.json",
  "products/general-vocab/daily_schedule.json"
);
const keynote = readProduct(
  "products/vocabulary-cards/keynote-lexicon.html",
  "products/vocabulary-cards/cards_data.json",
  "products/vocabulary-cards/daily_schedule.json"
);
const screen = readProduct(
  "products/screen-english/screen-english.html",
  "products/screen-english/cards_data.json",
  "products/screen-english/daily_schedule.json"
);

requireFields(executive, [...schema.common.required, ...schema.executiveEnglish.required]);
validateCommon(executive, "word");
const rarityByCefr = schema.executiveEnglish.cefrRarity;
const eeOptionalStringFields = schema.executiveEnglish.optionalStringFields || [];
executive.cards.forEach(card => {
  if (!rarityByCefr[card.cefr]) errors.push(`${executive.file}: id ${card.id} CEFR 無效：${card.cefr}`);
  else if (card.rarity !== rarityByCefr[card.cefr]) errors.push(`${executive.file}: id ${card.id} rarity 與 CEFR 不一致`);
  // kk / kk_source：必須是字串，空字串代表尚未填寫；非空的 kk 不得只有空白，
  // 且一旦寫入 kk 就必須附上 kk_source（音標來源），避免無來源的音標。
  eeOptionalStringFields.forEach(field => {
    if (!Object.prototype.hasOwnProperty.call(card, field) || typeof card[field] !== "string") {
      errors.push(`${executive.file}: id ${card.id} ${field} 必須是字串（可為空字串）`);
    }
  });
  if (typeof card.kk === "string" && card.kk !== "" && card.kk.trim() === "") {
    errors.push(`${executive.file}: id ${card.id} kk 不可只有空白`);
  }
  if (typeof card.kk === "string" && card.kk.trim() !== "" &&
      (typeof card.kk_source !== "string" || card.kk_source.trim() === "")) {
    errors.push(`${executive.file}: id ${card.id} 有 kk 就必須有 kk_source`);
  }
});

requireFields(keynote, [...schema.common.required, ...schema.keynoteLexicon.required]);
validateCommon(keynote, "term");
keynote.cards.forEach(card => {
  if (!schema.keynoteLexicon.categories.includes(card.cat)) errors.push(`${keynote.file}: id ${card.id} 類別無效：${card.cat}`);
  if (!schema.keynoteLexicon.rarities.includes(card.rarity)) errors.push(`${keynote.file}: id ${card.id} 稀有度無效：${card.rarity}`);
});

function tvEpisodeQuoteIssues(cards, max) {
  const issues = [];
  const totals = new Map();
  cards.forEach(card => {
    if (!card || card.source_type !== "tv_drama") return;
    const quote = typeof card.quote === "string" ? card.quote.trim() : "";
    if (!quote) return;
    const sentences = quote.split(/[.!?]+/).filter(part => part.trim()).length;
    const key = [card.show, card.season, card.episode].join("|");
    const bucket = totals.get(key) || { count: 0, ids: [] };
    bucket.count += sentences;
    bucket.ids.push(card.id);
    totals.set(key, bucket);
  });
  totals.forEach((bucket, key) => {
    if (bucket.count > max) {
      issues.push(`同一集原句超過 ${max} 句（${key}，卡片 ${bucket.ids.join("、")}，共 ${bucket.count} 句）`);
    }
  });
  return issues;
}

function validateScreenCard(card, rules, file) {
  const issues = [];
  const where = `${file}: id ${card.id}`;
  if (!Object.prototype.hasOwnProperty.call(card, "quote") || typeof card.quote !== "string") {
    issues.push(`${where} quote 必須是字串，沒有原句時留空字串`);
  } else if (card.quote.includes("\n")) {
    issues.push(`${where} quote 只能有一行`);
  }
  if (typeof card.line_verified !== "boolean") {
    issues.push(`${where} line_verified 必須是布林值；未對照官方字幕時為 false`);
  } else if (card.line_verified === true) {
    if (typeof card.subtitle_source !== "string" || !/^https:\/\//.test(card.subtitle_source)) {
      issues.push(`${where} line_verified 為 true 時必須附上官方字幕連結 subtitle_source`);
    }
  }
  if (typeof card.quote === "string" && card.quote.trim() && card.quote.trim() === String(card.example || "").trim()) {
    issues.push(`${where} example 不可與原句 quote 相同，例句須為自編`);
  }
  const exampleText = String(card.example || "");
  rules.exampleBannedFragments.forEach(fragment => {
    if (exampleText.toLowerCase().includes(fragment.toLowerCase())) {
      issues.push(`${where} 自編例句不可沿用原句片段：${fragment}`);
    }
  });
  if (/\b(bullets?|shooting|murder(?:ed)?|killed|corpses?|death|dead)\b|charred remains|burn(?:ed|t) bod(?:y|ies)/i.test(exampleText)) {
    issues.push(`${where} 自編例句不可寫死亡、槍擊或燒焦遺體`);
  }
  const serialized = JSON.stringify(card);
  rules.bannedSourceFragments.forEach(fragment => {
    if (serialized.includes(fragment)) issues.push(`${where} 不可再指向非官方剪輯：${fragment}`);
  });
  if (serialized.includes("obliterate those concerns")) {
    issues.push(`${where} 同一場獨白的第三句不應再收錄`);
  }
  const expectedCopyright = rules.copyrightByShow[card.show];
  if (expectedCopyright && card.copyright !== expectedCopyright) {
    issues.push(`${where} 版權聲明與規定文字不符`);
  }
  if (card.source_type === "tv_drama") {
    if (card.source_url) issues.push(`${where} 影集卡不可附影片連結`);
    rules.episodeFields.forEach(field => {
      const value = card[field];
      if (value === undefined || value === null || value === "") {
        issues.push(`${where} 缺少 ${field}（未能核對請填 ${rules.unverifiedValue}）`);
      }
    });
    const pendingCount = rules.episodeFields.filter(field => card[field] === rules.unverifiedValue).length;
    if (pendingCount !== 0 && pendingCount !== rules.episodeFields.length) {
      issues.push(`${where} 季、集數與集名必須一起核對，否則全部填 ${rules.unverifiedValue}`);
    }
    if (pendingCount === 0 && rules.episodeFields.every(field => card[field] !== undefined && card[field] !== "")) {
      if (!Number.isInteger(card.season) || card.season <= 0) issues.push(`${where} season 必須是正整數`);
      if (!Number.isInteger(card.episode) || card.episode <= 0) issues.push(`${where} episode 必須是正整數`);
      if (typeof card.episode_title !== "string" || !card.episode_title.trim()) issues.push(`${where} episode_title 必須是非空字串`);
      const sources = card.episode_sources;
      const sourcesOk = Array.isArray(sources)
        && sources.length > 0
        && sources.every(url => typeof url === "string" && /^https:\/\//.test(url));
      if (!sourcesOk) issues.push(`${where} 已核對的季集必須附上 https 的 episode_sources`);
      else if (!sources.some(url => url.includes("wikipedia.org"))) {
        issues.push(`${where} 已核對的季集必須包含維基百科來源`);
      }
    }
  }
  if (rules.videoLinkSourceTypes.includes(card.source_type)) {
    if (typeof card.source_url !== "string" || !/^https:\/\//.test(card.source_url)) {
      issues.push(`${where} 此來源類型必須保留 https 連結`);
    }
  }
  if ((rules.quotesAlwaysEmpty || []).includes(card.word) && String(card.quote || "").trim() !== "") {
    issues.push(`${where} ${card.word} 即使已核對官方字幕也不可收錄原句`);
  }
  if (serialized.includes("Founders Fund")) {
    issues.push(`${where} 不可寫入尚未核實的 Founders Fund 歸屬`);
  }
  return issues;
}

function extractFunction(source, name) {
  const marker = `function ${name}(`;
  const start = source.indexOf(marker);
  if (start < 0) throw new Error(`找不到函式 ${name}`);
  const bodyStart = source.indexOf("{", start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = bodyStart; i < source.length; i += 1) {
    const char = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") { quote = char; continue; }
    if (char === "{") depth += 1;
    if (char === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error(`${name} 結構不完整`);
}

requireFields(screen, [...schema.common.required, ...schema.screenEnglish.required]);
validateCommon(screen, "word");
const rarityByCefrScreen = schema.screenEnglish.cefrRarity;
const screenRules = schema.screenEnglish;
screen.cards.forEach(card => {
  if (!rarityByCefrScreen[card.cefr]) errors.push(`${screen.file}: id ${card.id} CEFR 無效：${card.cefr}`);
  else if (card.rarity !== rarityByCefrScreen[card.cefr]) errors.push(`${screen.file}: id ${card.id} rarity 與 CEFR 不一致`);
  if (!screenRules.sourceTypes.includes(card.source_type)) errors.push(`${screen.file}: id ${card.id} source_type 無效：${card.source_type}`);
  validateScreenCard(card, screenRules, screen.file).forEach(issue => errors.push(issue));
});
tvEpisodeQuoteIssues(screen.cards, screenRules.maxQuotesPerTvEpisode).forEach(issue => {
  errors.push(`${screen.file}: ${issue}`);
});
const overQuotedEpisode = tvEpisodeQuoteIssues([
  { id: 1, source_type: "tv_drama", show: "Test", season: 1, episode: 1, quote: "Alpha line." },
  { id: 2, source_type: "tv_drama", show: "Test", season: 1, episode: 1, quote: "Beta line." },
  { id: 3, source_type: "tv_drama", show: "Test", season: 1, episode: 1, quote: "Gamma line." },
], screenRules.maxQuotesPerTvEpisode);
if (overQuotedEpisode.length !== 1) errors.push("同一集超過兩句原句時應回報錯誤");
const quotedWithinLimit = tvEpisodeQuoteIssues([
  { id: 1, source_type: "tv_drama", show: "Test", season: 1, episode: 1, quote: "Alpha line." },
  { id: 2, source_type: "tv_drama", show: "Test", season: 1, episode: 1, quote: "Beta line." },
  { id: 3, source_type: "tv_drama", show: "Test", season: 1, episode: 1, quote: "" },
], screenRules.maxQuotesPerTvEpisode);
if (quotedWithinLimit.length) errors.push("同一集兩句原句應可通過");
const gameQuotes = tvEpisodeQuoteIssues([
  { id: 4, source_type: "game", show: "Game", quote: "One." },
  { id: 5, source_type: "game", show: "Game", quote: "Two." },
  { id: 6, source_type: "game", show: "Game", quote: "Three." },
], screenRules.maxQuotesPerTvEpisode);
if (gameQuotes.length) errors.push("遊戲來源不適用影集的兩句上限");

const keptAfterVerification = validateScreenCard({
  id: 99,
  word: "charred",
  quote: "The edge of the toast was charred.",
  line_verified: true,
  example: "The marshmallow stayed over the fire too long and came back charred.",
  show: "MAFIA the GAME",
  copyright: screenRules.copyrightByShow["MAFIA the GAME"],
  source_type: "game",
  source_url: "https://www.youtube.com/watch?v=EDCwQe7P8T0",
  subtitle_source: "https://example.com/official-subtitles",
}, screenRules, "原句清空檢查");
if (!keptAfterVerification.some(issue => issue.includes("即使已核對官方字幕也不可收錄原句"))) {
  errors.push("charred 即使核對通過也不可留下原句");
}
const emptiedQuote = validateScreenCard({
  id: 98,
  word: "riddled with",
  quote: "",
  line_verified: true,
  example: "The rehearsal notes were riddled with timing errors, so the band ran the song again.",
  show: "MAFIA the GAME",
  copyright: screenRules.copyrightByShow["MAFIA the GAME"],
  source_type: "game",
  source_url: "https://www.youtube.com/watch?v=EDCwQe7P8T0",
  subtitle_source: "https://example.com/official-subtitles",
}, screenRules, "原句清空檢查");
if (emptiedQuote.some(issue => issue.includes("即使已核對官方字幕也不可收錄原句"))) {
  errors.push("riddled with 原句留空時應可通過");
}

let shownOriginalLine = null;
try {
  shownOriginalLine = vm.runInNewContext(`(${extractFunction(screen.source, "shownOriginalLine")})`);
} catch (error) {
  errors.push(`追劇英語頁面必須提供 shownOriginalLine：${error.message}`);
}
if (typeof shownOriginalLine === "function") {
  const hiddenLine = "It was predicted that by the middle of the next century there would be nine feet of manure covering the streets.";
  if (shownOriginalLine({ line_verified: false, quote: hiddenLine }) !== "") {
    errors.push("未核對官方字幕時，頁面不可顯示原句");
  }
  if (shownOriginalLine({ line_verified: true, quote: "  It's unanimous.  " }) !== "It's unanimous.") {
    errors.push("已核對官方字幕時，頁面應顯示去掉空白的原句");
  }
  if (shownOriginalLine({ line_verified: true, quote: "" }) !== "") {
    errors.push("原句為空時不應顯示引用");
  }
  if (shownOriginalLine({ line_verified: true, quote: "still empty for charred" }) !== "still empty for charred") {
    errors.push("已核對且原句非空時，顯示函式應回傳該句");
  }
  screen.cards.forEach(card => {
    if (card.line_verified !== true && shownOriginalLine(card) !== "") {
      errors.push(`${screen.file}: id ${card.id} 未核對官方字幕卻會顯示原句`);
    }
  });
  const quoteDecision = screen.source.indexOf("const quote = shownOriginalLine(c);");
  const quoteMarkup = quoteDecision < 0 ? "" : screen.source.slice(quoteDecision, quoteDecision + 500);
  if (!quoteMarkup.includes("blockquote class=\"quote\"") || quoteMarkup.indexOf("?") > quoteMarkup.indexOf("blockquote class=\"quote\"")) {
    errors.push("原句引用必須在 shownOriginalLine 有內容時才輸出");
  }
  if (!screen.source.includes("${c.word}") || !screen.source.includes("${escapeHtml(c.example)}") || !screen.source.includes("${escapeHtml(c.copyright")) {
    errors.push("未顯示原句時，頁面仍須顯示單字、自編例句與版權聲明");
  }
  if (!screen.source.includes('game: "遊戲節目"') || !screen.source.includes('? "遊戲節目"')) {
    errors.push("遊戲來源的分類必須顯示為遊戲節目");
  }
}
const screenReadme = fs.readFileSync(path.join(root, "products/screen-english/README.md"), "utf8");
if (screenReadme.includes("Founders Fund") || screen.source.includes("Founders Fund")) {
  errors.push("追劇英語說明與頁面不可再寫未核實的 Founders Fund 歸屬");
}

const sandbox = { window: {}, btoa: value => Buffer.from(value).toString("base64"), atob: value => Buffer.from(value, "base64").toString() };
vm.runInNewContext(fs.readFileSync(path.join(root, "products/shared/learning-core.js"), "utf8"), sandbox);
const core = sandbox.window.LearningCore;
let review = core.review(null, true, "2026-09-18");
if (review.due !== "2026-09-19") errors.push("間隔複習：第一次答對應排在 1 天後");
review = core.review(review, true, "2026-09-19");
if (review.due !== "2026-09-22") errors.push("間隔複習：第二次答對應排在 3 天後");
review = core.review(review, true, "2026-09-22");
if (review.due !== "2026-09-29" || !review.mastered) errors.push("間隔複習：第三次答對應排在 7 天後並標成熟練");
review = core.review(review, false, "2026-09-29");
if (review.due !== "2026-09-30" || review.mastered) errors.push("間隔複習：答錯應在隔天重排並取消熟練");
validateSchedule(executive, schema.dailySchedule.executiveEnglish.size, executive.file);
validateSchedule(keynote, schema.dailySchedule.keynoteLexicon.size, keynote.file);
validateSchedule(screen, schema.dailySchedule.screenEnglish.size, screen.file);
const countIssues = scheduleIssues({ "2026-09-18": [1, 2] }, [{ id: 1 }, { id: 2 }, { id: 3 }], 3, "行程檢查");
if (!countIssues.some(issue => issue.includes("恰好 3 張"))) {
  errors.push("行程驗證：張數不符時應回報錯誤");
}

if (!core.isViewableDailyDate("2026-09-17", "2026-09-18")) errors.push("每日挑戰：過去日期格式應可通過日期檢查");
if (!core.isViewableDailyDate("2026-09-18", "2026-09-18")) errors.push("每日挑戰：今天應可通過日期檢查");
if (core.isViewableDailyDate("2026-09-19", "2026-09-18")) errors.push("每日挑戰：未來日期不應可查看");
if (core.canOpenDailyDate("2026-09-19", "2026-09-18", { scheduled: true })) {
  errors.push("每日挑戰：已排程的未來日期不應可提前開啟");
}
if (!core.canOpenDailyDate("2026-09-18", "2026-09-18", { scheduled: true })) {
  errors.push("每日挑戰：今天已排程應可開啟");
}
if (!core.canOpenDailyDate("2026-09-17", "2026-09-18", { scheduled: true })) {
  errors.push("每日挑戰：過去已排程日期應可回看");
}
if (core.canOpenDailyDate("2026-09-16", "2026-09-18", {})) {
  errors.push("每日挑戰：未排程且無進度的過去日期不應開啟");
}
if (!core.canOpenDailyDate("2026-09-16", "2026-09-18", { hasProgress: true })) {
  errors.push("每日挑戰：過去已完成日期應可回看");
}

const packCards = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }];
const resolved = core.scheduledCards(packCards, [3, 99, 1, 3]);
if (resolved.map(card => card.id).join() !== "3,1") {
  errors.push("每日牌組：應依行程 id 還原，缺卡略過且不重抽");
}
const grown = packCards.concat({ id: 99 });
if (core.scheduledCards(grown, [3, 1]).map(card => card.id).join() !== "3,1") {
  errors.push("每日牌組：卡池變大不應改已排程的 id");
}
if (core.dailySelection) errors.push("每日牌組：不應再匯出日期種子抽卡 dailySelection");

const encoded = core.encodeProgress({ "2026-09-18": true }, { "2026-09-18": [1, 2] }, new Date(2026, 8, 18), {
  archived: [4, 2],
});
const decoded = core.decodeProgress(encoded);
if (decoded.v !== 2) errors.push("同步代碼：含封存時版本應為 2");
if (decoded.p) errors.push("同步代碼：牌組來自 shipped JSON，不應再帶 p");
if (!Array.isArray(decoded.a) || decoded.a.join() !== "2,4") errors.push("同步代碼：Keynote 封存清單應排序後寫入 a");
schema.progressSync.fields.forEach(field => {
  if (decoded[field] === undefined) errors.push("同步代碼：缺少欄位 " + field);
});
const legacy = core.decodeProgress(Buffer.from(JSON.stringify({ v: 1, d: ["2026-09-01"], o: [1] })).toString("base64"));
if (!legacy.d.includes("2026-09-01")) errors.push("同步代碼：舊版 v1 仍應可匯入");
const legacyV2 = core.decodeProgress(Buffer.from(JSON.stringify({ v: 2, d: ["2026-09-01"], o: [1], a: [3] })).toString("base64"));
if (!legacyV2.a || legacyV2.a[0] !== 3) errors.push("同步代碼：舊版 v2 仍應可匯入");

const quoteSourceTypes = schema.quotesIndex.sourceTypes;
function quoteSourceTypeIssues(entry) {
  const issues = [];
  if (entry && Object.prototype.hasOwnProperty.call(entry, "source_type")) {
    if (!quoteSourceTypes.includes(entry.source_type)) {
      issues.push(`source_type 無效：${entry.source_type}`);
    }
  }
  return issues;
}
if (quoteSourceTypeIssues({ source_type: "host_page_note" }).length) {
  errors.push("語錄 source_type：host_page_note（主持人節目頁筆記）應為合法值");
}
if (!quoteSourceTypeIssues({ source_type: "not_a_real_source_type" }).length) {
  errors.push("語錄 source_type：未知值應回報錯誤");
}
if (quoteSourceTypeIssues({}).length) {
  errors.push("語錄 source_type：未提供時不應回報錯誤");
}

const quotesIndexPath = "references/quotes_index.json";
const quotesIndex = JSON.parse(fs.readFileSync(path.join(root, quotesIndexPath), "utf8"));
if (!Array.isArray(quotesIndex)) {
  errors.push(`${quotesIndexPath}: 必須是語錄陣列`);
} else {
  quotesIndex.forEach((entry, index) => {
    const id = entry && entry.quote_id ? entry.quote_id : `第 ${index + 1} 筆`;
    quoteSourceTypeIssues(entry).forEach(issue => errors.push(`${quotesIndexPath}: ${id} ${issue}`));
    const lang = entry ? entry.quote_lang : undefined;
    const langPresent = lang !== undefined && lang !== null;
    if (langPresent && lang !== "en") {
      if (typeof entry.quote_en !== "string" || entry.quote_en.trim() === "") {
        errors.push(`${quotesIndexPath}: ${id} 的 quote_lang 為 ${lang}，quote_en 必須是非空字串`);
      }
      if (typeof entry.quote_zh !== "string" || entry.quote_zh.trim() === "") {
        errors.push(`${quotesIndexPath}: ${id} 的 quote_lang 為 ${lang}，quote_zh 必須是非空字串`);
      }
    } else if (entry && Object.prototype.hasOwnProperty.call(entry, "quote_en")) {
      errors.push(`${quotesIndexPath}: ${id} 的 quote_lang 缺席或為 en，不可出現 quote_en`);
    }
  });
}

// ---- 每日一字（Word of the Day）----
const wotdSchema = schema.wordOfTheDay;
const wotdLabel = "products/word-of-the-day";
const wotdEntries = JSON.parse(fs.readFileSync(path.join(root, wotdSchema.dataFile), "utf8"));
const wotdSchedule = JSON.parse(fs.readFileSync(path.join(root, wotdSchema.scheduleFile), "utf8"));
const wotdPage = fs.readFileSync(path.join(root, wotdSchema.pageFile), "utf8");
const speechesDb = JSON.parse(fs.readFileSync(path.join(root, "references/speeches_database.json"), "utf8"));
const speechIds = new Set((speechesDb.speeches || []).map(speech => speech.id));
const speechPoints = (schema.speechesDatabase && schema.speechesDatabase.optional && schema.speechesDatabase.optional.summary_points) || { minItems: 3, maxItems: 4 };
// 講者圖像（選填）：有 portrait 就只檢查 file 是 repository 內存在的圖檔路徑。
const portraitRule = (schema.speechesDatabase && schema.speechesDatabase.optionalSpeakerFields && schema.speechesDatabase.optionalSpeakerFields.portrait) || {};
Object.keys(speechesDb.speakers || {}).forEach(key => {
  const speaker = speechesDb.speakers[key];
  if (!speaker || !Object.prototype.hasOwnProperty.call(speaker, "portrait")) return;
  const label = `references/speeches_database.json: 講者 ${key} 的 portrait`;
  const portrait = speaker.portrait;
  if (!portrait || typeof portrait !== "object" || Array.isArray(portrait)) {
    errors.push(`${label} 必須是物件，且有 file`);
    return;
  }
  if (typeof portrait.file !== "string" || portrait.file.trim() === "") {
    errors.push(`${label} 的 file 必須是非空字串`);
    return;
  }
  const rel = path.posix.normalize(portrait.file.trim());
  if (rel.startsWith("..") || path.posix.isAbsolute(rel)) {
    errors.push(`${label} 的 file 必須是 repository 內的相對路徑：${portrait.file}`);
    return;
  }
  const exts = portraitRule.fileExtensions || [".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif"];
  if (!exts.includes(path.posix.extname(rel).toLowerCase())) {
    errors.push(`${label} 的 file 副檔名必須是 ${exts.join("、")}：${portrait.file}`);
  }
  if (!fs.existsSync(path.join(root, rel)) || !fs.statSync(path.join(root, rel)).isFile()) {
    errors.push(`${label} 的 file 找不到檔案：${portrait.file}`);
  }
  if (Object.prototype.hasOwnProperty.call(portrait, "credit") && typeof portrait.credit !== "string") {
    errors.push(`${label} 的 credit 若有就必須是字串`);
  }
});
(speechesDb.speeches || []).forEach(speech => {
  if (!Object.prototype.hasOwnProperty.call(speech, "summary_points")) return;
  const points = speech.summary_points;
  const label = `references/speeches_database.json: ${speech.id} 的 summary_points`;
  if (!Array.isArray(points)) {
    errors.push(`${label} 必須是陣列`);
    return;
  }
  if (points.length < speechPoints.minItems || points.length > speechPoints.maxItems) {
    errors.push(`${label} 必須有 ${speechPoints.minItems} 到 ${speechPoints.maxItems} 條，實際 ${points.length} 條`);
  }
  points.forEach((point, index) => {
    if (typeof point !== "string" || point.trim() === "") {
      errors.push(`${label} 第 ${index + 1} 條必須是非空字串`);
    }
  });
});
const quotesById = new Map((Array.isArray(quotesIndex) ? quotesIndex : []).map(quote => [quote.quote_id, quote]));
const executiveById = new Map(executive.cards.map(card => [card.id, card]));
const nonEmpty = value => typeof value === "string" && value.trim() !== "";
const normalizeSpaces = value => String(value).replace(/\s+/g, " ").trim();

function wotdEntryIssues(entry, label) {
  const issues = [];
  const add = message => issues.push(`${label}: ${message}`);
  wotdSchema.required.forEach(field => {
    if (entry[field] === undefined || entry[field] === null || entry[field] === "") add(`缺少 ${field}`);
  });
  ["card_word", "word", "pos", "zh"].forEach(field => { if (!nonEmpty(entry[field])) add(`${field} 必須是非空字串`); });
  if (!wotdSchema.cefr.includes(entry.cefr)) add(`CEFR 必須是 ${wotdSchema.cefr.join("、")}，實際 ${entry.cefr}`);
  const card = executiveById.get(entry.executive_english_id);
  if (!card) add(`找不到名人詞彙卡 id ${entry.executive_english_id}`);
  else {
    if (card.word !== entry.card_word) add(`card_word「${entry.card_word}」與名人詞彙卡「${card.word}」不一致`);
    if (card.cefr !== entry.cefr) add(`CEFR ${entry.cefr} 與名人詞彙卡 ${card.cefr} 不一致`);
    const pron = entry.pronunciation || {};
    if ((pron.kk || "") !== (card.kk || "")) add("KK 音標必須與名人詞彙卡一致（卡上為空就留空）");
    if ((pron.kk_source || "") !== (card.kk_source || "")) add("kk_source 必須與名人詞彙卡一致");
  }
  const pron = entry.pronunciation || {};
  wotdSchema.pronunciationRequired.forEach(field => {
    if (!pron[field] || (Array.isArray(pron[field]) && !pron[field].length)) add(`pronunciation 缺少 ${field}`);
  });
  const min = wotdSchema.minimums;
  Object.keys(min).forEach(field => {
    if (!Array.isArray(entry[field]) || entry[field].length < min[field]) add(`${field} 至少需要 ${min[field]} 筆`);
  });
  (entry.senses || []).forEach((sense, i) => { if (!nonEmpty(sense.pos) || !nonEmpty(sense.zh) || !nonEmpty(sense.en)) add(`第 ${i + 1} 個義項缺 pos／zh／en`); });
  const etymology = entry.etymology || {};
  if (!nonEmpty(etymology.text_zh) || !Array.isArray(etymology.sources) || !etymology.sources.length || !nonEmpty(etymology.checked_on)) add("字源需有說明、來源與查證日期");
  [...(pron.sources || []), ...(etymology.sources || [])].forEach(source => {
    if (!nonEmpty(source.label) || !/^https:\/\//.test(source.url || "")) add("來源需有 label 與 https 網址");
  });
  (entry.collocations || []).forEach((item, i) => { if (!nonEmpty(item.phrase) || !nonEmpty(item.zh)) add(`第 ${i + 1} 個搭配缺 phrase／zh`); });
  (entry.word_family || []).forEach((item, i) => { if (!nonEmpty(item.form) || !nonEmpty(item.pos) || !nonEmpty(item.zh)) add(`第 ${i + 1} 個字族詞形缺 form／pos／zh`); });
  [...(entry.synonyms || []), ...(entry.antonyms || [])].forEach((item, i) => { if (!nonEmpty(item.word) || !nonEmpty(item.zh) || !nonEmpty(item.diff_zh)) add(`第 ${i + 1} 個同義／反義字缺 word／zh／diff_zh`); });
  (entry.pitfalls || []).forEach((item, i) => { if (!nonEmpty(item.title_zh) || !nonEmpty(item.text_zh)) add(`第 ${i + 1} 個誤用說明缺 title_zh／text_zh`); });
  // 名人原句：必須與語錄牆已查證的句子逐字相同。
  const quoteTexts = [];
  (entry.celebrity_quotes || []).forEach(item => {
    const source = quotesById.get(item.quote_id);
    if (!source) { add(`名人原句 ${item.quote_id} 不在 references/quotes_index.json`); return; }
    if (source.status !== "verified") add(`名人原句 ${item.quote_id} 的 status 不是 verified`);
    ["quote", "quote_zh", "speech_id", "speaker", "event", "date", "source_url"].forEach(field => {
      if (item[field] !== source[field]) add(`名人原句 ${item.quote_id} 的 ${field} 與語錄牆不一致`);
    });
    if ((item.timestamp || null) !== (source.timestamp || null)) add(`名人原句 ${item.quote_id} 的時間點與語錄牆不一致`);
    if ((item.timestamp_precision || null) !== (source.timestamp_precision || null)) add(`名人原句 ${item.quote_id} 的時間點精度與語錄牆不一致`);
    if ((item.source_type || null) !== (source.source_type || null)) add(`名人原句 ${item.quote_id} 的 source_type 與語錄牆不一致`);
    if (!speechIds.has(item.speech_id)) add(`名人原句 ${item.quote_id} 的場次 ${item.speech_id} 不在演講庫`);
    if (!nonEmpty(item.speaker_name) || !nonEmpty(item.speaker_zh)) add(`名人原句 ${item.quote_id} 缺講者姓名`);
    quoteTexts.push(normalizeSpaces(source.quote).toLowerCase());
  });
  // 生活例句：8 至 10 句，每句附中文，且不得混入名人原句。
  const { min: exMin, max: exMax } = wotdSchema.examples;
  if (!Array.isArray(entry.examples) || entry.examples.length < exMin || entry.examples.length > exMax) {
    add(`生活例句必須 ${exMin} 至 ${exMax} 句（實際 ${Array.isArray(entry.examples) ? entry.examples.length : 0}）`);
  }
  const seenExamples = new Set();
  (entry.examples || []).forEach((item, i) => {
    if (!nonEmpty(item.en) || !nonEmpty(item.zh) || !nonEmpty(item.focus_zh)) { add(`第 ${i + 1} 句例句缺 en／zh／focus_zh`); return; }
    if (!/[\u4e00-\u9fff]/.test(item.zh)) add(`第 ${i + 1} 句例句的中文翻譯沒有中文字`);
    const key = normalizeSpaces(item.en).toLowerCase();
    if (seenExamples.has(key)) add(`第 ${i + 1} 句例句重複`);
    seenExamples.add(key);
    quoteTexts.forEach(text => { if (key.includes(text) || text.includes(key)) add(`第 ${i + 1} 句例句與名人原句重疊，生活例句不可含名人原句`); });
  });
  const quiz = entry.quiz || {};
  if (!nonEmpty(quiz.question) || !nonEmpty(quiz.explanation_zh)) add("小測驗缺題目或解說");
  if (!Array.isArray(quiz.options) || quiz.options.length !== wotdSchema.quizOptions || !quiz.options.every(nonEmpty)) add(`小測驗必須有 ${wotdSchema.quizOptions} 個非空選項`);
  if (!Number.isInteger(quiz.answer_index) || quiz.answer_index < 0 || quiz.answer_index >= (quiz.options || []).length) add("小測驗 answer_index 無效");
  return issues;
}

if (!Array.isArray(wotdEntries)) {
  errors.push(`${wotdLabel}: entries.json 必須是陣列`);
} else {
  const entryIds = new Set();
  const entryWords = new Set();
  const entryCardIds = new Set();
  wotdEntries.forEach((entry, index) => {
    const label = `${wotdLabel}/entries.json 第 ${index + 1} 筆（${entry && entry.word}）`;
    wotdEntryIssues(entry, label).forEach(issue => errors.push(issue));
    if (!Number.isInteger(entry.id) || entry.id <= 0) errors.push(`${label}: 無效 id`);
    if (entryIds.has(entry.id)) errors.push(`${label}: id 重複`);
    entryIds.add(entry.id);
    if (index > 0 && entry.id !== wotdEntries[index - 1].id + 1) errors.push(`${label}: id 不是連續編號`);
    const wordKey = String(entry.word || "").toLocaleLowerCase();
    if (entryWords.has(wordKey)) errors.push(`${label}: 單字重複`);
    entryWords.add(wordKey);
    if (entryCardIds.has(entry.executive_english_id)) errors.push(`${label}: 名人詞彙卡 id 重複使用`);
    entryCardIds.add(entry.executive_english_id);
  });
  // 每日行程：每天恰好 1 個條目，且 14 個字不重複排在不同日子。
  scheduleIssues(wotdSchedule, wotdEntries, schema.dailySchedule.wordOfTheDay.size, `${wotdLabel}/daily_schedule.json`).forEach(issue => errors.push(issue));
  const scheduledOnce = new Map();
  Object.keys(wotdSchedule).filter(key => !key.startsWith("_")).forEach(date => {
    (wotdSchedule[date] || []).forEach(id => {
      if (scheduledOnce.has(id)) errors.push(`${wotdLabel}/daily_schedule.json: 條目 ${id} 同時排在 ${scheduledOnce.get(id)} 與 ${date}`);
      scheduledOnce.set(id, date);
    });
  });
  const wotdDates = Object.keys(wotdSchedule).filter(key => !key.startsWith("_")).sort();
  wotdDates.forEach((date, i) => {
    if (i > 0) {
      const gap = (Date.parse(`${date}T00:00:00Z`) - Date.parse(`${wotdDates[i - 1]}T00:00:00Z`)) / 86400000;
      if (gap !== 1) errors.push(`${wotdLabel}/daily_schedule.json: ${wotdDates[i - 1]} 與 ${date} 之間有空檔（每日一字應天天都有）`);
    }
  });
}
if (!wotdPage.includes('fetch("./entries.json")') || !wotdPage.includes('fetch("./daily_schedule.json")')) {
  errors.push(`${wotdSchema.pageFile}: 未載入 entries.json 與 daily_schedule.json`);
}
if (!wotdPage.includes("isViewableDailyDate")) errors.push(`${wotdSchema.pageFile}: 必須用 LearningCore.isViewableDailyDate 擋掉未到日期`);
if (/dailySelection\(|ensureDailyPack\(|Math\.random/.test(wotdPage)) errors.push(`${wotdSchema.pageFile}: 每日一字不可用隨機或日期種子抽字`);
// 自我測試：驗證規則本身真的會擋錯誤資料。
if (Array.isArray(wotdEntries) && wotdEntries.length) {
  const broken = JSON.parse(JSON.stringify(wotdEntries[0]));
  broken.examples = broken.examples.slice(0, 5);
  broken.celebrity_quotes[0].quote = broken.celebrity_quotes[0].quote + "（改過）";
  broken.examples[0].en = wotdEntries[0].celebrity_quotes[0].quote;
  const brokenIssues = wotdEntryIssues(broken, "自我測試").join("\n");
  if (!brokenIssues.includes("生活例句必須")) errors.push("每日一字驗證：例句少於 8 句時應回報錯誤");
  if (!brokenIssues.includes("與語錄牆不一致")) errors.push("每日一字驗證：名人原句與語錄牆不一致時應回報錯誤");
  if (!brokenIssues.includes("與名人原句重疊")) errors.push("每日一字驗證：例句含名人原句時應回報錯誤");
}

if (errors.length) {
  console.error(`內容驗證失敗（${errors.length} 項）：`);
  errors.forEach(error => console.error(`- ${error}`));
  process.exit(1);
}
console.log(`內容驗證通過：Executive English ${executive.cards.length} 張；Keynote Lexicon ${keynote.cards.length} 張；Screen English ${screen.cards.length} 張；每日一字 ${wotdEntries.length} 個字；間隔複習規則正常。`);
