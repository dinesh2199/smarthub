# SmartHub Optional Serverless AI Worker (Cloudflare Workers)

Keeps API keys safely off the browser frontend while optionally upgrading AI tools with live Gemini responses.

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
3. Set `window.SMARTHUB_API_BASE = 'https://<your-worker>.workers.dev';` in `assets/js/main.js` and rebuild with `node build-standalone.js`.
