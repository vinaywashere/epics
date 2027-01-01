/**
 * Epics Catalog Manifest
 *
 * Single source of truth for the Epics gallery.
 * Each epic owns its own visual theme derived from its internal pages.
 * To add a new epic:
 *   1. Mount its directory in server.py (EPIC_MOUNTS)
 *   2. Append one entry (with its native `theme`) to EPICS_LIBRARY.catalog below
 */

window.EPICS_LIBRARY = {
  brand: {
    name: 'Epics',
    subtitle: 'Illustrated Interactive Editions',
    repoUrl: 'https://github.com/vinaywashere/epics',
  },

  catalog: [
    {
      id: 'vanvas',
      title: 'Vanvas',
      subtitle: 'The Ramayana Atlas',
      tagline: 'Fourteen years, one promise.',
      meta: '52 Episodes · Interactive Map',
      href: '/vanvas/',
      image: '/vanvas/welcome.webp',
      alt: 'Rama and Ravana clash above the clouds, golden sunlight meeting a storm over Lanka.',
      objectPosition: '50% 28%',
      /* Authentic Vanvas temple-teal & antique-gold palette (dist/atlas.css) */
      theme: {
        bgTop: '#0e3332',
        bgBottom: '#071f21',
        fade: 'rgba(7, 31, 33, 0.94)',
        title: '#fff3d8',
        accent: '#efc880',
        accentBright: '#ffe4a8',
        body: '#dce5da',
        muted: '#9eb7b1',
        border: 'rgba(217, 182, 109, 0.36)',
        borderHover: 'rgba(239, 200, 128, 0.78)',
        divider: 'rgba(239, 200, 128, 0.18)',
        badgeBg: 'rgba(7, 31, 33, 0.86)',
        badgeBorder: 'rgba(239, 200, 128, 0.42)',
        badgeText: '#ffe4a8',
        glow: 'rgba(9, 40, 40, 0.24)',
      },
    },
    {
      id: 'kurukshetra',
      title: 'Kurukshetra',
      subtitle: 'The Mahabharata',
      tagline: 'Eighteen days that unmade an age.',
      meta: '18 Days · War Chronicle',
      href: '/kurukshetra/',
      image: '/kurukshetra/art/welcome.webp?v=2',
      alt: 'Krishna sounds his conch beside Arjuna as four white horses draw their chariot beneath a scarlet banner.',
      objectPosition: '50% 38%',
      /* Authentic Kurukshetra obsidian, iron, ember & gold palette (kurukshetra/kurukshetra.css) */
      theme: {
        bgTop: '#20181d',
        bgBottom: '#0d0a0c',
        fade: 'rgba(13, 10, 12, 0.95)',
        title: '#f7ecd8',
        accent: '#e8be74',
        accentBright: '#f8dda4',
        body: '#dfd5c6',
        muted: '#cbbda6',
        border: 'rgba(200, 75, 44, 0.42)',
        borderHover: 'rgba(227, 101, 67, 0.82)',
        divider: 'rgba(232, 190, 116, 0.18)',
        badgeBg: 'rgba(13, 10, 12, 0.86)',
        badgeBorder: 'rgba(227, 101, 67, 0.62)',
        badgeText: '#f8dda4',
        glow: 'rgba(32, 24, 29, 0.28)',
      },
    },
    {
      id: 'ithaca',
      title: 'Ithaca',
      subtitle: 'The Odyssey',
      tagline: 'Ten years at sea, one shore called home.',
      meta: '24 Episodes · Sea Atlas',
      href: '/ithaca/',
      image: '/ithaca/welcome.webp',
      alt: 'Odysseus stands at the prow of a black-hulled Greek galley as twelve ships sail away from burning Troy across golden dawn waves.',
      objectPosition: '46% 34%',
      /* Authentic Ithaca Aegean ultramarine, wine-dark navy & terracotta-gold palette (ithaca/atlas.css) */
      theme: {
        bgTop: '#132a46',
        bgBottom: '#08121f',
        fade: 'rgba(8, 18, 31, 0.95)',
        title: '#f6efe2',
        accent: '#e2bd78',
        accentBright: '#f5daa0',
        body: '#dce3ea',
        muted: '#a8bccf',
        border: 'rgba(226, 189, 120, 0.36)',
        borderHover: 'rgba(228, 132, 90, 0.82)',
        divider: 'rgba(226, 189, 120, 0.18)',
        badgeBg: 'rgba(8, 18, 31, 0.86)',
        badgeBorder: 'rgba(201, 106, 66, 0.56)',
        badgeText: '#f5daa0',
        glow: 'rgba(13, 35, 61, 0.28)',
      },
    },
  ],
};
