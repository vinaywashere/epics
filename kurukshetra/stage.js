(() => {
  const DATA = window.KURUKSHETRA_DATA;
  if (!DATA) return;

  const $ = (id) => document.getElementById(id);

  const ICONS = {
    library: 'M4 6h16M4 12h10M4 18h16M19 10l-3 2 3 2',
    dialogue: 'M21 12a8 8 0 01-8 8H5l2.6-3.2A8 8 0 1121 12z',
    list: 'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
    people: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    info: 'M12 22a10 10 0 100-20 10 10 0 000 20zM12 16v-4M12 8h.01',
    prev: 'M15 5l-7 7 7 7',
    next: 'M9 5l7 7-7 7',
    close: 'M6 6l12 12M18 6L6 18',
    expand: 'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',
    play: 'M8 5l11 7-11 7V5z',
  };

  function iconSvg(name) {
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[name] || ''}"/></svg>`;
  }

  document.querySelectorAll('[data-icon]').forEach((el) => {
    el.innerHTML = iconSvg(el.dataset.icon);
  });

  // 4x4 Painted Portrait Sprite Coordinates (art/portraits.webp)
  const PORTRAIT_INDEX = {
    Krishna: 0,
    Arjuna: 1,
    Bhishma: 2,
    Bhima: 3,
    Drona: 4,
    Abhimanyu: 5,
    Yudhishthira: 6,
    Satyaki: 7,
    Bhurisravas: 8,
    Karna: 9,
    Duryodhana: 10,
    Vyasa: 11,
    Nakula: 12,
    Sahadeva: 13,
    Dhrishtadyumna: 14,
    Sanjaya: 15,
  };

  function avatarMarkup(name, cls = 'avatar-dot') {
    const initials = name
      .split(/\s+/)
      .map((p) => p[0] || '')
      .join('')
      .slice(0, 2)
      .toUpperCase();
    if (Object.hasOwn(PORTRAIT_INDEX, name)) {
      const idx = PORTRAIT_INDEX[name];
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const xPct = (col / 3) * 100;
      const yPct = (row / 3) * 100;
      return `<span class="${cls} has-portrait" style="background-position:${xPct.toFixed(2)}% ${yPct.toFixed(2)}%" aria-hidden="true">${initials}</span>`;
    }
    return `<span class="${cls}" aria-hidden="true">${initials}</span>`;
  }

  // Day-by-day Tactical Attrition (Pandava out of 7, Kaurava out of 11) & Dharma War-Code Ledger
  const DAY_TACTICAL = [
    { p: 6.7, k: 10.8, broken: false, code: 'War Code Intact · Dawn Blessings Given', glyph: 'wedge' },
    { p: 6.4, k: 10.1, broken: false, code: 'War Code Intact · Krauncha Pierces Garuda', glyph: 'wings' },
    { p: 6.0, k: 9.5,  broken: true,  code: 'First Tremor · Krishna Nearly Breaks His Non-Combat Vow', glyph: 'crescent' },
    { p: 5.7, k: 8.7,  broken: false, code: 'Fierce Mace & Elephant Combat · 8 Kaurava Princes Fall', glyph: 'ring' },
    { p: 5.3, k: 8.1,  broken: false, code: 'Attrition Across Flanks · Satyaki’s Ten Sons Fall', glyph: 'jaws' },
    { p: 4.9, k: 7.5,  broken: false, code: 'Formations Dissolve Into Close-Quarters Melee', glyph: 'wings' },
    { p: 4.6, k: 6.9,  broken: false, code: 'Mandala Ring Holds · Virata’s Son Shankha Slain', glyph: 'ring' },
    { p: 4.2, k: 6.1,  broken: false, code: 'Iravan Falls · 17 Kaurava Brothers Slain by Bhima', glyph: 'shield' },
    { p: 3.8, k: 5.6,  broken: false, code: 'Midnight Truce · Bhishma Reveals His Own Defeat', glyph: 'star' },
    { p: 3.5, k: 4.9,  broken: true,  code: 'Rule Bent · Arjuna Fires From Behind Non-Target Shikhandi', glyph: 'wedge' },
    { p: 3.2, k: 4.4,  broken: false, code: 'Drona Commands · Karna Enters the Field', glyph: 'wings' },
    { p: 2.9, k: 3.8,  broken: false, code: 'Krishna Absorbs the Infallible Vaishnavastra', glyph: 'crescent' },
    { p: 2.5, k: 3.3,  broken: true,  code: 'Code Shattered · Six Commanders Slay Unarmed Abhimanyu', glyph: 'chakra' },
    { p: 1.9, k: 2.1,  broken: true,  code: 'Sunset Code Broken · First Torchlit Night Battle', glyph: 'lotus' },
    { p: 1.4, k: 1.5,  broken: true,  code: 'Truth Compromised · Unarmed Drona Slain in Meditation', glyph: 'lotus' },
    { p: 1.0, k: 1.0,  broken: false, code: 'Karna Spares Four Pandavas to Honor Kunti’s Secret', glyph: 'jaws' },
    { p: 0.6, k: 0.4,  broken: true,  code: 'Code Broken · Karna Struck Down Beside Mired Wheel', glyph: 'sun' },
    { p: 0.1, k: 0.05, broken: true,  code: 'Final Breaches · Thigh Strike & Midnight Camp Raid', glyph: 'star' },
  ];

  function vyuhaSvg(kind) {
    const g = {
      wedge: '<polygon points="24,5 41,39 24,31 7,39" stroke="#e8be74" stroke-width="1.8" fill="rgba(232,190,116,.15)"/><line x1="24" y1="5" x2="24" y2="42" stroke="#d65c3e" stroke-width="1.4" stroke-dasharray="3 2"/>',
      wings: '<path d="M5 32 L24 10 L43 32 M12 37 L24 22 L36 37" stroke="#e8be74" stroke-width="1.8" fill="none"/><circle cx="24" cy="10" r="3" fill="#d65c3e"/>',
      crescent: '<path d="M10 14 A17 17 0 0 0 38 14 A19 14 0 0 1 10 14 Z" stroke="#e8be74" stroke-width="1.7" fill="rgba(232,190,116,.16)"/><circle cx="24" cy="14" r="3" fill="#d65c3e"/>',
      ring: '<circle cx="24" cy="24" r="16" stroke="#d65c3e" stroke-width="1.7" stroke-dasharray="4 2"/><circle cx="24" cy="24" r="9" stroke="#e8be74" stroke-width="1.5"/><polygon points="24,13 28,26 20,26" fill="#e8be74"/>',
      jaws: '<path d="M7 16 L25 24 L7 32 M41 14 L23 24 L41 34" stroke="#e8be74" stroke-width="1.8" fill="none"/><circle cx="24" cy="24" r="2.8" fill="#d65c3e"/>',
      shield: '<rect x="10" y="10" width="28" height="28" rx="7" stroke="#d65c3e" stroke-width="1.7"/><path d="M16 24h16M24 16v16" stroke="#e8be74" stroke-width="1.5"/>',
      star: '<circle cx="24" cy="24" r="15" stroke="#e8be74" stroke-width="1.3" opacity=".7"/><path d="M24 7v34M7 24h34M12 12l24 24M36 12L12 36" stroke="#e8be74" stroke-width="1.3"/>',
      chakra: '<circle cx="24" cy="24" r="18" stroke="#d65c3e" stroke-width="1.6"/><circle cx="24" cy="24" r="12.5" stroke="#d65c3e" stroke-width="1.4" stroke-dasharray="5 2"/><circle cx="24" cy="24" r="7" stroke="#e8be74" stroke-width="1.5"/><circle cx="24" cy="24" r="2.8" fill="#e8be74"/>',
      lotus: '<circle cx="24" cy="24" r="6" stroke="#e8be74" stroke-width="1.5"/><path d="M24 6 C29 14 29 18 24 24 C19 18 19 14 24 6 Z M24 42 C29 34 29 30 24 24 C19 30 19 34 24 42 Z M6 24 C14 19 18 19 24 24 C18 29 14 29 6 24 Z M42 24 C34 19 30 19 24 24 C30 29 34 29 42 24 Z" stroke="#d65c3e" stroke-width="1.4" fill="rgba(214,92,62,.14)"/>',
      sun: '<circle cx="24" cy="24" r="9" stroke="#e8be74" stroke-width="1.8" fill="rgba(232,190,116,.18)"/><path d="M24 4v5M24 39v5M4 24h5M39 24h5M10 10l3.5 3.5M34.5 34.5L38 38M38 10l-3.5 3.5M13.5 34.5L10 38" stroke="#d65c3e" stroke-width="1.6"/>',
    };
    return `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">${g[kind] || g.star}</svg>`;
  }

  // Multi-frame 2:1 Ultra-Wide + Hero Close-Up reels
  const MULTI_SHOTS = {
    1: [
      { src: 'art/day-01.webp', shot: 'Wide · Between Armies', focus: '50% 38%' },
      { src: 'art/day-01-closeup.webp', shot: 'Close-Up · The Gita', focus: '50% 40%' },
      { src: 'art/welcome.webp', shot: 'Panorama · Dawn Muster', focus: '50% 42%' },
    ],
    2: [
      { src: 'art/day-02.webp', shot: 'Wide · Krauncha vs Garuda', focus: '50% 42%' },
      { src: 'art/day-02-closeup.webp', shot: 'Close-Up · Arrow Volley', focus: '50% 42%' },
    ],
    3: [
      { src: 'art/day-03.webp', shot: 'Wide · The Broken Vow', focus: '50% 36%' },
      { src: 'art/day-03-closeup.webp', shot: 'Close-Up · Blazing Wheel', focus: '50% 36%' },
    ],
    4: [
      { src: 'art/day-04.webp', shot: 'Wide · Elephant Charge', focus: '50% 36%' },
      { src: 'art/day-04-closeup.webp', shot: 'Close-Up · Bhima’s Mace', focus: '50% 36%' },
    ],
    5: [
      { src: 'art/day-05.webp', shot: 'Wide · Makara Clash', focus: '50% 42%' },
      { src: 'art/day-05-closeup.webp', shot: 'Close-Up · Crossed Blades', focus: '50% 45%' },
    ],
    6: [
      { src: 'art/day-06.webp', shot: 'Wide · Broken Ranks', focus: '50% 40%' },
      { src: 'art/day-06-closeup.webp', shot: 'Close-Up · Drona’s Storm', focus: '50% 40%' },
    ],
    9: [
      { src: 'art/day-09.webp', shot: 'Wide · Midnight Pavilion', focus: '50% 38%' },
      { src: 'art/day-09-closeup.webp', shot: 'Close-Up · Grandsire’s Secret', focus: '50% 38%' },
    ],
    10: [
      { src: 'art/day-10.webp', shot: 'Wide · Bed of Arrows', focus: '50% 42%' },
      { src: 'art/day-10-closeup.webp', shot: 'Close-Up · Fallen Patriarch', focus: '50% 42%' },
    ],
    13: [
      { src: 'art/day-13.webp', shot: 'Aerial · Seven-Ring Chakravyuha', focus: '50% 42%' },
      { src: 'art/day-13-closeup.webp', shot: 'Close-Up · Abhimanyu’s Last Stand', focus: '50% 40%' },
    ],
  };

  function getDayFrames(day) {
    if (MULTI_SHOTS[day.day]) {
      return MULTI_SHOTS[day.day].map((f) => ({ ...f, alt: day.alt }));
    }
    return [{ src: day.image, alt: day.alt, shot: '2:1 Cinema Frame', focus: day.focus || '50% 38%' }];
  }

  // Render war-chariot chakra emblem in topbar
  const emblemSlot = $('emblemSlot');
  if (emblemSlot) {
    const spokes = Array.from({ length: 8 }, (_, i) =>
      `<line x1="0" y1="-21" x2="0" y2="21" transform="rotate(${i * 22.5})"/>`
    ).join('');
    emblemSlot.innerHTML = `<svg viewBox="-26 -26 52 52" fill="none" stroke="currentColor" aria-hidden="true">
      <circle r="22" stroke-width="1.4"/>
      <circle r="15" stroke="#c84b2c" stroke-width="1.2"/>
      <g stroke-width="1.25" opacity="0.88">${spokes}</g>
      <circle r="5.2" fill="currentColor" stroke="none"/>
    </svg>`;
  }

  // Safari fallback for declarative <dialog closedby="any">
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    });
  }

  const escapeHtml = (str) =>
    String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');

  let current = -1;
  let activeFrameIndex = 0;
  let preludeIndex = 0;
  let dialogueStepCount = null;
  let activeCastFilter = 'all';
  let drawerHistory = [];

  const welcomeCover = $('welcomeCover');
  const dayWorkspace = $('dayWorkspace');
  const epilogueCover = $('epilogueCover');
  const preludeDrawer = $('preludeDrawer');

  const panelDialog = $('panelDialog');
  const panelTitle = $('panelTitle');
  const panelContent = $('panelContent');
  const panelBack = $('panelBack');

  const lightboxDialog = $('lightboxDialog');
  const lightboxImg = $('lightboxDialog').querySelector('img');
  const lightboxCaption = $('lightboxCaption');

  /* ==================== 1. Populate Welcome Cover & Prelude Drawer ==================== */
  function togglePrelude(force) {
    const open = typeof force === 'boolean' ? force : preludeDrawer.hidden;
    preludeDrawer.hidden = !open;
    $('togglePreludeBtn').setAttribute('aria-expanded', String(open));
  }

  function initWelcome() {
    const w = DATA.welcome;
    $('welcomeEyebrow').textContent = w.eyebrow;
    $('welcomeTitle').textContent = w.title;
    $('welcomeSubtitle').textContent = w.subtitle;
    $('welcomeLead').textContent = w.lead;
    $('welcomeImg').alt = w.alt;

    $('welcomeStats').innerHTML = w.stats
      .map((s) => `<div><dt>${escapeHtml(s.value)}</dt><dd>${escapeHtml(s.label)}</dd></div>`)
      .join('');

    const tabsEl = $('preludeTabs');
    tabsEl.innerHTML = w.prelude
      .map(
        (beat, i) => `
          <button type="button" class="prelude-tab" role="tab" aria-selected="${i === 0}" data-beat="${i}">
            <strong>${escapeHtml(beat.step)}</strong>
            <span>${escapeHtml(beat.shortLabel || beat.title)}</span>
          </button>
        `
      )
      .join('');

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-beat]');
      if (!btn) return;
      renderPreludeBeat(Number(btn.dataset.beat));
    });

    $('togglePreludeBtn').addEventListener('click', () => togglePrelude());
    $('closePreludeBtn').addEventListener('click', () => togglePrelude(false));

    $('preludePrev').addEventListener('click', () => {
      if (preludeIndex > 0) renderPreludeBeat(preludeIndex - 1);
    });
    $('preludeNext').addEventListener('click', () => {
      if (preludeIndex < w.prelude.length - 1) {
        renderPreludeBeat(preludeIndex + 1);
      } else {
        togglePrelude(false);
        goTo(0);
      }
    });

    renderPreludeBeat(0);
  }

  function renderPreludeBeat(idx) {
    const beats = DATA.welcome.prelude;
    preludeIndex = Math.max(0, Math.min(beats.length - 1, idx));
    const beat = beats[preludeIndex];

    $('preludeCounter').textContent = `${beat.step} / V`;
    $('preludeEra').textContent = beat.era;
    $('preludeHeading').textContent = beat.title;
    $('preludeText').textContent = beat.text;

    $('preludeTabs').querySelectorAll('.prelude-tab').forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === preludeIndex));
    });

    $('preludePrev').disabled = preludeIndex === 0;
    $('preludeNext').querySelector('span').textContent =
      preludeIndex === beats.length - 1 ? 'Enter Day 1' : 'Next chapter';
  }

  /* ==================== 2. Populate Epilogue ==================== */
  function initEpilogue() {
    const ep = DATA.epilogue;
    $('epilogueEyebrow').textContent = ep.eyebrow;
    $('epilogueTitle').textContent = ep.title;
    $('epilogueSubtitle').textContent = ep.subtitle;
    $('epilogueLead').textContent = ep.lead;
    $('epilogueImg').alt = ep.alt;
    $('epilogueQuote').textContent = ep.closingQuote;

    $('aftermathList').innerHTML = ep.aftermath
      .map(
        (item) => `
          <div class="epilogue-item">
            <h3>${escapeHtml(item.heading)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </div>
        `
      )
      .join('');

    $('tellingList').innerHTML = ep.telling
      .map(
        (item) => `
          <div class="epilogue-item">
            <span class="item-meta">${escapeHtml(item.place)}</span>
            <h3>${escapeHtml(item.narrator)}</h3>
            <p>${escapeHtml(item.body)}</p>
          </div>
        `
      )
      .join('');
  }

  /* ==================== 3. Day Workspace Rendering ==================== */
  function buildProgressTicks() {
    const ticksEl = $('progressTicks');
    ticksEl.innerHTML = DATA.phases
      .slice(1)
      .map((phase) => {
        const pct = ((phase.startDay - 1) / DATA.days.length) * 100;
        return `<span style="left:${pct.toFixed(3)}%" title="${escapeHtml(phase.name)}"></span>`;
      })
      .join('');
  }

  function renderActiveFrame(day, frameIdx) {
    const frames = getDayFrames(day);
    activeFrameIndex = Math.max(0, Math.min(frames.length - 1, frameIdx));
    const frame = frames[activeFrameIndex];

    const img = $('dayPainting');
    img.classList.remove('entering');
    img.src = frame.src;
    img.alt = frame.alt || day.alt;
    img.style.setProperty('--focus', frame.focus || '50% 38%');
    void img.offsetWidth;
    img.classList.add('entering');

    const reelEl = $('frameReel');
    if (frames.length > 1) {
      reelEl.hidden = false;
      reelEl.innerHTML = frames
        .map(
          (f, i) => `
            <button type="button" class="reel-pill" aria-pressed="${i === activeFrameIndex}" data-frame="${i}">
              <span>${i + 1}/${frames.length} · ${escapeHtml(f.shot)}</span>
            </button>
          `
        )
        .join('');
    } else {
      reelEl.hidden = true;
      reelEl.innerHTML = '';
    }
  }

  function renderDialogueList(day, container) {
    const total = day.dialogue.length;
    const limit = dialogueStepCount === null ? total : dialogueStepCount;
    container.innerHTML = day.dialogue
      .map((turn, idx) => {
        const castEntry = DATA.cast[turn.speaker];
        const faction = turn.faction || (castEntry ? castEntry.faction : 'counsel');
        const factionText = castEntry ? castEntry.factionLabel : faction;
        const dimmed = idx >= limit ? ' is-dimmed' : '';
        return `
          <div class="dialogue-turn${dimmed}" data-faction="${escapeHtml(faction)}" style="animation-delay:${idx * 55}ms">
            <div class="dialogue-speaker-row">
              <button type="button" class="speaker-btn" data-person="${escapeHtml(turn.speaker)}">
                ${avatarMarkup(turn.speaker, 'speaker-badge')}
                <span>${escapeHtml(turn.speaker)}</span>
              </button>
              <span class="speaker-faction">${escapeHtml(factionText)}</span>
            </div>
            <p class="dialogue-line">“${escapeHtml(turn.line)}”</p>
          </div>
        `;
      })
      .join('');
  }

  function renderDay(dayIndex) {
    const day = DATA.days[dayIndex];
    const phase = DATA.phases[day.phase];
    const tac = DAY_TACTICAL[dayIndex] || DAY_TACTICAL[0];
    dialogueStepCount = null;

    $('dialogueKicker').textContent = `Voices of Day ${String(day.day).padStart(2, '0')}`;
    $('vyuhaTag').textContent = day.vyuha;
    $('vyuhaGlyph').innerHTML = vyuhaSvg(tac.glyph);
    $('sceneContext').textContent = day.sceneContext;

    const dharmaEl = $('dharmaNote');
    dharmaEl.textContent = tac.code;
    dharmaEl.classList.toggle('is-broken', tac.broken);

    const pPct = ((tac.p / 18) * 100).toFixed(1);
    const kPct = ((tac.k / 18) * 100).toFixed(1);
    const surviveLabel =
      day.day === 18
        ? '11 Survivors Remain'
        : `${(tac.p + tac.k).toFixed(1)} / 18 Akshauhinis Standing`;
    $('attritionMeter').innerHTML = `
      <div class="attrition-label">
        <span>Commander · ${escapeHtml(day.commander)}</span>
        <span>${escapeHtml(surviveLabel)}</span>
      </div>
      <div class="attrition-bar" aria-hidden="true">
        <span class="attrition-p" style="width:${pPct}%"></span>
        <span class="attrition-k" style="width:${kPct}%"></span>
      </div>
    `;

    $('dialogueRevealBtn').querySelector('span').textContent = 'Step Lines';

    renderDialogueList(day, $('dialogueList'));
    $('dialogueList').scrollTop = 0;

    renderActiveFrame(day, 0);

    $('dayEyebrow').textContent = `${day.parva} · Day ${String(day.day).padStart(2, '0')}`;
    $('dayCitation').textContent = day.citation;
    $('dayTitle').textContent = day.title;
    $('dayGist').textContent = day.gist;

    $('castRow').innerHTML = day.people
      .map((name) => {
        const entry = DATA.cast[name] || { faction: 'counsel' };
        return `
          <button type="button" class="person-chip" data-faction="${escapeHtml(entry.faction)}" data-person="${escapeHtml(name)}">
            ${avatarMarkup(name, 'avatar-dot')}
            <span>${escapeHtml(name)}</span>
          </button>
        `;
      })
      .join('');

    const body = $('episodeBody');
    body.classList.remove('entering');
    void body.offsetWidth;
    body.classList.add('entering');

    // Footer & scrubber state
    const pct = (day.day / DATA.days.length) * 100;
    $('progressFill').style.width = `${pct}%`;
    $('progress').setAttribute('aria-valuenow', String(day.day));
    $('footerPhase').innerHTML = `<strong>${escapeHtml(phase.name)}</strong> · ${escapeHtml(phase.daysLabel)}`;
    $('positionBtn').textContent = `Day ${day.day} of ${DATA.days.length}`;
    $('prevDayBtn').disabled = false;
    $('prevDayBtn').title = dayIndex === 0 ? 'Back to Welcome Cover' : `Previous · Day ${day.day - 1}`;

    const nextBtn = $('nextDayBtn');
    if (dayIndex === DATA.days.length - 1) {
      nextBtn.innerHTML = `<span>Read Epilogue</span><i>${iconSvg('next')}</i>`;
    } else {
      const nextDay = DATA.days[dayIndex + 1];
      nextBtn.innerHTML = `<span>Day ${nextDay.day} · ${escapeHtml(nextDay.title)}</span><i>${iconSvg('next')}</i>`;
    }

    if (dayIndex + 1 < DATA.days.length) {
      const preload = new Image();
      preload.src = DATA.days[dayIndex + 1].image;
    }
  }

  /* ==================== 4. View Router ==================== */
  function syncNavState() {
    $('navDialogue').setAttribute('aria-current', current >= 0 && current < DATA.days.length ? 'page' : 'false');
    $('navTimeline').removeAttribute('aria-current');
    $('navCast').removeAttribute('aria-current');
  }

  function goTo(index, { pushHash = true } = {}) {
    current = Math.max(-1, Math.min(DATA.days.length, index));

    const isWelcome = current === -1;
    const isEpilogue = current === DATA.days.length;
    const isDay = !isWelcome && !isEpilogue;

    document.documentElement.classList.toggle('cover', !isDay);
    document.documentElement.classList.toggle('epilogue', isEpilogue);

    welcomeCover.hidden = !isWelcome;
    dayWorkspace.hidden = !isDay;
    epilogueCover.hidden = !isEpilogue;
    if (!isWelcome) togglePrelude(false);

    if (isDay) {
      renderDay(current);
      document.title = `Day ${current + 1}: ${DATA.days[current].title} | Kurukshetra`;
    } else if (isEpilogue) {
      document.title = 'Epilogue | Kurukshetra · The Mahabharata';
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      document.title = 'Kurukshetra | The Mahabharata';
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    syncNavState();

    if (pushHash) {
      const nextHash = isWelcome ? '' : isEpilogue ? '#epilogue' : `#day-${current + 1}`;
      if (location.hash !== nextHash) {
        history.replaceState(null, '', nextHash || location.pathname);
      }
    }
  }

  function routeFromHash() {
    const h = location.hash.toLowerCase();
    if (h === '#epilogue') return goTo(DATA.days.length, { pushHash: false });
    const match = /^#day-([1-9]|1[0-8])$/.exec(h);
    if (match) return goTo(Number(match[1]) - 1, { pushHash: false });
    return goTo(-1, { pushHash: false });
  }

  /* ==================== 5. Interactive Progress Scrubber ==================== */
  const progress = $('progress');
  const progressTip = $('progressTip');
  let scrubbing = false;

  function dayIndexFromClientX(clientX) {
    const rect = progress.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
    return Math.floor(ratio * DATA.days.length);
  }

  function showProgressTip(clientX) {
    const idx = dayIndexFromClientX(clientX);
    const day = DATA.days[idx];
    const rect = progress.getBoundingClientRect();
    progressTip.innerHTML = `<strong>Day ${day.day}</strong>${escapeHtml(day.title)}`;
    progressTip.hidden = false;
    const half = progressTip.offsetWidth / 2 + 10;
    const clampedX = Math.max(half, Math.min(rect.width - half, clientX - rect.left));
    progressTip.style.left = `${clampedX}px`;
  }

  progress.addEventListener('pointermove', (e) => {
    showProgressTip(e.clientX);
    if (scrubbing) goTo(dayIndexFromClientX(e.clientX));
  });
  progress.addEventListener('pointerleave', () => {
    if (!scrubbing) progressTip.hidden = true;
  });
  progress.addEventListener('pointerdown', (e) => {
    scrubbing = true;
    progress.setPointerCapture(e.pointerId);
    goTo(dayIndexFromClientX(e.clientX));
    showProgressTip(e.clientX);
  });
  progress.addEventListener('pointerup', () => {
    scrubbing = false;
    progressTip.hidden = true;
  });
  progress.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      goTo(Math.min(DATA.days.length, current + 1));
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      goTo(Math.max(-1, current - 1));
    }
  });

  /* ==================== 6. Native Modal Drawers ==================== */
  function openDrawer(title, renderFn, pushHistory = false) {
    if (!pushHistory) drawerHistory = [];
    panelTitle.textContent = title;
    panelBack.hidden = drawerHistory.length === 0;
    renderFn();
    if (!panelDialog.open) panelDialog.showModal();
  }

  function openTimelineDrawer() {
    openDrawer('The 18 Days', () => {
      panelContent.innerHTML = `
        <input type="search" id="timelineSearch" class="drawer-search" placeholder="Search days, duels, formations, or warriors…" aria-label="Search the 18 days">
        <div id="timelineGroups"></div>
      `;
      const renderList = (query = '') => {
        const q = query.trim().toLowerCase();
        const groupsHtml = DATA.phases
          .map((phase, pIdx) => {
            const matching = DATA.days.filter((d) => {
              if (d.phase !== pIdx) return false;
              if (!q) return true;
              const hay = `${d.day} ${d.title} ${d.gist} ${d.vyuha} ${d.commander} ${d.people.join(' ')}`.toLowerCase();
              return hay.includes(q);
            });
            if (!matching.length) return '';
            const rows = matching
              .map(
                (d) => `
                  <button type="button" class="timeline-row${current === d.day - 1 ? ' is-current' : ''}" data-jump-day="${d.day - 1}">
                    <img src="${escapeHtml(d.image)}" alt="" loading="lazy" width="112" height="56">
                    <div class="timeline-meta">
                      <small>Day ${String(d.day).padStart(2, '0')} · ${escapeHtml(d.vyuha)}</small>
                      <strong>${escapeHtml(d.title)}</strong>
                      <span>${escapeHtml(d.gist)}</span>
                    </div>
                  </button>
                `
              )
              .join('');
            return `
              <section class="phase-group">
                <div class="phase-heading">
                  <h2>${escapeHtml(phase.name)}</h2>
                  <span>${escapeHtml(phase.daysLabel)} · ${escapeHtml(phase.commander)}</span>
                </div>
                ${rows}
              </section>
            `;
          })
          .join('');

        const footerLinks = !q
          ? `
            <section class="phase-group">
              <div class="phase-heading"><h2>Bookends</h2><span>Prelude & Aftermath</span></div>
              <button type="button" class="timeline-row" data-jump-day="-1">
                <img src="art/welcome.webp" alt="" loading="lazy" width="112" height="56">
                <div class="timeline-meta"><small>Cover & Prelude</small><strong>The Road to Kurukshetra</strong><span>From Hastinapura to War Eve</span></div>
              </button>
              <button type="button" class="timeline-row" data-jump-day="${DATA.days.length}">
                <img src="art/epilogue.webp" alt="" loading="lazy" width="112" height="56">
                <div class="timeline-meta"><small>Epilogue</small><strong>After the Silence, the Story Remains</strong><span>The 11 survivors & the nested narrators</span></div>
              </button>
            </section>
          `
          : '';

        $('timelineGroups').innerHTML =
          groupsHtml + footerLinks || `<p style="color:var(--muted)">No matching days found.</p>`;
      };

      renderList();
      $('timelineSearch').addEventListener('input', (e) => renderList(e.target.value));
    });
  }

  function openCastDrawer(filter = activeCastFilter) {
    activeCastFilter = filter;
    openDrawer('Warriors & Voices', () => {
      const filters = [
        ['all', 'All (30)'],
        ['pandava', 'Pandavas'],
        ['kaurava', 'Kauravas'],
        ['counsel', 'Guides & Narrators'],
      ];
      panelContent.innerHTML = `
        <div class="filter-pills" role="group" aria-label="Filter by faction">
          ${filters
            .map(
              ([id, label]) =>
                `<button type="button" class="filter-pill" data-cast-filter="${id}" aria-pressed="${activeCastFilter === id}">${label}</button>`
            )
            .join('')}
        </div>
        <div class="cast-grid" id="castGrid"></div>
      `;

      const entries = Object.entries(DATA.cast).filter(
        ([, info]) => activeCastFilter === 'all' || info.faction === activeCastFilter
      );
      $('castGrid').innerHTML = entries
        .map(
          ([name, info]) => `
            <button type="button" class="cast-card" data-open-profile="${escapeHtml(name)}">
              ${avatarMarkup(name, 'avatar-dot')}
              <div class="cast-card-text">
                <strong>${escapeHtml(name)}</strong>
                <span>${escapeHtml(info.factionLabel)}</span>
              </div>
            </button>
          `
        )
        .join('');
    });
  }

  function openCharacterProfile(name, fromDrawer = false) {
    const info = DATA.cast[name];
    if (!info) return;
    if (fromDrawer) {
      drawerHistory.push(() => openCastDrawer(activeCastFilter));
    } else {
      drawerHistory = [];
    }

    const appearances = DATA.days.filter(
      (d) => d.people.includes(name) || d.dialogue.some((t) => t.speaker === name)
    );

    openDrawer(
      name,
      () => {
        panelContent.innerHTML = `
          <div class="profile-hero">
            <div style="display:flex;align-items:center;gap:12px">
              ${avatarMarkup(name, 'avatar-dot')}
              <div class="eyebrow">${escapeHtml(info.factionLabel)}</div>
            </div>
            <p style="font-weight:600;color:var(--gold-bright)">${escapeHtml(info.title)}</p>
            <p style="color:#e4d9c8">${escapeHtml(info.bio)}</p>
            <div class="profile-vow">${escapeHtml(info.vow)}</div>
          </div>
          <section class="phase-group">
            <div class="phase-heading">
              <h2>Appears Across the War</h2>
              <span>${appearances.length} ${appearances.length === 1 ? 'Day' : 'Days'}</span>
            </div>
            ${
              appearances.length
                ? appearances
                    .map(
                      (d) => `
                        <button type="button" class="timeline-row" data-jump-day="${d.day - 1}">
                          <img src="${escapeHtml(d.image)}" alt="" loading="lazy" width="112" height="56">
                          <div class="timeline-meta">
                            <small>Day ${String(d.day).padStart(2, '0')} · ${escapeHtml(d.parva)}</small>
                            <strong>${escapeHtml(d.title)}</strong>
                            <span>${escapeHtml(d.sceneContext)}</span>
                          </div>
                        </button>
                      `
                    )
                    .join('')
                : '<p style="color:var(--muted)">Featured in the Prelude and Epilogue frame of the epic.</p>'
            }
          </section>
        `;
      },
      fromDrawer
    );
  }

  function openMobileDialogueDrawer() {
    if (current < 0 || current >= DATA.days.length) return;
    const day = DATA.days[current];
    const tac = DAY_TACTICAL[current] || DAY_TACTICAL[0];
    openDrawer(`Voices of Day ${day.day}`, () => {
      panelContent.innerHTML = `
        <div class="tactical-strip">
          <div class="vyuha-glyph">${vyuhaSvg(tac.glyph)}</div>
          <div class="tactical-meta">
            <span class="kicker">${escapeHtml(day.parva)} · ${escapeHtml(day.vyuha)}</span>
            <p class="scene-context">${escapeHtml(day.sceneContext)}</p>
            <div class="dharma-note${tac.broken ? ' is-broken' : ''}">${escapeHtml(tac.code)}</div>
          </div>
        </div>
        <div id="mobileDialogueBody" style="display:flex;flex-direction:column;gap:14px"></div>
      `;
      renderDialogueList(day, $('mobileDialogueBody'));
    });
  }

  function openAboutDrawer() {
    openDrawer('About Kurukshetra', () => {
      panelContent.innerHTML = `
        <div class="profile-hero">
          <div class="eyebrow">Volume II · Epics Library</div>
          <p><strong>Kurukshetra · The Mahabharata</strong> chronicles the eighteen days of the great war through the voices of its warriors, paired with 2:1 ultra-wide panoramic plates, close-up hero shots, tactical Vyuha schematics, and concise daily summaries.</p>
          <p style="color:var(--muted)">Where Volume I (<em>Vanvas</em>) follows Rama across fourteen years of geography, Kurukshetra unfolds on one battlefield—placing dramatic dialogue, conscience, and the slow fracture of the war code at center stage.</p>
        </div>
        <section class="phase-group">
          <div class="phase-heading"><h2>Structure & Sources</h2><span>Vyasa Mahabharata</span></div>
          <p style="font-size:.9rem;color:#dfd4c3">Narrative milestones and Parva citations follow the traditional eighteen-day sequence across the <em>Bhishma</em>, <em>Drona</em>, <em>Karna</em>, <em>Shalya</em>, and <em>Sauptika</em> Parvas. Dialogues are concise dramatic renditions anchored in the epic’s canonical exchanges.</p>
        </section>
        <section class="phase-group">
          <div class="phase-heading"><h2>Controls</h2><span>Keyboard & Touch</span></div>
          <p style="font-size:.9rem;color:#dfd4c3">Use <strong>← / →</strong> to move between days, click any painting (or press <strong>F</strong> / <strong>L</strong>) to inspect the full 2400×1200 cinema frame, switch camera angles on multi-shot days, and tap any warrior portrait to follow their vow and appearances.</p>
        </section>
      `;
    });
  }

  /* ==================== 7. Fullscreen Cinema Lightbox ==================== */
  function openLightbox() {
    if (current < 0 || current >= DATA.days.length) return;
    const day = DATA.days[current];
    const frames = getDayFrames(day);
    const frame = frames[activeFrameIndex];
    lightboxImg.src = frame.src;
    lightboxImg.alt = frame.alt || day.alt;
    lightboxCaption.innerHTML = `${escapeHtml(day.title)}<small>Day ${day.day} of 18 · ${escapeHtml(frame.shot)} · ${escapeHtml(day.parva)}</small>`;
    $('lightboxPrev').disabled = current === 0 && activeFrameIndex === 0;
    $('lightboxNext').disabled = current === DATA.days.length - 1 && activeFrameIndex === frames.length - 1;
    if (!lightboxDialog.open) lightboxDialog.showModal();
  }

  function stepLightbox(delta) {
    if (current < 0 || current >= DATA.days.length) return;
    const frames = getDayFrames(DATA.days[current]);
    const nextFrame = activeFrameIndex + delta;
    if (nextFrame >= 0 && nextFrame < frames.length) {
      renderActiveFrame(DATA.days[current], nextFrame);
      openLightbox();
    } else if (current + delta >= 0 && current + delta < DATA.days.length) {
      goTo(current + delta);
      openLightbox();
    }
  }

  /* ==================== 8. Event Wiring ==================== */
  $('homeBtn').addEventListener('click', () => goTo(-1));
  $('beginWarBtn').addEventListener('click', () => goTo(0));
  $('openDaysFromCover').addEventListener('click', openTimelineDrawer);
  $('openEpilogueFromCover').addEventListener('click', () => goTo(DATA.days.length));

  $('epilogueRestartBtn').addEventListener('click', () => goTo(-1));
  $('epilogueDay18Btn').addEventListener('click', () => goTo(DATA.days.length - 1));

  $('navDialogue').addEventListener('click', () => {
    if (current < 0 || current >= DATA.days.length) {
      goTo(0);
    } else if (window.matchMedia('(max-width: 960px)').matches) {
      openMobileDialogueDrawer();
    }
  });
  $('navTimeline').addEventListener('click', openTimelineDrawer);
  $('navCast').addEventListener('click', () => openCastDrawer('all'));
  $('navAbout').addEventListener('click', openAboutDrawer);

  $('prevDayBtn').addEventListener('click', () => goTo(current - 1));
  $('nextDayBtn').addEventListener('click', () => goTo(current + 1));
  $('positionBtn').addEventListener('click', openTimelineDrawer);
  $('mobileDialogueBtn').addEventListener('click', openMobileDialogueDrawer);

  $('frameReel').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-frame]');
    if (!btn || current < 0 || current >= DATA.days.length) return;
    renderActiveFrame(DATA.days[current], Number(btn.dataset.frame));
  });

  $('dialogueRevealBtn').addEventListener('click', () => {
    if (current < 0 || current >= DATA.days.length) return;
    const day = DATA.days[current];
    if (dialogueStepCount === null || dialogueStepCount >= day.dialogue.length) {
      dialogueStepCount = 1;
      $('dialogueRevealBtn').querySelector('span').textContent = `Line 1 / ${day.dialogue.length}`;
    } else {
      dialogueStepCount += 1;
      $('dialogueRevealBtn').querySelector('span').textContent =
        dialogueStepCount >= day.dialogue.length
          ? 'Step Lines'
          : `Line ${dialogueStepCount} / ${day.dialogue.length}`;
    }
    renderDialogueList(day, $('dialogueList'));
  });

  document.addEventListener('click', (e) => {
    const personBtn = e.target.closest('[data-person]');
    if (personBtn) {
      openCharacterProfile(personBtn.dataset.person, false);
      return;
    }
    const profileBtn = e.target.closest('[data-open-profile]');
    if (profileBtn) {
      openCharacterProfile(profileBtn.dataset.openProfile, true);
      return;
    }
    const filterBtn = e.target.closest('[data-cast-filter]');
    if (filterBtn) {
      openCastDrawer(filterBtn.dataset.castFilter);
      return;
    }
    const jumpBtn = e.target.closest('[data-jump-day]');
    if (jumpBtn) {
      panelDialog.close();
      goTo(Number(jumpBtn.dataset.jumpDay));
    }
  });

  $('panelClose').addEventListener('click', () => panelDialog.close());
  $('panelBack').addEventListener('click', () => {
    const prev = drawerHistory.pop();
    if (prev) prev();
  });

  $('artFrame').addEventListener('click', openLightbox);
  $('lightboxClose').addEventListener('click', () => lightboxDialog.close());
  $('lightboxPrev').addEventListener('click', () => stepLightbox(-1));
  $('lightboxNext').addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (lightboxDialog.open) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
      return;
    }
    if (panelDialog.open) return;

    if (e.key === 'Escape' && !preludeDrawer.hidden) {
      togglePrelude(false);
      return;
    }

    if (current >= 0 && current < DATA.days.length) {
      if (e.key === 'ArrowRight') goTo(current + 1);
      else if (e.key === 'ArrowLeft') goTo(current - 1);
      else if (e.key.toLowerCase() === 'l' || e.key.toLowerCase() === 'f') openLightbox();
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  $('dayArticle').addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });
  $('dayArticle').addEventListener('touchend', (e) => {
    if (!touchStartX || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    touchStartX = 0;
    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  window.addEventListener('hashchange', routeFromHash);

  initWelcome();
  initEpilogue();
  buildProgressTicks();
  routeFromHash();
})();
