# ResploVenn

**Visualize intersections. Discover connections.**  
*Powered by Resploration*

**Live Tool:** [https://resploration.github.io/resplovenn/](https://resploration.github.io/resplovenn/)

ResploVenn is a free, interactive Venn diagram web application designed for **researchers, educators, and students**. Compare up to **4 sets** with full color customization, draggable labels, editable typography, and publication-ready exports — with **zero installation** and **complete data privacy**.

> **Private by design:** All calculations run locally in your web browser. Your lists and research data are never uploaded to any server.

---

## Key Features

- **2, 3, and 4-Set Venn Diagrams** — Overlapping circles for 2 & 3 sets and a balanced, symmetrical 4-ellipse layout for 4 sets (all 15 unique intersections clearly visible and clickable).
- **Rich Color Customization**:
  - **9 Curated Palettes** — *Resploration*, *Vibrant*, *Okabe-Ito* (colorblind-safe), *Pastel*, *Ocean*, *Sunset*, *Botanical*, *Neon*, and *Greyscale*, plus a one-click **Shuffle** button.
  - **Individual Set Colors** — Full color picker and hex input for each set.
  - **Per-Region Color Overrides** — Click any overlap (e.g., the center intersection) to highlight it with its own custom color and opacity.
  - **Opacity, Blending & Borders** — Adjustable fill opacity (`0–100%`), blend modes (`Multiply`, `Normal`, `Darken`, `Screen`), solid/dashed borders, custom canvas backgrounds (including dark and transparent), and automatic high-contrast text.
- **Draggable Set Titles** — Drag any set title directly on the diagram to position it exactly where you want, and snap back anytime with **Reset Titles**.
- **Font Style & Size Controls** — Click any set title or region number on the diagram (or toggle **Set Names** / **Counts**) to adjust font family, size, **Bold**, *Italic*, and color.
- **Built-In `?` Help Guide** — Hover or click any `?` icon throughout the interface for step-by-step instructions.
- **Interactive Region Inspection** — Hover for live previews, or click any region or summary table row to search, copy, or download its unique items.

---

## Quick Start

1. Open **[ResploVenn](https://resploration.github.io/resplovenn/)**.
2. Choose **2 Sets**, **3 Sets**, or **4 Sets** in the top bar.
3. Rename **`SET-A` – `SET-D`** and paste your items (or upload `.txt`, `.csv`, or `.tsv` files). Click **Sample Data** anytime to try an example dataset.
4. Customize colors, drag set titles, click titles or numbers to adjust fonts, and click any region to inspect its shared items.
5. Export your figure or table using **SVG**, **Copy SVG**, **PNG**, or **Export CSV**.

---

## Input & Parsing Options

- **Supported Separators:** Auto-detects newlines, commas, semicolons, and tabs (or choose a specific delimiter under *Parsing Options*).
- **Automatic Deduplication:** Duplicate items within the same set are counted once.
- **Flexible Matching:** Toggle *Case-sensitive matching* and *Trim surrounding spaces* as needed.

---

## Exports

| Format | Description |
| :--- | :--- |
| **SVG** | Editable vector file for Illustrator, Inkscape, or PowerPoint |
| **Copy SVG** | Copies clean SVG markup directly to your clipboard |
| **PNG** | High-resolution raster image (`2280 × 1740 px`) with optional transparent background |
| **CSV** | Full summary table with region IDs, descriptions, counts, percentages, and element lists |
| **`.txt`** | Download items from any individually selected region |

---

## About Resploration

ResploVenn is part of **Resploration** — an initiative to build accessible, browser-based graphing and analysis tools for researchers and students.

*This is a pilot release.* Have feedback, feature requests, or a bug to report? Please open an issue in this repository.
