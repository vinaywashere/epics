/**
 * Epics Library Catalog Manifest
 *
 * Single source of truth for hosted interactive atlases.
 * To publish a new epic, mount its directory in server.py (EPIC_MOUNTS)
 * and append a new volume object to EPICS_CATALOG below.
 */

window.EPICS_LIBRARY = {
  brand: {
    name: 'Epics',
    tagline: 'Illustrated Literary Atlases',
    domain: 'epics-vinaywashere.cloud.run',
    repoUrl: 'https://github.com/vinaywashere/epics',
  },

  catalog: [
    {
      id: 'vanvas',
      volume: 'Volume I',
      status: 'live',
      statusLabel: 'Now Live',
      title: 'Vanvas',
      subtitle: 'The Ramayana Atlas',
      tradition: 'Valmiki Ramayana & Living Traditions',
      tagline: 'Fourteen years, one promise.',
      summary:
        'Follow Rama, Sita, and Lakshmana from the palaces of Ayodhya through forest hermitages to the sea and Lanka, then home under a sky of clay lamps. Every episode pairs original panoramic artwork with an interactive route map, character profiles, and Kanda citations.',
      href: '/vanvas/',
      epilogueHref: '/vanvas/#epilogue',
      heroImage: '/vanvas/welcome.webp',
      heroAlt:
        'Rama and Ravana clash above the clouds, golden sunlight meeting a storm over Lanka.',
      coverImage: '/vanvas/lamps.webp',
      coverAlt:
        'Rama, Sita, and Lakshmana walk along the glowing riverfront of Ayodhya lined with clay Diwali lamps.',
      mapImage: '/vanvas/bharata.webp',
      metrics: [
        { value: '52', label: 'Illustrated Episodes' },
        { value: '14', label: 'Mapped Locations' },
        { value: '50', label: 'Character Profiles' },
        { value: '6', label: 'Valmiki Kandas' },
      ],
      highlights: [
        'Interactive pan-and-zoom map of Bharata and Lanka with progressive outbound & return paths',
        'Seven narrative arcs from Prologue through The Return, plus an illustrated Epilogue',
        'Direct citations to Valmiki sargas alongside clearly marked regional & folk traditions',
      ],
    },
    {
      id: 'kurukshetra',
      volume: 'Volume II',
      status: 'live',
      statusLabel: 'Now Live',
      title: 'Kurukshetra',
      subtitle: 'The Mahabharata',
      tradition: 'Vyasa Mahabharata · Four War Parvas',
      tagline: 'Eighteen days that unmade an age.',
      summary:
        'Trace the road from Hastinapura’s dice hall to war eve, then walk through all eighteen days of Kurukshetra. Instead of a map, dramatic character dialogues anchor each day alongside cinema-scale battle plates, daily chronicles, warrior profiles, and the nested narrators who kept the epic alive.',
      href: '/kurukshetra/',
      epilogueHref: '/kurukshetra/#epilogue',
      heroImage: '/kurukshetra/art/welcome.webp',
      heroAlt:
        'Krishna and Arjuna stand in a white-horsed chariot between two endless armies on the plain of Kurukshetra at fiery dawn.',
      coverImage: '/kurukshetra/art/welcome.webp',
      coverAlt:
        'Two vast armies of war chariots and elephants face each other across Kurukshetra beneath storm clouds and golden dawn light.',
      mapImage: '/kurukshetra/art/day-13.webp',
      metrics: [
        { value: '18', label: 'Days of War' },
        { value: '4', label: 'Commander Parvas' },
        { value: '30', label: 'Warrior Profiles' },
        { value: '72+', label: 'Dialogue Exchanges' },
      ],
      highlights: [
        'Welcome prelude spanning Hastinapura, the dice hall, thirteen years of exile, and Krishna’s peace mission',
        'Character dialogue stage paired with multi-frame cinema artwork, daily gists, and active warrior rosters',
        'Epilogue tracing the eleven survivors alongside the nested chain of voices from Sanjaya to Sauti',
      ],
    },
  ],

  forthcoming: {
    volume: 'Volume III & Beyond',
    status: 'upcoming',
    statusLabel: 'In Preparation',
    title: 'The Library Is Growing',
    subtitle: 'Built for future epics',
    summary:
      'Epics is architected as a multi-volume cultural archive. Future editions—whether drawn from classical Indian literature or the great epics of the wider world—will share this same editorial rigor, visual storytelling, and zero-distraction reading craft.',
    capabilities: [
      'Modular route mounting',
      'Unified cartographic & dialogue engines',
      'Source-grounded literary scholarship',
    ],
  },

  /**
   * Curated milestones from Vanvas (drawn directly from dist/journey.js)
   * powering the interactive "Inside the Atlas" preview on the landing page.
   */
  vanvasPreview: [
    {
      id: 'ayodhya',
      indexLabel: '01 / 52',
      arc: 'Prologue',
      place: 'Ayodhya',
      title: 'The prince of Ayodhya',
      citation: 'Bala Kanda · 18–22, 31',
      story:
        'Rama, eldest son of King Dasharatha and Queen Kausalya, grows up beside the Sarayu. His first journey with the sage Vishvamitra will lead him to Sita, princess of Mithila.',
      image: '/vanvas/ayodhya.webp',
      alt: 'Illustrated scene of Ayodhya beside the Sarayu river at dawn.',
      coords: { x: 600, y: 134 },
      href: '/vanvas/#ayodhya',
    },
    {
      id: 'exile',
      indexLabel: '04 / 52',
      arc: 'The Exile',
      place: 'Ayodhya',
      title: 'Fourteen years for a promise',
      citation: 'Ayodhya Kanda · 9–11, 18–19, 27–31',
      story:
        'Kaikeyi claims her two promises. Her son Bharata will inherit the throne. Rama must leave for fourteen years. The order names Rama alone—Sita and his brother Lakshmana choose to go with him.',
      image: '/vanvas/exile.webp',
      alt: 'Rama, Sita, and Lakshmana depart Ayodhya into fourteen years of forest exile.',
      coords: { x: 559, y: 152 },
      href: '/vanvas/#exile',
    },
    {
      id: 'deer',
      indexLabel: '11 / 52',
      arc: 'The Forest Years',
      place: 'Panchavati',
      title: 'The golden deer',
      citation: 'Aranya Kanda · 42–44',
      story:
        'A golden deer enchants Sita. As Rama pursues it, Lakshmana suspects a trick. The deer is Maricha. With his last breath, he cries for help in Rama’s voice.',
      image: '/vanvas/deer.webp',
      alt: 'A luminous golden deer draws Rama deep into the forest of Panchavati.',
      coords: { x: 410, y: 249 },
      href: '/vanvas/#deer',
    },
    {
      id: 'leap',
      indexLabel: '23 / 52',
      arc: 'The Search',
      place: 'Southern Shore',
      title: 'The leap to Lanka',
      citation: 'Sundara Kanda · 1',
      story:
        'Hanuman presses his feet into Mount Mahendra and springs into the sky. For a moment, whole trees rise with him, their flowers raining down across the ocean.',
      image: '/vanvas/leap.webp',
      alt: 'Hanuman launches across the sea from Mount Mahendra toward Lanka.',
      coords: { x: 513, y: 457 },
      href: '/vanvas/#leap',
    },
    {
      id: 'bridge',
      indexLabel: '37 / 52',
      arc: 'The War',
      place: 'Ram Setu',
      title: 'A road across the ocean',
      citation: 'Yuddha Kanda · 22 · Ram Setu',
      story:
        'Rama’s army reaches the sea. The ocean god names Nala as the builder. Under his direction, thousands of vanaras carry timber and boulders into the waves to build Ram Setu.',
      image: '/vanvas/bridge.webp',
      alt: 'Vanaras build the stone bridge Ram Setu across turquoise waves toward golden Lanka.',
      coords: { x: 538, y: 477 },
      href: '/vanvas/#bridge',
    },
    {
      id: 'lamps',
      indexLabel: '51 / 52',
      arc: 'The Return',
      place: 'Ayodhya',
      title: 'Diwali lights the way home',
      citation: 'Yuddha Kanda · 127–128 · Festival tradition',
      story:
        'Fourteen years ago, Ayodhya watched three figures leave. Now rows of clay lamps welcome Rama, Sita, and Lakshmana home. Many families light diyas at Diwali in memory of this night.',
      image: '/vanvas/lamps.webp',
      alt: 'Thousands of clay lamps illuminate Ayodhya as Rama, Sita, and Lakshmana return.',
      coords: { x: 600, y: 134 },
      href: '/vanvas/#lamps',
    },
  ],
};
