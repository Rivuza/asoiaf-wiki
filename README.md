# A Song of Ice and Fire Wiki

An unofficial, offline-first fan wiki for George R. R. Martin's *A Song of Ice and Fire* — seven portals and 106 concise articles covering the great and minor houses, characters, places, histories, lore and the five published novels.

**Live site:** https://rivuza.github.io/asoiaf-wiki/

## Features

- Static generated HTML — no runtime frameworks, no network requests, works from `file://`
- Dark theme by default with a persisted light theme toggle
- Instant client-side search (`Ctrl/Cmd+K` or `/`) over a prebuilt index
- Filterable house and character directories, map gallery with lightbox, chapter and POV tables for all five novels
- Self-contained assets: local fonts (Cinzel, Lora, Inter — SIL OFL 1.1) and original house crest SVGs built from game-icons.net icons (CC BY 3.0)

## Structure

- `index.html`, `houses.html`, `characters.html`, `places.html`, `books.html`, `history.html`, `lore.html` — portals
- `pages/` — 106 article pages
- `assets/` — styles, scripts, fonts, maps, crests and search index
- `_build/` — generator (`node _build/build.mjs`), content data, and checks (`check-data.mjs`, `qa.mjs`)

## Rebuild

Requires Node.js 20+.

```bash
node _build/build.mjs
node _build/check-data.mjs
node _build/qa.mjs
```

The chapter table for *A Dance with Dragons* is extracted from its PDF in the local ebook library by `python _build/extract-adwd.py` (requires `pdfplumber`); `_build/extract-chapters.mjs` handles the TXT editions of books 1–4 and preserves the book 5 entry when re-run.

## Credits & disclaimer

- Icons by [game-icons.net](https://game-icons.net) contributors — CC BY 3.0
- Fonts: Cinzel, Lora, Inter — SIL OFL 1.1
- Maps reproduced from the ebook editions of the novels
- *A Song of Ice and Fire* and its characters and places are © George R. R. Martin. This is an unofficial, non-commercial fan wiki, not affiliated with the author, his publishers or HBO.
- The wiki covers all five published novels through *A Dance with Dragons* — expect spoilers.
