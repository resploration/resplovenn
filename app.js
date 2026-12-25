(() => {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const VIEW_W = 760;
  const VIEW_H = 580;

  const SET_KEYS = ["A", "B", "C", "D"];
  const DEFAULT_NAMES = ["SET-A", "SET-B", "SET-C", "SET-D"];
  const DEFAULT_FONT = 'Inter, "Segoe UI", Roboto, Arial, sans-serif';

  // Help tips shown on hover or click for every "?" button
  const HELP_TOPICS = {
    setCount: {
      title: "Number of Sets (Max 4)",
      steps: [
        "Choose 2 Sets (3 regions), 3 Sets (7 regions), or 4 Sets (15 regions).",
        "Switching modes updates the Venn shapes and input cards automatically.",
      ],
    },
    sampleClear: {
      title: "Sample Data & Clear All",
      steps: [
        "Sample Data loads an example 4-set gene list so you can preview colors and overlaps.",
        "Clear All empties every list and resets titles back to SET-A…SET-D.",
      ],
    },
    dataLists: {
      title: "How to Enter Data Lists",
      steps: [
        "Click any title (SET-A, SET-B, etc.) to rename it.",
        "Paste items one per line, or separated by commas, semicolons, or tabs.",
        "Duplicates within the same set are removed automatically.",
      ],
    },
    setCard: {
      title: "Single Set Controls",
      steps: [
        "Rename this set in the bold box at the top.",
        "Use Fill to choose a unique color for this set.",
        "Use Upload to import a .txt, .csv, or .tsv file, or Clear to empty this list.",
      ],
    },
    displayToggles: {
      title: "Show / Hide Labels & Fonts",
      steps: [
        "Tick Counts, %, Set Names, or Region IDs to show or hide them on the diagram.",
        "Ticking Counts or Set Names also opens the font style & size controls.",
      ],
    },
    exports: {
      title: "Saving & Exporting",
      steps: [
        "Reset Titles snaps dragged set titles back to their default symmetrical spots.",
        "Copy SVG copies clean vector markup to paste into editors.",
        "SVG downloads an editable vector file; PNG downloads a crisp 3× image (2280×1740 px).",
      ],
    },
    textStyleBar: {
      title: "Font Style & Size Editor",
      steps: [
        "Pick a font family, adjust size with the slider or number box, and toggle B (Bold) or I (Italic).",
        "Use the color picker or Auto for automatic high-contrast text.",
        "For set titles, click Apply to All to match every title, or Reset Pos to move it back.",
      ],
    },
    canvasInteraction: {
      title: "Working Directly on the Diagram",
      steps: [
        "Drag any set title (e.g., SET-A) anywhere on the canvas to reposition it.",
        "Click a set title to open its font style, size, and color controls.",
        "Click inside any colored region to inspect its items, override its color, and style region numbers.",
      ],
    },
    intersectionsTable: {
      title: "All Intersections Table",
      steps: [
        "Lists every region with its blended color swatch, count, and percentage.",
        "Type in Filter regions to search by region code, set name, or item.",
        "Click any row to inspect its items, or click Export CSV to download everything.",
      ],
    },
    palettes: {
      title: "Color Palettes",
      steps: [
        "Click any preset palette (Vibrant, Okabe-Ito colorblind-safe, Pastel, Ocean, Sunset, etc.) to recolor all sets at once.",
        "Click Shuffle to generate a fresh harmonious color combination.",
      ],
    },
    setColors: {
      title: "Individual Set Fill Colors",
      steps: [
        "Click a color square to open the full color picker, or type any hex code (e.g. #2563EB).",
      ],
    },
    blending: {
      title: "Fill Opacity, Blending & Borders",
      steps: [
        "Fill Opacity controls transparency so overlaps show through.",
        "Color Blend changes how overlapping colors mix (Multiply gives rich dark overlaps; Normal layers cleanly).",
        "Adjust Border Style, Border Width, and Dashed outlines for publication styling.",
      ],
    },
    fonts: {
      title: "Font Style & Size",
      steps: [
        "Customize Set Titles and Numbers Inside Venn separately (font family, size, bold, italic).",
        "You can also click directly on a title or number on the diagram to style it.",
      ],
    },
    canvasLabels: {
      title: "Canvas Background & Label Colors",
      steps: [
        "Choose a background swatch or custom hex color (including dark slate backgrounds).",
        "Enable Transparent PNG/SVG background for slides or posters.",
        "Keep Auto-contrast checked so text stays readable on any fill color, or uncheck to pick manual colors.",
      ],
    },
    parsing: {
      title: "Item Parsing & Matching Rules",
      steps: [
        "Choose how pasted text is split into items (Auto handles lines, commas, tabs, and semicolons).",
        "Enable Case-sensitive matching if 'GeneA' and 'genea' should count as different items.",
      ],
    },
    customRegionFill: {
      title: "Custom Fill for This Region",
      steps: [
        "Override ONLY the selected overlap region with any solid or translucent color (great for highlighting the center intersection).",
        "Click Use Blend to restore the normal blended color.",
      ],
    },
  };

  // Curated palettes (vibrant, accessible, publication-ready + greyscale option)
  const PALETTES = [
    {
      id: "resploration",
      name: "Resploration",
      colors: ["#2563EB", "#0D9488", "#7C3AED", "#EA580C"],
    },
    {
      id: "vibrant",
      name: "Vibrant",
      colors: ["#2563EB", "#E11D48", "#059669", "#D97706"],
    },
    {
      id: "okabe-ito",
      name: "Okabe-Ito (CB-Safe)",
      colors: ["#0072B2", "#E69F00", "#009E73", "#CC79A7"],
    },
    {
      id: "pastel",
      name: "Pastel",
      colors: ["#60A5FA", "#F472B6", "#34D399", "#FBBF24"],
    },
    {
      id: "ocean",
      name: "Ocean",
      colors: ["#0284C7", "#0D9488", "#6366F1", "#38BDF8"],
    },
    {
      id: "sunset",
      name: "Sunset",
      colors: ["#DC2626", "#EA580C", "#EAB308", "#9333EA"],
    },
    {
      id: "botanical",
      name: "Botanical",
      colors: ["#15803D", "#65A30D", "#0F766E", "#CA8A04"],
    },
    {
      id: "neon",
      name: "Neon",
      colors: ["#06B6D4", "#EC4899", "#84CC16", "#8B5CF6"],
    },
    {
      id: "greyscale",
      name: "Greyscale",
      colors: ["#1F2937", "#6B7280", "#9CA3AF", "#D1D5DB"],
    },
  ];

  const BG_SWATCHES = [
    { label: "Pure White", color: "#FFFFFF" },
    { label: "Soft Gray", color: "#F1F5F9" },
    { label: "Warm Ivory", color: "#FEFCE8" },
    { label: "Cool Mint", color: "#F0FDF4" },
    { label: "Sky Tint", color: "#F0F9FF" },
    { label: "Dark Slate", color: "#0F172A" },
    { label: "Charcoal", color: "#18181B" },
  ];

  // Mathematically verified geometry on 760x580 viewBox.
  // 4-set uses symmetrical rotated ellipses (min region clearance: 26.5px across all 15 regions).
  const GEOMETRY = {
    2: {
      shapes: [
        { cx: 276, cy: 312, rx: 168, ry: 168, angle: 0 },
        { cx: 484, cy: 312, rx: 168, ry: 168, angle: 0 },
      ],
      titles: [
        { x: 215, y: 108, anchor: "middle" },
        { x: 545, y: 108, anchor: "middle" },
      ],
      labels: {
        1: [212, 312],
        2: [548, 312],
        3: [380, 312],
      },
    },
    3: {
      shapes: [
        { cx: 296, cy: 256, rx: 152, ry: 152, angle: 0 },
        { cx: 464, cy: 256, rx: 152, ry: 152, angle: 0 },
        { cx: 380, cy: 392, rx: 152, ry: 152, angle: 0 },
      ],
      titles: [
        { x: 205, y: 78, anchor: "middle" },
        { x: 555, y: 78, anchor: "middle" },
        { x: 380, y: 556, anchor: "middle" },
      ],
      labels: {
        1: [238, 210],
        2: [522, 210],
        3: [380, 192],
        4: [380, 468],
        5: [286, 356],
        6: [474, 356],
        7: [380, 298],
      },
    },
    4: {
      shapes: [
        { cx: 298, cy: 363.5, rx: 242, ry: 111, angle: 36 },
        { cx: 338, cy: 276.5, rx: 242, ry: 111, angle: 36 },
        { cx: 422, cy: 276.5, rx: 242, ry: 111, angle: -36 },
        { cx: 462, cy: 363.5, rx: 242, ry: 111, angle: -36 },
      ],
      titles: [
        { x: 98, y: 178, anchor: "middle" },
        { x: 248, y: 76, anchor: "middle" },
        { x: 512, y: 76, anchor: "middle" },
        { x: 662, y: 178, anchor: "middle" },
      ],
      labels: {
        1: [177, 342],
        2: [279, 172],
        3: [221, 252],
        4: [481, 172],
        5: [247, 386],
        6: [380, 228],
        7: [307, 292],
        8: [583, 342],
        9: [380, 476],
        10: [513, 386],
        11: [461, 418],
        12: [539, 252],
        13: [299, 418],
        14: [453, 292],
        15: [380, 364],
      },
    },
  };

  // Available only when user clicks "Sample Data" button
  const SAMPLE_DATA = {
    names: ["Control", "Drug A", "Drug B", "Combo"],
    raw: [
      [
        "TP53", "BRCA1", "CDK2", "GAPDH", "ACTB", "B2M", "HPRT1",
        "EGFR", "KRAS", "MYC",
        "STAT3", "JAK2",
        "VEGFA", "HIF1A", "PDGFB",
        "MTOR", "AKT1", "PIK3CA",
        "CASP3", "BAX",
        "MAPK1", "RAF1",
        "NFKB1", "RELA", "IL6", "TNF",
      ].join("\n"),
      [
        "CCND1", "CDK4", "RB1", "E2F1", "MCM2",
        "EGFR", "KRAS", "MYC",
        "BCL2", "MCL1", "XIAP",
        "SOD2", "CAT",
        "MTOR", "AKT1", "PIK3CA",
        "CASP3", "BAX",
        "SIRT1", "FOXO3", "AMPK",
        "NFKB1", "RELA", "IL6", "TNF",
      ].join("\n"),
      [
        "CXCL8", "CCL2", "IL1B", "ICAM1", "VCAM1", "SELE",
        "STAT3", "JAK2",
        "BCL2", "MCL1", "XIAP",
        "TGFB1", "SMAD3", "CTGF",
        "MTOR", "AKT1", "PIK3CA",
        "MAPK1", "RAF1",
        "SIRT1", "FOXO3", "AMPK",
        "NFKB1", "RELA", "IL6", "TNF",
      ].join("\n"),
      [
        "SLC2A1", "HK2", "LDHA", "PFKP", "PKM", "ENO1",
        "VEGFA", "HIF1A", "PDGFB",
        "SOD2", "CAT",
        "TGFB1", "SMAD3", "CTGF",
        "CASP3", "BAX",
        "MAPK1", "RAF1",
        "SIRT1", "FOXO3", "AMPK",
        "NFKB1", "RELA", "IL6", "TNF",
      ].join("\n"),
    ],
  };

  function defaultState() {
    return {
      setCount: 4,
      title: "",
      names: [...DEFAULT_NAMES],
      raw: ["", "", "", ""], // Opens blank!
      paletteId: "resploration",
      colors: [...PALETTES[0].colors],
      fillOpacity: 46,
      blendMode: "multiply",
      strokeStyle: "match",
      strokeWidth: 2.2,
      dashedBorder: false,
      canvasBg: "#FFFFFF",
      transparentExport: false,
      autoTextColor: true,
      labelTextColor: "#0F172A",
      titleTextColor: "#1E293B",
      // Typography controls
      titleStyle: {
        fontFamily: DEFAULT_FONT,
        fontSize: 15,
        bold: true,
        italic: false,
        color: null, // null = auto color
      },
      titleOverrides: {}, // { [setIndex]: { fontFamily, fontSize, bold, italic, color } }
      numberStyle: {
        fontFamily: DEFAULT_FONT,
        fontSize: 17,
        bold: true,
        italic: false,
        color: null, // null = auto contrast color
      },
      // Draggable custom positions per setCount: { 2: { 0: {x,y} }, 3: {}, 4: {} }
      titlePositions: { 2: {}, 3: {}, 4: {} },
      showCounts: true,
      showPercentages: true,
      showSetNames: true,
      showRegionKeys: false,
      delimiter: "auto",
      caseSensitive: false,
      trimWhitespace: true,
      customRegionFills: {},
      selectedMask: null,
      hoveredMask: null,
      // Contextual text style bar target: null | { kind: "title", index: 0 } | { kind: "number" }
      textEditTarget: null,
    };
  }

  let state = defaultState();
  let computed = {
    sets: [],
    rawCounts: [],
    regions: [],
    regionMap: {},
    unionCount: 0,
  };
  let toastTimer = null;
  let dragCtx = null; // active drag state for set title
  let pinnedHelpBtn = null;

  // DOM refs
  const els = {
    setInputsContainer: document.getElementById("setInputsContainer"),
    totalUniquePill: document.getElementById("totalUniquePill"),
    vennSvg: document.getElementById("vennSvg"),
    canvasWrapper: document.getElementById("canvasWrapper"),
    diagramTitleInput: document.getElementById("diagramTitleInput"),
    emptyHintBanner: document.getElementById("emptyHintBanner"),
    diagramStats: document.getElementById("diagramStats"),
    vennTooltip: document.getElementById("vennTooltip"),
    summaryTableBody: document.getElementById("summaryTableBody"),
    tableFilter: document.getElementById("tableFilter"),
    paletteGrid: document.getElementById("paletteGrid"),
    setColorControls: document.getElementById("setColorControls"),
    fillOpacityRange: document.getElementById("fillOpacityRange"),
    fillOpacityVal: document.getElementById("fillOpacityVal"),
    blendModeSelect: document.getElementById("blendModeSelect"),
    strokeStyleSelect: document.getElementById("strokeStyleSelect"),
    strokeWidthRange: document.getElementById("strokeWidthRange"),
    strokeWidthVal: document.getElementById("strokeWidthVal"),
    dashedBorder: document.getElementById("dashedBorder"),
    bgSwatches: document.getElementById("bgSwatches"),
    canvasBgInput: document.getElementById("canvasBgInput"),
    canvasBgHex: document.getElementById("canvasBgHex"),
    transparentExport: document.getElementById("transparentExport"),
    autoTextColor: document.getElementById("autoTextColor"),
    manualTextColorRow: document.getElementById("manualTextColorRow"),
    labelTextColor: document.getElementById("labelTextColor"),
    titleTextColor: document.getElementById("titleTextColor"),
    showCounts: document.getElementById("showCounts"),
    showPercentages: document.getElementById("showPercentages"),
    showSetNames: document.getElementById("showSetNames"),
    showRegionKeys: document.getElementById("showRegionKeys"),
    delimiterSelect: document.getElementById("delimiterSelect"),
    caseSensitive: document.getElementById("caseSensitive"),
    trimWhitespace: document.getElementById("trimWhitespace"),
    selectedCountBadge: document.getElementById("selectedCountBadge"),
    inspectorEmpty: document.getElementById("inspectorEmpty"),
    inspectorContent: document.getElementById("inspectorContent"),
    inspectorRegionTitle: document.getElementById("inspectorRegionTitle"),
    inspectorRegionDesc: document.getElementById("inspectorRegionDesc"),
    inspectorCount: document.getElementById("inspectorCount"),
    inspectorPercent: document.getElementById("inspectorPercent"),
    regionCustomColor: document.getElementById("regionCustomColor"),
    regionCustomHex: document.getElementById("regionCustomHex"),
    regionCustomOpacity: document.getElementById("regionCustomOpacity"),
    regionCustomOpacityVal: document.getElementById("regionCustomOpacityVal"),
    btnResetRegionColor: document.getElementById("btnResetRegionColor"),
    itemSearchInput: document.getElementById("itemSearchInput"),
    inspectorItemsTextarea: document.getElementById("inspectorItemsTextarea"),
    // Contextual text style bar
    textStyleBar: document.getElementById("textStyleBar"),
    tsbBadge: document.getElementById("tsbBadge"),
    tsbLabel: document.getElementById("tsbLabel"),
    tsbFontFamily: document.getElementById("tsbFontFamily"),
    tsbFontSizeRange: document.getElementById("tsbFontSizeRange"),
    tsbFontSizeNum: document.getElementById("tsbFontSizeNum"),
    tsbBoldBtn: document.getElementById("tsbBoldBtn"),
    tsbItalicBtn: document.getElementById("tsbItalicBtn"),
    tsbColorInput: document.getElementById("tsbColorInput"),
    tsbColorAutoBtn: document.getElementById("tsbColorAutoBtn"),
    tsbApplyAllBtn: document.getElementById("tsbApplyAllBtn"),
    tsbResetPosBtn: document.getElementById("tsbResetPosBtn"),
    tsbCloseBtn: document.getElementById("tsbCloseBtn"),
    // Sidebar font cards
    titleFontCard: document.getElementById("titleFontCard"),
    titleFontFamilySelect: document.getElementById("titleFontFamilySelect"),
    titleFontSizeRange: document.getElementById("titleFontSizeRange"),
    titleFontSizeVal: document.getElementById("titleFontSizeVal"),
    titleBoldBtn: document.getElementById("titleBoldBtn"),
    titleItalicBtn: document.getElementById("titleItalicBtn"),
    numberFontCard: document.getElementById("numberFontCard"),
    numFontFamilySelect: document.getElementById("numFontFamilySelect"),
    numFontSizeRange: document.getElementById("numFontSizeRange"),
    numFontSizeVal: document.getElementById("numFontSizeVal"),
    numBoldBtn: document.getElementById("numBoldBtn"),
    numItalicBtn: document.getElementById("numItalicBtn"),
    helpPopover: document.getElementById("helpPopover"),
    toast: document.getElementById("toast"),
  };

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  // ===== COLOR UTILITIES =====
  function normalizeHex(hex) {
    if (!hex) return null;
    const clean = hex.trim().replace(/^#/, "");
    if (/^[0-9a-fA-F]{3}$/.test(clean)) {
      return "#" + clean.split("").map((c) => c + c).join("").toUpperCase();
    }
    if (/^[0-9a-fA-F]{6}$/.test(clean)) {
      return "#" + clean.toUpperCase();
    }
    return null;
  }

  function hexToRgb(hex) {
    const norm = normalizeHex(hex) || "#000000";
    return {
      r: parseInt(norm.slice(1, 3), 16),
      g: parseInt(norm.slice(3, 5), 16),
      b: parseInt(norm.slice(5, 7), 16),
    };
  }

  function rgbToHex({ r, g, b }) {
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return "#" + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
  }

  function blendChannel(base, src, mode) {
    const b = base / 255;
    const s = src / 255;
    let out = s;
    if (mode === "multiply") out = b * s;
    else if (mode === "darken") out = Math.min(b, s);
    else if (mode === "screen") out = 1 - (1 - b) * (1 - s);
    return out * 255;
  }

  function compositeColor(baseRgb, srcRgb, alpha, mode) {
    return {
      r: baseRgb.r * (1 - alpha) + blendChannel(baseRgb.r, srcRgb.r, mode) * alpha,
      g: baseRgb.g * (1 - alpha) + blendChannel(baseRgb.g, srcRgb.g, mode) * alpha,
      b: baseRgb.b * (1 - alpha) + blendChannel(baseRgb.b, srcRgb.b, mode) * alpha,
    };
  }

  function computeRegionColorRgb(mask) {
    let rgb = state.transparentExport ? { r: 255, g: 255, b: 255 } : hexToRgb(state.canvasBg);
    const alpha = state.fillOpacity / 100;
    for (let i = 0; i < state.setCount; i++) {
      if ((mask >> i) & 1) {
        rgb = compositeColor(rgb, hexToRgb(state.colors[i]), alpha, state.blendMode);
      }
    }
    const custom = state.customRegionFills[mask];
    if (custom && normalizeHex(custom.color)) {
      const customAlpha = custom.opacity != null ? custom.opacity : 0.78;
      rgb = compositeColor(rgb, hexToRgb(custom.color), customAlpha, "normal");
    }
    return rgb;
  }

  function relativeLuminance({ r, g, b }) {
    const toLin = (c) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  }

  function pickContrastColor(bgRgb) {
    return relativeLuminance(bgRgb) > 0.36 ? "#0F172A" : "#F8FAFC";
  }

  function darkenHex(hex, factor = 0.78) {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHex({ r: r * factor, g: g * factor, b: b * factor });
  }

  function lightenHex(hex, amount = 0.22) {
    const { r, g, b } = hexToRgb(hex);
    return rgbToHex({
      r: r + (255 - r) * amount,
      g: g + (255 - g) * amount,
      b: b + (255 - b) * amount,
    });
  }

  function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;
    const k = (n) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return rgbToHex({ r: f(0) * 255, g: f(8) * 255, b: f(4) * 255 });
  }

  // ===== TITLE POSITIONS & STYLES =====
  function getTitlePos(index) {
    const customMap = state.titlePositions[state.setCount] || {};
    if (customMap[index]) {
      return customMap[index];
    }
    const def = GEOMETRY[state.setCount].titles[index];
    return { x: def.x, y: def.y, anchor: def.anchor || "middle" };
  }

  function setTitlePos(index, x, y) {
    if (!state.titlePositions[state.setCount]) state.titlePositions[state.setCount] = {};
    const clampedX = Math.max(36, Math.min(VIEW_W - 36, Math.round(x * 10) / 10));
    const clampedY = Math.max(24, Math.min(VIEW_H - 22, Math.round(y * 10) / 10));
    state.titlePositions[state.setCount][index] = { x: clampedX, y: clampedY, anchor: "middle" };
  }

  function getEffectiveTitleStyle(index) {
    return {
      ...state.titleStyle,
      ...(state.titleOverrides[index] || {}),
    };
  }

  function getEffectiveTitleColor(index, bgIsDark) {
    const style = getEffectiveTitleStyle(index);
    if (style.color) return style.color;
    if (!state.autoTextColor) return state.titleTextColor;
    return bgIsDark ? lightenHex(state.colors[index], 0.35) : darkenHex(state.colors[index], 0.72);
  }

  // ===== SET PARSING & INTERSECTION MATH =====
  function parseItems(text) {
    if (!text) return { unique: new Map(), rawCount: 0 };
    let tokens;
    switch (state.delimiter) {
      case "newline":
        tokens = text.split(/\r?\n/);
        break;
      case "comma":
        tokens = text.split(/[,\r\n]+/);
        break;
      case "semicolon":
        tokens = text.split(/[;\r\n]+/);
        break;
      case "tab":
        tokens = text.split(/[\t\r\n]+/);
        break;
      case "whitespace":
        tokens = text.split(/\s+/);
        break;
      case "auto":
      default:
        tokens = text.split(/[\r\n,;\t]+/);
        break;
    }

    const unique = new Map();
    let rawCount = 0;
    for (const raw of tokens) {
      const val = state.trimWhitespace ? raw.trim() : raw;
      if (val.length === 0) continue;
      rawCount++;
      const key = state.caseSensitive ? val : val.toLowerCase();
      if (!unique.has(key)) unique.set(key, val);
    }
    return { unique, rawCount };
  }

  function recomputeSets() {
    const n = state.setCount;
    const sets = [];
    const rawCounts = [];
    const allKeys = new Map();

    for (let i = 0; i < n; i++) {
      const parsed = parseItems(state.raw[i]);
      sets.push(parsed.unique);
      rawCounts.push(parsed.rawCount);
      for (const [key, display] of parsed.unique.entries()) {
        if (!allKeys.has(key)) {
          allKeys.set(key, { display, mask: 1 << i });
        } else {
          allKeys.get(key).mask |= 1 << i;
        }
      }
    }

    const maxMask = (1 << n) - 1;
    const buckets = {};
    for (let m = 1; m <= maxMask; m++) buckets[m] = [];
    for (const entry of allKeys.values()) {
      buckets[entry.mask].push(entry.display);
    }

    const unionCount = allKeys.size;
    const regions = [];
    const regionMap = {};

    for (let m = 1; m <= maxMask; m++) {
      const items = buckets[m].sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
      const includedIndices = [];
      for (let i = 0; i < n; i++) {
        if ((m >> i) & 1) includedIndices.push(i);
      }
      const code = includedIndices.map((i) => SET_KEYS[i]).join("");
      const includedNames = includedIndices.map((i) => state.names[i].trim() || DEFAULT_NAMES[i]);
      const pct = unionCount > 0 ? (items.length / unionCount) * 100 : 0;
      const region = {
        mask: m,
        code,
        includedIndices,
        includedNames,
        degree: includedIndices.length,
        items,
        count: items.length,
        pct,
      };
      regions.push(region);
      regionMap[m] = region;
    }

    regions.sort((a, b) => (a.degree !== b.degree ? a.degree - b.degree : a.code.localeCompare(b.code)));
    computed = { sets, rawCounts, regions, regionMap, unionCount };

    if (state.selectedMask && state.selectedMask > maxMask) {
      state.selectedMask = null;
    }
    if (state.textEditTarget && state.textEditTarget.kind === "title" && state.textEditTarget.index >= n) {
      state.textEditTarget = null;
    }
  }

  function formatRegionLabel(region) {
    if (region.degree === 1) return `Only ${region.includedNames[0]}`;
    if (region.degree === state.setCount) return `All ${state.setCount} sets`;
    return region.includedNames.join(" ∩ ");
  }

  function formatPct(pct) {
    if (pct === 0) return "0%";
    if (pct < 0.1) return "<0.1%";
    return `${pct.toFixed(1)}%`;
  }

  // ===== COORDINATE HELPERS & HIT-TESTING =====
  function clientToSvg(clientX, clientY) {
    const rect = els.vennSvg.getBoundingClientRect();
    if (!rect.width || !rect.height) return { x: 0, y: 0 };
    return {
      x: ((clientX - rect.left) / rect.width) * VIEW_W,
      y: ((clientY - rect.top) / rect.height) * VIEW_H,
    };
  }

  function pointInShape(px, py, s) {
    const rad = (s.angle * Math.PI) / 180;
    const ca = Math.cos(rad);
    const sa = Math.sin(rad);
    const dx = px - s.cx;
    const dy = py - s.cy;
    const lx = dx * ca + dy * sa;
    const ly = -dx * sa + dy * ca;
    return (lx * lx) / (s.rx * s.rx) + (ly * ly) / (s.ry * s.ry) <= 1.0;
  }

  function hitTestSvg(clientX, clientY) {
    const { x: sx, y: sy } = clientToSvg(clientX, clientY);
    const shapes = GEOMETRY[state.setCount].shapes;
    let mask = 0;
    for (let i = 0; i < shapes.length; i++) {
      if (pointInShape(sx, sy, shapes[i])) mask |= 1 << i;
    }
    return mask;
  }

  // ===== SVG RENDERING =====
  function svgEl(tag, attrs = {}, parent = null) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== null && v !== undefined) el.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function createShapeNode(parent, s, attrs = {}) {
    const transform = s.angle ? `rotate(${s.angle} ${s.cx} ${s.cy})` : undefined;
    return svgEl("ellipse", { cx: s.cx, cy: s.cy, rx: s.rx, ry: s.ry, transform, ...attrs }, parent);
  }

  function renderMaskedRegionFill(parent, shapes, mask, fillColor, fillOpacity) {
    let container = parent;
    for (let i = 0; i < shapes.length; i++) {
      const included = Boolean((mask >> i) & 1);
      container = svgEl("g", { mask: `url(#mask-${included ? "in" : "out"}-${i})` }, container);
    }
    svgEl(
      "rect",
      { x: 0, y: 0, width: VIEW_W, height: VIEW_H, fill: fillColor, "fill-opacity": fillOpacity },
      container
    );
  }

  function getStrokeColor(setIdx, bgIsDark) {
    switch (state.strokeStyle) {
      case "none":
        return "none";
      case "white":
        return "#FFFFFF";
      case "black":
        return "#000000";
      case "dark":
        return bgIsDark ? "#E2E8F0" : "#1E293B";
      case "match":
      default:
        return bgIsDark ? lightenHex(state.colors[setIdx], 0.25) : darkenHex(state.colors[setIdx], 0.8);
    }
  }

  function buildVennSvg(svgNode, options = {}) {
    const forExport = Boolean(options.forExport);
    const includeTitle = forExport && state.title.trim().length > 0;
    const geom = GEOMETRY[state.setCount];
    const shapes = geom.shapes;

    while (svgNode.firstChild) svgNode.removeChild(svgNode.firstChild);
    svgNode.setAttribute("viewBox", `0 0 ${VIEW_W} ${VIEW_H}`);
    svgNode.setAttribute("xmlns", SVG_NS);

    const bgRgb = hexToRgb(state.canvasBg);
    const bgIsDark = relativeLuminance(bgRgb) < 0.3;

    const hideBg = state.transparentExport && forExport;
    if (!hideBg) {
      svgEl(
        "rect",
        {
          x: 0,
          y: 0,
          width: VIEW_W,
          height: VIEW_H,
          fill: state.transparentExport && !forExport ? "transparent" : state.canvasBg,
        },
        svgNode
      );
    }

    // Shared exact Boolean masks
    const defs = svgEl("defs", {}, svgNode);
    for (let i = 0; i < shapes.length; i++) {
      const mIn = svgEl("mask", { id: `mask-in-${i}`, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: VIEW_W, height: VIEW_H }, defs);
      svgEl("rect", { x: 0, y: 0, width: VIEW_W, height: VIEW_H, fill: "#000" }, mIn);
      createShapeNode(mIn, shapes[i], { fill: "#fff" });

      const mOut = svgEl("mask", { id: `mask-out-${i}`, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: VIEW_W, height: VIEW_H }, defs);
      svgEl("rect", { x: 0, y: 0, width: VIEW_W, height: VIEW_H, fill: "#fff" }, mOut);
      createShapeNode(mOut, shapes[i], { fill: "#000" });
    }

    if (includeTitle) {
      const t = svgEl(
        "text",
        {
          x: VIEW_W / 2,
          y: 28,
          "text-anchor": "middle",
          "font-family": state.titleStyle.fontFamily,
          "font-size": 20,
          "font-weight": 700,
          fill: bgIsDark ? "#F8FAFC" : "#0F172A",
        },
        svgNode
      );
      t.textContent = state.title.trim();
    }

    // 1. Base blended fills
    const fillsGroup = svgEl("g", { style: "isolation: isolate;" }, svgNode);
    const fillAlpha = (state.fillOpacity / 100).toFixed(3);
    for (let i = 0; i < shapes.length; i++) {
      createShapeNode(fillsGroup, shapes[i], {
        fill: state.colors[i],
        "fill-opacity": fillAlpha,
        stroke: "none",
        style: `mix-blend-mode: ${state.blendMode};`,
      });
    }

    // 2. Custom per-region fill overrides
    const overridesGroup = svgEl("g", {}, svgNode);
    const maxMask = (1 << state.setCount) - 1;
    for (let m = 1; m <= maxMask; m++) {
      const custom = state.customRegionFills[m];
      if (custom && normalizeHex(custom.color)) {
        renderMaskedRegionFill(overridesGroup, shapes, m, custom.color, custom.opacity != null ? custom.opacity : 0.78);
      }
    }

    // 3. Hover / selection highlight
    if (!forExport) {
      const hiGroup = svgEl("g", { "pointer-events": "none" }, svgNode);
      if (state.hoveredMask && state.hoveredMask >= 1 && state.hoveredMask <= maxMask && state.hoveredMask !== state.selectedMask) {
        renderMaskedRegionFill(hiGroup, shapes, state.hoveredMask, bgIsDark ? "#FFFFFF" : "#0F172A", bgIsDark ? 0.14 : 0.08);
      }
      if (state.selectedMask && state.selectedMask >= 1 && state.selectedMask <= maxMask) {
        renderMaskedRegionFill(hiGroup, shapes, state.selectedMask, "#2563EB", bgIsDark ? 0.24 : 0.16);
      }
    }

    // 4. Outlines
    if (state.strokeStyle !== "none" && state.strokeWidth > 0) {
      const strokeGroup = svgEl("g", { "pointer-events": "none" }, svgNode);
      for (let i = 0; i < shapes.length; i++) {
        createShapeNode(strokeGroup, shapes[i], {
          fill: "none",
          stroke: getStrokeColor(i, bgIsDark),
          "stroke-width": state.strokeWidth,
          "stroke-dasharray": state.dashedBorder ? "7 5" : null,
        });
      }
    }

    // 5. Region numbers / percentages / IDs
    const ns = state.numberStyle;
    const baseNumSize = state.setCount === 4 ? ns.fontSize : Math.round(ns.fontSize * 1.15);
    const pctSize = Math.max(8, Math.round(baseNumSize * 0.66));
    const keySize = Math.max(8, Math.round(baseNumSize * 0.62));
    const labelsGroup = svgEl("g", { "pointer-events": "none" }, svgNode);

    for (let m = 1; m <= maxMask; m++) {
      const region = computed.regionMap[m];
      const pos = geom.labels[m];
      if (!region || !pos) continue;

      const lines = [];
      if (state.showRegionKeys) {
        lines.push({ text: region.code, size: keySize, weight: 700, style: "normal", opacity: 0.72 });
      }
      if (state.showCounts) {
        lines.push({ text: String(region.count), size: baseNumSize, weight: ns.bold ? 700 : 400, style: ns.italic ? "italic" : "normal", opacity: 1 });
      }
      if (state.showPercentages) {
        lines.push({ text: `(${formatPct(region.pct)})`, size: pctSize, weight: ns.bold ? 600 : 400, style: ns.italic ? "italic" : "normal", opacity: 0.85 });
      }
      if (lines.length === 0) continue;

      const regRgb = computeRegionColorRgb(m);
      const textColor = ns.color ? ns.color : (state.autoTextColor ? pickContrastColor(regRgb) : state.labelTextColor);

      const totalH = lines.reduce((sum, l) => sum + l.size * 1.18, 0);
      let cursorY = pos[1] - totalH / 2;

      for (const line of lines) {
        cursorY += line.size * 0.92;
        const t = svgEl(
          "text",
          {
            x: pos[0],
            y: cursorY.toFixed(1),
            "text-anchor": "middle",
            "font-family": ns.fontFamily,
            "font-size": line.size,
            "font-weight": line.weight,
            "font-style": line.style,
            fill: textColor,
            "fill-opacity": line.opacity,
          },
          labelsGroup
        );
        t.textContent = line.text;
        cursorY += line.size * 0.26;
      }
    }

    // 6. Draggable & Individually Styleable Set Titles
    if (state.showSetNames) {
      const titlesGroup = svgEl("g", { class: "venn-titles-layer" }, svgNode);
      for (let i = 0; i < shapes.length; i++) {
        const tp = getTitlePos(i);
        const rawName = state.names[i].trim() || DEFAULT_NAMES[i];
        const displayName = rawName.length > 26 ? rawName.slice(0, 25) + "…" : rawName;
        const count = computed.sets[i] ? computed.sets[i].size : 0;
        const ts = getEffectiveTitleStyle(i);
        const titleColor = getEffectiveTitleColor(i, bgIsDark);
        const countSize = Math.max(9, Math.round(ts.fontSize * 0.76));
        const isSelected = !forExport && state.textEditTarget && state.textEditTarget.kind === "title" && state.textEditTarget.index === i;

        const g = svgEl(
          "g",
          {
            class: "venn-title-group" + (isSelected ? " selected" : ""),
            "data-title-index": i,
            transform: `translate(${tp.x} ${tp.y})`,
          },
          titlesGroup
        );

        // Generous invisible hit box for easy hovering, clicking, and dragging (screen only)
        if (!forExport) {
          const estW = Math.max(76, displayName.length * ts.fontSize * 0.64 + 24);
          const estH = ts.fontSize + countSize + 18;
          svgEl(
            "rect",
            {
              class: "venn-title-hit",
              x: -estW / 2,
              y: -ts.fontSize - 5,
              width: estW,
              height: estH,
              rx: 8,
            },
            g
          );
        }

        const nameEl = svgEl(
          "text",
          {
            x: 0,
            y: 0,
            "text-anchor": "middle",
            "font-family": ts.fontFamily,
            "font-size": ts.fontSize,
            "font-weight": ts.bold ? 700 : 400,
            "font-style": ts.italic ? "italic" : "normal",
            fill: titleColor,
          },
          g
        );
        nameEl.textContent = displayName;

        const countEl = svgEl(
          "text",
          {
            x: 0,
            y: countSize + 6,
            "text-anchor": "middle",
            "font-family": ts.fontFamily,
            "font-size": countSize,
            "font-weight": 600,
            "font-style": ts.italic ? "italic" : "normal",
            fill: bgIsDark ? "#94A3B8" : "#64748B",
          },
          g
        );
        countEl.textContent = `(${count})`;

        if (!forExport) {
          g.addEventListener("pointerdown", (e) => onTitlePointerDown(e, i, g));
        }
      }
    }
  }

  // ===== DRAGGABLE SET TITLES =====
  function onTitlePointerDown(e, setIndex, groupEl) {
    if (e.button !== 0) return;
    e.stopPropagation();
    const startSvg = clientToSvg(e.clientX, e.clientY);
    const curPos = getTitlePos(setIndex);

    dragCtx = {
      setIndex,
      groupEl,
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startSvgX: startSvg.x,
      startSvgY: startSvg.y,
      origX: curPos.x,
      origY: curPos.y,
      moved: false,
    };

    try {
      els.vennSvg.setPointerCapture(e.pointerId);
    } catch (_) {
      // Ignore if unsupported
    }
    els.vennTooltip.hidden = true;
    groupEl.classList.add("dragging");
  }

  function onSvgPointerMove(e) {
    if (dragCtx) {
      const dist = Math.hypot(e.clientX - dragCtx.startClientX, e.clientY - dragCtx.startClientY);
      if (dist >= 4) dragCtx.moved = true;
      if (dragCtx.moved) {
        const curSvg = clientToSvg(e.clientX, e.clientY);
        const nx = dragCtx.origX + (curSvg.x - dragCtx.startSvgX);
        const ny = dragCtx.origY + (curSvg.y - dragCtx.startSvgY);
        setTitlePos(dragCtx.setIndex, nx, ny);
        const p = getTitlePos(dragCtx.setIndex);
        dragCtx.groupEl.setAttribute("transform", `translate(${p.x} ${p.y})`);
      }
      return;
    }

    // Normal region hover (ignore when hovering over a draggable title)
    if (e.target && e.target.closest && e.target.closest(".venn-title-group")) {
      if (state.hoveredMask !== null) {
        state.hoveredMask = null;
        renderDiagram();
      }
      els.vennTooltip.hidden = true;
      return;
    }

    const mask = hitTestSvg(e.clientX, e.clientY);
    if (mask !== state.hoveredMask) {
      state.hoveredMask = mask || null;
      renderDiagram();
    }
    if (mask && computed.regionMap[mask]) {
      const region = computed.regionMap[mask];
      const preview = region.items.slice(0, 5).join(", ") + (region.items.length > 5 ? "…" : "");
      els.vennTooltip.innerHTML = `
        <div class="tt-title">${escapeHtml(region.code)} · ${escapeHtml(formatRegionLabel(region))}</div>
        <div class="tt-metrics">${region.count} item${region.count === 1 ? "" : "s"} (${formatPct(region.pct)} of total) — click to inspect & style numbers</div>
        ${region.count > 0 ? `<div class="tt-preview">${escapeHtml(preview)}</div>` : ""}
      `;
      const wrapRect = els.canvasWrapper.getBoundingClientRect();
      els.vennTooltip.style.left = `${e.clientX - wrapRect.left}px`;
      els.vennTooltip.style.top = `${e.clientY - wrapRect.top}px`;
      els.vennTooltip.hidden = false;
      els.vennSvg.style.cursor = "pointer";
    } else {
      els.vennTooltip.hidden = true;
      els.vennSvg.style.cursor = "default";
    }
  }

  function onSvgPointerUp(e) {
    if (!dragCtx) return;
    const ctx = dragCtx;
    dragCtx = null;
    try {
      els.vennSvg.releasePointerCapture(e.pointerId);
    } catch (_) {
      // Ignore
    }
    ctx.groupEl.classList.remove("dragging");

    if (!ctx.moved) {
      // Clicked on the set title -> open Font Style & Size bar for this title!
      openTextStyleBar({ kind: "title", index: ctx.setIndex });
      renderDiagram();
    } else {
      showToast(`Moved "${state.names[ctx.setIndex].trim() || DEFAULT_NAMES[ctx.setIndex]}" title`);
    }
  }

  // ===== CONTEXTUAL TEXT STYLE BAR =====
  function openTextStyleBar(target) {
    state.textEditTarget = target;
    syncTextStyleBar();
    highlightFontCard(target ? target.kind : null);
  }

  function highlightFontCard(kind) {
    els.titleFontCard.classList.toggle("highlight", kind === "title");
    els.numberFontCard.classList.toggle("highlight", kind === "number");
  }

  function syncTextStyleBar() {
    const target = state.textEditTarget;
    if (!target) {
      els.textStyleBar.hidden = true;
      highlightFontCard(null);
      return;
    }

    els.textStyleBar.hidden = false;
    const bgIsDark = relativeLuminance(hexToRgb(state.canvasBg)) < 0.3;

    if (target.kind === "title") {
      const idx = target.index;
      const style = getEffectiveTitleStyle(idx);
      const name = state.names[idx].trim() || DEFAULT_NAMES[idx];
      els.tsbBadge.textContent = "Set Title";
      els.tsbLabel.textContent = name;
      els.tsbFontFamily.value = style.fontFamily;
      els.tsbFontSizeRange.min = 10;
      els.tsbFontSizeRange.max = 36;
      els.tsbFontSizeRange.value = style.fontSize;
      els.tsbFontSizeNum.value = style.fontSize;
      els.tsbBoldBtn.classList.toggle("active", style.bold);
      els.tsbItalicBtn.classList.toggle("active", style.italic);
      els.tsbColorInput.value = normalizeHex(getEffectiveTitleColor(idx, bgIsDark)) || "#0F172A";
      els.tsbApplyAllBtn.hidden = false;
      els.tsbResetPosBtn.hidden = false;
    } else {
      const ns = state.numberStyle;
      els.tsbBadge.textContent = "Numbers";
      els.tsbLabel.textContent = "All Regions";
      els.tsbFontFamily.value = ns.fontFamily;
      els.tsbFontSizeRange.min = 9;
      els.tsbFontSizeRange.max = 34;
      els.tsbFontSizeRange.value = ns.fontSize;
      els.tsbFontSizeNum.value = ns.fontSize;
      els.tsbBoldBtn.classList.toggle("active", ns.bold);
      els.tsbItalicBtn.classList.toggle("active", ns.italic);
      els.tsbColorInput.value = normalizeHex(ns.color || (bgIsDark ? "#F8FAFC" : state.labelTextColor)) || "#0F172A";
      els.tsbApplyAllBtn.hidden = true;
      els.tsbResetPosBtn.hidden = true;
    }
    highlightFontCard(target.kind);
  }

  function updateActiveTextStyle(patch) {
    const target = state.textEditTarget;
    if (!target) return;
    if (target.kind === "title") {
      const idx = target.index;
      state.titleOverrides[idx] = {
        ...getEffectiveTitleStyle(idx),
        ...patch,
      };
    } else {
      state.numberStyle = {
        ...state.numberStyle,
        ...patch,
      };
      syncSidebarFontControls();
    }
    syncTextStyleBar();
    renderDiagram();
  }

  function syncSidebarFontControls() {
    els.titleFontFamilySelect.value = state.titleStyle.fontFamily;
    els.titleFontSizeRange.value = state.titleStyle.fontSize;
    els.titleFontSizeVal.textContent = `${state.titleStyle.fontSize} px`;
    els.titleBoldBtn.classList.toggle("active", state.titleStyle.bold);
    els.titleItalicBtn.classList.toggle("active", state.titleStyle.italic);

    els.numFontFamilySelect.value = state.numberStyle.fontFamily;
    els.numFontSizeRange.value = state.numberStyle.fontSize;
    els.numFontSizeVal.textContent = `${state.numberStyle.fontSize} px`;
    els.numBoldBtn.classList.toggle("active", state.numberStyle.bold);
    els.numItalicBtn.classList.toggle("active", state.numberStyle.italic);
  }

  // ===== RENDERING HELPERS =====
  function renderCanvasBackground() {
    const bgIsDark = relativeLuminance(hexToRgb(state.canvasBg)) < 0.3;
    els.canvasWrapper.classList.toggle("checkerboard", state.transparentExport);
    els.canvasWrapper.classList.toggle("dark-canvas", !state.transparentExport && bgIsDark);
    els.canvasWrapper.style.backgroundColor = state.transparentExport ? "" : state.canvasBg;
  }

  function renderDiagram() {
    renderCanvasBackground();
    buildVennSvg(els.vennSvg, { forExport: false });
    const maxMask = (1 << state.setCount) - 1;
    els.diagramStats.textContent = `${state.setCount} sets · ${maxMask} regions`;
    els.totalUniquePill.textContent = `${computed.unionCount} unique item${computed.unionCount === 1 ? "" : "s"}`;
    els.emptyHintBanner.hidden = computed.unionCount > 0;
  }

  function renderSetInputs() {
    els.setInputsContainer.innerHTML = "";
    for (let i = 0; i < state.setCount; i++) {
      const key = SET_KEYS[i];
      const color = state.colors[i];
      const uniqueCount = computed.sets[i] ? computed.sets[i].size : 0;
      const rawCount = computed.rawCounts[i] || 0;
      const dups = rawCount - uniqueCount;

      const card = document.createElement("div");
      card.className = "set-card";
      card.style.borderLeftColor = color;
      card.dataset.setIndex = i;

      const countTitle = dups > 0 ? `${uniqueCount} unique (${dups} duplicate${dups === 1 ? "" : "s"} ignored)` : `${uniqueCount} unique items`;

      card.innerHTML = `
        <div class="set-card-header">
          <span class="set-badge" style="background:${color}; color:${pickContrastColor(hexToRgb(color))}">${key}</span>
          <input type="text" class="set-name-input" value="${escapeHtml(state.names[i])}" placeholder="${DEFAULT_NAMES[i]}" aria-label="Name for ${DEFAULT_NAMES[i]}" data-role="name" />
          <span class="set-count-pill" title="${escapeHtml(countTitle)}">${uniqueCount}</span>
          <button type="button" class="help-btn help-btn-sm" data-help="setCard" aria-label="Help: ${DEFAULT_NAMES[i]} controls">?</button>
        </div>
        <textarea class="set-textarea" placeholder="Paste items for ${DEFAULT_NAMES[i]} (one per line, comma, or tab)..." aria-label="Items for ${DEFAULT_NAMES[i]}" data-role="items">${escapeHtml(state.raw[i])}</textarea>
        <div class="set-card-footer">
          <label class="mini-color-picker" title="Fill color for ${DEFAULT_NAMES[i]}">
            <input type="color" value="${normalizeHex(color) || "#2563EB"}" data-role="color" />
            <span>Fill</span>
          </label>
          <div class="card-tools">
            <input type="file" accept=".txt,.csv,.tsv" class="file-input-hidden" data-role="file" />
            <button type="button" class="icon-action" data-role="upload">Upload</button>
            <button type="button" class="icon-action" data-role="clear">Clear</button>
          </div>
        </div>
      `;

      const nameInput = card.querySelector('[data-role="name"]');
      const itemsInput = card.querySelector('[data-role="items"]');
      const colorInput = card.querySelector('[data-role="color"]');
      const fileInput = card.querySelector('[data-role="file"]');
      const uploadBtn = card.querySelector('[data-role="upload"]');
      const clearBtn = card.querySelector('[data-role="clear"]');
      const badgeEl = card.querySelector(".set-badge");
      const countPill = card.querySelector(".set-count-pill");

      nameInput.addEventListener("input", () => {
        state.names[i] = nameInput.value;
        recomputeSets();
        renderDiagram();
        renderSetColorControls();
        renderSummaryTable();
        renderInspector();
        if (state.textEditTarget && state.textEditTarget.kind === "title" && state.textEditTarget.index === i) {
          syncTextStyleBar();
        }
      });

      itemsInput.addEventListener("input", () => {
        state.raw[i] = itemsInput.value;
        recomputeSets();
        const u = computed.sets[i].size;
        const d = computed.rawCounts[i] - u;
        countPill.textContent = u;
        countPill.title = d > 0 ? `${u} unique (${d} duplicate${d === 1 ? "" : "s"} ignored)` : `${u} unique items`;
        renderDiagram();
        renderSummaryTable();
        renderInspector();
      });

      colorInput.addEventListener("input", () => {
        applySetColor(i, colorInput.value);
        card.style.borderLeftColor = state.colors[i];
        badgeEl.style.background = state.colors[i];
        badgeEl.style.color = pickContrastColor(hexToRgb(state.colors[i]));
      });

      uploadBtn.addEventListener("click", () => fileInput.click());
      fileInput.addEventListener("change", () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          state.raw[i] = String(reader.result || "");
          itemsInput.value = state.raw[i];
          if (state.names[i] === DEFAULT_NAMES[i] || !state.names[i].trim()) {
            const stem = file.name.replace(/\.[^.]+$/, "");
            if (stem) {
              state.names[i] = stem;
              nameInput.value = stem;
            }
          }
          refreshAll();
          showToast(`Loaded ${file.name} into ${DEFAULT_NAMES[i]}`);
        };
        reader.readAsText(file);
        fileInput.value = "";
      });

      clearBtn.addEventListener("click", () => {
        state.raw[i] = "";
        itemsInput.value = "";
        recomputeSets();
        countPill.textContent = "0";
        renderDiagram();
        renderSummaryTable();
        renderInspector();
      });

      els.setInputsContainer.appendChild(card);
    }
  }

  function applySetColor(index, hex) {
    const norm = normalizeHex(hex);
    if (!norm) return;
    state.colors[index] = norm;
    state.paletteId = "custom";
    updatePaletteActiveUI();
    renderDiagram();
    renderSetColorControls();
    renderSummaryTable();
    const card = els.setInputsContainer.querySelector(`.set-card[data-set-index="${index}"]`);
    if (card) {
      card.style.borderLeftColor = norm;
      const badge = card.querySelector(".set-badge");
      if (badge) {
        badge.style.background = norm;
        badge.style.color = pickContrastColor(hexToRgb(norm));
      }
      const mini = card.querySelector('[data-role="color"]');
      if (mini && mini.value.toUpperCase() !== norm) mini.value = norm;
    }
    if (state.textEditTarget && state.textEditTarget.kind === "title" && state.textEditTarget.index === index) {
      syncTextStyleBar();
    }
  }

  function renderPalettes() {
    els.paletteGrid.innerHTML = "";
    for (const p of PALETTES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-card" + (state.paletteId === p.id ? " active" : "");
      btn.dataset.paletteId = p.id;
      const dots = p.colors.slice(0, 4).map((c) => `<span class="palette-dot" style="background:${c}"></span>`).join("");
      btn.innerHTML = `<div class="palette-dots">${dots}</div><span class="palette-name">${escapeHtml(p.name)}</span>`;
      btn.addEventListener("click", () => {
        state.paletteId = p.id;
        state.colors = [...p.colors];
        updatePaletteActiveUI();
        renderSetInputs();
        renderSetColorControls();
        renderDiagram();
        renderSummaryTable();
        syncTextStyleBar();
        showToast(`Applied ${p.name} palette`);
      });
      els.paletteGrid.appendChild(btn);
    }
  }

  function updatePaletteActiveUI() {
    els.paletteGrid.querySelectorAll(".palette-card").forEach((el) => {
      el.classList.toggle("active", el.dataset.paletteId === state.paletteId);
    });
  }

  function renderSetColorControls() {
    els.setColorControls.innerHTML = "";
    for (let i = 0; i < state.setCount; i++) {
      const key = SET_KEYS[i];
      const name = state.names[i].trim() || DEFAULT_NAMES[i];
      const color = normalizeHex(state.colors[i]) || "#2563EB";
      const row = document.createElement("div");
      row.className = "color-row";
      row.innerHTML = `
        <div class="color-row-label">
          <span class="set-badge" style="width:19px;height:19px;font-size:10.5px;background:${color};color:${pickContrastColor(hexToRgb(color))}">${key}</span>
          <span title="${escapeHtml(name)}">${escapeHtml(name)}</span>
        </div>
        <div class="color-combo">
          <input type="color" value="${color}" aria-label="Color picker for ${escapeHtml(name)}" />
          <input type="text" class="hex-input" value="${color}" maxlength="7" aria-label="Hex color for ${escapeHtml(name)}" />
        </div>
      `;
      const picker = row.querySelector('input[type="color"]');
      const hexInput = row.querySelector(".hex-input");
      picker.addEventListener("input", () => {
        hexInput.value = picker.value.toUpperCase();
        applySetColor(i, picker.value);
      });
      hexInput.addEventListener("change", () => {
        const norm = normalizeHex(hexInput.value);
        if (norm) {
          hexInput.value = norm;
          picker.value = norm;
          applySetColor(i, norm);
        } else {
          hexInput.value = color;
        }
      });
      els.setColorControls.appendChild(row);
    }
  }

  function renderBgSwatches() {
    els.bgSwatches.innerHTML = "";
    for (const s of BG_SWATCHES) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bg-swatch" + (normalizeHex(state.canvasBg) === s.color ? " active" : "");
      btn.style.background = s.color;
      btn.title = s.label;
      btn.setAttribute("aria-label", `Canvas background: ${s.label}`);
      btn.addEventListener("click", () => {
        state.canvasBg = s.color;
        state.transparentExport = false;
        els.transparentExport.checked = false;
        els.canvasBgInput.value = s.color;
        els.canvasBgHex.value = s.color;
        renderBgSwatches();
        renderDiagram();
        renderSummaryTable();
        syncTextStyleBar();
      });
      els.bgSwatches.appendChild(btn);
    }
  }

  function renderSummaryTable() {
    const q = els.tableFilter.value.trim().toLowerCase();
    els.summaryTableBody.innerHTML = "";
    for (const region of computed.regions) {
      const desc = formatRegionLabel(region);
      if (q) {
        const hay = `${region.code} ${desc} ${region.items.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      const swatchHex = rgbToHex(computeRegionColorRgb(region.mask));
      const isCustom = Boolean(state.customRegionFills[region.mask]);
      const tr = document.createElement("tr");
      if (state.selectedMask === region.mask) tr.classList.add("selected");
      tr.innerHTML = `
        <td><span class="swatch-dot" style="background:${swatchHex}" title="${isCustom ? "Custom override color" : "Blended fill color"}"></span></td>
        <td><span class="region-code">${region.code}</span></td>
        <td>${escapeHtml(desc)}</td>
        <td class="num"><strong>${region.count}</strong></td>
        <td class="num">${formatPct(region.pct)}</td>
        <td class="num"><button type="button" class="link-btn" data-action="inspect">View</button></td>
      `;
      tr.addEventListener("click", () => selectRegion(region.mask, true));
      els.summaryTableBody.appendChild(tr);
    }
  }

  function selectRegion(mask, switchTab = false) {
    state.selectedMask = mask && mask >= 1 && mask <= (1 << state.setCount) - 1 ? mask : null;
    renderDiagram();
    renderSummaryTable();
    renderInspector();
    if (switchTab && state.selectedMask) activateTab("inspector");
  }

  function renderInspector() {
    const region = state.selectedMask ? computed.regionMap[state.selectedMask] : null;
    if (!region) {
      els.selectedCountBadge.textContent = "—";
      els.inspectorEmpty.hidden = false;
      els.inspectorContent.hidden = true;
      return;
    }
    els.selectedCountBadge.textContent = String(region.count);
    els.inspectorEmpty.hidden = true;
    els.inspectorContent.hidden = false;

    els.inspectorRegionTitle.textContent = `${region.code} — ${formatRegionLabel(region)}`;
    const excluded = [];
    for (let i = 0; i < state.setCount; i++) {
      if (!((region.mask >> i) & 1)) excluded.push(state.names[i].trim() || DEFAULT_NAMES[i]);
    }
    els.inspectorRegionDesc.textContent = excluded.length === 0 ? `Shared by all ${state.setCount} sets` : `Excluding: ${excluded.join(", ")}`;
    els.inspectorCount.textContent = String(region.count);
    els.inspectorPercent.textContent = formatPct(region.pct);

    const custom = state.customRegionFills[region.mask];
    const displayColor = custom ? custom.color : rgbToHex(computeRegionColorRgb(region.mask));
    const displayOpacity = custom && custom.opacity != null ? Math.round(custom.opacity * 100) : 78;
    els.regionCustomColor.value = normalizeHex(displayColor) || "#F59E0B";
    els.regionCustomHex.value = els.regionCustomColor.value.toUpperCase();
    els.regionCustomOpacity.value = displayOpacity;
    els.regionCustomOpacityVal.textContent = `${displayOpacity}%`;
    els.btnResetRegionColor.style.visibility = custom ? "visible" : "hidden";

    const q = els.itemSearchInput.value.trim().toLowerCase();
    const filtered = q ? region.items.filter((item) => item.toLowerCase().includes(q)) : region.items;
    els.inspectorItemsTextarea.value = filtered.length > 0 ? filtered.join("\n") : (region.count === 0 ? "(No items in this region)" : "(No items match your search)");
  }

  function activateTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".tab-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === `tab-${tabName}`);
    });
  }

  function syncControlsFromState() {
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.setCount) === state.setCount);
    });
    els.diagramTitleInput.value = state.title || "";
    els.fillOpacityRange.value = state.fillOpacity;
    els.fillOpacityVal.textContent = `${state.fillOpacity}%`;
    els.blendModeSelect.value = state.blendMode;
    els.strokeStyleSelect.value = state.strokeStyle;
    els.strokeWidthRange.value = state.strokeWidth;
    els.strokeWidthVal.textContent = `${Number(state.strokeWidth).toFixed(1)} px`;
    els.dashedBorder.checked = state.dashedBorder;
    els.canvasBgInput.value = normalizeHex(state.canvasBg) || "#FFFFFF";
    els.canvasBgHex.value = els.canvasBgInput.value.toUpperCase();
    els.transparentExport.checked = state.transparentExport;
    els.autoTextColor.checked = state.autoTextColor;
    els.manualTextColorRow.classList.toggle("disabled", state.autoTextColor);
    els.labelTextColor.value = normalizeHex(state.labelTextColor) || "#0F172A";
    els.titleTextColor.value = normalizeHex(state.titleTextColor) || "#1E293B";
    els.showCounts.checked = state.showCounts;
    els.showPercentages.checked = state.showPercentages;
    els.showSetNames.checked = state.showSetNames;
    els.showRegionKeys.checked = state.showRegionKeys;
    els.delimiterSelect.value = state.delimiter;
    els.caseSensitive.checked = state.caseSensitive;
    els.trimWhitespace.checked = state.trimWhitespace;
    syncSidebarFontControls();
    syncTextStyleBar();
  }

  function refreshAll() {
    recomputeSets();
    syncControlsFromState();
    renderPalettes();
    renderBgSwatches();
    renderSetInputs();
    renderSetColorControls();
    renderDiagram();
    renderSummaryTable();
    renderInspector();
  }

  // ===== HELP POPOVER SYSTEM (HOVER + CLICK) =====
  function showHelpPopover(btn) {
    const key = btn.dataset.help;
    const topic = HELP_TOPICS[key];
    if (!topic) return;

    const items = topic.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("");
    els.helpPopover.innerHTML = `<strong>${escapeHtml(topic.title)}</strong><ol>${items}</ol>`;
    els.helpPopover.hidden = false;

    const rect = btn.getBoundingClientRect();
    const popRect = els.helpPopover.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - popRect.width / 2;
    let top = rect.bottom + 8;

    if (left < 12) left = 12;
    if (left + popRect.width > window.innerWidth - 12) {
      left = window.innerWidth - popRect.width - 12;
    }
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popRect.height - 8);
    }

    els.helpPopover.style.left = `${left}px`;
    els.helpPopover.style.top = `${top}px`;
  }

  function hideHelpPopover() {
    els.helpPopover.hidden = true;
    if (pinnedHelpBtn) {
      pinnedHelpBtn.classList.remove("active");
      pinnedHelpBtn = null;
    }
  }

  function bindHelpSystem() {
    document.addEventListener("mouseover", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".help-btn") : null;
      if (btn && !pinnedHelpBtn) {
        showHelpPopover(btn);
      }
    });

    document.addEventListener("mouseout", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".help-btn") : null;
      if (btn && !pinnedHelpBtn) {
        els.helpPopover.hidden = true;
      }
    });

    document.addEventListener("focusin", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".help-btn") : null;
      if (btn && !pinnedHelpBtn) {
        showHelpPopover(btn);
      }
    });

    document.addEventListener("focusout", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".help-btn") : null;
      if (btn && !pinnedHelpBtn) {
        els.helpPopover.hidden = true;
      }
    });

    document.addEventListener("click", (e) => {
      const btn = e.target && e.target.closest ? e.target.closest(".help-btn") : null;
      if (btn) {
        e.stopPropagation();
        if (pinnedHelpBtn === btn) {
          hideHelpPopover();
        } else {
          if (pinnedHelpBtn) pinnedHelpBtn.classList.remove("active");
          pinnedHelpBtn = btn;
          btn.classList.add("active");
          showHelpPopover(btn);
        }
        return;
      }
      if (pinnedHelpBtn && !els.helpPopover.contains(e.target)) {
        hideHelpPopover();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") hideHelpPopover();
    });
  }

  // ===== EXPORTS =====
  function getExportSvgString() {
    const tempSvg = document.createElementNS(SVG_NS, "svg");
    buildVennSvg(tempSvg, { forExport: true });
    let str = new XMLSerializer().serializeToString(tempSvg);
    if (!str.startsWith("<?xml")) str = `<?xml version="1.0" encoding="UTF-8"?>\n` + str;
    return str;
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportSvg() {
    triggerDownload(new Blob([getExportSvgString()], { type: "image/svg+xml;charset=utf-8" }), "resplovenn-diagram.svg");
    showToast("Downloaded SVG vector file");
  }

  function copySvg() {
    const str = getExportSvgString();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).then(() => showToast("SVG copied to clipboard")).catch(() => showToast("Could not access clipboard"));
    } else {
      showToast("Clipboard unavailable in this browser context");
    }
  }

  function exportPng() {
    const str = getExportSvgString();
    const scale = 3;
    const canvas = document.createElement("canvas");
    canvas.width = VIEW_W * scale;
    canvas.height = VIEW_H * scale;
    const ctx = canvas.getContext("2d");

    const url = URL.createObjectURL(new Blob([str], { type: "image/svg+xml;charset=utf-8" }));
    const img = new Image();
    img.onload = () => {
      if (!state.transparentExport) {
        ctx.fillStyle = state.canvasBg;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((pngBlob) => {
        if (pngBlob) {
          triggerDownload(pngBlob, "resplovenn-diagram.png");
          showToast("Downloaded high-res PNG (2280×1740)");
        }
      }, "image/png");
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      showToast("PNG export failed — try SVG export");
    };
    img.src = url;
  }

  function exportCsv() {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const rows = [["Region ID", "Description", "Count", "% of Total", "Elements"]];
    for (const r of computed.regions) {
      rows.push([r.code, formatRegionLabel(r), r.count, formatPct(r.pct), r.items.join("; ")]);
    }
    const csv = rows.map((row) => row.map(esc).join(",")).join("\r\n");
    triggerDownload(new Blob([csv], { type: "text/csv;charset=utf-8" }), "resplovenn-intersections.csv");
    showToast("Exported intersections CSV");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ===== EVENT WIRING =====
  function bindEvents() {
    bindHelpSystem();

    // Set count toggle (2, 3, 4 max)
    document.querySelectorAll(".seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const count = Number(btn.dataset.setCount);
        if (count === state.setCount) return;
        state.setCount = count;
        state.selectedMask = null;
        state.hoveredMask = null;
        if (state.textEditTarget && state.textEditTarget.kind === "title" && state.textEditTarget.index >= count) {
          state.textEditTarget = null;
        }
        refreshAll();
      });
    });

    // Tabs
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.tab));
    });

    // Diagram title
    els.diagramTitleInput.addEventListener("input", () => {
      state.title = els.diagramTitleInput.value;
    });

    // Sample & Clear
    document.getElementById("btnLoadSample").addEventListener("click", () => {
      state.names = [...SAMPLE_DATA.names];
      state.raw = [...SAMPLE_DATA.raw];
      state.customRegionFills = {};
      state.selectedMask = null;
      refreshAll();
      showToast("Sample gene dataset loaded");
    });

    document.getElementById("btnClearAll").addEventListener("click", () => {
      state.names = [...DEFAULT_NAMES];
      state.raw = ["", "", "", ""];
      state.customRegionFills = {};
      state.titlePositions = { 2: {}, 3: {}, 4: {} };
      state.selectedMask = null;
      state.textEditTarget = null;
      refreshAll();
      showToast("Cleared all data and reset to SET-A…SET-D");
    });

    // Reset title positions buttons
    const resetAllTitlePositions = () => {
      state.titlePositions[state.setCount] = {};
      renderDiagram();
      showToast("Reset set title positions");
    };
    document.getElementById("btnResetPositions").addEventListener("click", resetAllTitlePositions);
    document.getElementById("btnResetTitlePosSidebar").addEventListener("click", resetAllTitlePositions);

    // Display checkboxes (ticking also surfaces matching Font Style & Size controls!)
    els.showCounts.addEventListener("change", () => {
      state.showCounts = els.showCounts.checked;
      if (state.showCounts) openTextStyleBar({ kind: "number" });
      renderDiagram();
    });
    els.showPercentages.addEventListener("change", () => {
      state.showPercentages = els.showPercentages.checked;
      if (state.showPercentages) openTextStyleBar({ kind: "number" });
      renderDiagram();
    });
    els.showSetNames.addEventListener("change", () => {
      state.showSetNames = els.showSetNames.checked;
      if (state.showSetNames) openTextStyleBar({ kind: "title", index: 0 });
      else if (state.textEditTarget && state.textEditTarget.kind === "title") openTextStyleBar(null);
      renderDiagram();
    });
    els.showRegionKeys.addEventListener("change", () => {
      state.showRegionKeys = els.showRegionKeys.checked;
      renderDiagram();
    });

    // Export actions
    document.getElementById("btnExportSvg").addEventListener("click", exportSvg);
    document.getElementById("btnCopySvg").addEventListener("click", copySvg);
    document.getElementById("btnExportPng").addEventListener("click", exportPng);
    document.getElementById("btnExportCsv").addEventListener("click", exportCsv);

    // SVG pointer interactions (dragging titles + hovering/clicking regions & numbers)
    els.vennSvg.addEventListener("pointermove", onSvgPointerMove);
    els.vennSvg.addEventListener("pointerup", onSvgPointerUp);
    els.vennSvg.addEventListener("pointercancel", onSvgPointerUp);
    els.vennSvg.addEventListener("mouseleave", () => {
      if (dragCtx) return;
      if (state.hoveredMask !== null) {
        state.hoveredMask = null;
        renderDiagram();
      }
      els.vennTooltip.hidden = true;
    });
    els.vennSvg.addEventListener("click", (e) => {
      if (e.target && e.target.closest && e.target.closest(".venn-title-group")) return;
      const mask = hitTestSvg(e.clientX, e.clientY);
      if (mask) {
        openTextStyleBar({ kind: "number" });
        selectRegion(mask, true);
      } else {
        openTextStyleBar(null);
        selectRegion(null, false);
      }
    });

    // Contextual Text Style Bar controls
    els.tsbFontFamily.addEventListener("change", () => {
      updateActiveTextStyle({ fontFamily: els.tsbFontFamily.value });
    });
    const onTsbSizeChange = (val) => {
      const n = Math.max(8, Math.min(42, Number(val) || 14));
      els.tsbFontSizeRange.value = n;
      els.tsbFontSizeNum.value = n;
      updateActiveTextStyle({ fontSize: n });
    };
    els.tsbFontSizeRange.addEventListener("input", () => onTsbSizeChange(els.tsbFontSizeRange.value));
    els.tsbFontSizeNum.addEventListener("change", () => onTsbSizeChange(els.tsbFontSizeNum.value));
    els.tsbBoldBtn.addEventListener("click", () => {
      const cur = state.textEditTarget && state.textEditTarget.kind === "title"
        ? getEffectiveTitleStyle(state.textEditTarget.index).bold
        : state.numberStyle.bold;
      updateActiveTextStyle({ bold: !cur });
    });
    els.tsbItalicBtn.addEventListener("click", () => {
      const cur = state.textEditTarget && state.textEditTarget.kind === "title"
        ? getEffectiveTitleStyle(state.textEditTarget.index).italic
        : state.numberStyle.italic;
      updateActiveTextStyle({ italic: !cur });
    });
    els.tsbColorInput.addEventListener("input", () => {
      updateActiveTextStyle({ color: els.tsbColorInput.value.toUpperCase() });
    });
    els.tsbColorAutoBtn.addEventListener("click", () => {
      updateActiveTextStyle({ color: null });
    });
    els.tsbApplyAllBtn.addEventListener("click", () => {
      if (!state.textEditTarget || state.textEditTarget.kind !== "title") return;
      const chosen = getEffectiveTitleStyle(state.textEditTarget.index);
      state.titleStyle = { ...chosen };
      state.titleOverrides = {};
      syncSidebarFontControls();
      renderDiagram();
      showToast("Applied font style & size to all set titles");
    });
    els.tsbResetPosBtn.addEventListener("click", () => {
      if (!state.textEditTarget || state.textEditTarget.kind !== "title") return;
      if (state.titlePositions[state.setCount]) {
        delete state.titlePositions[state.setCount][state.textEditTarget.index];
      }
      renderDiagram();
      showToast("Reset title position");
    });
    els.tsbCloseBtn.addEventListener("click", () => {
      openTextStyleBar(null);
      renderDiagram();
    });

    // Sidebar global font controls (Set Titles & Numbers Inside Venn)
    els.titleFontFamilySelect.addEventListener("change", () => {
      state.titleStyle.fontFamily = els.titleFontFamilySelect.value;
      // Also update existing per-title overrides to match when changed globally
      Object.keys(state.titleOverrides).forEach((k) => {
        state.titleOverrides[k].fontFamily = state.titleStyle.fontFamily;
      });
      syncTextStyleBar();
      renderDiagram();
    });
    els.titleFontSizeRange.addEventListener("input", () => {
      const sz = Number(els.titleFontSizeRange.value);
      state.titleStyle.fontSize = sz;
      els.titleFontSizeVal.textContent = `${sz} px`;
      Object.keys(state.titleOverrides).forEach((k) => {
        state.titleOverrides[k].fontSize = sz;
      });
      syncTextStyleBar();
      renderDiagram();
    });
    els.titleBoldBtn.addEventListener("click", () => {
      state.titleStyle.bold = !state.titleStyle.bold;
      els.titleBoldBtn.classList.toggle("active", state.titleStyle.bold);
      Object.keys(state.titleOverrides).forEach((k) => {
        state.titleOverrides[k].bold = state.titleStyle.bold;
      });
      syncTextStyleBar();
      renderDiagram();
    });
    els.titleItalicBtn.addEventListener("click", () => {
      state.titleStyle.italic = !state.titleStyle.italic;
      els.titleItalicBtn.classList.toggle("active", state.titleStyle.italic);
      Object.keys(state.titleOverrides).forEach((k) => {
        state.titleOverrides[k].italic = state.titleStyle.italic;
      });
      syncTextStyleBar();
      renderDiagram();
    });

    els.numFontFamilySelect.addEventListener("change", () => {
      state.numberStyle.fontFamily = els.numFontFamilySelect.value;
      syncTextStyleBar();
      renderDiagram();
    });
    els.numFontSizeRange.addEventListener("input", () => {
      const sz = Number(els.numFontSizeRange.value);
      state.numberStyle.fontSize = sz;
      els.numFontSizeVal.textContent = `${sz} px`;
      syncTextStyleBar();
      renderDiagram();
    });
    els.numBoldBtn.addEventListener("click", () => {
      state.numberStyle.bold = !state.numberStyle.bold;
      els.numBoldBtn.classList.toggle("active", state.numberStyle.bold);
      syncTextStyleBar();
      renderDiagram();
    });
    els.numItalicBtn.addEventListener("click", () => {
      state.numberStyle.italic = !state.numberStyle.italic;
      els.numItalicBtn.classList.toggle("active", state.numberStyle.italic);
      syncTextStyleBar();
      renderDiagram();
    });

    // Random harmonious color shuffle
    document.getElementById("btnRandomColors").addEventListener("click", () => {
      const baseHue = Math.floor(Math.random() * 360);
      const offsets = [0, 145, 75, 225];
      state.colors = offsets.map((off) => hslToHex((baseHue + off) % 360, 72, 48));
      state.paletteId = "custom";
      updatePaletteActiveUI();
      renderSetInputs();
      renderSetColorControls();
      renderDiagram();
      renderSummaryTable();
      syncTextStyleBar();
      showToast("Generated new color harmony");
    });

    // Opacity & blend
    els.fillOpacityRange.addEventListener("input", () => {
      state.fillOpacity = Number(els.fillOpacityRange.value);
      els.fillOpacityVal.textContent = `${state.fillOpacity}%`;
      renderDiagram();
      renderSummaryTable();
    });
    els.blendModeSelect.addEventListener("change", () => {
      state.blendMode = els.blendModeSelect.value;
      renderDiagram();
      renderSummaryTable();
    });
    els.strokeStyleSelect.addEventListener("change", () => {
      state.strokeStyle = els.strokeStyleSelect.value;
      renderDiagram();
    });
    els.strokeWidthRange.addEventListener("input", () => {
      state.strokeWidth = Number(els.strokeWidthRange.value);
      els.strokeWidthVal.textContent = `${state.strokeWidth.toFixed(1)} px`;
      renderDiagram();
    });
    els.dashedBorder.addEventListener("change", () => {
      state.dashedBorder = els.dashedBorder.checked;
      renderDiagram();
    });

    // Canvas background & labels
    els.canvasBgInput.addEventListener("input", () => {
      state.canvasBg = els.canvasBgInput.value.toUpperCase();
      state.transparentExport = false;
      els.transparentExport.checked = false;
      els.canvasBgHex.value = state.canvasBg;
      renderBgSwatches();
      renderDiagram();
      renderSummaryTable();
      syncTextStyleBar();
    });
    els.canvasBgHex.addEventListener("change", () => {
      const norm = normalizeHex(els.canvasBgHex.value);
      if (norm) {
        state.canvasBg = norm;
        state.transparentExport = false;
        els.transparentExport.checked = false;
        els.canvasBgInput.value = norm;
        els.canvasBgHex.value = norm;
        renderBgSwatches();
        renderDiagram();
        renderSummaryTable();
        syncTextStyleBar();
      } else {
        els.canvasBgHex.value = state.canvasBg;
      }
    });
    els.transparentExport.addEventListener("change", () => {
      state.transparentExport = els.transparentExport.checked;
      renderDiagram();
    });
    els.autoTextColor.addEventListener("change", () => {
      state.autoTextColor = els.autoTextColor.checked;
      els.manualTextColorRow.classList.toggle("disabled", state.autoTextColor);
      renderDiagram();
    });
    els.labelTextColor.addEventListener("input", () => {
      state.labelTextColor = els.labelTextColor.value;
      renderDiagram();
    });
    els.titleTextColor.addEventListener("input", () => {
      state.titleTextColor = els.titleTextColor.value;
      renderDiagram();
    });

    // Parsing options
    els.delimiterSelect.addEventListener("change", () => {
      state.delimiter = els.delimiterSelect.value;
      refreshAll();
    });
    els.caseSensitive.addEventListener("change", () => {
      state.caseSensitive = els.caseSensitive.checked;
      refreshAll();
    });
    els.trimWhitespace.addEventListener("change", () => {
      state.trimWhitespace = els.trimWhitespace.checked;
      refreshAll();
    });

    document.getElementById("btnResetStyle").addEventListener("click", () => {
      const def = defaultState();
      state.paletteId = def.paletteId;
      state.colors = [...def.colors];
      state.fillOpacity = def.fillOpacity;
      state.blendMode = def.blendMode;
      state.strokeStyle = def.strokeStyle;
      state.strokeWidth = def.strokeWidth;
      state.dashedBorder = def.dashedBorder;
      state.canvasBg = def.canvasBg;
      state.transparentExport = def.transparentExport;
      state.autoTextColor = def.autoTextColor;
      state.labelTextColor = def.labelTextColor;
      state.titleTextColor = def.titleTextColor;
      state.titleStyle = { ...def.titleStyle };
      state.titleOverrides = {};
      state.numberStyle = { ...def.numberStyle };
      state.titlePositions = { 2: {}, 3: {}, 4: {} };
      state.customRegionFills = {};
      refreshAll();
      showToast("Appearance & fonts reset to defaults");
    });

    // Table filter
    els.tableFilter.addEventListener("input", renderSummaryTable);

    // Inspector controls
    document.getElementById("btnClearSelection").addEventListener("click", () => selectRegion(null, false));
    els.itemSearchInput.addEventListener("input", renderInspector);

    const applyCustomRegionFill = () => {
      if (!state.selectedMask) return;
      const color = normalizeHex(els.regionCustomColor.value) || "#F59E0B";
      const opacity = Number(els.regionCustomOpacity.value) / 100;
      state.customRegionFills[state.selectedMask] = { color, opacity };
      els.regionCustomHex.value = color;
      els.regionCustomOpacityVal.textContent = `${Math.round(opacity * 100)}%`;
      els.btnResetRegionColor.style.visibility = "visible";
      renderDiagram();
      renderSummaryTable();
    };
    els.regionCustomColor.addEventListener("input", applyCustomRegionFill);
    els.regionCustomOpacity.addEventListener("input", applyCustomRegionFill);
    els.regionCustomHex.addEventListener("change", () => {
      const norm = normalizeHex(els.regionCustomHex.value);
      if (norm) {
        els.regionCustomColor.value = norm;
        applyCustomRegionFill();
      } else if (state.selectedMask) {
        const custom = state.customRegionFills[state.selectedMask];
        els.regionCustomHex.value = custom ? custom.color : rgbToHex(computeRegionColorRgb(state.selectedMask));
      }
    });
    els.btnResetRegionColor.addEventListener("click", () => {
      if (!state.selectedMask) return;
      delete state.customRegionFills[state.selectedMask];
      renderDiagram();
      renderSummaryTable();
      renderInspector();
      showToast("Restored blended fill for region");
    });

    document.getElementById("btnCopyItems").addEventListener("click", () => {
      const text = els.inspectorItemsTextarea.value;
      if (!text || text.startsWith("(")) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("Copied region items to clipboard")).catch(() => showToast("Could not copy items"));
      }
    });
    document.getElementById("btnDownloadItems").addEventListener("click", () => {
      const region = state.selectedMask ? computed.regionMap[state.selectedMask] : null;
      if (!region) return;
      triggerDownload(new Blob([els.inspectorItemsTextarea.value], { type: "text/plain;charset=utf-8" }), `resplovenn-${region.code}.txt`);
      showToast(`Downloaded ${region.code} items`);
    });
  }

  // Boot cleanly blank with SET-A…SET-D
  bindEvents();
  refreshAll();
})();
