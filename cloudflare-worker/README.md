# SmartHub Serverless AI Worker (Cloudflare Workers)

Keeps API keys safely off the browser frontend while powering live **Gemini 2.5 Flash** responses across SmartHub (text generation, SSE streaming, Hinglish/Hindi/English Copilot, and bill/parchi Vision OCR).

## Endpoints
- `GET /api/health` — Returns worker status & whether `GEMINI_API_KEY` is configured.
- `POST /api/ai` — Text generation with `{ prompt, role, language, tone, stream, maxTokens }`.
- `POST /api/ai-vision` — Multimodal Vision helper with `{ imageBase64, mimeType, task, language }`.

Includes per-IP rate limiting (25 req/min) and CORS headers for `smarthub.rk-solutions.co.in`, `dinesh2199.github.io`, and localhost dev ports.

## Quick Setup (3 Steps)
1. Install Wrangler CLI and log in:
   ```bash
   npm install -g wrangler
   wrangler login
   ```
2. Save your Gemini API key securely as a Cloudflare secret (never committed to GitHub):
   ```bash
   cd cloudflare-worker
   wrangler secret put GEMINI_API_KEY
   wrangler deploy
   ```
3. Paste the deployed `https://<your-worker>.workers.dev` URL either:
   - Directly inside the **SmartHub AI Copilot → Settings (⚙️)** tab in your browser, OR
   - Permanently in `assets/js/main.js` as `window.SMARTHUB_API_BASE = 'https://<your-worker>.workers.dev';` and rebuild with `node build-standalone.js`.
