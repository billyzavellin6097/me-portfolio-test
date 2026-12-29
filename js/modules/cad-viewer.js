/**
 * 3D CAD STL Viewer Module
 * Portfolio: Billy Christopher Zavellin
 *
 * Features:
 * - Lazy dynamic ES imports for Three.js, OrbitControls, and STLLoader (via importmap)
 * - Graceful 2D Isometric Wireframe Blueprint Canvas fallback when offline or WebGL is unavailable
 * - BufferGeometry + EdgesGeometry Map caching for instant tab switching
 * - True raw STL triangle count & bounding-box dimensions (mm) with automatic CAD Z-up orientation
 * - 3 render modes: shaded, wireframe, xray
 * - Dark/light theme reactivity, studio 3-point lighting, toggleable grid + axes, auto-rotate
 * - Accessible model tabs, loading overlay, telemetry binding, ResizeObserver responsiveness
 */

const FALLBACK_STRINGS = {
  en: {
    'cad.loading': 'Loading STL mesh…',
    'cad.fallbackNotice': 'Blueprint 2D Fallback Mode (WebGL / 3D Engine unavailable)',
    'cad.modelError': 'Could not load STL mesh — showing schematic blueprint',
    'cad.dragHint': 'Drag to rotate · Scroll to zoom',
    'cad.openProject': 'Open Related Case Study',
    'cad.trianglesUnit': 'tris',
    'cad.sourceStl': 'STL Asset',
    'cad.sourceSchematic': '2D Schematic'
  },
  id: {
    'cad.loading': 'Memuat mesh STL…',
    'cad.fallbackNotice': 'Mode Blueprint 2D (WebGL / Engine 3D tidak tersedia)',
    'cad.modelError': 'Gagal memuat STL — menampilkan skematik blueprint',
    'cad.dragHint': 'Seret untuk putar · Gulir untuk zoom',
    'cad.openProject': 'Buka Studi Kasus Terkait',
    'cad.trianglesUnit': 'tri',
    'cad.sourceStl': 'Aset STL',
    'cad.sourceSchematic': 'Skematik 2D'
  }
};

const VALID_MODES = new Set(['shaded', 'wireframe', 'xray']);

/**
 * Safely resolve localized text from `{ en, id }` objects or plain strings.
 */
function pickLocalized(value, lang, fallback = '') {
  if (value == null) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    return value[lang] ?? value.en ?? value.id ?? fallback;
  }
  return String(value);
}

/**
 * Resolve model URL from common schema keys.
 */
function getModelUrl(model) {
  if (!model) return '';
  return model.file || model.url || model.src || model.path || '';
}

/**
 * Resolve related project slug from common schema keys.
 */
function getRelatedSlug(model) {
  if (!model) return '';
  return (
    model.relatedProjectSlug ||
    model.relatedProject ||
    model.relatedSlug ||
    model.projectSlug ||
    model.caseStudy ||
    ''
  );
}

/**
 * Format bounding box dimensions as `X × Y × Z mm`.
 */
function formatDims(dims, units = 'mm') {
  if (!dims) return '—';
  if (typeof dims === 'string') return dims;
  const x = Number(dims.x);
  const y = Number(dims.y);
  const z = Number(dims.z);
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return '—';
  return `${x.toFixed(1)} × ${y.toFixed(1)} × ${z.toFixed(1)} ${units}`;
}

/**
 * Format integer counts using locale separators.
 */
function formatCount(n, lang) {
  if (!Number.isFinite(n)) return '—';
  try {
    return new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US').format(Math.round(n));
  } catch {
    return String(Math.round(n));
  }
}

/**
 * Build a minimal theme palette object shared between WebGL and 2D fallback modes.
 */
function getPalette(theme) {
  const isLight = theme === 'light';
  return {
    isLight,
    bg: isLight ? '#e9eef5' : '#0a0d12',
    bgHex: isLight ? 0xe9eef5 : 0x0a0d12,
    gridMajor: isLight ? '#94a3b8' : '#1e3a5f',
    gridMinor: isLight ? '#cbd5e1' : '#16202e',
    gridMajorHex: isLight ? 0x64748b : 0x264b73,
    gridMinorHex: isLight ? 0xcbd5e1 : 0x17202c,
    shadedBase: isLight ? 0x8ea0b5 : 0xb8c5d6,
    wireframeHex: isLight ? 0x0284c7 : 0xf59e0b,
    wireframeCss: isLight ? '#0284c7' : '#f59e0b',
    xrayBodyHex: isLight ? 0x0284c7 : 0x38bdf8,
    xrayEdgeHex: isLight ? 0x0369a1 : 0x38bdf8,
    xrayCss: isLight ? '#0369a1' : '#38bdf8',
    xrayFillCss: isLight ? 'rgba(2, 132, 199, 0.14)' : 'rgba(56, 189, 248, 0.16)',
    shadedFillCss: isLight ? 'rgba(148, 163, 184, 0.34)' : 'rgba(184, 197, 214, 0.22)',
    shadedStrokeCss: isLight ? '#334155' : '#cbd5e1',
    text: isLight ? '#1e293b' : '#cbd5e1',
    textMuted: isLight ? '#475569' : '#7c8ea6',
    accent: isLight ? '#0284c7' : '#38bdf8'
  };
}

/**
 * Determine schematic archetype for the 2D Blueprint fallback canvas.
 */
function detectArchetype(model) {
  const key = `${model?.id || ''} ${getModelUrl(model)} ${pickLocalized(model?.name || model?.title, 'en')}`.toLowerCase();
  if (key.includes('gear') || key.includes('sprocket') || key.includes('cog')) return 'gear';
  if (key.includes('turntable') || key.includes('disc') || key.includes('scanner') || key.includes('plate-round')) return 'turntable';
  if (key.includes('panel') || key.includes('console') || key.includes('bezel') || key.includes('lcd')) return 'panel';
  return 'enclosure';
}

/**
 * Generate 3D wireframe edge segments for a procedural CAD schematic fallback.
 * Returns `{ edges: Array<[[x,y,z],[x,y,z]]>, faces: Array<Array<[x,y,z]>> }`.
 */
function buildSchematicGeometry(archetype) {
  const edges = [];
  const faces = [];

  const addBox = (cx, cy, cz, w, h, d) => {
    const hw = w / 2;
    const hh = h / 2;
    const hd = d / 2;
    const v = [
      [cx - hw, cy - hh, cz - hd],
      [cx + hw, cy - hh, cz - hd],
      [cx + hw, cy - hh, cz + hd],
      [cx - hw, cy - hh, cz + hd],
      [cx - hw, cy + hh, cz - hd],
      [cx + hw, cy + hh, cz - hd],
      [cx + hw, cy + hh, cz + hd],
      [cx - hw, cy + hh, cz + hd]
    ];
    const pairs = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];
    pairs.forEach(([a, b]) => edges.push([v[a], v[b]]));
    faces.push([v[4], v[5], v[6], v[7]]);
    faces.push([v[0], v[1], v[5], v[4]]);
    faces.push([v[1], v[2], v[6], v[5]]);
    faces.push([v[2], v[3], v[7], v[6]]);
    faces.push([v[3], v[0], v[4], v[7]]);
  };

  const addRing = (cy, radius, segs, startAngle = 0) => {
    for (let i = 0; i < segs; i++) {
      const a0 = startAngle + (i / segs) * Math.PI * 2;
      const a1 = startAngle + ((i + 1) / segs) * Math.PI * 2;
      edges.push([
        [Math.cos(a0) * radius, cy, Math.sin(a0) * radius],
        [Math.cos(a1) * radius, cy, Math.sin(a1) * radius]
      ]);
    }
  };

  const addCylinder = (radius, height, segs = 24, yOffset = 0) => {
    const y0 = yOffset;
    const y1 = yOffset + height;
    addRing(y0, radius, segs);
    addRing(y1, radius, segs);
    for (let i = 0; i < segs; i += Math.max(1, Math.floor(segs / 12))) {
      const a = (i / segs) * Math.PI * 2;
      const x = Math.cos(a) * radius;
      const z = Math.sin(a) * radius;
      edges.push([[x, y0, z], [x, y1, z]]);
    }
    const topFace = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      topFace.push([Math.cos(a) * radius, y1, Math.sin(a) * radius]);
    }
    faces.push(topFace);
  };

  if (archetype === 'gear') {
    const teeth = 14;
    const rRoot = 1.45;
    const rTip = 1.88;
    const h = 1.05;
    const topPts = [];
    const botPts = [];
    const steps = teeth * 4;
    for (let i = 0; i < steps; i++) {
      const toothPhase = i % 4;
      const r = toothPhase === 1 || toothPhase === 2 ? rTip : rRoot;
      const a = (i / steps) * Math.PI * 2;
      topPts.push([Math.cos(a) * r, h, Math.sin(a) * r]);
      botPts.push([Math.cos(a) * r, 0, Math.sin(a) * r]);
    }
    for (let i = 0; i < steps; i++) {
      const next = (i + 1) % steps;
      edges.push([topPts[i], topPts[next]]);
      edges.push([botPts[i], botPts[next]]);
      edges.push([botPts[i], topPts[i]]);
    }
    faces.push(topPts);
    addCylinder(0.95, h + 0.35, 16, 0);
    addCylinder(0.42, h + 0.35, 14, 0);
  } else if (archetype === 'turntable') {
    addCylinder(2.15, 0.36, 32, 0);
    addCylinder(1.85, 0.14, 28, 0.36);
    addCylinder(0.52, 0.62, 18, 0);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      edges.push([
        [Math.cos(a) * 0.56, 0.5, Math.sin(a) * 0.56],
        [Math.cos(a) * 1.82, 0.5, Math.sin(a) * 1.82]
      ]);
      edges.push([
        [Math.cos(a + 0.08) * 1.32, 0.36, Math.sin(a + 0.08) * 1.32],
        [Math.cos(a + 0.08) * 1.32, 0.5, Math.sin(a + 0.08) * 1.32]
      ]);
    }
  } else {
    // Arduino / Electronics Enclosure
    addBox(0, 0.48, 0, 3.2, 0.96, 2.7);
    addBox(0, 0.56, 0, 2.86, 0.82, 2.36);
    // Corner standoffs
    const sx = 1.15;
    const sz = 0.95;
    addBox(-sx, 0.3, -sz, 0.28, 0.48, 0.28);
    addBox(sx, 0.3, -sz, 0.28, 0.48, 0.28);
    addBox(-sx, 0.3, sz, 0.28, 0.48, 0.28);
    addBox(sx, 0.3, sz, 0.28, 0.48, 0.28);
    // USB / port cutout outline on front wall
    addBox(-0.45, 0.48, 1.36, 0.64, 0.42, 0.08);
    addBox(0.58, 0.42, 1.36, 0.44, 0.34, 0.08);
  }

  return { edges, faces };
}

/**
 * Cleanly rebuild schematic geometry for panel without extra center cylinders.
 */
function buildCleanSchematicGeometry(archetype) {
  if (archetype !== 'panel') return buildSchematicGeometry(archetype);
  const edges = [];
  const faces = [];

  const addBox = (cx, cy, cz, w, h, d) => {
    const hw = w / 2;
    const hh = h / 2;
    const hd = d / 2;
    const v = [
      [cx - hw, cy - hh, cz - hd],
      [cx + hw, cy - hh, cz - hd],
      [cx + hw, cy - hh, cz + hd],
      [cx - hw, cy - hh, cz + hd],
      [cx - hw, cy + hh, cz - hd],
      [cx + hw, cy + hh, cz - hd],
      [cx + hw, cy + hh, cz + hd],
      [cx - hw, cy + hh, cz + hd]
    ];
    [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ].forEach(([a, b]) => edges.push([v[a], v[b]]));
    faces.push([v[4], v[5], v[6], v[7]]);
    faces.push([v[0], v[1], v[5], v[4]]);
    faces.push([v[1], v[2], v[6], v[5]]);
    faces.push([v[2], v[3], v[7], v[6]]);
    faces.push([v[3], v[0], v[4], v[7]]);
  };

  const addRingAt = (cx, cy, cz, r, segs = 16) => {
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      edges.push([
        [cx + Math.cos(a0) * r, cy, cz + Math.sin(a0) * r],
        [cx + Math.cos(a1) * r, cy, cz + Math.sin(a1) * r]
      ]);
    }
  };

  // Main beveled control plate
  addBox(0, 0.16, 0, 4.0, 0.32, 2.35);
  // LCD display cutout bezel
  addBox(-0.72, 0.35, -0.05, 1.88, 0.06, 1.22);
  // 4 tactile switch / indicator sockets
  [
    [0.86, -0.44],
    [1.46, -0.44],
    [0.86, 0.36],
    [1.46, 0.36]
  ].forEach(([bx, bz]) => {
    addRingAt(bx, 0.33, bz, 0.19, 14);
    addRingAt(bx, 0.41, bz, 0.15, 14);
  });
  // Corner mounting holes
  [
    [-1.78, -0.96],
    [1.78, -0.96],
    [-1.78, 0.96],
    [1.78, 0.96]
  ].forEach(([hx, hz]) => addRingAt(hx, 0.33, hz, 0.1, 10));

  return { edges, faces };
}

/**
 * Initialize the interactive 3D CAD STL viewer.
 * @param {Object} options
 */
export function initCadViewer(options = {}) {
  const {
    models = [],
    t = null,
    onOpenProject = null,
    onModelChange = null
  } = options;

  const canvasContainer =
    options.canvasContainer ||
    options.container ||
    document.getElementById('cad-viewer-canvas') ||
    document.getElementById('cad-viewport');
  const tabsContainer = options.tabsContainer || document.getElementById('cad-model-tabs');
  const controlsContainer = options.controlsContainer || document.getElementById('cad-controls');
  const rawTelemetry = options.telemetryEls || {};
  const telemetryEls = {
    partName: rawTelemetry.partName || document.getElementById('cad-part-name'),
    partDesc: rawTelemetry.partDesc || document.getElementById('cad-part-desc'),
    triangles: rawTelemetry.triangles || document.getElementById('cad-triangles'),
    bbox: rawTelemetry.bbox || document.getElementById('cad-bbox'),
    sourceTag: rawTelemetry.sourceTag || document.getElementById('cad-source-tag'),
    relatedBtn: rawTelemetry.relatedBtn || document.getElementById('cad-related-project-btn')
  };
  const getLang = typeof options.getLang === 'function' ? options.getLang : () => options.lang || 'en';
  const getTheme = typeof options.getTheme === 'function' ? options.getTheme : () => options.theme || 'dark';

  const modelList = Array.isArray(models) ? models : [];
  let currentLang = getLang() || 'en';
  let currentTheme = getTheme() || 'dark';
  let currentMode = 'shaded';
  let currentModel = modelList[0] || null;
  let autoRotate = true;
  let showGrid = true;
  let usingFallback = false;
  let isDisposed = false;
  let loadRequestId = 0;
  let isInitializing = false;
  let engineReady = false;
  let pendingModelId = null;

  // Safe i18n lookup with EN/ID defaults
  const safeT = (key, explicitFallback) => {
    if (typeof t === 'function') {
      try {
        const res = t(key);
        if (res && res !== key) return res;
      } catch {
        // Ignore translation lookup errors
      }
    }
    const dict = FALLBACK_STRINGS[currentLang] || FALLBACK_STRINGS.en;
    return dict[key] || FALLBACK_STRINGS.en[key] || explicitFallback || key;
  };

  // Telemetry state cache per model ID
  const telemetryCache = new Map();

  // Three.js state
  let THREE = null;
  let OrbitControlsClass = null;
  let STLLoaderClass = null;
  let renderer = null;
  let scene = null;
  let camera = null;
  let controls = null;
  let loader = null;
  let modelRoot = null;
  let activeMesh = null;
  let activeEdges = null;
  let gridGroup = null;
  let gridHelper = null;
  let axesHelper = null;
  let hemiLight = null;
  let keyLight = null;
  let rimLight = null;
  let fillLight = null;
  let rafId = null;
  let cameraResetGoal = null;
  let geometryCache = new Map(); // id -> { geometry, edgesGeometry, triangles, rawDims, normalizedHeight }

  // 2D Fallback state
  let fallbackCanvas = null;
  let fallbackCtx = null;
  let fallbackNoticeEl = null;
  let fallbackYaw = 0.72;
  let fallbackPitch = 0.56;
  let fallbackZoom = 1.0;
  let fallbackDragging = false;
  let fallbackLastX = 0;
  let fallbackLastY = 0;
  let fallbackGeom = buildCleanSchematicGeometry('enclosure');
  let fallbackNoticeKey = 'cad.fallbackNotice';

  // Ensure canvas container allows overlay badges
  if (canvasContainer) {
    const computedPos = window.getComputedStyle(canvasContainer).position;
    if (computedPos === 'static') {
      canvasContainer.style.position = 'relative';
    }
    if (!canvasContainer.style.overflow) {
      canvasContainer.style.overflow = 'hidden';
    }
  }

  // Loading overlay pill
  let loadingPill = null;
  function ensureLoadingPill() {
    if (!canvasContainer) return null;
    if (loadingPill) return loadingPill;
    loadingPill = document.createElement('div');
    loadingPill.className = 'cad-loading-pill';
    loadingPill.setAttribute('role', 'status');
    loadingPill.setAttribute('aria-live', 'polite');
    Object.assign(loadingPill.style, {
      position: 'absolute',
      inset: 'auto auto 14px 14px',
      zIndex: '12',
      display: 'none',
      alignItems: 'center',
      gap: '8px',
      padding: '6px 12px',
      borderRadius: '999px',
      fontSize: '12px',
      fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
      letterSpacing: '0.02em',
      background: 'rgba(10, 13, 18, 0.84)',
      color: '#e2e8f0',
      border: '1px solid rgba(56, 189, 248, 0.35)',
      backdropFilter: 'blur(8px)',
      pointerEvents: 'none'
    });
    const dot = document.createElement('span');
    Object.assign(dot.style, {
      width: '7px',
      height: '7px',
      borderRadius: '50%',
      background: '#38bdf8',
      boxShadow: '0 0 8px #38bdf8'
    });
    const label = document.createElement('span');
    label.className = 'cad-loading-label';
    loadingPill.appendChild(dot);
    loadingPill.appendChild(label);
    canvasContainer.appendChild(loadingPill);
    return loadingPill;
  }

  function setLoading(visible, message) {
    const pill = ensureLoadingPill();
    if (!pill) return;
    const label = pill.querySelector('.cad-loading-label');
    if (label) label.textContent = message || safeT('cad.loading');
    const palette = getPalette(currentTheme);
    pill.style.background = palette.isLight ? 'rgba(255, 255, 255, 0.9)' : 'rgba(10, 13, 18, 0.84)';
    pill.style.color = palette.isLight ? '#0f172a' : '#e2e8f0';
    pill.style.borderColor = palette.isLight ? 'rgba(2, 132, 199, 0.35)' : 'rgba(56, 189, 248, 0.35)';
    pill.style.display = visible ? 'inline-flex' : 'none';
  }

  function updateFallbackBadge(visible, key = fallbackNoticeKey) {
    fallbackNoticeKey = key;
    if (!canvasContainer) return;
    if (!fallbackNoticeEl && visible) {
      fallbackNoticeEl = document.createElement('div');
      fallbackNoticeEl.className = 'cad-fallback-badge';
      fallbackNoticeEl.setAttribute('role', 'note');
      Object.assign(fallbackNoticeEl.style, {
        position: 'absolute',
        top: '12px',
        left: '12px',
        right: 'auto',
        maxWidth: 'calc(100% - 24px)',
        zIndex: '10',
        padding: '5px 10px',
        borderRadius: '6px',
        fontSize: '11px',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        letterSpacing: '0.02em',
        backdropFilter: 'blur(6px)',
        pointerEvents: 'none'
      });
      canvasContainer.appendChild(fallbackNoticeEl);
    }
    if (!fallbackNoticeEl) return;
    if (!visible) {
      fallbackNoticeEl.style.display = 'none';
      return;
    }
    const palette = getPalette(currentTheme);
    fallbackNoticeEl.style.display = 'inline-block';
    fallbackNoticeEl.style.background = palette.isLight ? 'rgba(255, 255, 255, 0.88)' : 'rgba(15, 23, 42, 0.82)';
    fallbackNoticeEl.style.color = palette.isLight ? '#0369a1' : '#7dd3fc';
    fallbackNoticeEl.style.border = palette.isLight
      ? '1px solid rgba(2, 132, 199, 0.35)'
      : '1px solid rgba(56, 189, 248, 0.35)';
    fallbackNoticeEl.textContent = safeT(key);
  }

  // Query control buttons inside controlsContainer first, fallback to document
  function findControl(selector) {
    if (controlsContainer) {
      const local = controlsContainer.querySelector(selector);
      if (local) return local;
    }
    return document.querySelector(selector);
  }

  function syncControlStates() {
    const modeButtons = controlsContainer
      ? controlsContainer.querySelectorAll('[data-cad-mode]')
      : document.querySelectorAll('[data-cad-mode]');
    modeButtons.forEach((btn) => {
      const isActive = btn.dataset.cadMode === currentMode;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const rotateBtn = findControl('#cad-rotate-btn');
    if (rotateBtn) {
      rotateBtn.classList.toggle('is-active', autoRotate);
      rotateBtn.setAttribute('aria-pressed', String(autoRotate));
    }

    const gridBtn = findControl('#cad-grid-btn');
    if (gridBtn) {
      gridBtn.classList.toggle('is-active', showGrid);
      gridBtn.setAttribute('aria-pressed', String(showGrid));
    }
  }

  /**
   * Update telemetry DOM nodes for the active model.
   */
  function updateTelemetry(model = currentModel) {
    if (!model) return;
    const stats = telemetryCache.get(model.id) || {};
    const {
      partName,
      partDesc,
      triangles,
      bbox,
      sourceTag,
      relatedBtn
    } = telemetryEls || {};

    if (partName) {
      partName.textContent = pickLocalized(model.name || model.title, currentLang, model.id || '—');
    }
    if (partDesc) {
      partDesc.textContent = pickLocalized(model.description || model.desc || model.summary, currentLang, '');
    }
    if (triangles) {
      const triVal = stats.triangles ?? model.triangles;
      triangles.textContent = Number.isFinite(triVal)
        ? `${formatCount(triVal, currentLang)} ${safeT('cad.trianglesUnit')}`
        : (typeof triVal === 'string' && triVal ? triVal : '—');
    }
    if (bbox) {
      const dimsVal = stats.rawDims ?? model.dimensions ?? model.bbox;
      bbox.textContent = formatDims(dimsVal, model.units || 'mm');
    }
    if (sourceTag) {
      const explicitSource = pickLocalized(
        model.sourceTag || model.source || model.sourceLabel || model.origin || model.tag,
        currentLang,
        ''
      );
      if (explicitSource) {
        sourceTag.textContent = explicitSource;
      } else {
        sourceTag.textContent = usingFallback ? safeT('cad.sourceSchematic') : safeT('cad.sourceStl');
      }
    }
    if (relatedBtn) {
      const slug = getRelatedSlug(model);
      if (slug) {
        relatedBtn.hidden = false;
        relatedBtn.disabled = false;
        relatedBtn.dataset.projectSlug = slug;
        if (!relatedBtn.dataset.hasStaticLabel && relatedBtn.textContent.trim() === '') {
          relatedBtn.textContent = safeT('cad.openProject');
        }
      } else {
        relatedBtn.disabled = true;
        relatedBtn.hidden = true;
        delete relatedBtn.dataset.projectSlug;
      }
    }
  }

  /**
   * Render accessible model selector tabs.
   */
  function renderTabs() {
    if (!tabsContainer || modelList.length === 0) return;
    tabsContainer.setAttribute('role', 'tablist');
    tabsContainer.innerHTML = '';

    modelList.forEach((model, idx) => {
      const btn = document.createElement('button');
      const isActive = currentModel && model.id === currentModel.id;
      btn.type = 'button';
      btn.className = `cad-tab${isActive ? ' is-active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(Boolean(isActive)));
      btn.tabIndex = isActive ? 0 : -1;
      btn.dataset.modelId = model.id;

      const labelText = pickLocalized(
        model.label || model.shortName || model.tabLabel || model.name || model.title,
        currentLang,
        model.id
      );
      const indexSpan = document.createElement('span');
      indexSpan.className = 'cad-tab-idx';
      indexSpan.textContent = String(idx + 1).padStart(2, '0');
      const textSpan = document.createElement('span');
      textSpan.className = 'cad-tab-label';
      textSpan.textContent = labelText;

      btn.appendChild(indexSpan);
      btn.appendChild(textSpan);

      btn.addEventListener('click', () => {
        loadModel(model.id);
      });

      btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const dir = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + dir + modelList.length) % modelList.length;
        const nextModel = modelList[nextIdx];
        loadModel(nextModel.id);
        const safeId = typeof CSS !== 'undefined' && typeof CSS.escape === 'function' ? CSS.escape(nextModel.id) : nextModel.id;
        const nextBtn = tabsContainer.querySelector(`[data-model-id="${safeId}"]`);
        nextBtn?.focus();
      });

      tabsContainer.appendChild(btn);
    });
  }

  function updateActiveTabState() {
    if (!tabsContainer || !currentModel) return;
    tabsContainer.querySelectorAll('[data-model-id]').forEach((btn) => {
      const isActive = btn.dataset.modelId === currentModel.id;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
      btn.tabIndex = isActive ? 0 : -1;
    });
  }

  /**
   * Wire up render modes, reset, rotate, grid, and related-project buttons.
   */
  function bindEvents() {
    const modeButtons = controlsContainer
      ? controlsContainer.querySelectorAll('[data-cad-mode]')
      : document.querySelectorAll('[data-cad-mode]');
    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMode(btn.dataset.cadMode);
      });
    });

    const resetBtn = findControl('#cad-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => resetCamera());
    }

    const rotateBtn = findControl('#cad-rotate-btn');
    if (rotateBtn) {
      rotateBtn.addEventListener('click', () => {
        autoRotate = !autoRotate;
        if (controls) controls.autoRotate = autoRotate;
        syncControlStates();
      });
    }

    const gridBtn = findControl('#cad-grid-btn');
    if (gridBtn) {
      gridBtn.addEventListener('click', () => {
        showGrid = !showGrid;
        if (gridGroup) gridGroup.visible = showGrid;
        syncControlStates();
      });
    }

    const relatedBtn = telemetryEls?.relatedBtn;
    if (relatedBtn) {
      relatedBtn.addEventListener('click', () => {
        const slug = getRelatedSlug(currentModel);
        if (!slug) return;
        if (typeof onOpenProject === 'function') {
          onOpenProject(slug);
        } else {
          window.location.hash = `#project/${encodeURIComponent(slug)}`;
        }
      });
    }
  }

  /**
   * Build crisp Three.js materials for the current mode and theme.
   */
  function getAccentColor(model, fallbackHex) {
    const raw = model?.defaultColor || model?.accent || model?.color;
    if (typeof raw === 'string' && /^#[0-9a-f]{6}$/i.test(raw)) {
      return parseInt(raw.slice(1), 16);
    }
    if (typeof raw === 'number') return raw;
    return fallbackHex;
  }

  function applyModeToActiveObject() {
    if (!THREE || !activeMesh) return;
    const palette = getPalette(currentTheme);

    // Dispose previous materials cleanly
    if (activeMesh.material) {
      if (Array.isArray(activeMesh.material)) {
        activeMesh.material.forEach((m) => m?.dispose?.());
      } else {
        activeMesh.material.dispose?.();
      }
    }
    if (activeEdges && activeEdges.material) {
      activeEdges.material.dispose?.();
    }

    if (currentMode === 'wireframe') {
      activeMesh.material = new THREE.MeshBasicMaterial({
        color: palette.wireframeHex,
        wireframe: true,
        transparent: true,
        opacity: palette.isLight ? 0.85 : 0.9
      });
      if (activeEdges) activeEdges.visible = false;
    } else if (currentMode === 'xray') {
      activeMesh.material = new THREE.MeshPhysicalMaterial({
        color: palette.xrayBodyHex,
        metalness: 0.1,
        roughness: 0.25,
        transparent: true,
        opacity: palette.isLight ? 0.18 : 0.22,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      if (activeEdges) {
        activeEdges.material = new THREE.LineBasicMaterial({
          color: palette.xrayEdgeHex,
          transparent: true,
          opacity: palette.isLight ? 0.88 : 0.92
        });
        activeEdges.visible = true;
      }
    } else {
      // Shaded metallic CAD appearance
      const tint = getAccentColor(currentModel, palette.shadedBase);
      const baseColor = new THREE.Color(palette.shadedBase);
      if (tint !== palette.shadedBase) {
        baseColor.lerp(new THREE.Color(tint), palette.isLight ? 0.2 : 0.18);
      }
      activeMesh.material = new THREE.MeshStandardMaterial({
        color: baseColor,
        metalness: 0.38,
        roughness: 0.42
      });
      if (activeEdges) activeEdges.visible = false;
    }
  }

  /**
   * Build or refresh the Three.js grid & axes helpers for the active theme.
   */
  function rebuildGridHelper() {
    if (!THREE || !gridGroup) return;
    const palette = getPalette(currentTheme);

    if (gridHelper) {
      gridGroup.remove(gridHelper);
      gridHelper.geometry?.dispose?.();
      if (Array.isArray(gridHelper.material)) {
        gridHelper.material.forEach((m) => m?.dispose?.());
      } else {
        gridHelper.material?.dispose?.();
      }
    }
    gridHelper = new THREE.GridHelper(12, 24, palette.gridMajorHex, palette.gridMinorHex);
    gridHelper.position.y = -0.006;
    if (Array.isArray(gridHelper.material)) {
      gridHelper.material.forEach((m) => {
        m.transparent = true;
        m.opacity = palette.isLight ? 0.82 : 0.72;
      });
    } else if (gridHelper.material) {
      gridHelper.material.transparent = true;
      gridHelper.material.opacity = palette.isLight ? 0.82 : 0.72;
    }
    gridGroup.add(gridHelper);

    if (!axesHelper) {
      axesHelper = new THREE.AxesHelper(2.1);
      axesHelper.position.set(-5.8, 0.008, -5.8);
      gridGroup.add(axesHelper);
    }

    gridGroup.visible = showGrid;
  }

  function applyThemeToScene() {
    if (!THREE || !renderer || !scene) return;
    const palette = getPalette(currentTheme);
    renderer.setClearColor(palette.bgHex, 1);
    scene.background = new THREE.Color(palette.bgHex);

    if (hemiLight) {
      hemiLight.color.setHex(palette.isLight ? 0xffffff : 0xdbeafe);
      hemiLight.groundColor.setHex(palette.isLight ? 0xcbd5e1 : 0x1e293b);
      hemiLight.intensity = palette.isLight ? 1.15 : 0.85;
    }
    if (keyLight) {
      keyLight.intensity = palette.isLight ? 1.45 : 1.75;
    }
    if (rimLight) {
      rimLight.intensity = palette.isLight ? 0.55 : 0.95;
    }
    if (fillLight) {
      fillLight.intensity = palette.isLight ? 0.6 : 0.48;
    }

    rebuildGridHelper();
    applyModeToActiveObject();
  }

  /**
   * Compute default isometric camera pose for current normalized model height.
   */
  function getIsoTarget(height = 1.2) {
    const ty = Math.max(0.28, Math.min(1.6, height * 0.48));
    return {
      pos: { x: 6.2, y: Math.max(4.1, ty + 3.8), z: 6.6 },
      target: { x: 0, y: ty, z: 0 }
    };
  }

  function attachCachedGeometry(entry, model) {
    if (!THREE || !modelRoot || !entry) return;

    if (activeMesh) {
      modelRoot.remove(activeMesh);
      if (Array.isArray(activeMesh.material)) {
        activeMesh.material.forEach((m) => m?.dispose?.());
      } else {
        activeMesh.material?.dispose?.();
      }
      activeMesh = null;
    }
    if (activeEdges) {
      modelRoot.remove(activeEdges);
      activeEdges.material?.dispose?.();
      activeEdges = null;
    }

    activeMesh = new THREE.Mesh(entry.geometry, new THREE.MeshStandardMaterial());
    activeEdges = new THREE.LineSegments(entry.edgesGeometry, new THREE.LineBasicMaterial());
    modelRoot.add(activeMesh);
    modelRoot.add(activeEdges);

    applyModeToActiveObject();

    const iso = getIsoTarget(entry.normalizedHeight);
    cameraResetGoal = {
      pos: new THREE.Vector3(iso.pos.x, iso.pos.y, iso.pos.z),
      target: new THREE.Vector3(iso.target.x, iso.target.y, iso.target.z)
    };

    telemetryCache.set(model.id, {
      triangles: entry.triangles,
      rawDims: entry.rawDims
    });
    updateTelemetry(model);
  }

  /**
   * Normalize STL BufferGeometry:
   * - Measure true raw triangle count and bounding-box dimensions (mm)
   * - Orient flat CAD Z-up parts onto the Three.js Y-up XZ grid plane
   * - Center horizontally around origin, lift base cleanly to y = 0.015, scale to ~5.4 units
   */
  function normalizeGeometry(geometry, model) {
    geometry.computeBoundingBox();
    const rawBox = geometry.boundingBox;
    const rawSize = new THREE.Vector3();
    rawBox.getSize(rawSize);

    const rawDims = {
      x: rawSize.x,
      y: rawSize.y,
      z: rawSize.z
    };

    const triCount = geometry.index
      ? Math.round(geometry.index.count / 3)
      : Math.round((geometry.attributes.position?.count || 0) / 3);

    // Orient flat CAD exports (Z-up) onto Y-up build plate unless explicitly overridden
    if (typeof model?.rotateX === 'number') {
      geometry.rotateX(model.rotateX);
    } else if (rawSize.z > 0 && rawSize.z < rawSize.x * 0.72 && rawSize.z < rawSize.y * 0.72) {
      geometry.rotateX(-Math.PI / 2);
    }

    if (!geometry.attributes.normal) {
      geometry.computeVertexNormals();
    }

    geometry.computeBoundingBox();
    const orientedBox = geometry.boundingBox;
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    orientedBox.getCenter(center);
    orientedBox.getSize(size);

    // Center X/Z at 0 and sit bottom flush at Y=0 before scaling
    geometry.translate(-center.x, -orientedBox.min.y, -center.z);

    const maxDim = Math.max(size.x, size.y, size.z, 0.0001);
    const scale = 5.4 / maxDim;
    geometry.scale(scale, scale, scale);
    // Lift slightly above grid to prevent z-fighting
    geometry.translate(0, 0.015, 0);

    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();

    const edgesGeometry = new THREE.EdgesGeometry(geometry, 18);
    const normalizedHeight = size.y * scale;

    return {
      geometry,
      edgesGeometry,
      triangles: triCount,
      rawDims,
      normalizedHeight
    };
  }

  /**
   * Show or hide the WebGL renderer canvas relative to the 2D fallback canvas.
   */
  function showFallbackCanvas(visible) {
    if (renderer?.domElement) {
      renderer.domElement.style.display = visible ? 'none' : 'block';
    }
    if (visible) {
      ensureFallbackCanvas();
      fallbackCanvas.style.display = 'block';
      resize();
    } else if (fallbackCanvas) {
      fallbackCanvas.style.display = 'none';
    }
  }

  /**
   * Create the 2D Isometric Wireframe Blueprint fallback canvas and drag controls.
   */
  function ensureFallbackCanvas() {
    if (!canvasContainer || fallbackCanvas) return fallbackCanvas;
    fallbackCanvas = document.createElement('canvas');
    fallbackCanvas.className = 'cad-fallback-canvas';
    fallbackCanvas.setAttribute('aria-label', 'Interactive 2D isometric CAD blueprint');
    Object.assign(fallbackCanvas.style, {
      width: '100%',
      height: '100%',
      display: 'block',
      cursor: 'grab',
      touchAction: 'none'
    });
    fallbackCtx = fallbackCanvas.getContext('2d');
    canvasContainer.appendChild(fallbackCanvas);

    const onPointerDown = (e) => {
      fallbackDragging = true;
      fallbackLastX = e.clientX;
      fallbackLastY = e.clientY;
      fallbackCanvas.style.cursor = 'grabbing';
      try {
        fallbackCanvas.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failures
      }
    };

    const onPointerMove = (e) => {
      if (!fallbackDragging) return;
      const dx = e.clientX - fallbackLastX;
      const dy = e.clientY - fallbackLastY;
      fallbackLastX = e.clientX;
      fallbackLastY = e.clientY;
      fallbackYaw += dx * 0.0085;
      fallbackPitch = Math.max(-1.1, Math.min(1.25, fallbackPitch + dy * 0.007));
    };

    const onPointerUp = (e) => {
      fallbackDragging = false;
      fallbackCanvas.style.cursor = 'grab';
      try {
        fallbackCanvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore capture failures
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 0.93 : 1.07;
      fallbackZoom = Math.max(0.55, Math.min(2.1, fallbackZoom * factor));
    };

    fallbackCanvas.addEventListener('pointerdown', onPointerDown);
    fallbackCanvas.addEventListener('pointermove', onPointerMove);
    fallbackCanvas.addEventListener('pointerup', onPointerUp);
    fallbackCanvas.addEventListener('pointercancel', onPointerUp);
    fallbackCanvas.addEventListener('wheel', onWheel, { passive: false });

    return fallbackCanvas;
  }

  /**
   * Draw one frame of the 2D Isometric Blueprint Canvas.
   */
  function drawFallbackFrame() {
    if (!fallbackCanvas || !fallbackCtx) return;
    const width = fallbackCanvas.clientWidth || canvasContainer?.clientWidth || 640;
    const height = fallbackCanvas.clientHeight || canvasContainer?.clientHeight || 400;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (fallbackCanvas.width !== targetW || fallbackCanvas.height !== targetH) {
      fallbackCanvas.width = targetW;
      fallbackCanvas.height = targetH;
    }

    const ctx = fallbackCtx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = getPalette(currentTheme);
    ctx.fillStyle = palette.bg;
    ctx.fillRect(0, 0, width, height);

    if (autoRotate && !fallbackDragging) {
      fallbackYaw += 0.0045;
    }

    const cx = width * 0.5;
    const cy = height * 0.54;
    const scale = Math.min(width, height) * 0.16 * fallbackZoom;

    const cosY = Math.cos(fallbackYaw);
    const sinY = Math.sin(fallbackYaw);
    const cosP = Math.cos(fallbackPitch);
    const sinP = Math.sin(fallbackPitch);

    const project = (pt) => {
      const [x, y, z] = pt;
      const rx = x * cosY - z * sinY;
      const rz = x * sinY + z * cosY;
      const ry = y * cosP - rz * sinP;
      const depth = y * sinP + rz * cosP;
      const persp = 9.5 / Math.max(2.5, 9.5 + depth * 0.45);
      return [cx + rx * scale * persp, cy - ry * scale * persp, depth];
    };

    // Subtle blueprint background grid
    if (showGrid) {
      ctx.save();
      ctx.lineWidth = 1;
      const gridRange = 4;
      for (let i = -gridRange; i <= gridRange; i++) {
        ctx.strokeStyle = i === 0 ? palette.gridMajor : palette.gridMinor;
        const a = project([i * 0.9, 0, -gridRange * 0.9]);
        const b = project([i * 0.9, 0, gridRange * 0.9]);
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();

        const c = project([-gridRange * 0.9, 0, i * 0.9]);
        const d = project([gridRange * 0.9, 0, i * 0.9]);
        ctx.beginPath();
        ctx.moveTo(c[0], c[1]);
        ctx.lineTo(d[0], d[1]);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Translucent filled faces for shaded / xray modes
    if (currentMode === 'shaded' || currentMode === 'xray') {
      ctx.save();
      ctx.fillStyle = currentMode === 'xray' ? palette.xrayFillCss : palette.shadedFillCss;
      fallbackGeom.faces.forEach((poly) => {
        if (!poly.length) return;
        ctx.beginPath();
        poly.forEach((pt, idx) => {
          const p = project(pt);
          if (idx === 0) ctx.moveTo(p[0], p[1]);
          else ctx.lineTo(p[0], p[1]);
        });
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();
    }

    // Wireframe / edge lines
    ctx.save();
    if (currentMode === 'wireframe') {
      ctx.strokeStyle = palette.wireframeCss;
      ctx.lineWidth = 1.2;
    } else if (currentMode === 'xray') {
      ctx.strokeStyle = palette.xrayCss;
      ctx.lineWidth = 1.25;
      ctx.setLineDash([4, 2.5]);
    } else {
      ctx.strokeStyle = palette.shadedStrokeCss;
      ctx.lineWidth = 1.15;
    }
    ctx.beginPath();
    fallbackGeom.edges.forEach(([p0, p1]) => {
      const a = project(p0);
      const b = project(p1);
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
    });
    ctx.stroke();
    ctx.restore();

    // Compact corner orientation triad
    if (showGrid) {
      const originX = 36;
      const originY = height - 30;
      const axisLen = 20;
      const axes = [
        { v: [1, 0, 0], c: '#ef4444', l: 'X' },
        { v: [0, 1, 0], c: '#22c55e', l: 'Y' },
        { v: [0, 0, 1], c: '#38bdf8', l: 'Z' }
      ];
      ctx.save();
      ctx.font = '10px ui-monospace, SFMono-Regular, Menlo, monospace';
      axes.forEach(({ v, c, l }) => {
        const [vx, vy, vz] = v;
        const rx = vx * cosY - vz * sinY;
        const rz = vx * sinY + vz * cosY;
        const ry = vy * cosP - rz * sinP;
        const ex = originX + rx * axisLen;
        const ey = originY - ry * axisLen;
        ctx.strokeStyle = c;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.fillStyle = c;
        ctx.fillText(l, ex + 3, ey + 3);
      });
      ctx.restore();
    }

    // Subtle drag hint
    ctx.save();
    ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillStyle = palette.textMuted;
    ctx.textAlign = 'right';
    ctx.fillText(safeT('cad.dragHint'), width - 14, height - 14);
    ctx.restore();
  }

  /**
   * Main animation loop (handles both Three.js WebGL and 2D Blueprint fallback).
   */
  function startLoop() {
    if (rafId != null) return;
    const tick = () => {
      if (isDisposed) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;

      if (usingFallback) {
        drawFallbackFrame();
        return;
      }

      if (!renderer || !scene || !camera) return;

      if (cameraResetGoal && controls) {
        camera.position.lerp(cameraResetGoal.pos, 0.14);
        controls.target.lerp(cameraResetGoal.target, 0.14);
        if (
          camera.position.distanceTo(cameraResetGoal.pos) < 0.025 &&
          controls.target.distanceTo(cameraResetGoal.target) < 0.025
        ) {
          camera.position.copy(cameraResetGoal.pos);
          controls.target.copy(cameraResetGoal.target);
          cameraResetGoal = null;
        }
      }

      if (controls) controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);
  }

  /**
   * Activate the 2D Isometric Blueprint fallback safely.
   */
  function activateFallback(noticeKey = 'cad.fallbackNotice') {
    usingFallback = true;
    engineReady = true;
    setLoading(false);
    fallbackGeom = buildCleanSchematicGeometry(detectArchetype(currentModel));
    showFallbackCanvas(true);
    updateFallbackBadge(true, noticeKey);
    updateTelemetry(currentModel);
    startLoop();
  }

  /**
   * Dynamically import Three.js addons and initialize WebGL scene.
   */
  async function initEngine() {
    if (engineReady || isInitializing || !canvasContainer) return;
    isInitializing = true;

    try {
      const [threeMod, orbitMod, stlMod] = await Promise.all([
        import('three'),
        import('three/addons/controls/OrbitControls.js'),
        import('three/addons/loaders/STLLoader.js')
      ]);

      if (isDisposed) return;

      THREE = threeMod;
      OrbitControlsClass = orbitMod.OrbitControls;
      STLLoaderClass = stlMod.STLLoader;

      if (!THREE || !OrbitControlsClass || !STLLoaderClass) {
        throw new Error('Incomplete Three.js module exports');
      }

      // Probe & create WebGLRenderer safely
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        preserveDrawingBuffer: false
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const width = canvasContainer.clientWidth || 640;
      const height = canvasContainer.clientHeight || 420;
      renderer.setSize(width, height, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.outputColorSpace = THREE.SRGBColorSpace || renderer.outputColorSpace;

      canvasContainer.appendChild(renderer.domElement);

      renderer.domElement.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
        activateFallback('cad.fallbackNotice');
      });

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(38, width / Math.max(height, 1), 0.05, 200);
      const iso = getIsoTarget(1.2);
      camera.position.set(iso.pos.x, iso.pos.y, iso.pos.z);

      controls = new OrbitControlsClass(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = true;
      controls.enableZoom = true;
      controls.minDistance = 1.6;
      controls.maxDistance = 26;
      controls.maxPolarAngle = Math.PI * 0.85;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.4;
      controls.target.set(iso.target.x, iso.target.y, iso.target.z);
      controls.addEventListener('start', () => {
        cameraResetGoal = null;
      });
      controls.update();

      // Studio 3-point lighting + soft fill
      hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.85);
      keyLight = new THREE.DirectionalLight(0xfff6e8, 1.75);
      keyLight.position.set(8, 12, 9);
      rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.95);
      rimLight.position.set(-9, 7, -8);
      fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.48);
      fillLight.position.set(-6, 3, 7);
      scene.add(hemiLight, keyLight, rimLight, fillLight);

      gridGroup = new THREE.Group();
      scene.add(gridGroup);

      modelRoot = new THREE.Group();
      scene.add(modelRoot);

      loader = new STLLoaderClass();
      usingFallback = false;
      engineReady = true;
      applyThemeToScene();
      updateFallbackBadge(false);
      startLoop();
    } catch (err) {
      console.warn('[CAD Viewer] Falling back to 2D Blueprint mode:', err?.message || err);
      activateFallback('cad.fallbackNotice');
    } finally {
      isInitializing = false;
    }

    if (pendingModelId) {
      const targetId = pendingModelId;
      pendingModelId = null;
      loadModel(targetId);
    } else if (currentModel) {
      loadModel(currentModel.id);
    }
  }

  /**
   * Load and display a CAD model by ID (uses Map cache for instant switches).
   */
  async function loadModel(modelId) {
    const model = modelList.find((m) => m.id === modelId) || modelList[0];
    if (!model) return;

    currentModel = model;
    updateActiveTabState();
    fallbackGeom = buildCleanSchematicGeometry(detectArchetype(model));
    updateTelemetry(model);
    if (typeof onModelChange === 'function') {
      try {
        onModelChange(model);
      } catch {
        // Ignore listener error
      }
    }

    if (!engineReady) {
      pendingModelId = model.id;
      return;
    }

    if (usingFallback && !loader) {
      showFallbackCanvas(true);
      updateFallbackBadge(true, 'cad.fallbackNotice');
      return;
    }

    const requestId = ++loadRequestId;
    const url = getModelUrl(model);

    if (!url) {
      showFallbackCanvas(true);
      usingFallback = true;
      updateFallbackBadge(true, 'cad.modelError');
      return;
    }

    // Serve immediately from cache if already parsed
    const cached = geometryCache.get(model.id);
    if (cached && loader) {
      usingFallback = false;
      showFallbackCanvas(false);
      updateFallbackBadge(false);
      setLoading(false);
      attachCachedGeometry(cached, model);
      return;
    }

    setLoading(true, safeT('cad.loading'));

    try {
      const rawGeometry = await new Promise((resolve, reject) => {
        loader.load(url, resolve, undefined, reject);
      });

      if (isDisposed || requestId !== loadRequestId) {
        rawGeometry?.dispose?.();
        return;
      }

      const entry = normalizeGeometry(rawGeometry, model);
      geometryCache.set(model.id, entry);

      usingFallback = false;
      showFallbackCanvas(false);
      updateFallbackBadge(false);
      setLoading(false);
      attachCachedGeometry(entry, model);
    } catch (err) {
      if (isDisposed || requestId !== loadRequestId) return;
      console.warn(`[CAD Viewer] Failed to load STL "${url}":`, err?.message || err);
      setLoading(false);
      usingFallback = true;
      fallbackGeom = buildCleanSchematicGeometry(detectArchetype(model));
      showFallbackCanvas(true);
      updateFallbackBadge(true, 'cad.modelError');
      updateTelemetry(model);
    }
  }

  /**
   * Switch render mode: 'shaded' | 'wireframe' | 'xray'.
   */
  function setMode(mode) {
    if (!VALID_MODES.has(mode)) return;
    currentMode = mode;
    syncControlStates();
    if (!usingFallback) {
      applyModeToActiveObject();
    }
  }

  /**
   * Update viewer theme immediately ('dark' | 'light').
   */
  function setTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    if (engineReady && !usingFallback) {
      applyThemeToScene();
    }
    if (fallbackNoticeEl && fallbackNoticeEl.style.display !== 'none') {
      updateFallbackBadge(true, fallbackNoticeKey);
    }
    if (loadingPill && loadingPill.style.display !== 'none') {
      setLoading(true);
    }
  }

  /**
   * Update language labels across tabs, telemetry, and fallback notices.
   */
  function setLanguage(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    renderTabs();
    updateTelemetry(currentModel);
    if (fallbackNoticeEl && fallbackNoticeEl.style.display !== 'none') {
      updateFallbackBadge(true, fallbackNoticeKey);
    }
    if (loadingPill && loadingPill.style.display !== 'none') {
      setLoading(true);
    }
  }

  /**
   * Smoothly reset camera to default isometric framing (or fallback view angles).
   */
  function resetCamera() {
    if (usingFallback) {
      fallbackYaw = 0.72;
      fallbackPitch = 0.56;
      fallbackZoom = 1.0;
      return;
    }
    if (!THREE || !camera || !controls) return;
    const cached = currentModel ? geometryCache.get(currentModel.id) : null;
    const iso = getIsoTarget(cached?.normalizedHeight || 1.2);
    cameraResetGoal = {
      pos: new THREE.Vector3(iso.pos.x, iso.pos.y, iso.pos.z),
      target: new THREE.Vector3(iso.target.x, iso.target.y, iso.target.z)
    };
  }

  /**
   * Resize renderer / fallback canvas to match container dimensions.
   */
  function resize() {
    if (!canvasContainer || isDisposed) return;
    const width = canvasContainer.clientWidth;
    const height = canvasContainer.clientHeight;
    if (!width || !height) return;

    if (renderer && camera && !usingFallback) {
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);
    }
    if (fallbackCanvas && usingFallback) {
      drawFallbackFrame();
    }
  }

  // Responsive resizing
  let resizeObserver = null;
  if (typeof ResizeObserver === 'function' && canvasContainer) {
    resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(canvasContainer);
  }
  window.addEventListener('resize', resize);

  // Initial UI render + async Three.js boot
  renderTabs();
  syncControlStates();
  bindEvents();
  updateTelemetry(currentModel);
  initEngine();

  return {
    loadModel,
    setMode,
    setTheme,
    setLanguage,
    resetCamera,
    resize
  };
}
