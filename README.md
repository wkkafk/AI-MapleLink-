# AI MapleLink - PWA Prototype (v3)

This is the Progressive Web App (PWA) prototype for AI MapleLink - a local community app for Fengjing businesses.

## Files
- index.html
- style.css
- app.js
- merchants.json
- manifest.json
- service-worker.js
- images/

## How to run locally
1. Extract files.
2. Start a static server (service worker requires http/https):
   ```bash
   cd pwa
   python3 -m http.server 8000
   ```
3. Open in browser: http://localhost:8000/index.html
4. To deploy: upload all files to GitHub repo and enable GitHub Pages (root branch).

## Notes
- The AI chat calls `/api/chat`. For demo without backend, it will show a failure message.
- See the backend package for a Flask server that implements `/api/chat` using OpenAI.
