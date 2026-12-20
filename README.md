# Vanvas · The Ramayana Atlas

Explore 52 illustrated episodes, a route map, a timeline and a character guide. The welcome page and epilogue sit outside the numbered journey.

## Run locally

From the repository root, use Python 3.8+ or another static HTTP server.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the atlas](http://127.0.0.1:8000/) in a modern browser. On Windows, `py -3` can replace `python`. Choose **Begin the journey**, then use **Next episode**, **Map** or **Timeline**. The [epilogue](http://127.0.0.1:8000/#epilogue) also has a direct link. Press Ctrl+C in the terminal to stop the server.

## Source and hosting

The files in `dist/` are the editable source. There is no separate compilation step, package installation, server API, database, ChatGPT login or runtime secret. Deploy only the contents of `dist/` to a static web host. Keep the filenames and relative paths intact.

- `index.html` and `atlas.css` define the page and layout.
- `journey.js` contains episode data, characters and source notes.
- `atlas.js` handles navigation, artwork, map controls and dialogs.
- Paintings, thumbnails, the map, portraits and web fonts are local. Font licenses for Cinzel, Cormorant Garamond and DM Sans are beside the fonts. External reading links require internet access when followed.

The original `.openai/hosting.json` records the Sites project identifier and static root. Other hosts ignore it. This repository does not deploy to ChatGPT Sites.

## History and verification

[Saved versions](VERSIONS.md) maps all 26 Sites versions to original Git commits. The current source is version 26. The migration added documentation and ignore rules separately.

The latest version was tested in Chrome over loopback with external requests blocked. Checks covered the welcome screen, all 52 episodes and their paintings, the epilogue, mobile navigation and the timeline. For a quick manual check, visit two episodes, reload a chapter link, then open the timeline at a narrow window width.
