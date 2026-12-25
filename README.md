# ResploVenn

> **Visualize intersections. Discover connections.**
> *Powered by Resploration*

An interactive, privacy-first Venn diagram web tool for **researchers and students**, supporting **2, 3, and 4 sets** (up to 15 unique intersections) with full color customization, draggable set titles, font styling, and publication-ready exports.

> **100% browser-based** — all calculations run locally on your device. No data is uploaded to any server.

## Run Locally

Double-click **[`index.html`](index.html)** to open ResploVenn directly in Chrome, Edge, Firefox, or Safari. No installation, build step, or internet connection is required.

## Deploy on GitHub Pages (Pilot Trial)

1. Create a new public repository on GitHub (for example, `resplovenn`).
2. Upload all files inside this folder (`index.html`, `styles.css`, `app.js`, `README.md`, and `.nojekyll`) to the root of the repository (branch: `main`).
3. Go to **Settings → Pages**:
   - Under **Build and deployment**, set **Source** to **Deploy from a branch**.
   - Select Branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1 minute and your pilot app will be live at:
   `https://<your-github-username>.github.io/<repo-name>/`

> All asset paths are relative (`styles.css`, `app.js`) and `.nojekyll` is included so GitHub Pages serves the site cleanly from any subpath.

## Features

- **Starts Blank with `SET-A`–`SET-D`** — Ready for your own data with editable names. Click **Sample Data** anytime to preview an example gene dataset.
- **2, 3, and 4-Set Venn Diagrams** — Overlapping circles for 2 & 3 sets and a mathematically verified symmetrical 4-ellipse layout for 4 sets (all 15 distinct regions clearly visible and clickable).
- **Draggable Set Titles** — Drag any set title directly on the diagram to position it wherever you want; click **Reset Titles** (or **Reset Pos**) to snap back.
- **Font Style & Size Controls** — Click any set title or region number inside the diagram (or tick **Set Names** / **Counts**) to adjust font family, size, **Bold**, *Italic*, and color (or **Auto** high-contrast).
- **Interactive `?` Help Icons** — Hover or click any **`?`** button for step-by-step instructions.
- **Rich Color Customization**:
  - **9 Preset Palettes**: Resploration (brand palette), Vibrant, Okabe-Ito (colorblind-safe), Pastel, Ocean, Sunset, Botanical, Neon, and Greyscale — plus **Shuffle**.
  - **Individual Set Color Pickers**: Color picker + hex input for every set.
  - **Custom Per-Region Fill Overrides**: Paint any single intersection (e.g., `ABCD`) with its own color and opacity.
  - **Opacity & Blend Modes**: `0–100%` fill opacity and `Multiply`, `Normal`, `Darken`, or `Screen` blending.
  - **Borders, Canvas & Labels**: Solid/dashed border styles, custom background colors (including dark mode and transparent export), and auto-contrast or manual text colors.
- **Exports**: **SVG** (editable vector), **Copy SVG**, **PNG** (high-res `2280×1740`), **CSV** summary table, and per-region `.txt` downloads.

## Files

- `index.html` — Main application page with ResploVenn branding, favicon, and Open Graph tags
- `styles.css` — Layout, styling, and responsive design
- `app.js` — Set math, SVG Venn rendering, draggable titles, font controls, `?` help system, and exports
- `.nojekyll` — Ensures clean static hosting on GitHub Pages
- `README.md` — Usage and GitHub Pages deployment guide
