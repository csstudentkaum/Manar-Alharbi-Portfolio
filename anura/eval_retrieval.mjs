#!/usr/bin/env node
/**
 * Offline retrieval evaluation: keyword-only vs hybrid (keyword + semantic).
 * Does not modify production UI. Run after embeddings deploy:
 *   node anura/eval_retrieval.mjs
 */

import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const knowledge = JSON.parse(readFileSync(join(ROOT, "knowledge.json"), "utf8"));
const chunks = knowledge.chunks || [];
const byId = new Map(chunks.map((c) => [c.id, c]));

const WORKER =
  process.env.ANURA_API_URL ||
  (existsSync(join(ROOT, "config.js"))
    ? (readFileSync(join(ROOT, "config.js"), "utf8").match(/ANURA_API_URL\s*=\s*["']([^"']+)["']/) || [])[1]
    : null) ||
  "https://anura-portfolio.manar-anura.workers.dev";

const CASES = [
  {
    name: "direct_factual_en",
    query: "What is KHOTAA?",
    lang: "en",
    expectTopics: ["khotaa"],
  },
  {
    name: "paraphrase_en",
    query: "Describe Manar’s graduation project about diabetic foot monitoring",
    lang: "en",
    expectTopics: ["khotaa"],
  },
  {
    name: "arabic_direct",
    query: "ما هو مشروع خطى؟",
    lang: "ar",
    expectTopics: ["khotaa"],
  },
  {
    name: "arabic_to_english_docs",
    query: "ما نموذج الذكاء الاصطناعي المستخدم في تصنيف آفات الجلد؟",
    lang: "ar",
    expectTopics: ["skin", "ai-models"],
  },
  {
    name: "english_skills",
    query: "What frontend technologies does she use?",
    lang: "en",
    expectTopics: ["frontend", "skills"],
  },
  {
    name: "technical_khotaa",
    query: "Which model and metrics were used for plantar thermogram classification in KHOTAA?",
    lang: "en",
    expectTopics: ["khotaa"],
  },
  {
    name: "followup_style",
    query: "How did the EfficientNet approach perform?",
    lang: "en",
    expectTopics: ["khotaa", "ai-models", "skin"],
  },
  {
    name: "education_en",
    query: "Where did Manar study?",
    lang: "en",
    expectTopics: ["education", "profile"],
  },
];

const STOP = new Set([
  "the", "a", "an", "and", "or", "of", "to", "in", "on", "for", "with", "her",
  "she", "is", "was", "are", "be", "me", "about", "what", "who", "how", "tell",
  "please", "does", "did", "from", "that", "this", "you", "your", "can",
  "في", "من", "على", "عن", "ما", "هل", "لي", "هي", "أنا", "مع", "إلى", "كيف",
]);

const ALIASES = {
  khotaa: ["khotaa", "khotah", "khota", "خطى", "diabetic", "insole", "ulcer"],
  skin: ["skin", "lesion", "جلد", "آفات"],
  frontend: ["frontend", "angular", "ionic", "flutter"],
};

function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s.+#-]/gu, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP.has(t));
}

function expand(tokens, query) {
  const extra = [];
  const joined = `${tokens.join(" ")} ${String(query || "").toLowerCase()}`;
  Object.values(ALIASES).forEach((list) => {
    if (list.some((w) => joined.includes(w) || tokens.includes(w))) extra.push(...list);
  });
  return tokens.concat(extra);
}

function scoreKeyword(chunk, tokens, replyLang) {
  const keywords = chunk.keywords || [];
  const hay = `${chunk.title} ${keywords.join(" ")} ${chunk.text}`.toLowerCase();
  let score = 0;
  tokens.forEach((tok) => {
    if (keywords.some((k) => k.toLowerCase() === tok || k.toLowerCase().includes(tok))) score += 4;
    if ((chunk.title || "").toLowerCase().includes(tok)) score += 2.4;
    const hits = hay.split(tok).length - 1;
    if (hits > 0) score += Math.min(hits, 6) * 1.1;
  });
  if (chunk.lang === replyLang) score *= 1.18;
  return score;
}

function keywordRetrieve(query, lang) {
  const tokens = expand(tokenize(query), query);
  return chunks
    .map((chunk) => ({ id: chunk.id, topic: chunk.topic, lang: chunk.lang, score: scoreKeyword(chunk, tokens, lang) }))
    .filter((r) => r.score > 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

function rrf(rank, k = 60) {
  return 1 / (k + rank);
}

function hybridMerge(keywordHits, semanticHits, replyLang) {
  const map = new Map();
  keywordHits.forEach((h, i) => {
    map.set(h.id, { id: h.id, topic: h.topic, lang: h.lang, kwRank: i + 1, semRank: null, kw: h.score, sem: 0 });
  });
  semanticHits.forEach((h, i) => {
    const cur = map.get(h.id) || { id: h.id, topic: h.topic, lang: h.lang, kwRank: null, semRank: null, kw: 0, sem: 0 };
    cur.semRank = i + 1;
    cur.sem = h.score;
    cur.topic = h.topic || cur.topic;
    cur.lang = h.lang || cur.lang;
    map.set(h.id, cur);
  });
  return [...map.values()]
    .map((r) => {
      let score = 0;
      if (r.kwRank) score += rrf(r.kwRank);
      if (r.semRank) score += rrf(r.semRank) * 1.15;
      score += Math.min(r.kw / 40, 0.35);
      score += Math.min(Math.max(r.sem, 0), 1) * 0.45;
      if (r.lang === replyLang) score += 0.03;
      return { ...r, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

async function semantic(query, lang) {
  const res = await fetch(WORKER, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action: "semantic_search", query, lang, top_k: 8 }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(JSON.stringify(data));
  return {
    meta: data.meta,
    code: data.code,
    results: (data.results || []).map((r) => ({
      id: r.id,
      topic: r.topic,
      lang: r.lang,
      score: r.score,
      title: r.title,
    })),
  };
}

function hitQuality(top, expectTopics) {
  const topics = top.map((t) => t.topic);
  const matched = expectTopics.some((t) => topics.includes(t));
  const top1 = expectTopics.includes(top[0]?.topic);
  return { matched, top1, topics };
}

async function main() {
  console.log(`Worker: ${WORKER}`);
  console.log(`Chunks: ${chunks.length}\n`);

  const rows = [];
  for (const c of CASES) {
    const kw = keywordRetrieve(c.query, c.lang);
    const sem = await semantic(c.query, c.lang);
    const hy = hybridMerge(kw, sem.results, c.lang);
    const kwQ = hitQuality(kw.slice(0, 4), c.expectTopics);
    const hyQ = hitQuality(hy, c.expectTopics);
    const improved = (!kwQ.matched && hyQ.matched) || (!kwQ.top1 && hyQ.top1);
    const regress = kwQ.matched && !hyQ.matched;

    rows.push({
      case: c.name,
      query: c.query,
      keyword_top: kw.slice(0, 4).map((x) => `${x.id}(${x.score.toFixed(1)})`),
      semantic_top: sem.results.slice(0, 4).map((x) => `${x.id}(${x.score})`),
      hybrid_top: hy.map((x) => `${x.id}(${x.score.toFixed(3)})`),
      keyword_ok: kwQ.matched,
      hybrid_ok: hyQ.matched,
      keyword_top1: kwQ.top1,
      hybrid_top1: hyQ.top1,
      improved,
      regress,
      semantic_code: sem.code,
      model: sem.meta?.model,
    });

    console.log(`## ${c.name}`);
    console.log(`Q: ${c.query}`);
    console.log(`keyword: ${rows.at(-1).keyword_top.join(", ") || "(none)"} | ok=${kwQ.matched} top1=${kwQ.top1}`);
    console.log(`semantic: ${rows.at(-1).semantic_top.join(", ") || "(none)"} | code=${sem.code}`);
    console.log(`hybrid:  ${rows.at(-1).hybrid_top.join(", ") || "(none)"} | ok=${hyQ.matched} top1=${hyQ.top1}`);
    console.log(`delta: improved=${improved} regress=${regress}\n`);
  }

  const summary = {
    cases: rows.length,
    keyword_hits: rows.filter((r) => r.keyword_ok).length,
    hybrid_hits: rows.filter((r) => r.hybrid_ok).length,
    keyword_top1: rows.filter((r) => r.keyword_top1).length,
    hybrid_top1: rows.filter((r) => r.hybrid_top1).length,
    improved: rows.filter((r) => r.improved).length,
    regress: rows.filter((r) => r.regress).length,
    semantic_ready: rows.every((r) => r.semantic_code === "ok"),
  };
  console.log("SUMMARY", summary);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
