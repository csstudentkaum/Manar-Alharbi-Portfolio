# Supplemental ANURA chunks

Drop additional `*.json` files here to extend the knowledge base **without rebuilding the chat UI**.

Each file may be either:
- `{ "chunks": [ ...chunk objects... ] }`
- or a raw array of chunk objects

Chunk shape:
```json
{
  "id": "unique-id-en",
  "lang": "en",
  "topic": "khotaa",
  "title": "...",
  "keywords": ["..."],
  "modes": ["recruiter", "technical", "storytelling"],
  "sources": ["document-id-from-sources.json"],
  "text": "verified content only"
}
```

Then either:
1. Reload the site (runtime merge), or
2. Register the source in `../sources.json` and regenerate curated chunks via `python3 ../build_knowledge.py`

After adding/changing chunks, refresh embeddings so semantic search stays in sync:

```bash
# Free multilingual default (Workers AI bge-m3):
node ../build_embeddings.mjs --provider workers-ai

# Or OpenAI text-embedding-3-small (requires paid OpenAI credits):
OPENAI_API_KEY=... node ../build_embeddings.mjs --provider openai

# Redeploy Worker so embeddings.json is bundled:
npx wrangler deploy
```

`embeddings.json` caches vectors by chunk content hash — unchanged chunks are skipped.
