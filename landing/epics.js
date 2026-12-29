(() => {
  const lib = window.EPICS_LIBRARY;
  if (!lib) return;

  const $ = (id) => document.getElementById(id);

  /* ---------------- 1. Scalable Editions Catalog Rendering ---------------- */
  const editionsGrid = $('editionsGrid');
  const filterButtons = Array.from(document.querySelectorAll('[data-filter]'));
  const liveCountEl = $('liveCount');
  let activeFilter = 'all';

  if (liveCountEl) {
    liveCountEl.textContent = String(lib.catalog.filter((e) => e.status === 'live').length);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function renderEditionCard(epic) {
    const highlights = epic.highlights
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    return `
      <article class="edition-card edition-card--live reveal" data-status="${escapeHtml(epic.status)}">
        <div class="edition-card-inner">
          <div class="edition-media">
            <img src="${escapeHtml(epic.coverImage)}" alt="${escapeHtml(epic.coverAlt)}" loading="lazy" width="1200" height="600">
            <span class="edition-vol-stamp">${escapeHtml(epic.volume)}</span>
          </div>
          <div class="edition-body">
            <div class="edition-status-row">
              <span class="status-live">${escapeHtml(epic.statusLabel)}</span>
              <span class="edition-tradition">${escapeHtml(epic.tradition)}</span>
            </div>
            <div class="edition-titles">
              <h3>${escapeHtml(epic.title)}</h3>
              <p class="edition-subtitle">${escapeHtml(epic.subtitle)}</p>
            </div>
            <p class="edition-summary">${escapeHtml(epic.summary)}</p>
            <ul class="edition-highlights">${highlights}</ul>
            <div class="edition-actions">
              <a class="btn btn--primary" href="${escapeHtml(epic.href)}">
                <span>Begin the Journey</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
              </a>
              <a class="btn btn--ghost" href="${escapeHtml(epic.epilogueHref)}">
                <span>Read the Epilogue</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderForthcomingCard(slot) {
    const caps = slot.capabilities
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');

    return `
      <article class="edition-card edition-card--upcoming reveal" data-status="upcoming">
        <div class="upcoming-inner">
          <div class="upcoming-copy">
            <div class="edition-status-row">
              <span class="edition-tradition">${escapeHtml(slot.volume)} · ${escapeHtml(slot.statusLabel)}</span>
            </div>
            <h3>${escapeHtml(slot.title)}</h3>
            <p class="edition-summary">${escapeHtml(slot.summary)}</p>
          </div>
          <div class="upcoming-meta">
            <span class="upcoming-meta-label">Shared Atlas Platform</span>
            <ul>${caps}</ul>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalog(filter) {
    if (!editionsGrid) return;
    const chunks = [];

    if (filter === 'all' || filter === 'live') {
      for (const epic of lib.catalog) {
        if (filter === 'all' || epic.status === filter) {
          chunks.push(renderEditionCard(epic));
        }
      }
    }

    if (filter === 'all' || filter === 'upcoming') {
      chunks.push(renderForthcomingCard(lib.forthcoming));
    }

    editionsGrid.innerHTML = chunks.join('');
    bindRevealFallback(editionsGrid.querySelectorAll('.reveal'));
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((other) => {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      renderCatalog(activeFilter);
    });
  });

  /* ---------------- 2. Interactive "Inside Vanvas" Preview ---------------- */
  const stops = lib.vanvasPreview || [];
  let previewIndex = 0;

  const previewImg = $('previewImg');
  const previewIndexLabel = $('previewIndexLabel');
  const previewArc = $('previewArc');
  const previewCitation = $('previewCitation');
  const previewTitle = $('previewTitle');
  const previewPlace = $('previewPlace');
  const previewStory = $('previewStory');
  const previewLink = $('previewLink');
  const stopListEl = $('previewStopList');
  const pinsLayer = $('miniMapPins');

  function renderPreviewControls() {
    if (!stopListEl || !pinsLayer) return;

    stopListEl.innerHTML = stops
      .map(
        (stop, idx) => `
          <button
            type="button"
            class="stop-btn"
            role="tab"
            id="stop-tab-${idx}"
            aria-selected="${idx === 0 ? 'true' : 'false'}"
            aria-controls="previewStage"
            data-stop-index="${idx}"
          >
            <small>${escapeHtml(stop.arc)}</small>
            <span>${escapeHtml(stop.place)}</span>
          </button>
        `
      )
      .join('');

    pinsLayer.innerHTML = stops
      .map(
        (stop, idx) => `
          <g
            class="map-pin-btn ${idx === 0 ? 'is-active' : ''}"
            transform="translate(${stop.coords.x} ${stop.coords.y})"
            role="button"
            tabindex="0"
            aria-label="Preview ${escapeHtml(stop.title)} at ${escapeHtml(stop.place)}"
            data-pin-index="${idx}"
          >
            <circle class="pin-ring" r="${idx === 0 ? 22 : 13}"></circle>
            <circle class="pin-core" r="${idx === 0 ? 9 : 6.5}"></circle>
          </g>
        `
      )
      .join('');

    stopListEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-stop-index]');
      if (!btn) return;
      selectPreview(Number(btn.dataset.stopIndex));
    });

    pinsLayer.addEventListener('click', (e) => {
      const pin = e.target.closest('[data-pin-index]');
      if (!pin) return;
      selectPreview(Number(pin.dataset.pinIndex));
    });

    pinsLayer.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const pin = e.target.closest('[data-pin-index]');
      if (!pin) return;
      e.preventDefault();
      selectPreview(Number(pin.dataset.pinIndex));
    });
  }

  function selectPreview(index) {
    if (!stops.length) return;
    previewIndex = (index + stops.length) % stops.length;
    const item = stops[previewIndex];

    if (previewImg) {
      previewImg.src = item.image;
      previewImg.alt = item.alt;
    }
    if (previewIndexLabel) previewIndexLabel.textContent = item.indexLabel;
    if (previewArc) previewArc.textContent = item.arc;
    if (previewCitation) previewCitation.textContent = item.citation;
    if (previewTitle) previewTitle.textContent = item.title;
    if (previewPlace) previewPlace.textContent = item.place;
    if (previewStory) previewStory.textContent = item.story;
    if (previewLink) {
      previewLink.href = item.href;
    }

    stopListEl?.querySelectorAll('[data-stop-index]').forEach((btn, idx) => {
      btn.setAttribute('aria-selected', String(idx === previewIndex));
    });

    pinsLayer?.querySelectorAll('[data-pin-index]').forEach((pin, idx) => {
      const active = idx === previewIndex;
      pin.classList.toggle('is-active', active);
      const ring = pin.querySelector('.pin-ring');
      const core = pin.querySelector('.pin-core');
      if (ring) ring.setAttribute('r', active ? '22' : '13');
      if (core) core.setAttribute('r', active ? '9' : '6.5');
    });
  }

  $('previewPrev')?.addEventListener('click', () => selectPreview(previewIndex - 1));
  $('previewNext')?.addEventListener('click', () => selectPreview(previewIndex + 1));

  /* ---------------- 3. Sticky Header Compression & Scroll Progress Fallback ---------------- */
  const header = $('siteHeader');
  const progressBar = $('scrollProgress');
  const supportsScrollTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 28);

    if (!supportsScrollTimeline && !reducedMotion && progressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / maxScroll));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- 4. Scroll Reveal Fallback (IntersectionObserver) ---------------- */
  const supportsViewTimeline =
    typeof CSS !== 'undefined' &&
    CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

  let revealObserver = null;
  if (!supportsViewTimeline && !reducedMotion && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );
  }

  function bindRevealFallback(nodes) {
    if (!revealObserver) return;
    nodes.forEach((node) => {
      node.classList.add('js-reveal-pending');
      revealObserver.observe(node);
    });
  }

  /* ---------------- 5. Mobile Navigation Drawer ---------------- */
  const navToggle = $('navToggle');
  const mobileDrawer = $('mobileDrawer');

  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    if (mobileDrawer) mobileDrawer.hidden = expanded;
  });

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      navToggle?.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    }
  });

  /* ---------------- 6. Native <dialog> Colophon Modal ---------------- */
  const colophonDialog = $('colophonDialog');
  document.querySelectorAll('[data-open-colophon]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      colophonDialog?.showModal();
    });
  });

  $('closeColophon')?.addEventListener('click', () => colophonDialog?.close());

  colophonDialog?.addEventListener('click', (e) => {
    if (e.target !== colophonDialog) return;
    const rect = colophonDialog.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;
    if (!inside) colophonDialog.close();
  });

  /* ---------------- Initialize ---------------- */
  renderCatalog(activeFilter);
  renderPreviewControls();
  selectPreview(0);
  bindRevealFallback(document.querySelectorAll('.reveal'));
})();
