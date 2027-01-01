# Epics · Illustrated Interactive Editions

**Live Library:** [https://epics-vinaywashere.cloud.run](https://epics-vinaywashere.cloud.run) — [Vanvas · The Ramayana Atlas](https://epics-vinaywashere.cloud.run/vanvas/) · [Kurukshetra · The Mahabharata](https://epics-vinaywashere.cloud.run/kurukshetra/) · [Ithaca · The Odyssey](https://epics-vinaywashere.cloud.run/ithaca/)

## Run locally

Run `python3 server.py` from the repository root with Python 3.10 or later. Open [Epics](http://127.0.0.1:8080/) to visit [Vanvas](http://127.0.0.1:8080/vanvas/), [Kurukshetra](http://127.0.0.1:8080/kurukshetra/), or [Ithaca](http://127.0.0.1:8080/ithaca/). Set `PORT` to change the default port. The server listens on all interfaces. Run it on a trusted network.

The server mounts `landing/` at the root, `dist/` at `/vanvas/`, `kurukshetra/` at `/kurukshetra/`, and `ithaca/` at `/ithaca/`. Keep all four directories together when hosting the library. All editions reuse the local fonts in `dist/`.

## Adding a new epic

1. Add the epic's self-contained static directory (e.g. `<slug>/`) and mount `"/<slug>"` in `EPIC_MOUNTS` inside `server.py`.
2. Append the edition and its native `theme` tokens to `EPICS_LIBRARY.catalog` in `landing/catalog.js` and add a matching progressive fallback card in `landing/index.html`.

## Ithaca · The Odyssey

Explore all 24 Books of Homer's *Odyssey* across 24 fully illustrated classical oil-painting episodes, an illustrated story map (`mediterranean.webp`), dual SVG sea routes (Odysseus's ten-year voyage and Telemachus's search), 27 character & monster profiles, a timeline with 4-act filters, and a 26-painting fullscreen viewer. Open [The Cyclops](http://127.0.0.1:8080/ithaca/#cyclops), [The Great Bow](http://127.0.0.1:8080/ithaca/#bow), or the [Epilogue](http://127.0.0.1:8080/ithaca/#epilogue) directly.

The 15 illustrated stops use public-domain [Natural Earth 1:50m land](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/) for the Mediterranean coastline. Terrain, routes and mythical locations are illustrative. The chart spans 2°W to 32°E and 46.5°N to 29.5°N in a 1020 × 655 viewBox. Keep coastal anchors in `ithaca/atlas.js` aligned with the SVG routes in `ithaca/index.html`. Label positions and the 5 × 3 `landmarks.webp` sprite indices live in `ithaca/journey.js`. Test pan, zoom, reset and active episode numbers, particularly on return visits to Ithaca.

The cover, 24 episodes and inland-oar finale use original AI-generated paintings based on the story text. Each 1672 × 941 WebP has a 576-pixel-wide `thumb-` companion. Keep the scene descriptions in `journey.js`, the focal points and face crops in `atlas.js`, and the six standalone portraits in `medallions.webp` aligned. The cover also supplies the library card and 1200 × 630 social preview. Bump image query versions in the scripts, preloads and landing card together when replacing cached artwork. Restore those references and their assets together for rollback.

## Kurukshetra · The Mahabharata

The daily subtitles, summaries and four dialogue lines per day live in `kurukshetra/chronicle.js`. The dialogue is a dramatic retelling. Check the ribbon at laptop height and open **Voices** on mobile.

Use the expand button on the cover, a day painting or the epilogue to view the complete illustration. The left and right arrows move through all 20 scenes. Escape closes the viewer. To check navigation, open [Day 13](http://127.0.0.1:8080/kurukshetra/#day-13), reload, open **Cast**, then visit the [epilogue](http://127.0.0.1:8080/kurukshetra/#epilogue). Check the artwork and text at phone and desktop widths.

The new illustrations were generated from written scene descriptions based on the chronicle. The cover, 18 days and epilogue are landscape WebP files in `kurukshetra/art/`. The single portrait sheet has five columns and six rows in the order listed in `stage.js`. The cover also supplies the library card and the 1200 × 630 social preview.

Keep image paths, descriptions and crop positions in `chronicle.js` aligned with the preload in `index.html`. When replacing art, update the version query in its references, including the gallery catalog and HTML fallback for the cover. For rollback, restore the matching assets, styles, scripts and gallery references together from the previous revision.

## Vanvas · The Ramayana Atlas

Explore 52 illustrated episodes, a route map, a timeline and a character guide. The welcome page and epilogue sit outside the numbered journey.

### Run Vanvas on its own

From the repository root, use Python 3.8+ or another static HTTP server.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the atlas](http://127.0.0.1:8000/) in a modern browser. On Windows, `py -3` can replace `python`. Choose **Begin the journey**, then use **Next episode**, **Map** or **Timeline**. The [epilogue](http://127.0.0.1:8000/#epilogue) also has a direct link. Press Ctrl+C in the terminal to stop the server.

### Vanvas source and hosting

The files in `dist/` are the editable source. There is no separate compilation step, package installation, server API, database, ChatGPT login or runtime secret. Deploy only the contents of `dist/` to a static web host. Keep the filenames and relative paths intact.

- `index.html` and `atlas.css` define the page and layout.
- `journey.js` contains episode data, characters and source notes.
- `atlas.js` handles navigation, artwork, map controls and dialogs.
- Paintings, thumbnails, the map, portraits and web fonts are local. Font licenses for Cinzel, Cormorant Garamond and DM Sans are beside the fonts. External reading links require internet access when followed.

The original `.openai/hosting.json` records the Sites project identifier and static root. Other hosts ignore it. This repository does not deploy to ChatGPT Sites.

### Vanvas history and verification

[Saved versions](VERSIONS.md) maps all 26 Sites versions to original Git commits. Version 26 was the migration baseline. The migration added documentation and ignore rules separately.

The migration was tested in Chrome over loopback with external requests blocked. Checks covered the welcome screen, all 52 episodes and their paintings, the epilogue, mobile navigation and the timeline. For a quick manual check, visit two episodes, reload a chapter link, then open the timeline at a narrow window width.
