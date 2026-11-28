/* Copy to config.js and set your deployed Worker URL (no secrets here).
 *
 *   cp anura/config.example.js anura/config.js
 *
 * After `npx wrangler deploy` from the anura/ folder, paste the Worker URL:
 *   https://anura-portfolio.<your-subdomain>.workers.dev
 *
 * The Worker provides LLM generation + semantic_search (query embeddings).
 * Never put API keys in this file.
 */
window.ANURA_API_URL = "";
