/**
 * UI Controller — Billy Christopher Zavellin Mechanical Engineering Portfolio
 * Modular Zero-Build ES Module
 */

const STORAGE_KEYS = {
  lang: 'bcz_portfolio_lang',
  theme: 'bcz_portfolio_theme',
  blueprint: 'bcz_portfolio_blueprint',
};

const DEFAULT_EMAIL = 'billyzavellin6097@gmail.com';
const MOBILE_BREAKPOINT = 1080;

/* -------------------------------------------------------------------------- */
/* Security & Helper Utilities                                                */
/* -------------------------------------------------------------------------- */

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeUrl(url) {
  const raw = String(url ?? '').trim();
  if (!raw) return '';
  if (
    raw.startsWith('./') ||
    raw.startsWith('../') ||
    raw.startsWith('/') ||
    raw.startsWith('#') ||
    raw.startsWith('mailto:') ||
    raw.startsWith('https://') ||
    raw.startsWith('http://')
  ) {
    return raw;
  }
  return '';
}

function readStorage(key, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return val === null ? fallback : val;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

async function copyToClipboard(text) {
  const value = String(text ?? '');
  if (!value) return false;

  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to legacy copy
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function padCoord(n) {
  const clamped = Math.max(0, Math.min(9999, Math.round(n)));
  return String(clamped).padStart(4, '0');
}

function getProjectSlug(project) {
  return String(project?.slug || project?.id || '');
}

function getProjectStatus(project) {
  const raw = String(project?.status || 'completed').toLowerCase().trim();
  return raw === 'in-progress' || raw === 'in_progress' || raw === 'ongoing'
    ? 'in-progress'
    : 'completed';
}

function getProjectSkills(project) {
  if (Array.isArray(project?.skillIds)) return project.skillIds;
  if (Array.isArray(project?.skills)) return project.skills;
  return [];
}

/* -------------------------------------------------------------------------- */
/* Inline CAD Schematic Blueprint Previews (for projects without cover image) */
/* -------------------------------------------------------------------------- */

function renderSchematicPreview(project, loc, lang) {
  const slug = getProjectSlug(project);
  const isReverse = slug === 'reverse-engineering' || project.hasLive3dCover;
  const isProsthetic = slug === 'cae-prosthetic-blade' || project.hasOngoingPlaceholder;

  const badgeLabel = isReverse
    ? (lang === 'id' ? '3D .STL SIAP INSPEKSI' : 'LIVE 3D .STL READY')
    : isProsthetic
      ? (lang === 'id' ? 'STUDI FEA BERJALAN' : 'ONGOING FEA STUDY')
      : (lang === 'id' ? 'SKEMATIK CAD' : 'CAD SCHEMATIC');

  const safeId = escapeHtml(slug || 'schem');

  if (isProsthetic) {
    return `
      <div class="project-cover-placeholder" style="padding:0; position:relative;">
        <svg viewBox="0 0 480 300" style="width:100%; height:100%; display:block;" role="img" aria-label="${escapeHtml(loc(project.title))}">
          <defs>
            <pattern id="g-${safeId}" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38bdf8" stroke-opacity="0.1" stroke-width="0.8"/>
            </pattern>
            <linearGradient id="stress-${safeId}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.9"/>
              <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.45"/>
            </linearGradient>
          </defs>
          <rect width="480" height="300" fill="#090d14"/>
          <rect width="480" height="300" fill="url(#g-${safeId})"/>
          <line x1="28" y1="242" x2="452" y2="242" stroke="#38bdf8" stroke-opacity="0.35" stroke-dasharray="6 4"/>
          <!-- Fixed support mount -->
          <rect x="92" y="42" width="44" height="18" rx="2" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="148" y="55" fill="#38bdf8" font-size="11" font-family="monospace">FIXED SUPPORT // IPC 6.13</text>
          <!-- J-shape running blade contour -->
          <path d="M 114 60 C 138 122, 144 190, 214 222 C 268 246, 330 240, 386 196"
                fill="none" stroke="url(#stress-${safeId})" stroke-width="16" stroke-linecap="round"/>
          <path d="M 114 60 C 138 122, 144 190, 214 222 C 268 246, 330 240, 386 196"
                fill="none" stroke="#e2e8f0" stroke-opacity="0.7" stroke-width="1" stroke-dasharray="4 3"/>
          <!-- GRF Load Vector -->
          <line x1="340" y1="282" x2="340" y2="226" stroke="#f59e0b" stroke-width="2.2"/>
          <polygon points="340,218 333,231 347,231" fill="#f59e0b"/>
          <text x="354" y="264" fill="#f59e0b" font-size="11" font-family="monospace">ISO 10328 (-15°/+20°)</text>
          <!-- Legend bar -->
          <rect x="28" y="44" width="12" height="84" rx="2" fill="url(#stress-${safeId})" stroke="#475569"/>
          <text x="46" y="56" fill="#cbd5e1" font-size="10" font-family="monospace">σ max</text>
          <text x="46" y="124" fill="#94a3b8" font-size="10" font-family="monospace">σ min</text>
          <text x="28" y="278" fill="#64748b" font-size="10" font-family="monospace">CFRP ORTHOTROPIC // TSAI-WU &amp; TSAI-HILL</text>
          <rect x="304" y="270" width="148" height="20" rx="3" fill="#f59e0b" fill-opacity="0.16" stroke="#f59e0b"/>
          <text x="378" y="284" fill="#fbbf24" font-size="10" font-family="monospace" font-weight="bold" text-anchor="middle">${escapeHtml(badgeLabel)}</text>
        </svg>
      </div>
    `;
  }

  return `
    <div class="project-cover-placeholder" style="padding:0; position:relative;">
      <svg viewBox="0 0 480 300" style="width:100%; height:100%; display:block;" role="img" aria-label="${escapeHtml(loc(project.title))}">
        <defs>
          <pattern id="g-${safeId}" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#38bdf8" stroke-opacity="0.1" stroke-width="0.8"/>
          </pattern>
        </defs>
        <rect width="480" height="300" fill="#090d14"/>
        <rect width="480" height="300" fill="url(#g-${safeId})"/>
        <g transform="translate(240, 148)" stroke-linecap="round" stroke-linejoin="round">
          <ellipse cx="0" cy="54" rx="138" ry="34" fill="none" stroke="#38bdf8" stroke-opacity="0.3" stroke-width="1.2" stroke-dasharray="6 4"/>
          <ellipse cx="0" cy="46" rx="102" ry="24" fill="none" stroke="#38bdf8" stroke-opacity="0.65" stroke-width="1.6"/>
          <!-- Wireframe Gear Silhouette -->
          <circle r="54" fill="#38bdf8" fill-opacity="0.06" stroke="#38bdf8" stroke-width="1.6"/>
          <circle r="38" fill="none" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="5 3"/>
          <circle r="18" fill="#090d14" stroke="#f59e0b" stroke-width="1.6"/>
          <g stroke="#38bdf8" stroke-width="1.6">
            <line x1="0" y1="-68" x2="0" y2="-54"/>
            <line x1="0" y1="54" x2="0" y2="68"/>
            <line x1="-68" y1="0" x2="-54" y2="0"/>
            <line x1="54" y1="0" x2="68" y2="0"/>
            <line x1="-48" y1="-48" x2="-38" y2="-38"/>
            <line x1="38" y1="38" x2="48" y2="48"/>
            <line x1="-48" y1="48" x2="-38" y2="38"/>
            <line x1="38" y1="-38" x2="48" y2="-48"/>
          </g>
          <line x1="0" y1="-92" x2="0" y2="92" stroke="#f59e0b" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="7 4 2 4"/>
          <circle cx="0" cy="0" r="3" fill="#f59e0b"/>
        </g>
        <text x="28" y="278" fill="#64748b" font-size="10" font-family="monospace">REVOPOINT → SOLIDWORKS → FDM (.STL)</text>
        <rect x="292" y="266" width="160" height="22" rx="3" fill="#38bdf8" fill-opacity="0.16" stroke="#38bdf8"/>
        <text x="372" y="281" fill="#7dd3fc" font-size="10" font-family="monospace" font-weight="bold" text-anchor="middle">${escapeHtml(badgeLabel)}</text>
      </svg>
    </div>
  `;
}

/* -------------------------------------------------------------------------- */
/* Main Exported Controller                                                   */
/* -------------------------------------------------------------------------- */

export function initPortfolioUI(deps = {}) {
  const {
    SITE_CONFIG = {},
    I18N = {},
    PROFILE_DATA = {},
    FEATURED_PROJECTS = [],
    SUPPORTING_PROJECTS = [],
    CAD_MODELS = [],
    initCadViewer,
    initCommandPalette,
  } = deps;

  const allProjects = [...FEATURED_PROJECTS, ...SUPPORTING_PROJECTS];
  const publicEmail = SITE_CONFIG.email || DEFAULT_EMAIL;

  const storedLang = readStorage(STORAGE_KEYS.lang, SITE_CONFIG.defaultLang || 'en');
  const storedTheme = readStorage(STORAGE_KEYS.theme, SITE_CONFIG.defaultTheme || 'dark');
  const storedBlueprint = readStorage(STORAGE_KEYS.blueprint, 'off');

  const state = {
    lang: storedLang === 'id' ? 'id' : 'en',
    theme: storedTheme === 'light' ? 'light' : 'dark',
    blueprint: storedBlueprint === 'on' ? 'on' : 'off',
    projectFilter: 'all',
    activeSkillId: null,
    activeProjectSlug: null,
    activeSectionId: 'hero',
    activeModelId: CAD_MODELS[0]?.id || null,
    expandedBranches: new Set(['projects', 'cad-studio']),
  };

  let cadViewer = null;
  let commandPalette = null;
  let scrollSpyObserver = null;

  /* ---------------------------------------------------------------------- */
  /* Translation & Localization Helpers                                     */
  /* ---------------------------------------------------------------------- */

  function t(key) {
    const langVal = I18N?.[state.lang]?.[key];
    if (langVal !== undefined) return langVal;
    const enVal = I18N?.en?.[key];
    if (enVal !== undefined) return enVal;
    return key;
  }

  function loc(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string' || typeof val === 'number') return String(val);
    if (typeof val === 'object') {
      if (val[state.lang] !== undefined && val[state.lang] !== null) return String(val[state.lang]);
      if (val.en !== undefined && val.en !== null) return String(val.en);
      if (val.id !== undefined && val.id !== null) return String(val.id);
    }
    return '';
  }

  /* ---------------------------------------------------------------------- */
  /* Toast Notifications                                                    */
  /* ---------------------------------------------------------------------- */

  function showToast(message, variant = 'info') {
    const container = document.getElementById('toast-container');
    if (!container || !message) return;

    const toast = document.createElement('div');
    const mod = variant === 'success' ? ' toast--success' : variant === 'warning' ? ' toast--warning' : '';
    toast.className = `toast${mod}`;
    toast.setAttribute('role', 'status');
    toast.textContent = String(message);
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.22s ease, transform 0.22s ease';
      window.setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 240);
    }, 3000);
  }

  /* ---------------------------------------------------------------------- */
  /* Apply Document Preferences                                             */
  /* ---------------------------------------------------------------------- */

  function applyRootPreferences() {
    const root = document.documentElement;
    root.lang = state.lang;
    root.setAttribute('data-theme', state.theme);
    root.setAttribute('data-blueprint', state.blueprint);

    const bpStateEl = document.getElementById('status-blueprint-state');
    if (bpStateEl) {
      bpStateEl.textContent = state.blueprint === 'on' ? t('status.blueprintOn') : t('status.blueprintOff');
    }

    const bpToggle = document.getElementById('blueprint-toggle');
    if (bpToggle) {
      const isOn = state.blueprint === 'on';
      bpToggle.setAttribute('aria-pressed', String(isOn));
      bpToggle.classList.toggle('is-active', isOn);
    }

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
      langToggle.textContent = state.lang.toUpperCase();
      langToggle.setAttribute('aria-label', state.lang === 'en' ? 'Switch to Bahasa Indonesia' : 'Switch to English');
    }

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(state.theme === 'light'));
    }
  }

  function applyStaticI18n() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const val = t(key);
      if (val === key) return;
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.setAttribute('placeholder', val);
      } else {
        el.textContent = val;
      }
    });
  }

  function setLanguage(nextLang) {
    const valid = nextLang === 'id' ? 'id' : 'en';
    if (valid === state.lang) return;
    state.lang = valid;
    writeStorage(STORAGE_KEYS.lang, valid);
    applyRootPreferences();
    applyStaticI18n();
    renderAll();

    if (state.activeProjectSlug) {
      const proj = findProjectBySlug(state.activeProjectSlug);
      if (proj) renderCaseStudyDrawerContent(proj);
    }

    cadViewer?.setLanguage?.(valid);
    commandPalette?.setLanguage?.(valid);
    showToast(t('toast.langSwitched'), 'info');
  }

  function toggleLanguage() {
    setLanguage(state.lang === 'en' ? 'id' : 'en');
  }

  function setTheme(nextTheme) {
    const valid = nextTheme === 'light' ? 'light' : 'dark';
    state.theme = valid;
    writeStorage(STORAGE_KEYS.theme, valid);
    applyRootPreferences();
    cadViewer?.setTheme?.(valid);
    showToast(t('toast.themeSwitched'), 'info');
  }

  function toggleTheme() {
    setTheme(state.theme === 'dark' ? 'light' : 'dark');
  }

  function toggleBlueprint() {
    state.blueprint = state.blueprint === 'on' ? 'off' : 'on';
    writeStorage(STORAGE_KEYS.blueprint, state.blueprint);
    applyRootPreferences();
    showToast(state.blueprint === 'on' ? t('toast.blueprintOn') : t('toast.blueprintOff'), 'info');
  }

  /* ---------------------------------------------------------------------- */
  /* Lookup Helpers                                                         */
  /* ---------------------------------------------------------------------- */

  function findProjectBySlug(slug) {
    if (!slug) return null;
    return allProjects.find((p) => getProjectSlug(p) === slug) || null;
  }

  function findSkillById(skillId) {
    const groups = PROFILE_DATA.skillGroups || [];
    for (const group of groups) {
      for (const skill of group.skills || []) {
        if (skill.id === skillId) return skill;
      }
    }
    return null;
  }

  function getMatchedProjectsCount(skillId) {
    return allProjects.filter((p) => getProjectSkills(p).includes(skillId)).length;
  }

  /* ---------------------------------------------------------------------- */
  /* Navigation, Mobile Tree Drawer & CAD Model Jump                        */
  /* ---------------------------------------------------------------------- */

  function setMobileTreeOpen(isOpen) {
    const sidebar = document.getElementById('feature-tree-sidebar');
    const backdrop = document.getElementById('feature-tree-backdrop');
    const toggle = document.getElementById('mobile-tree-toggle');
    sidebar?.classList.toggle('is-open', isOpen);
    backdrop?.classList.toggle('is-open', isOpen);
    toggle?.setAttribute('aria-expanded', String(isOpen));
  }

  function scrollToSection(sectionId) {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.innerWidth < MOBILE_BREAKPOINT) setMobileTreeOpen(false);
  }

  function inspectCadModel(modelId) {
    if (!modelId) return;
    state.activeModelId = modelId;
    if (state.activeProjectSlug) closeProjectDrawer({ clearHash: true });
    scrollToSection('cad-studio');
    renderFeatureTree();

    window.setTimeout(() => {
      cadViewer?.loadModel?.(modelId);
    }, 160);
  }

  /* ---------------------------------------------------------------------- */
  /* SOLIDWORKS-Style Feature Tree (#feature-tree-nav)                      */
  /* ---------------------------------------------------------------------- */

  function renderFeatureTree() {
    const nav = document.getElementById('feature-tree-nav');
    if (!nav) return;

    const projCollapsed = !state.expandedBranches.has('projects');
    const cadCollapsed = !state.expandedBranches.has('cad-studio');

    const projectLeaves = FEATURED_PROJECTS.map((project) => {
      const slug = getProjectSlug(project);
      const isActive = state.activeProjectSlug === slug;
      const dotClass = getProjectStatus(project) === 'in-progress' ? 'tree-dot--amber' : 'tree-dot--green';
      return `
        <button type="button" class="tree-link${isActive ? ' is-active' : ''}" data-tree-project="${escapeHtml(slug)}" title="${escapeHtml(loc(project.title))}">
          <span class="tree-item-label">
            <span class="tree-dot ${dotClass}" aria-hidden="true"></span>
            <span>${escapeHtml(loc(project.title))}</span>
          </span>
        </button>
      `;
    }).join('');

    const modelLeaves = CAD_MODELS.map((model) => {
      const id = String(model.id || '');
      const isActive = state.activeModelId === id;
      return `
        <button type="button" class="tree-link${isActive ? ' is-active' : ''}" data-tree-model="${escapeHtml(id)}" title="${escapeHtml(loc(model.title || model.label))}">
          <span class="tree-item-label">
            <span class="tree-dot tree-dot--cyan" aria-hidden="true"></span>
            <span>${escapeHtml(loc(model.label || model.title))}</span>
          </span>
          <span class="tree-count">.STL</span>
        </button>
      `;
    }).join('');

    nav.innerHTML = `
      <div class="tree-group">
        <a href="#hero" class="tree-node${state.activeSectionId === 'hero' ? ' is-active' : ''}" data-tree-section="hero">
          <span class="tree-node-label">
            <span class="tree-dot tree-dot--amber" aria-hidden="true"></span>
            <span>${escapeHtml(t('tree.hero'))}</span>
          </span>
        </a>
        <a href="#credentials" class="tree-node${state.activeSectionId === 'credentials' ? ' is-active' : ''}" data-tree-section="credentials">
          <span class="tree-node-label">
            <span class="tree-dot tree-dot--amber" aria-hidden="true"></span>
            <span>${escapeHtml(t('tree.credentials'))}</span>
          </span>
        </a>
      </div>

      <div class="tree-group${projCollapsed ? ' is-collapsed' : ''}">
        <button type="button" class="tree-group-header" data-branch-toggle="projects" aria-expanded="${!projCollapsed}">
          <span class="tree-caret" aria-hidden="true">▾</span>
          <span>${escapeHtml(t('tree.projects'))}</span>
          <span class="tree-count" style="margin-left:auto">[${FEATURED_PROJECTS.length}]</span>
        </button>
        <div class="tree-children">
          <a href="#projects" class="tree-link${state.activeSectionId === 'projects' && !state.activeProjectSlug ? ' is-active' : ''}" data-tree-section="projects">
            <span class="tree-item-label">
              <span class="tree-dot" aria-hidden="true"></span>
              <span>${escapeHtml(state.lang === 'id' ? 'Semua Proyek' : 'All Projects')}</span>
            </span>
          </a>
          ${projectLeaves}
        </div>
      </div>

      <div class="tree-group${cadCollapsed ? ' is-collapsed' : ''}">
        <button type="button" class="tree-group-header" data-branch-toggle="cad-studio" aria-expanded="${!cadCollapsed}">
          <span class="tree-caret" aria-hidden="true">▾</span>
          <span>${escapeHtml(t('tree.cadStudio'))}</span>
          <span class="tree-count" style="margin-left:auto">[${CAD_MODELS.length}]</span>
        </button>
        <div class="tree-children">
          <a href="#cad-studio" class="tree-link${state.activeSectionId === 'cad-studio' ? ' is-active' : ''}" data-tree-section="cad-studio">
            <span class="tree-item-label">
              <span class="tree-dot" aria-hidden="true"></span>
              <span>${escapeHtml(state.lang === 'id' ? 'Buka Viewport 3D' : 'Open 3D Viewport')}</span>
            </span>
          </a>
          ${modelLeaves}
        </div>
      </div>

      <div class="tree-group">
        <a href="#skills" class="tree-node${state.activeSectionId === 'skills' ? ' is-active' : ''}" data-tree-section="skills">
          <span class="tree-node-label">
            <span class="tree-dot tree-dot--cyan" aria-hidden="true"></span>
            <span>${escapeHtml(t('tree.skills'))}</span>
          </span>
        </a>
        <a href="#timeline" class="tree-node${state.activeSectionId === 'timeline' ? ' is-active' : ''}" data-tree-section="timeline">
          <span class="tree-node-label">
            <span class="tree-dot" aria-hidden="true"></span>
            <span>${escapeHtml(t('tree.timeline'))}</span>
          </span>
        </a>
        <a href="#contact" class="tree-node${state.activeSectionId === 'contact' ? ' is-active' : ''}" data-tree-section="contact">
          <span class="tree-node-label">
            <span class="tree-dot tree-dot--green" aria-hidden="true"></span>
            <span>${escapeHtml(t('tree.contact'))}</span>
          </span>
        </a>
      </div>
    `;
  }

  function updateActiveSectionUI(sectionId) {
    state.activeSectionId = sectionId;
    document.querySelectorAll('#feature-tree-nav [data-tree-section]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-tree-section') === sectionId);
    });
    const statusNode = document.getElementById('status-active-node');
    if (statusNode) statusNode.textContent = sectionId;
  }

  function initScrollSpy() {
    scrollSpyObserver?.disconnect();
    const ids = ['hero', 'credentials', 'projects', 'cad-studio', 'skills', 'timeline', 'contact'];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver !== 'function') return;

    scrollSpyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) updateActiveSectionUI(visible[0].target.id);
      },
      { rootMargin: '-18% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => scrollSpyObserver.observe(sec));
  }

  /* ---------------------------------------------------------------------- */
  /* Render: Hero Metrics                                                   */
  /* ---------------------------------------------------------------------- */

  function renderHeroMetrics() {
    const container = document.getElementById('hero-metrics');
    if (!container) return;

    const metrics = PROFILE_DATA.heroMetrics || [];
    container.innerHTML = metrics
      .map(
        (m) => `
          <div class="kpi-card cad-card">
            <div class="kpi-value">${escapeHtml(loc(m.value))}</div>
            <div class="kpi-label">${escapeHtml(loc(m.label))}</div>
            ${m.sub ? `<div class="kpi-sub">${escapeHtml(loc(m.sub))}</div>` : ''}
          </div>
        `
      )
      .join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Render: Certifications & Award                                         */
  /* ---------------------------------------------------------------------- */

  function renderCertifications() {
    const container = document.getElementById('certifications-grid');
    if (!container) return;

    const certs = PROFILE_DATA.certifications || [];
    const defaultVerify = SITE_CONFIG.virtualTesterUrl || 'https://3dexperience.virtualtester.com/';

    container.innerHTML = certs
      .map((cert) => {
        const tier = String(cert.tier || 'associate').toLowerCase();
        const isPro = tier === 'professional';
        const isAward = tier === 'award';
        const cardClass = isPro ? ' cert-card--pro is-featured' : isAward ? ' cert-card--award' : '';
        const tierLabel = isPro
          ? t('credentials.tierPro')
          : isAward
            ? t('credentials.tierAward')
            : t('credentials.tierAssoc');
        const credId = String(cert.credentialId || '');
        const verifyUrl = safeUrl(cert.verifyUrl || (isAward ? '' : defaultVerify));

        return `
          <article class="cert-card cad-card${cardClass}" data-tier="${escapeHtml(tier)}">
            <div>
              <div class="cert-top">
                <span class="cert-tier-badge">${escapeHtml(tierLabel)}</span>
                <span class="cert-code">${escapeHtml(cert.code || '')}</span>
              </div>
              <h3 class="cert-title">${escapeHtml(loc(cert.name))}</h3>
              <p class="cert-issuer">${escapeHtml(loc(cert.issuer))}</p>
              ${cert.scope ? `<p class="cert-issuer" style="margin-top:6px; font-size:0.78rem; color:var(--text-muted);">${escapeHtml(loc(cert.scope))}</p>` : ''}
            </div>

            <div style="display:flex; flex-direction:column; gap:8px;">
              ${
                credId
                  ? `<div class="cert-id-row">
                       <span class="cert-id-value" title="${escapeHtml(credId)}">${escapeHtml(credId)}</span>
                       <button type="button" class="cert-copy-btn" data-copy-cert="${escapeHtml(credId)}">${escapeHtml(t('credentials.copyId'))}</button>
                     </div>`
                  : ''
              }
              ${
                verifyUrl
                  ? `<a class="btn btn-ghost btn-sm" style="width:100%;" href="${escapeHtml(verifyUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('credentials.verifyPortal'))} ↗</a>`
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Render: Project Filters                                                */
  /* ---------------------------------------------------------------------- */

  function renderProjectFilters() {
    const container = document.getElementById('project-filters');
    if (!container) return;

    const total = FEATURED_PROJECTS.length;
    const completed = FEATURED_PROJECTS.filter((p) => getProjectStatus(p) === 'completed').length;
    const inProgress = FEATURED_PROJECTS.filter((p) => getProjectStatus(p) === 'in-progress').length;

    const pills = [
      { id: 'all', label: `${t('projects.filterAll')} (${total})` },
      { id: 'completed', label: `${t('projects.filterCompleted')} (${completed})` },
      { id: 'in-progress', label: `${t('projects.filterInProgress')} (${inProgress})` },
    ];

    container.innerHTML = pills
      .map(
        (pill) => `
          <button
            type="button"
            class="filter-btn${state.projectFilter === pill.id ? ' is-active' : ''}"
            data-filter="${escapeHtml(pill.id)}"
            aria-pressed="${state.projectFilter === pill.id}"
          >${escapeHtml(pill.label)}</button>
        `
      )
      .join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Render: Featured Projects Grid                                         */
  /* ---------------------------------------------------------------------- */

  function renderProjectsGrid() {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const filtered = FEATURED_PROJECTS.filter((project) => {
      if (state.projectFilter === 'all') return true;
      return getProjectStatus(project) === state.projectFilter;
    });

    if (!filtered.length) {
      container.innerHTML = `<p style="color:var(--text-muted); font-family:var(--font-mono);">${escapeHtml(t('projects.noMatches'))}</p>`;
      return;
    }

    container.innerHTML = filtered
      .map((project) => {
        const slug = getProjectSlug(project);
        const status = getProjectStatus(project);
        const statusText = status === 'in-progress' ? t('projects.statusInProgress') : t('projects.statusCompleted');
        const skills = getProjectSkills(project);
        const isMatched = !state.activeSkillId || skills.includes(state.activeSkillId);
        const filterClass = state.activeSkillId
          ? isMatched
            ? ' is-highlighted'
            : ' is-filtered-out'
          : '';

        const useCoverImg = Boolean(project.coverImage) && !project.hasOngoingPlaceholder;
        const coverSrc = useCoverImg ? safeUrl(project.coverImage) : '';

        const mediaInner = coverSrc
          ? `<img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(loc(project.title))}" loading="lazy">`
          : renderSchematicPreview(project, loc, state.lang);

        const metricsHtml = (project.metrics || [])
          .slice(0, 3)
          .map((m) => `<span class="metric-chip">${escapeHtml(loc(m.value))}</span>`)
          .join('');

        const toolsHtml = (project.tools || [])
          .slice(0, 4)
          .map((tool) => `<span class="tool-tag">${escapeHtml(loc(tool))}</span>`)
          .join('');

        const inspect3dBtn = project.cadModelId
          ? `<button type="button" class="btn btn-cyan btn-sm" data-inspect-model="${escapeHtml(project.cadModelId)}">${escapeHtml(t('projects.inspect3d'))}</button>`
          : '';

        return `
          <article class="project-card cad-card${filterClass}" data-open-project="${escapeHtml(slug)}" tabindex="0" role="button" aria-label="${escapeHtml(loc(project.title))}">
            <div class="project-cover">
              ${mediaInner}
              <div class="project-status-overlay">
                <span class="status-badge status-badge--${status}" data-status="${status}">${escapeHtml(statusText)}</span>
                <span class="project-code-tag">${escapeHtml(project.year || '2026')}</span>
              </div>
            </div>
            <div class="project-body">
              <div class="project-category">${escapeHtml(loc(project.category))}</div>
              <h3 class="project-title">${escapeHtml(loc(project.title))}</h3>
              <p class="project-summary">${escapeHtml(loc(project.tagline || project.summary))}</p>
              ${metricsHtml ? `<div class="project-metrics">${metricsHtml}</div>` : ''}
              ${toolsHtml ? `<div class="project-tools">${toolsHtml}</div>` : ''}
              <div class="project-footer">
                <span>${escapeHtml(t('projects.openCaseStudy'))} →</span>
                ${inspect3dBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Render: Supporting Projects Grid                                       */
  /* ---------------------------------------------------------------------- */

  function renderSupportingGrid() {
    const container = document.getElementById('supporting-grid');
    if (!container) return;

    container.innerHTML = SUPPORTING_PROJECTS.map((project) => {
      const slug = getProjectSlug(project);
      const skills = getProjectSkills(project);
      const isMatched = !state.activeSkillId || skills.includes(state.activeSkillId);
      const filterClass = state.activeSkillId
        ? isMatched
          ? ' is-highlighted'
          : ' is-filtered-out'
        : '';

      const toolsHtml = (project.tools || [])
        .slice(0, 3)
        .map((tool) => `<span class="tool-tag">${escapeHtml(loc(tool))}</span>`)
        .join('');

      return `
        <article class="supporting-card cad-card${filterClass}" data-open-project="${escapeHtml(slug)}" tabindex="0" role="button">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <span class="project-category" style="font-size:0.65rem;">${escapeHtml(loc(project.category))}</span>
            ${project.cadModelId ? `<span class="tool-tag" style="color:var(--accent-cyan); border-color:var(--accent-cyan);">.STL</span>` : `<span class="tool-tag">${escapeHtml(project.year || '')}</span>`}
          </div>
          <h4>${escapeHtml(loc(project.title))}</h4>
          <p>${escapeHtml(loc(project.summary || project.tagline))}</p>
          ${toolsHtml ? `<div class="project-tools">${toolsHtml}</div>` : ''}
          ${
            project.cadModelId
              ? `<div style="margin-top:6px;">
                   <button type="button" class="btn btn-cyan btn-sm" data-inspect-model="${escapeHtml(project.cadModelId)}">${escapeHtml(t('projects.inspect3d'))}</button>
                 </div>`
              : ''
          }
        </article>
      `;
    }).join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Render: Skills Matrix & Evidence Cross-Filter Banner                   */
  /* ---------------------------------------------------------------------- */

  function renderSkillsMatrix() {
    const container = document.getElementById('skills-matrix');
    if (!container) return;

    const groups = PROFILE_DATA.skillGroups || [];
    container.innerHTML = groups
      .map((group) => {
        const skills = group.skills || [];
        const chipsHtml = skills
          .map((skill) => {
            const count = Array.isArray(skill.projectIds)
              ? skill.projectIds.length
              : getMatchedProjectsCount(skill.id);
            const active = state.activeSkillId === skill.id;
            return `
              <button
                type="button"
                class="skill-chip${active ? ' is-active' : ''}"
                data-skill-id="${escapeHtml(skill.id)}"
                aria-pressed="${active}"
                title="${escapeHtml(loc(skill.level))}"
              >
                <span>${escapeHtml(loc(skill.name))}</span>
                <span class="skill-chip-count">[${count}]</span>
              </button>
            `;
          })
          .join('');

        return `
          <section class="skill-group cad-card">
            <div class="skill-group-head">
              <h3 class="skill-group-title">${escapeHtml(loc(group.title))}</h3>
              <span class="skill-group-tag">${skills.length} ${escapeHtml(state.lang === 'id' ? 'keahlian' : 'skills')}</span>
            </div>
            <div class="skill-chips">${chipsHtml}</div>
          </section>
        `;
      })
      .join('');
  }

  function updateSkillFilterUI() {
    const banner = document.getElementById('active-skill-banner');
    const statusFilter = document.getElementById('status-filter-state');

    if (state.activeSkillId) {
      const skillObj = findSkillById(state.activeSkillId);
      const label = skillObj ? loc(skillObj.name) : state.activeSkillId;
      const count = getMatchedProjectsCount(state.activeSkillId);

      if (banner) {
        banner.hidden = false;
        banner.classList.remove('is-hidden');
        banner.innerHTML = `
          <span>
            ${escapeHtml(t('projects.filterBannerPrefix'))}
            <strong style="color:var(--accent-amber);">${escapeHtml(label)}</strong>
            — ${count} ${escapeHtml(t('projects.filterBannerSuffix'))}
          </span>
          <button type="button" class="skill-banner-clear" id="clear-skill-filter">${escapeHtml(t('projects.clearFilter'))}</button>
        `;
      }

      if (statusFilter) {
        statusFilter.textContent = `FILTER: ${label} (${count})`;
      }
    } else {
      if (banner) {
        banner.hidden = true;
        banner.classList.add('is-hidden');
        banner.innerHTML = '';
      }
      if (statusFilter) {
        statusFilter.textContent = t('status.filterNone');
      }
    }

    renderProjectsGrid();
    renderSupportingGrid();
    renderSkillsMatrix();
  }

  function toggleSkillFilter(skillId, { scrollToProjects = false } = {}) {
    if (!skillId) {
      state.activeSkillId = null;
      showToast(t('toast.filterCleared'), 'info');
    } else if (state.activeSkillId === skillId) {
      state.activeSkillId = null;
      showToast(t('toast.filterCleared'), 'info');
    } else {
      state.activeSkillId = skillId;
    }

    updateSkillFilterUI();
    if (scrollToProjects && state.activeSkillId) {
      scrollToSection('projects');
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Render: Timeline                                                       */
  /* ---------------------------------------------------------------------- */

  function renderTimeline() {
    const container = document.getElementById('timeline-list');
    if (!container) return;

    const items = PROFILE_DATA.timeline || [];
    container.innerHTML = items
      .map((item, idx) => {
        const isHighlight = idx < 2;
        return `
          <article class="timeline-item cad-card${isHighlight ? ' timeline-item--highlight' : ''}">
            <div class="timeline-top">
              <span class="timeline-period">${escapeHtml(loc(item.period))}</span>
              ${item.category ? `<span class="timeline-type">${escapeHtml(loc(item.category))}</span>` : ''}
            </div>
            <h3 class="timeline-role">${escapeHtml(loc(item.title))}</h3>
            <div class="timeline-org">${escapeHtml(loc(item.org))}</div>
            ${item.description ? `<p style="margin-top:8px; font-size:var(--text-sm); color:var(--text-secondary); line-height:1.58;">${escapeHtml(loc(item.description))}</p>` : ''}
          </article>
        `;
      })
      .join('');
  }

  /* ---------------------------------------------------------------------- */
  /* Contact & LinkedIn Graceful Handling                                   */
  /* ---------------------------------------------------------------------- */

  function wireContactInfo() {
    const emailDisplay = document.getElementById('contact-email-display');
    if (emailDisplay) emailDisplay.textContent = publicEmail;

    const mailto = document.getElementById('contact-mailto');
    if (mailto) mailto.setAttribute('href', `mailto:${publicEmail}`);

    const linkedinUrl = safeUrl(SITE_CONFIG.linkedinUrl || '');
    ['hero-linkedin-btn', 'contact-linkedin'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (linkedinUrl) {
        el.setAttribute('href', linkedinUrl);
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      } else {
        el.setAttribute('href', '#contact');
        el.removeAttribute('target');
      }
    });
  }

  async function handleCopyEmail() {
    const ok = await copyToClipboard(publicEmail);
    showToast(ok ? t('toast.emailCopied') : 'Copy failed — please copy manually.', ok ? 'success' : 'warning');
  }

  async function handleCopyCertId(certOrId) {
    const credId = typeof certOrId === 'string' ? certOrId : String(certOrId?.credentialId || '');
    if (!credId) return;
    const ok = await copyToClipboard(credId);
    showToast(ok ? `${t('toast.certCopied')}: ${credId}` : 'Copy failed.', ok ? 'success' : 'warning');
  }

  function handleLinkedinClick(event) {
    const linkedinUrl = safeUrl(SITE_CONFIG.linkedinUrl || '');
    if (!linkedinUrl) {
      event.preventDefault();
      showToast(t('toast.linkedinMissing'), 'warning');
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Deep-Link Case Study Drawer (#project/<slug>)                          */
  /* ---------------------------------------------------------------------- */

  function renderCaseStudyDrawerContent(project) {
    const body = document.getElementById('drawer-content');
    if (!body || !project) return;

    const slug = getProjectSlug(project);
    const status = getProjectStatus(project);
    const statusLabel = status === 'in-progress' ? t('projects.statusInProgress') : t('projects.statusCompleted');

    const metricsHtml = (project.metrics || [])
      .map(
        (m) => `
          <div class="telemetry-row">
            <span>${escapeHtml(loc(m.label))}</span>
            <strong>${escapeHtml(loc(m.value))}</strong>
          </div>
        `
      )
      .join('');

    const ongoingText = loc(project.ongoingPlaceholder || project.ongoingNotice);
    const ongoingHtml =
      status === 'in-progress' && ongoingText
        ? `<div class="drawer-ongoing-box" role="note">
             <strong style="color:var(--accent-amber); display:block; margin-bottom:4px; font-family:var(--font-mono); font-size:0.75rem;">${escapeHtml(t('drawer.ongoingNotice'))}</strong>
             <span>${escapeHtml(ongoingText)}</span>
           </div>`
        : '';

    const sectionDefs = [
      { key: 'problem', label: t('drawer.problem') },
      { key: 'constraints', label: t('drawer.constraints') },
      { key: 'design', label: t('drawer.design') },
      { key: 'analysis', label: t('drawer.analysis') },
      { key: 'results', label: t('drawer.results') },
    ];

    const sectionsHtml = sectionDefs
      .filter((s) => Boolean(project[s.key]))
      .map(
        (s) => `
          <section class="drawer-section">
            <h4>${escapeHtml(s.label)}</h4>
            <p>${escapeHtml(loc(project[s.key]))}</p>
          </section>
        `
      )
      .join('');

    const coverFallback =
      !sectionsHtml && project.coverImage
        ? `<div class="drawer-gallery">
             <figure class="drawer-gallery-item" data-lightbox-src="${escapeHtml(safeUrl(project.coverImage))}" data-lightbox-caption="${escapeHtml(loc(project.title))}" tabindex="0" role="button">
               <img src="${escapeHtml(safeUrl(project.coverImage))}" alt="${escapeHtml(loc(project.title))}" loading="lazy">
               <figcaption class="drawer-gallery-caption">${escapeHtml(loc(project.title))}</figcaption>
             </figure>
           </div>`
        : '';

    const summaryOnlyHtml =
      !sectionsHtml && project.summary
        ? `<section class="drawer-section"><h4>${escapeHtml(t('drawer.design'))}</h4><p>${escapeHtml(loc(project.summary))}</p></section>${coverFallback}`
        : '';

    const gallery = Array.isArray(project.gallery) ? project.gallery : [];
    const galleryHtml = gallery.length
      ? `<section>
           <h4 style="font-family:var(--font-mono); font-size:var(--text-xs); text-transform:uppercase; letter-spacing:0.08em; color:var(--accent-amber); margin-bottom:10px;">${escapeHtml(t('drawer.gallery'))}</h4>
           <div class="drawer-gallery">
             ${gallery
               .map((item) => {
                 const src = safeUrl(item.src);
                 const cap = loc(item.caption || project.title);
                 if (!src) return '';
                 return `
                   <figure class="drawer-gallery-item" data-lightbox-src="${escapeHtml(src)}" data-lightbox-caption="${escapeHtml(cap)}" tabindex="0" role="button">
                     <img src="${escapeHtml(src)}" alt="${escapeHtml(cap)}" loading="lazy">
                     <figcaption class="drawer-gallery-caption">${escapeHtml(cap)}</figcaption>
                   </figure>
                 `;
               })
               .join('')}
           </div>
         </section>`
      : '';

    const toolsHtml = (project.tools || [])
      .map((tool) => `<span class="tool-tag">${escapeHtml(loc(tool))}</span>`)
      .join('');

    body.innerHTML = `
      <header style="display:flex; flex-direction:column; gap:12px;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:8px;">
          <span class="status-badge status-badge--${status}" data-status="${status}">${escapeHtml(statusLabel)}</span>
          <span class="project-category">${escapeHtml(loc(project.category))}</span>
          ${project.year ? `<span class="tool-tag">${escapeHtml(project.year)}</span>` : ''}
        </div>
        <h2 style="font-size:clamp(1.4rem, 2.5vw, 1.85rem); line-height:1.2;">${escapeHtml(loc(project.title))}</h2>
        <p style="color:var(--text-secondary); font-size:var(--text-base); line-height:1.58;">${escapeHtml(loc(project.tagline || project.summary))}</p>
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:4px;">
          <button type="button" class="btn btn-secondary btn-sm" data-copy-project-link="${escapeHtml(slug)}">${escapeHtml(t('drawer.copyLink'))}</button>
          ${
            project.cadModelId
              ? `<button type="button" class="btn btn-cyan btn-sm" data-inspect-model="${escapeHtml(project.cadModelId)}">${escapeHtml(t('drawer.inspect3d'))}</button>`
              : ''
          }
        </div>
      </header>

      ${metricsHtml ? `<div class="telemetry-specs">${metricsHtml}</div>` : ''}
      ${ongoingHtml}
      ${sectionsHtml || summaryOnlyHtml}
      ${galleryHtml}
      ${
        toolsHtml
          ? `<section class="drawer-section" style="border-left-color:var(--accent-amber);">
               <h4>${escapeHtml(t('drawer.tools'))}</h4>
               <div class="project-tools" style="padding-top:0;">${toolsHtml}</div>
             </section>`
          : ''
      }
    `;
  }

  function openProjectDrawer(slug, { updateHash = true } = {}) {
    const project = findProjectBySlug(slug);
    const drawer = document.getElementById('project-drawer');
    if (!project || !drawer) return;

    state.activeProjectSlug = getProjectSlug(project);
    renderCaseStudyDrawerContent(project);

    drawer.hidden = false;
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (updateHash) {
      const targetHash = `#project/${encodeURIComponent(state.activeProjectSlug)}`;
      if (window.location.hash !== targetHash) {
        try {
          window.history.pushState(null, '', targetHash);
        } catch {
          window.location.hash = targetHash;
        }
      }
    }

    if (window.innerWidth < MOBILE_BREAKPOINT) setMobileTreeOpen(false);
    renderFeatureTree();
  }

  function closeProjectDrawer({ clearHash = true } = {}) {
    const drawer = document.getElementById('project-drawer');
    if (!drawer) return;

    state.activeProjectSlug = null;
    drawer.hidden = true;
    drawer.setAttribute('aria-hidden', 'true');

    const cvOpen = !document.getElementById('cv-modal')?.hidden;
    const lbOpen = !document.getElementById('lightbox-modal')?.hidden;
    if (!cvOpen && !lbOpen) document.body.style.overflow = '';

    if (clearHash && window.location.hash.startsWith('#project/')) {
      try {
        window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      } catch {
        window.location.hash = '';
      }
    }
    renderFeatureTree();
  }

  function handleHashRoute() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#project/')) {
      const slug = decodeURIComponent(hash.slice('#project/'.length));
      if (slug && findProjectBySlug(slug)) {
        openProjectDrawer(slug, { updateHash: false });
      }
    } else if (state.activeProjectSlug) {
      closeProjectDrawer({ clearHash: false });
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Live CV Modal (#cv-modal)                                              */
  /* ---------------------------------------------------------------------- */

  function openCvModal() {
    const modal = document.getElementById('cv-modal');
    if (!modal) return;
    const iframe = document.getElementById('cv-iframe');
    if (iframe) {
      const src = iframe.getAttribute('src') || '';
      if (!src || !src.includes('cv.html')) iframe.setAttribute('src', './cv.html');
    }
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCvModal() {
    const modal = document.getElementById('cv-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    const drawerOpen = !document.getElementById('project-drawer')?.hidden;
    const lbOpen = !document.getElementById('lightbox-modal')?.hidden;
    if (!drawerOpen && !lbOpen) document.body.style.overflow = '';
  }

  function printCvModal() {
    const iframe = document.getElementById('cv-iframe');
    try {
      if (iframe?.contentWindow) {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();
        return;
      }
    } catch {
      // Fallback to new tab if cross-origin/sandbox blocks print
    }
    window.open('./cv.html', '_blank', 'noopener,noreferrer');
  }

  /* ---------------------------------------------------------------------- */
  /* Evidence Lightbox (#lightbox-modal)                                    */
  /* ---------------------------------------------------------------------- */

  function openLightbox(src, caption = '') {
    const modal = document.getElementById('lightbox-modal');
    if (!modal || !src) return;
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');
    if (img) {
      img.setAttribute('src', src);
      img.setAttribute('alt', caption);
    }
    if (cap) cap.textContent = caption;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    const drawerOpen = !document.getElementById('project-drawer')?.hidden;
    const cvOpen = !document.getElementById('cv-modal')?.hidden;
    if (!drawerOpen && !cvOpen) document.body.style.overflow = '';
  }

  /* ---------------------------------------------------------------------- */
  /* Live CAD Status Bar Telemetry                                          */
  /* ---------------------------------------------------------------------- */

  function initStatusBarTelemetry() {
    const coordsEl = document.getElementById('status-coords');
    const scrollEl = document.getElementById('status-scroll-pct');

    let mouseRaf = false;
    let lastX = 0;
    let lastY = 0;

    if (coordsEl) {
      window.addEventListener(
        'mousemove',
        (event) => {
          lastX = event.clientX;
          lastY = event.clientY;
          if (mouseRaf) return;
          mouseRaf = true;
          requestAnimationFrame(() => {
            coordsEl.textContent = `X: ${padCoord(lastX)} mm  Y: ${padCoord(lastY)} mm`;
            mouseRaf = false;
          });
        },
        { passive: true }
      );
    }

    let scrollRaf = false;
    const updateScroll = () => {
      if (!scrollEl) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
      scrollEl.textContent = `${pct}%`;
    };

    if (scrollEl) {
      updateScroll();
      window.addEventListener(
        'scroll',
        () => {
          if (scrollRaf) return;
          scrollRaf = true;
          requestAnimationFrame(() => {
            updateScroll();
            scrollRaf = false;
          });
        },
        { passive: true }
      );
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Event Binding & Delegation                                             */
  /* ---------------------------------------------------------------------- */

  function bindEvents() {
    document.getElementById('blueprint-toggle')?.addEventListener('click', toggleBlueprint);
    document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);
    document.getElementById('lang-toggle')?.addEventListener('click', toggleLanguage);

    // Mobile Feature Tree drawer controls
    document.getElementById('mobile-tree-toggle')?.addEventListener('click', () => {
      const sidebar = document.getElementById('feature-tree-sidebar');
      setMobileTreeOpen(!sidebar?.classList.contains('is-open'));
    });
    document.getElementById('feature-tree-close')?.addEventListener('click', () => setMobileTreeOpen(false));
    document.getElementById('feature-tree-backdrop')?.addEventListener('click', () => setMobileTreeOpen(false));

    // CV Modal triggers
    ['open-cv-btn', 'hero-cv-btn', 'contact-cv-btn'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', (e) => {
        e.preventDefault();
        openCvModal();
      });
    });
    document.getElementById('cv-print-btn')?.addEventListener('click', printCvModal);
    document.getElementById('cv-modal-close')?.addEventListener('click', closeCvModal);
    document.getElementById('cv-modal-backdrop')?.addEventListener('click', closeCvModal);

    // Drawer close
    document.getElementById('drawer-close')?.addEventListener('click', () => closeProjectDrawer());
    document.getElementById('drawer-backdrop')?.addEventListener('click', () => closeProjectDrawer());

    // Lightbox close
    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    document.getElementById('lightbox-backdrop')?.addEventListener('click', closeLightbox);

    // Contact & LinkedIn
    document.getElementById('hero-copy-email-btn')?.addEventListener('click', handleCopyEmail);
    document.getElementById('contact-copy-email')?.addEventListener('click', handleCopyEmail);
    document.getElementById('hero-linkedin-btn')?.addEventListener('click', handleLinkedinClick);
    document.getElementById('contact-linkedin')?.addEventListener('click', handleLinkedinClick);

    // Delegated document click handler
    document.addEventListener('click', async (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const branchBtn = target.closest('[data-branch-toggle]');
      if (branchBtn) {
        const branchId = branchBtn.getAttribute('data-branch-toggle');
        if (state.expandedBranches.has(branchId)) state.expandedBranches.delete(branchId);
        else state.expandedBranches.add(branchId);
        renderFeatureTree();
        return;
      }

      const treeSection = target.closest('[data-tree-section]');
      if (treeSection) {
        event.preventDefault();
        scrollToSection(treeSection.getAttribute('data-tree-section'));
        return;
      }

      const treeProject = target.closest('[data-tree-project]');
      if (treeProject) {
        openProjectDrawer(treeProject.getAttribute('data-tree-project'));
        return;
      }

      const treeModel = target.closest('[data-tree-model]');
      if (treeModel) {
        inspectCadModel(treeModel.getAttribute('data-tree-model'));
        return;
      }

      const inspectBtn = target.closest('[data-inspect-model]');
      if (inspectBtn) {
        event.stopPropagation();
        inspectCadModel(inspectBtn.getAttribute('data-inspect-model'));
        return;
      }

      const copyCertBtn = target.closest('[data-copy-cert]');
      if (copyCertBtn) {
        event.stopPropagation();
        await handleCopyCertId(copyCertBtn.getAttribute('data-copy-cert'));
        return;
      }

      const copyLinkBtn = target.closest('[data-copy-project-link]');
      if (copyLinkBtn) {
        const ok = await copyToClipboard(window.location.href);
        showToast(ok ? t('toast.projectLinkCopied') : 'Copy failed.', ok ? 'success' : 'warning');
        return;
      }

      const filterBtn = target.closest('#project-filters [data-filter]');
      if (filterBtn) {
        state.projectFilter = filterBtn.getAttribute('data-filter') || 'all';
        renderProjectFilters();
        renderProjectsGrid();
        return;
      }

      const skillChip = target.closest('[data-skill-id]');
      if (skillChip) {
        const fromSkills = Boolean(skillChip.closest('#skills'));
        toggleSkillFilter(skillChip.getAttribute('data-skill-id'), { scrollToProjects: fromSkills });
        return;
      }

      if (target.closest('#clear-skill-filter')) {
        toggleSkillFilter(null);
        return;
      }

      const thumb = target.closest('[data-lightbox-src]');
      if (thumb) {
        openLightbox(
          thumb.getAttribute('data-lightbox-src'),
          thumb.getAttribute('data-lightbox-caption') || ''
        );
        return;
      }

      const openProj = target.closest('[data-open-project]');
      if (openProj) {
        openProjectDrawer(openProj.getAttribute('data-open-project'));
      }
    });

    // Global keyboard handler
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (commandPalette?.isOpen?.()) return;
        if (!document.getElementById('lightbox-modal')?.hidden) {
          closeLightbox();
          return;
        }
        if (!document.getElementById('cv-modal')?.hidden) {
          closeCvModal();
          return;
        }
        if (!document.getElementById('project-drawer')?.hidden) {
          closeProjectDrawer();
          return;
        }
        if (document.getElementById('feature-tree-sidebar')?.classList.contains('is-open')) {
          setMobileTreeOpen(false);
        }
      }

      if (event.key === 'Enter') {
        const active = document.activeElement;
        if (active?.matches('[data-lightbox-src]')) {
          openLightbox(
            active.getAttribute('data-lightbox-src'),
            active.getAttribute('data-lightbox-caption') || ''
          );
        } else if (active?.matches('[data-open-project]') && active.tagName !== 'BUTTON') {
          openProjectDrawer(active.getAttribute('data-open-project'));
        }
      }
    });

    window.addEventListener('hashchange', handleHashRoute);
  }

  /* ---------------------------------------------------------------------- */
  /* Render & Bootstrap Modules                                             */
  /* ---------------------------------------------------------------------- */

  function renderAll() {
    renderFeatureTree();
    renderHeroMetrics();
    renderCertifications();
    renderProjectFilters();
    renderTimeline();
    updateSkillFilterUI();
    wireContactInfo();
  }

  applyRootPreferences();
  applyStaticI18n();
  renderAll();
  bindEvents();
  initScrollSpy();
  initStatusBarTelemetry();

  // Initialize 3D CAD Studio matching exact cad-viewer.js contract
  if (typeof initCadViewer === 'function') {
    try {
      cadViewer = initCadViewer({
        canvasContainer: document.getElementById('cad-viewer-canvas'),
        tabsContainer: document.getElementById('cad-model-tabs'),
        controlsContainer: document.getElementById('cad-controls'),
        telemetryEls: {
          partName: document.getElementById('cad-part-name'),
          partDesc: document.getElementById('cad-part-desc'),
          triangles: document.getElementById('cad-triangles'),
          bbox: document.getElementById('cad-bbox'),
          relatedBtn: document.getElementById('cad-related-project-btn'),
        },
        models: CAD_MODELS,
        getLang: () => state.lang,
        getTheme: () => state.theme,
        t,
        onOpenProject: (slug) => openProjectDrawer(slug),
      });
    } catch (err) {
      console.error('Failed to initialize CAD viewer:', err);
    }
  }

  // Initialize Command Palette matching exact command-palette.js contract
  if (typeof initCommandPalette === 'function') {
    try {
      commandPalette = initCommandPalette({
        modalEl: document.getElementById('command-palette'),
        backdropEl: document.getElementById('cmd-backdrop'),
        inputEl: document.getElementById('cmd-input'),
        resultsEl: document.getElementById('cmd-results'),
        closeBtnEl: document.getElementById('cmd-close'),
        triggerBtnEl: document.getElementById('cmd-palette-trigger'),
        getLang: () => state.lang,
        t,
        featuredProjects: FEATURED_PROJECTS,
        supportingProjects: SUPPORTING_PROJECTS,
        certifications: PROFILE_DATA.certifications || [],
        cadModels: CAD_MODELS,
        skillGroups: PROFILE_DATA.skillGroups || [],
        actions: {
          openProject: (slug) => openProjectDrawer(slug),
          selectCadModel: (id) => inspectCadModel(id),
          copyCertId: (cert) => handleCopyCertId(cert),
          filterBySkill: (skillId) => toggleSkillFilter(skillId, { scrollToProjects: true }),
          openCv: openCvModal,
          copyEmail: handleCopyEmail,
          toggleBlueprint,
          toggleLang: toggleLanguage,
          toggleTheme,
        },
      });
    } catch (err) {
      console.error('Failed to initialize command palette:', err);
    }
  }

  // Check initial deep link (#project/<slug>)
  handleHashRoute();

  return {
    setLanguage,
    toggleLanguage,
    setTheme,
    toggleTheme,
    toggleBlueprint,
    openProjectDrawer,
    closeProjectDrawer,
    inspectCadModel,
    openCvModal,
    closeCvModal,
    showToast,
  };
}
