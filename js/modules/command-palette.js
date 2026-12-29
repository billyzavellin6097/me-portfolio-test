/**
 * Engineering Command Palette Module (Ctrl+K / Cmd+K)
 * Portfolio: Billy Christopher Zavellin
 *
 * Features:
 * - Global Ctrl+K / Cmd+K toggle, Escape close, ArrowUp/ArrowDown/Home/End/Enter navigation
 * - Bilingual case-insensitive fuzzy token matching across EN & ID titles, tags, cert IDs, tools, and skills
 * - Grouped results: Quick Actions, Case Studies & Projects, Verified Credentials, 3D STL Models, Skills & Evidence
 * - Accessible ARIA roles (dialog, combobox, listbox, option) + focus trap + focus restoration + body scroll lock
 * - XSS-safe HTML escaping with safe match highlighting
 */

const STRINGS = {
  en: {
    placeholder: 'Search projects, CSWP, PID, 3D STL models, skills, actions…',
    noResults: 'No matching engineering records found.',
    hint: 'Use ↑↓ to navigate, Enter to select, Esc to close',
    groups: {
      actions: 'Quick Actions',
      projects: 'Case Studies & Projects',
      certs: 'Verified Credentials',
      cad: '3D STL Models',
      skills: 'Skills & Evidence'
    },
    badges: {
      action: 'Action',
      caseStudy: 'Case Study',
      project: 'Project',
      cert: 'Copy ID',
      cad: '3D View',
      skill: 'Filter'
    },
    quickActions: {
      openCv: {
        title: 'Open Printable CV',
        subtitle: 'Launch print-ready engineering resume view',
        keywords: 'cv resume pdf print curriculum vitae cetak biodata'
      },
      copyEmail: {
        title: 'Copy Email Address',
        subtitle: 'Copy contact email to clipboard',
        keywords: 'email mail contact address copy hire billy surat kontak'
      },
      toggleBlueprint: {
        title: 'Toggle Blueprint Overlay',
        subtitle: 'Show or hide engineering grid overlay',
        keywords: 'blueprint grid schematic overlay cad wire cetak biru'
      },
      toggleLang: {
        title: 'Switch Language (EN / ID)',
        subtitle: 'Toggle between English and Bahasa Indonesia',
        keywords: 'language lang english indonesia bahasa translate id en'
      },
      toggleTheme: {
        title: 'Toggle Theme (Dark / Light)',
        subtitle: 'Switch between dark technical and light drafting themes',
        keywords: 'theme dark light mode appearance tema gelap terang'
      }
    }
  },
  id: {
    placeholder: 'Cari proyek, CSWP, PID, model STL 3D, keahlian, aksi…',
    noResults: 'Tidak ada data teknik yang cocok.',
    hint: 'Gunakan ↑↓ untuk navigasi, Enter untuk pilih, Esc untuk tutup',
    groups: {
      actions: 'Aksi Cepat',
      projects: 'Studi Kasus & Proyek',
      certs: 'Sertifikasi Terverifikasi',
      cad: 'Model STL 3D',
      skills: 'Keahlian & Bukti'
    },
    badges: {
      action: 'Aksi',
      caseStudy: 'Studi Kasus',
      project: 'Proyek',
      cert: 'Salin ID',
      cad: 'Lihat 3D',
      skill: 'Filter'
    },
    quickActions: {
      openCv: {
        title: 'Buka CV Siap Cetak',
        subtitle: 'Tampilkan versi CV yang siap dicetak atau disimpan PDF',
        keywords: 'cv resume pdf print curriculum vitae cetak biodata'
      },
      copyEmail: {
        title: 'Salin Alamat Email',
        subtitle: 'Salin email kontak ke clipboard',
        keywords: 'email mail contact address copy hire billy surat kontak'
      },
      toggleBlueprint: {
        title: 'Aktifkan/Matikan Blueprint',
        subtitle: 'Tampilkan atau sembunyikan grid cetak biru',
        keywords: 'blueprint grid schematic overlay cad wire cetak biru'
      },
      toggleLang: {
        title: 'Ganti Bahasa (EN / ID)',
        subtitle: 'Beralih antara Bahasa Inggris dan Bahasa Indonesia',
        keywords: 'language lang english indonesia bahasa translate id en'
      },
      toggleTheme: {
        title: 'Ganti Tema (Gelap / Terang)',
        subtitle: 'Beralih antara mode gelap dan mode terang',
        keywords: 'theme dark light mode appearance tema gelap terang'
      }
    }
  }
};

const GROUP_ORDER = ['actions', 'projects', 'certs', 'cad', 'skills'];

/**
 * Escape HTML special characters to prevent XSS.
 */
function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Lowercase + strip diacritics for consistent bilingual matching.
 */
function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

/**
 * Resolve localized text from `{ en, id }` object or string.
 */
function pickLang(value, lang, fallback = '') {
  if (value == null) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    return value[lang] ?? value.en ?? value.id ?? fallback;
  }
  return String(value);
}

/**
 * Flatten both languages and nested arrays into searchable plain text.
 */
function collectText(value, acc = []) {
  if (value == null) return acc;
  if (typeof value === 'string' || typeof value === 'number') {
    acc.push(String(value));
  } else if (Array.isArray(value)) {
    value.forEach((v) => collectText(v, acc));
  } else if (typeof value === 'object') {
    Object.values(value).forEach((v) => collectText(v, acc));
  }
  return acc;
}

/**
 * Check ordered subsequence match (lightweight fuzzy fallback for tokens >= 3 chars).
 */
function isSubsequence(needle, haystack) {
  if (!needle || needle.length < 3 || needle.length > haystack.length) return false;
  let i = 0;
  for (let j = 0; j < haystack.length && i < needle.length; j++) {
    if (haystack[j] === needle[i]) i++;
  }
  return i === needle.length;
}

/**
 * Score a single index entry against tokenized query. Returns 0 if no match.
 */
function scoreEntry(entry, tokens, rawQuery) {
  if (tokens.length === 0) return entry.baseWeight;

  const titleNorm = entry.titleNorm;
  const codeNorm = entry.codeNorm;
  const allNorm = entry.searchNorm;
  const fullQueryNorm = normalizeText(rawQuery).trim();

  let score = entry.baseWeight * 0.1;
  if (fullQueryNorm && codeNorm && codeNorm === fullQueryNorm) score += 200;
  if (fullQueryNorm && titleNorm.startsWith(fullQueryNorm)) score += 90;
  else if (fullQueryNorm && titleNorm.includes(fullQueryNorm)) score += 55;

  for (const tok of tokens) {
    if (codeNorm && codeNorm.includes(tok)) {
      score += 65;
    } else if (titleNorm.startsWith(tok)) {
      score += 48;
    } else if (new RegExp(`(^|[^a-z0-9])${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(titleNorm)) {
      score += 36;
    } else if (titleNorm.includes(tok)) {
      score += 24;
    } else if (allNorm.includes(tok)) {
      score += 14;
    } else if (isSubsequence(tok, titleNorm) || (codeNorm && isSubsequence(tok, codeNorm))) {
      score += 6;
    } else {
      return 0;
    }
  }

  return score;
}

/**
 * Highlight token occurrences inside raw text safely (escaping every slice).
 */
function highlightHtml(text, tokens) {
  const raw = String(text ?? '');
  if (!tokens || tokens.length === 0 || !raw) return escapeHtml(raw);

  const lower = raw.toLowerCase();
  const ranges = [];

  for (const tok of tokens) {
    if (!tok || tok.length < 2) continue;
    let start = 0;
    while (start < lower.length) {
      const idx = lower.indexOf(tok, start);
      if (idx === -1) break;
      ranges.push([idx, idx + tok.length]);
      start = idx + tok.length;
    }
  }

  if (ranges.length === 0) return escapeHtml(raw);

  ranges.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const merged = [];
  for (const [s, e] of ranges) {
    const prev = merged[merged.length - 1];
    if (!prev || s > prev[1]) {
      merged.push([s, e]);
    } else if (e > prev[1]) {
      prev[1] = e;
    }
  }

  let out = '';
  let cursor = 0;
  for (const [s, e] of merged) {
    if (s > cursor) out += escapeHtml(raw.slice(cursor, s));
    out += `<mark class="cmd-match">${escapeHtml(raw.slice(s, e))}</mark>`;
    cursor = e;
  }
  if (cursor < raw.length) out += escapeHtml(raw.slice(cursor));
  return out;
}

/**
 * Inline compact SVG icons by category.
 */
function getIconSvg(group) {
  const common = 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  switch (group) {
    case 'actions':
      return `<svg ${common}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
    case 'projects':
      return `<svg ${common}><path d="M2 7h20v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`;
    case 'certs':
      return `<svg ${common}><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`;
    case 'cad':
      return `<svg ${common}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`;
    case 'skills':
      return `<svg ${common}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
    default:
      return '';
  }
}

/**
 * Initialize the Command Palette modal and global keyboard shortcuts.
 * @param {Object} options
 */
export function initCommandPalette(options = {}) {
  const {
    t = null,
    certifications = [],
    actions = {}
  } = options;

  const modalEl = options.modalEl || document.getElementById('command-palette');
  const backdropEl = options.backdropEl || document.getElementById('cmd-backdrop');
  const inputEl = options.inputEl || document.getElementById('cmd-input');
  const resultsEl = options.resultsEl || document.getElementById('cmd-results');
  const closeBtnEl = options.closeBtnEl || document.getElementById('cmd-close');
  const triggerBtnEl = options.triggerBtnEl || document.getElementById('cmd-palette-trigger');
  const getLang = typeof options.getLang === 'function' ? options.getLang : () => options.lang || 'en';
  const featuredProjects = Array.isArray(options.featuredProjects)
    ? options.featuredProjects
    : (Array.isArray(options.projects) ? options.projects : []);
  const supportingProjects = Array.isArray(options.supportingProjects) ? options.supportingProjects : [];
  const cadModels = Array.isArray(options.cadModels)
    ? options.cadModels
    : (Array.isArray(options.models) ? options.models : []);
  const skillGroups = Array.isArray(options.skillGroups)
    ? options.skillGroups
    : (Array.isArray(options.skills) ? options.skills : []);

  let currentLang = getLang() === 'id' ? 'id' : 'en';
  let opened = false;
  let activeIndex = 0;
  let flatItems = [];
  let indexItems = [];
  let lastFocusedEl = null;
  let savedBodyOverflow = '';

  const getLocalePack = () => STRINGS[currentLang] || STRINGS.en;

  const safeT = (key, fallback) => {
    if (typeof t === 'function') {
      try {
        const res = t(key);
        if (res && res !== key) return res;
      } catch {
        // Ignore translation lookup error
      }
    }
    return fallback;
  };

  /**
   * Build unified searchable index across all portfolio entities.
   */
  function rebuildIndex() {
    const pack = getLocalePack();
    const items = [];

    // 1. Quick Actions
    const selectCadFn = actions.selectCadModel || actions.loadModel;
    const toggleLangFn = actions.toggleLang || actions.toggleLanguage;
    const actionDefs = [
      { key: 'openCv', fn: actions.openCv, weight: 32 },
      { key: 'copyEmail', fn: actions.copyEmail, weight: 30 },
      { key: 'toggleBlueprint', fn: actions.toggleBlueprint, weight: 28 },
      { key: 'toggleLang', fn: toggleLangFn, weight: 26 },
      { key: 'toggleTheme', fn: actions.toggleTheme, weight: 24 }
    ];
    actionDefs.forEach(({ key, fn, weight }) => {
      if (typeof fn !== 'function') return;
      const def = pack.quickActions[key];
      const searchPool = [
        STRINGS.en.quickActions[key].title,
        STRINGS.id.quickActions[key].title,
        STRINGS.en.quickActions[key].subtitle,
        STRINGS.id.quickActions[key].subtitle,
        def.keywords
      ];
      items.push({
        id: `action:${key}`,
        group: 'actions',
        title: def.title,
        subtitle: def.subtitle,
        badge: pack.badges.action,
        code: '',
        baseWeight: weight,
        titleNorm: normalizeText(def.title),
        codeNorm: '',
        searchNorm: normalizeText(searchPool.join(' ')),
        run: () => fn()
      });
    });

    // 2. Case Studies & Supporting Projects
    const addProject = (proj, isFeatured, idx) => {
      if (!proj) return;
      const slug = proj.slug || proj.id || '';
      const title = pickLang(proj.title || proj.name, currentLang, slug);
      const subtitle = pickLang(
        proj.subtitle || proj.tagline || proj.summary || proj.description || proj.shortDesc,
        currentLang,
        ''
      );
      const toolsText = Array.isArray(proj.tools) ? proj.tools.slice(0, 3).join(' · ') : '';
      const displaySub = subtitle
        ? (subtitle.length > 86 ? `${subtitle.slice(0, 83)}…` : subtitle)
        : toolsText;
      const code = proj.year ? String(proj.year) : '';
      const searchText = collectText([
        slug,
        proj.title,
        proj.name,
        proj.subtitle,
        proj.summary,
        proj.description,
        proj.tags,
        proj.tools,
        proj.skills,
        proj.role,
        proj.category,
        proj.year
      ]).join(' ');

      items.push({
        id: `project:${slug || idx}`,
        group: 'projects',
        title,
        subtitle: displaySub,
        badge: isFeatured ? pack.badges.caseStudy : pack.badges.project,
        code,
        baseWeight: isFeatured ? 22 - idx * 0.2 : 14 - idx * 0.2,
        titleNorm: normalizeText(`${title} ${slug}`),
        codeNorm: normalizeText(slug),
        searchNorm: normalizeText(searchText),
        run: () => {
          if (slug && typeof actions.openProject === 'function') {
            actions.openProject(slug);
          }
        }
      });
    };

    (Array.isArray(featuredProjects) ? featuredProjects : []).forEach((p, i) => addProject(p, true, i));
    (Array.isArray(supportingProjects) ? supportingProjects : []).forEach((p, i) => addProject(p, false, i));

    // 3. Verified Credentials
    (Array.isArray(certifications) ? certifications : []).forEach((cert, idx) => {
      if (!cert) return;
      const title = pickLang(cert.title || cert.name, currentLang, cert.id || 'Credential');
      const issuer = pickLang(cert.issuer || cert.organization || cert.authority, currentLang, '');
      const certId = cert.credentialId || cert.certId || cert.code || cert.license || '';
      const searchText = collectText([
        cert.id,
        cert.title,
        cert.name,
        cert.issuer,
        cert.organization,
        certId,
        cert.category,
        cert.skills,
        cert.tags
      ]).join(' ');

      items.push({
        id: `cert:${cert.id || certId || idx}`,
        group: 'certs',
        title,
        subtitle: issuer,
        badge: pack.badges.cert,
        code: certId,
        baseWeight: 18 - idx * 0.15,
        titleNorm: normalizeText(`${title} ${issuer}`),
        codeNorm: normalizeText(`${certId} ${cert.id || ''}`),
        searchNorm: normalizeText(searchText),
        run: () => {
          if (typeof actions.copyCertId === 'function') {
            actions.copyCertId(cert);
          }
        }
      });
    });

    // 4. 3D STL Models
    (Array.isArray(cadModels) ? cadModels : []).forEach((model, idx) => {
      if (!model) return;
      const modelId = model.id || '';
      const title = pickLang(model.name || model.title || model.label, currentLang, modelId);
      const desc = pickLang(model.description || model.desc || model.summary, currentLang, '');
      const dims = typeof model.dimensions === 'string' ? model.dimensions : '';
      const searchText = collectText([
        modelId,
        model.name,
        model.title,
        model.label,
        model.description,
        model.sourceTag,
        model.file,
        model.url,
        model.relatedProject,
        model.relatedProjectSlug,
        model.relatedSlug,
        model.tags,
        model.tools,
        'stl',
        '3d',
        'cad'
      ]).join(' ');

      items.push({
        id: `cad:${modelId || idx}`,
        group: 'cad',
        title,
        subtitle: desc.length > 80 ? `${desc.slice(0, 77)}…` : desc,
        badge: pack.badges.cad,
        code: dims || 'STL',
        baseWeight: 16 - idx * 0.15,
        titleNorm: normalizeText(`${title} ${modelId}`),
        codeNorm: normalizeText(`${modelId} stl`),
        searchNorm: normalizeText(searchText),
        run: () => {
          if (modelId && typeof selectCadFn === 'function') {
            selectCadFn(modelId);
          }
        }
      });
    });

    // 5. Skills & Evidence
    (Array.isArray(skillGroups) ? skillGroups : []).forEach((group, gIdx) => {
      if (!group) return;
      const groupTitle = pickLang(group.title || group.name || group.category || group.label, currentLang, '');
      const children = group.skills || group.items;

      if (Array.isArray(children) && children.length > 0) {
        children.forEach((skill, sIdx) => {
          if (typeof skill === 'string') {
            const skillId = normalizeText(skill).replace(/\s+/g, '-');
            items.push({
              id: `skill:${gIdx}:${sIdx}:${skillId}`,
              group: 'skills',
              title: skill,
              subtitle: groupTitle,
              badge: pack.badges.skill,
              code: '',
              baseWeight: 10 - gIdx * 0.1,
              titleNorm: normalizeText(skill),
              codeNorm: normalizeText(group.id || skillId),
              searchNorm: normalizeText(`${skill} ${groupTitle}`),
              run: () => {
                if (typeof actions.filterBySkill === 'function') {
                  actions.filterBySkill(group.id || skillId);
                }
              }
            });
            return;
          }
          if (!skill) return;
          const skillId = skill.id || group.id || normalizeText(pickLang(skill.name || skill.title, 'en')).replace(/\s+/g, '-');
          const title = pickLang(skill.name || skill.title || skill.label, currentLang, skillId);
          const subtitle = pickLang(skill.evidence || skill.description || skill.note, currentLang, groupTitle);
          const searchText = collectText([
            skillId,
            skill.name,
            skill.title,
            skill.evidence,
            skill.description,
            skill.tools,
            skill.tags,
            group.id,
            group.title
          ]).join(' ');

          items.push({
            id: `skill:${skillId}:${gIdx}:${sIdx}`,
            group: 'skills',
            title,
            subtitle: subtitle.length > 82 ? `${subtitle.slice(0, 79)}…` : subtitle,
            badge: pack.badges.skill,
            code: '',
            baseWeight: 11 - gIdx * 0.15 - sIdx * 0.05,
            titleNorm: normalizeText(`${title} ${skillId}`),
            codeNorm: normalizeText(skillId),
            searchNorm: normalizeText(searchText),
            run: () => {
              if (typeof actions.filterBySkill === 'function') {
                actions.filterBySkill(skillId);
              }
            }
          });
        });
      } else {
        // Flat skill group object itself
        const skillId = group.id || '';
        const title = groupTitle || skillId;
        const subtitle = pickLang(group.description || group.evidence || group.subtitle, currentLang, '');
        const searchText = collectText([
          skillId,
          group.title,
          group.name,
          group.description,
          group.evidence,
          group.tools,
          group.tags
        ]).join(' ');

        items.push({
          id: `skill:${skillId || gIdx}`,
          group: 'skills',
          title,
          subtitle: subtitle.length > 82 ? `${subtitle.slice(0, 79)}…` : subtitle,
          badge: pack.badges.skill,
          code: '',
          baseWeight: 12 - gIdx * 0.2,
          titleNorm: normalizeText(`${title} ${skillId}`),
          codeNorm: normalizeText(skillId),
          searchNorm: normalizeText(searchText),
          run: () => {
            if (skillId && typeof actions.filterBySkill === 'function') {
              actions.filterBySkill(skillId);
            }
          }
        });
      }
    });

    indexItems = items;
  }

  /**
   * Setup static accessible ARIA attributes once.
   */
  function applyAriaStructure() {
    const pack = getLocalePack();
    if (modalEl) {
      modalEl.setAttribute('role', 'dialog');
      modalEl.setAttribute('aria-modal', 'true');
      modalEl.setAttribute('aria-hidden', opened ? 'false' : 'true');
      if (!modalEl.getAttribute('aria-label')) {
        modalEl.setAttribute('aria-label', safeT('cmd.title', 'Command Palette'));
      }
    }
    if (resultsEl) {
      if (!resultsEl.id) resultsEl.id = 'cmd-results';
      resultsEl.setAttribute('role', 'listbox');
    }
    if (inputEl) {
      inputEl.setAttribute('role', 'combobox');
      inputEl.setAttribute('aria-autocomplete', 'list');
      inputEl.setAttribute('aria-expanded', opened ? 'true' : 'false');
      if (resultsEl?.id) inputEl.setAttribute('aria-controls', resultsEl.id);
      inputEl.setAttribute('placeholder', safeT('cmd.placeholder', pack.placeholder));
      inputEl.setAttribute('autocomplete', 'off');
      inputEl.setAttribute('spellcheck', 'false');
    }
  }

  /**
   * Render grouped filtered results into `resultsEl`.
   */
  function renderResults(rawQuery = '') {
    if (!resultsEl) return;
    const pack = getLocalePack();
    const tokens = normalizeText(rawQuery)
      .split(/\s+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const matched = indexItems
      .map((item) => ({ item, score: scoreEntry(item, tokens, rawQuery) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score);

    // Organize by group order while keeping high-relevance ordering
    const grouped = new Map();
    GROUP_ORDER.forEach((g) => grouped.set(g, []));
    matched.forEach(({ item, score }) => {
      const bucket = grouped.get(item.group);
      if (bucket) {
        const limit = tokens.length === 0 ? (item.group === 'skills' ? 6 : item.group === 'projects' ? 6 : 8) : 12;
        if (bucket.length < limit) bucket.push({ item, score });
      }
    });

    // When searching, sort groups by each group's best score so strongest match appears at top
    const orderedGroups = GROUP_ORDER.filter((g) => (grouped.get(g) || []).length > 0);
    if (tokens.length > 0) {
      orderedGroups.sort((a, b) => (grouped.get(b)[0]?.score || 0) - (grouped.get(a)[0]?.score || 0));
    }

    flatItems = [];

    if (orderedGroups.length === 0) {
      resultsEl.innerHTML = `<div class="cmd-empty" role="status">${escapeHtml(safeT('cmd.noResults', pack.noResults))}</div>`;
      activeIndex = -1;
      inputEl?.removeAttribute('aria-activedescendant');
      return;
    }

    const htmlParts = [];
    orderedGroups.forEach((groupKey) => {
      const groupTitle = safeT(`cmd.group.${groupKey}`, pack.groups[groupKey] || groupKey);
      htmlParts.push(`<div class="cmd-group" role="presentation">`);
      htmlParts.push(`<div class="cmd-group-label" role="presentation">${escapeHtml(groupTitle)}</div>`);

      grouped.get(groupKey).forEach(({ item }) => {
        const idx = flatItems.length;
        const optId = `cmd-opt-${idx}`;
        flatItems.push(item);

        const codeHtml = item.code
          ? `<span class="cmd-item-code">${highlightHtml(item.code, tokens)}</span>`
          : '';
        const subtitleHtml = item.subtitle
          ? `<span class="cmd-item-sub">${highlightHtml(item.subtitle, tokens)}</span>`
          : '';
        const badgeHtml = item.badge
          ? `<span class="cmd-item-badge">${escapeHtml(item.badge)}</span>`
          : '';

        htmlParts.push(
          `<button type="button" class="cmd-item" role="option" id="${optId}" data-cmd-idx="${idx}" aria-selected="false">` +
            `<span class="cmd-item-icon">${getIconSvg(item.group)}</span>` +
            `<span class="cmd-item-body">` +
              `<span class="cmd-item-title-row">` +
                `<span class="cmd-item-title">${highlightHtml(item.title, tokens)}</span>` +
                codeHtml +
              `</span>` +
              subtitleHtml +
            `</span>` +
            badgeHtml +
          `</button>`
        );
      });

      htmlParts.push(`</div>`);
    });

    resultsEl.innerHTML = htmlParts.join('');
    activeIndex = 0;
    syncSelectedOption(false);
  }

  /**
   * Update active `.is-selected` option and ARIA activedescendant.
   */
  function syncSelectedOption(shouldScroll = true) {
    if (!resultsEl) return;
    const optionEls = resultsEl.querySelectorAll('.cmd-item[data-cmd-idx]');
    if (!optionEls.length) {
      inputEl?.removeAttribute('aria-activedescendant');
      return;
    }

    activeIndex = ((activeIndex % optionEls.length) + optionEls.length) % optionEls.length;
    optionEls.forEach((el, idx) => {
      const isSelected = idx === activeIndex;
      el.classList.toggle('is-selected', isSelected);
      el.setAttribute('aria-selected', String(isSelected));
      if (isSelected) {
        inputEl?.setAttribute('aria-activedescendant', el.id);
        if (shouldScroll) {
          el.scrollIntoView({ block: 'nearest' });
        }
      }
    });
  }

  /**
   * Execute selected item by index and close the palette cleanly.
   */
  function executeIndex(idx) {
    const item = flatItems[idx];
    if (!item) return;
    close(false);
    try {
      item.run();
    } catch (err) {
      console.warn('[Command Palette] Action execution failed:', err?.message || err);
    }
  }

  function open() {
    if (!modalEl || opened) return;
    opened = true;
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    savedBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.classList.add('is-cmd-open');

    modalEl.hidden = false;
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    inputEl?.setAttribute('aria-expanded', 'true');

    rebuildIndex();
    renderResults(inputEl?.value || '');

    requestAnimationFrame(() => {
      if (inputEl) {
        inputEl.focus();
        try {
          inputEl.select();
        } catch {
          // Ignore select failures
        }
      }
    });
  }

  function close(restoreFocus = true) {
    if (!modalEl || !opened) return;
    opened = false;
    document.body.style.overflow = savedBodyOverflow;
    document.body.classList.remove('is-cmd-open');

    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    modalEl.hidden = true;
    inputEl?.setAttribute('aria-expanded', 'false');
    inputEl?.removeAttribute('aria-activedescendant');

    if (restoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      try {
        lastFocusedEl.focus();
      } catch {
        // Ignore detached focus target
      }
    }
    lastFocusedEl = null;
  }

  function isOpen() {
    return opened;
  }

  function setLanguage(lang) {
    currentLang = lang === 'id' ? 'id' : 'en';
    applyAriaStructure();
    rebuildIndex();
    if (opened) {
      renderResults(inputEl?.value || '');
    }
  }

  // Event bindings
  if (triggerBtnEl) {
    triggerBtnEl.addEventListener('click', (e) => {
      e.preventDefault();
      if (opened) close();
      else open();
    });
  }

  if (closeBtnEl) {
    closeBtnEl.addEventListener('click', (e) => {
      e.preventDefault();
      close();
    });
  }

  if (backdropEl) {
    backdropEl.addEventListener('click', () => close());
  }

  if (inputEl) {
    inputEl.addEventListener('input', () => {
      renderResults(inputEl.value);
    });
  }

  if (resultsEl) {
    resultsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.cmd-item[data-cmd-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.cmdIdx);
      if (Number.isInteger(idx)) executeIndex(idx);
    });

    resultsEl.addEventListener('mousemove', (e) => {
      const btn = e.target.closest('.cmd-item[data-cmd-idx]');
      if (!btn) return;
      const idx = Number(btn.dataset.cmdIdx);
      if (Number.isInteger(idx) && idx !== activeIndex) {
        activeIndex = idx;
        syncSelectedOption(false);
      }
    });
  }

  // Global keyboard handler (Ctrl/Cmd+K, Escape, arrows, Enter, focus trap)
  document.addEventListener('keydown', (e) => {
    const key = e.key;
    const isModK = (e.ctrlKey || e.metaKey) && key.toLowerCase() === 'k';

    if (isModK) {
      e.preventDefault();
      if (opened) close();
      else open();
      return;
    }

    if (!opened) return;

    if (key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }

    if (key === 'ArrowDown') {
      e.preventDefault();
      if (flatItems.length > 0) {
        activeIndex += 1;
        syncSelectedOption(true);
      }
      return;
    }

    if (key === 'ArrowUp') {
      e.preventDefault();
      if (flatItems.length > 0) {
        activeIndex -= 1;
        syncSelectedOption(true);
      }
      return;
    }

    if (key === 'Home' && document.activeElement !== inputEl) {
      e.preventDefault();
      activeIndex = 0;
      syncSelectedOption(true);
      return;
    }

    if (key === 'End' && document.activeElement !== inputEl) {
      e.preventDefault();
      activeIndex = flatItems.length - 1;
      syncSelectedOption(true);
      return;
    }

    if (key === 'Enter') {
      // Allow close button native click if explicitly focused
      if (document.activeElement === closeBtnEl) return;
      if (flatItems.length > 0 && activeIndex >= 0) {
        e.preventDefault();
        executeIndex(activeIndex);
      }
      return;
    }

    // Light focus trap inside dialog
    if (key === 'Tab' && modalEl) {
      const focusable = Array.from(
        modalEl.querySelectorAll('input, button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => el.offsetParent !== null && !el.classList.contains('cmd-item'));
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Initial setup
  applyAriaStructure();
  rebuildIndex();
  if (modalEl && !opened) {
    modalEl.hidden = true;
    modalEl.setAttribute('aria-hidden', 'true');
  }

  return {
    open,
    close,
    isOpen,
    setLanguage
  };
}
