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
      volume: 'Volume I',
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
      volume: 'Volume II',
      title: 'Kurukshetra',
      subtitle: 'The Mahabharata',
      tagline: 'Eighteen days that unmade an age.',
      meta: '18 Days · War Chronicle',
      href: '/kurukshetra/',
      image: '/kurukshetra/art/welcome.webp',
      alt: 'Krishna and Arjuna stand in a white-horsed chariot between two vast armies on the plain of Kurukshetra at dawn.',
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
  ],
};
