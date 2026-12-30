(() => {
  const lib = window.EPICS_LIBRARY;
  const grid = document.getElementById('epicsGrid');
  if (!lib || !grid) return;

  const catalog = Array.isArray(lib.catalog) ? lib.catalog : [];
  grid.dataset.count = String(catalog.length);

  function esc(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  const themeVarMap = [
    ['bgTop', '--card-bg-top'],
    ['bgBottom', '--card-bg-bottom'],
    ['fade', '--card-fade'],
    ['title', '--card-title'],
    ['accent', '--card-accent'],
    ['accentBright', '--card-accent-bright'],
    ['body', '--card-body'],
    ['muted', '--card-muted'],
    ['border', '--card-border'],
    ['borderHover', '--card-border-hover'],
    ['divider', '--card-divider'],
    ['badgeBg', '--card-badge-bg'],
    ['badgeBorder', '--card-badge-border'],
    ['badgeText', '--card-badge-text'],
    ['glow', '--card-glow'],
  ];

  function buildThemeStyle(theme) {
    if (!theme) return '';
    const decls = [];
    for (const [key, cssVar] of themeVarMap) {
      if (theme[key]) decls.push(`${cssVar}:${esc(theme[key])}`);
    }
    return decls.length ? ` style="${decls.join(';')}"` : '';
  }

  grid.innerHTML = catalog
    .map((epic, idx) => {
      const priority = idx < 2 ? ' fetchpriority="high"' : ' loading="lazy"';
      const pos = epic.objectPosition
        ? ` style="object-position:${esc(epic.objectPosition)}"`
        : '';
      const cardTheme = buildThemeStyle(epic.theme);

      return `
        <a class="epic-card" data-epic="${esc(epic.id)}" href="${esc(epic.href)}" aria-label="${esc(epic.title)} — ${esc(epic.subtitle)}"${cardTheme}>
          <div class="epic-media">
            <img src="${esc(epic.image)}" alt="${esc(epic.alt)}" width="1200" height="750"${priority}${pos}>
            <span class="epic-vol">${esc(epic.volume)}</span>
          </div>
          <div class="epic-body">
            <h2 class="epic-title">${esc(epic.title)}</h2>
            <p class="epic-subtitle">${esc(epic.subtitle)}</p>
            <p class="epic-tagline">${esc(epic.tagline)}</p>
          </div>
          <div class="epic-foot">
            <span class="epic-meta">${esc(epic.meta)}</span>
            <span class="epic-cta">
              <span>Explore</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </span>
          </div>
        </a>
      `;
    })
    .join('');
})();
