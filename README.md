# Game Night Scorekeepers (GitHub Pages Bundle)

Ready-to-publish hub containing:
- `index.html` — Landing page with big icon tiles for **Five Crowns**, **Wizard**, and **HiLo**
- `five-crowns.html` — Offline-ready Five Crowns scorekeeper (11 rounds, 3s–Kings wild, card point helper)
- `wizard.html` — Offline-ready Wizard scorekeeper (60 cards, optional Hook rule off by default)
- `icons/` — Matching 512×512 app icons for all three games
- `manifest.json` & `sw.js` — Enables **Add to Home screen** and offline caching on GitHub Pages

The **HiLo** tile currently links to your existing Google Sites page (`https://sites.google.com/view/hiloscorekeeper/full-page-embed`). If you ever want HiLo hosted right alongside the others for full offline support, drop `hilo.html` into this folder and change that link in `index.html` to `href="./hilo.html"`.

## Publish to GitHub Pages (BwanaDuma)

1. Go to [GitHub](https://github.com/new) and create a **Public** repository named `scorekeepers`.
2. Click **uploading an existing file** and drag **all files and the `icons/` folder** from this zip into the repo, then click **Commit changes**.
3. Open the repo's **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, pick `main` / `/ (root)`, and click **Save**.
4. After ~1 minute, your single shareable link is live at:
   `https://bwanaduma.github.io/scorekeepers/`

## Adding a new game later

1. Upload the new `.html` file (and optional icon in `icons/`).
2. Add a `<a class="tile" href="./new-game.html">...</a>` card in `index.html`.
3. Add `./new-game.html` to `ASSETS` in `sw.js` and bump `CACHE_NAME` (e.g. `scorekeepers-v2`).
