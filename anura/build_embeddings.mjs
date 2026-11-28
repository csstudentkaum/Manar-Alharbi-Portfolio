#!/usr/bin/env node
/**
 * Build / refresh anura/embeddings.json from knowledge.json (+ optional supplemental chunks).
 *
 * Caching: unchanged chunk text (sha256) keeps its vector — only new/changed chunks are embedded.
 *
 * Providers (must match Worker EMBEDDING_PROVIDER / model used at query time):
 *   --provider openai      → text-embedding-3-small  (requires OPENAI_API_KEY + billing)
 *   --provider workers-ai  → @cf/baai/bge-m3         (free; via deployed Worker embed_texts)
 *
 * Usage:
 *   node anura/build_embeddings.mjs --provider workers-ai
 *   OPENAI_API_KEY=sk-... node anura/build_embeddings.mjs --provider openai
 *
 * workers-ai needs:
 *   - Deployed Worker with EMBED_BUILD_SECRET set
 *   - anura/.embed-build-secret (gitignored) matching that secret
 *   - Optional: ANURA_API_URL / config.js Worker URL
 */

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const KNOWLEDGE_PATH = join(ROOT, "knowledge.json");
const OUT_PATH = join(ROOT, "embeddings.json");
const SECRET_PATH = join(ROOT, ".embed-build-secret");
const CONFIG_PATH = join(ROOT, "config.js");
const DEFAULT_WORKER_URL = "https://anura-portfolio.manar-anura.workers.dev";

const MODELS = {
  openai: {
    provider: "openai",
    model: "text-embedding-3-small",
    dimensions: 1536,
  },
  "workers-ai": {
    provider: "workers-ai",
    model: "@cf/baai/bge-m3",
    dimensions: 1024,
  },
};

function parseArgs(argv) {
  const out = { provider: "workers-ai", force: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--provider" && argv[i + 1]) out.provider = argv[++i];
    else if (a === "--force") out.force = true;
  }
  return out;
}

function sha256(text) {
  return createHash("sha256").update(String(text), "utf8").digest("hex");
}

function chunkHash(chunk) {
  return sha256(`${chunk.id}\n${chunk.title || ""}\n${chunk.text || ""}`);
}

function loadSupplemental() {
  const extras = [];
  try {
    const index = JSON.parse(readFileSync(join(ROOT, "chunks/index.json"), "utf8"));
    const files = Array.isArray(index.files) ? index.files : [];
    for (const file of files) {
      try {
        const data = JSON.parse(readFileSync(join(ROOT, "chunks", file), "utf8"));
        const list = Array.isArray(data) ? data : data.chunks || [];
        extras.push(...list);
      } catch {
        /* skip */
      }
    }
  } catch {
    /* skip */
  }
  return extras;
}

function scrubText(text) {
  let out = String(text || "");
  out = out
    .replace(/\bGPA\b\s*[:-]?\s*\d+(\.\d+)?/gi, "")
    .replace(/المعدل\s*[:-]?\s*\d+(\.\d+)?/gi, "")
    .replace(/\b4\.88\b/g, "")
    .replace(/\b2206712\b/g, "")
    .replace(/\+966[\d\s-]+/g, "");
  return out.replace(/\s{2,}/g, " ").trim();
}

function embedInput(chunk) {
  const title = String(chunk.title || "").trim();
  const text = scrubText(chunk.text);
  const keywords = Array.isArray(chunk.keywords) ? chunk.keywords.join(", ") : "";
  return `Title: ${title}\nTopic: ${chunk.topic || ""}\nLang: ${chunk.lang || ""}\nKeywords: ${keywords}\n\n${text}`.slice(0, 8000);
}

function readWorkerUrl() {
  if (process.env.ANURA_API_URL) return String(process.env.ANURA_API_URL).replace(/\/$/, "");
  if (existsSync(CONFIG_PATH)) {
    const raw = readFileSync(CONFIG_PATH, "utf8");
    const m = raw.match(/ANURA_API_URL\s*=\s*["']([^"']+)["']/);
    if (m) return m[1].replace(/\/$/, "");
  }
  return DEFAULT_WORKER_URL;
}

function readEmbedSecret() {
  if (process.env.EMBED_BUILD_SECRET) return String(process.env.EMBED_BUILD_SECRET).trim();
  if (existsSync(SECRET_PATH)) return readFileSync(SECRET_PATH, "utf8").trim();
  return "";
}

async function embedOpenAI(texts, apiKey) {
  const res = await fetch("https://api.openai.com/v1/embeddings", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "text-embedding-3-small",
      input: texts,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = data?.error?.message || res.statusText;
    throw new Error(`OpenAI embeddings failed (${res.status}): ${detail}`);
  }
  const byIndex = new Map((data.data || []).map((row) => [row.index, row.embedding]));
  return texts.map((_, i) => {
    const v = byIndex.get(i);
    if (!Array.isArray(v)) throw new Error(`Missing OpenAI embedding at index ${i}`);
    return v;
  });
}

async function embedWorkersAIViaWorker(texts, workerUrl, secret) {
  const res = await fetch(workerUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Anura-Embed-Key": secret,
    },
    body: JSON.stringify({
      action: "embed_texts",
      provider: "workers-ai",
      texts,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`Worker embed_texts failed (${res.status}): ${data.error || data.detail || res.statusText}`);
  }
  const vectors = data.embeddings;
  if (!Array.isArray(vectors) || vectors.length !== texts.length) {
    throw new Error("Unexpected Worker embedding response");
  }
  return vectors;
}

async function embedBatch(provider, texts, ctx) {
  if (!texts.length) return [];
  if (provider === "openai") return embedOpenAI(texts, ctx.openaiKey);
  return embedWorkersAIViaWorker(texts, ctx.workerUrl, ctx.embedSecret);
}

async function main() {
  const args = parseArgs(process.argv);
  const spec = MODELS[args.provider];
  if (!spec) {
    console.error(`Unknown provider "${args.provider}". Use: openai | workers-ai`);
    process.exit(1);
  }

  const knowledge = JSON.parse(readFileSync(KNOWLEDGE_PATH, "utf8"));
  const chunks = (knowledge.chunks || []).concat(loadSupplemental()).filter((c) => c && c.id && c.text);
  if (!chunks.length) {
    console.error("No chunks found in knowledge.json");
    process.exit(1);
  }

  let previous = { vectors: {} };
  if (existsSync(OUT_PATH)) {
    try {
      previous = JSON.parse(readFileSync(OUT_PATH, "utf8"));
    } catch {
      previous = { vectors: {} };
    }
  }

  const sameModel =
    previous.model === spec.model &&
    previous.provider === spec.provider &&
    !args.force;

  const ctx = {
    openaiKey: String(process.env.OPENAI_API_KEY || "").trim(),
    workerUrl: readWorkerUrl(),
    embedSecret: readEmbedSecret(),
  };

  if (spec.provider === "openai" && !ctx.openaiKey) {
    console.error("OPENAI_API_KEY is required for --provider openai");
    process.exit(1);
  }
  if (spec.provider === "workers-ai" && !ctx.embedSecret) {
    console.error("Missing embed build secret. Create anura/.embed-build-secret and:");
    console.error("  printf '%s' \"$(cat anura/.embed-build-secret)\" | npx wrangler secret put EMBED_BUILD_SECRET");
    process.exit(1);
  }
  if (spec.provider === "workers-ai") {
    console.log(`Worker: ${ctx.workerUrl}`);
  }

  const vectors = {};
  const toEmbed = [];

  for (const chunk of chunks) {
    const hash = chunkHash(chunk);
    const prev = sameModel ? previous.vectors?.[chunk.id] : null;
    if (prev && prev.hash === hash && Array.isArray(prev.embedding) && prev.embedding.length) {
      vectors[chunk.id] = {
        hash,
        lang: chunk.lang || "",
        topic: chunk.topic || "",
        title: chunk.title || "",
        embedding: prev.embedding,
      };
    } else {
      toEmbed.push({ chunk, hash, input: embedInput(chunk) });
    }
  }

  console.log(`Chunks: ${chunks.length}`);
  console.log(`Cached: ${chunks.length - toEmbed.length}`);
  console.log(`To embed: ${toEmbed.length} via ${spec.provider}/${spec.model}`);

  const BATCH = spec.provider === "openai" ? 32 : 12;
  for (let i = 0; i < toEmbed.length; i += BATCH) {
    const batch = toEmbed.slice(i, i + BATCH);
    const embs = await embedBatch(
      spec.provider,
      batch.map((b) => b.input),
      ctx
    );
    batch.forEach((item, j) => {
      vectors[item.chunk.id] = {
        hash: item.hash,
        lang: item.chunk.lang || "",
        topic: item.chunk.topic || "",
        title: item.chunk.title || "",
        embedding: embs[j],
      };
    });
    console.log(`Embedded ${Math.min(i + BATCH, toEmbed.length)} / ${toEmbed.length}`);
  }

  const dims = Object.values(vectors)[0]?.embedding?.length || spec.dimensions;
  const out = {
    version: 1,
    provider: spec.provider,
    model: spec.model,
    dimensions: dims,
    chunk_count: Object.keys(vectors).length,
    updated_at: new Date().toISOString(),
    note: "Document vectors only. Query embeddings are computed at runtime on the Worker. Rebuild after knowledge.json changes.",
    vectors,
  };

  writeFileSync(OUT_PATH, JSON.stringify(out), "utf8");
  console.log(`Wrote ${OUT_PATH} (${out.chunk_count} vectors, dim=${dims})`);
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
