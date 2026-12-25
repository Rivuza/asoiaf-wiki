# A Song of Ice and Fire Wiki

An unofficial, self-contained fan wiki for George R. R. Martin's *A Song of Ice and Fire* — seven portals and 106 concise articles covering the great and minor houses, characters, places, histories, lore and the five published novels. Static HTML that reads offline from a saved copy.

**Live site:** https://rivuza.github.io/asoiaf-wiki/

## Features

- Static generated HTML — no runtime frameworks, no network requests; save the folder and open `index.html` from disk to read it offline
- Dark theme by default with a persisted light theme toggle
- Instant client-side search (`Ctrl/Cmd+K` or `/`) over a prebuilt index
- Filterable house and character directories, four original schematic SVG maps with a lightbox, chapter and POV tables for all five novels, and character timelines, relationships and chapter appearances for every point-of-view character
- Self-contained assets: local fonts (Cinzel, Lora, Inter — SIL OFL 1.1), original house crest SVGs built from game-icons.net icons (CC BY 3.0) and original schematic maps drawn for this wiki (not scans or reproductions of the published maps)

## Structure

- `index.html`, `houses.html`, `characters.html`, `places.html`, `books.html`, `history.html`, `lore.html` — portals
- `pages/` — 106 article pages
- `assets/` — styles, scripts, fonts, maps, crests and search index
- `_build/` — generator (`node _build/build.mjs`), content data, and checks (`check-data.mjs`, `qa.mjs`)

## Rebuild

Requires Node.js 20+.

```bash
node _build/draw-maps.mjs   # redraw the four original schematic SVG maps
node _build/build.mjs
node _build/check-data.mjs
node _build/qa.mjs
```

The maps are HTML/SVG illustrations drawn in code (`_build/map-*.mjs`), not scans of the published maps; rebuild them with `draw-maps.mjs` after editing. The chapter table for *A Dance with Dragons* is extracted from its PDF in the local ebook library by `python _build/extract-adwd.py` (requires `pdfplumber`); `_build/extract-chapters.mjs` handles the TXT editions of books 1–4 and preserves the book 5 entry when re-run.

## Credits & disclaimer

- Icons by [game-icons.net](https://game-icons.net) contributors — CC BY 3.0
- Fonts: Cinzel, Lora, Inter — SIL OFL 1.1
- Maps: original schematic SVGs drawn for this wiki by `node _build/draw-maps.mjs` — not scans, tracings or reproductions of the published maps
- *A Song of Ice and Fire* and its characters and places are © George R. R. Martin. This is an unofficial, non-commercial fan wiki, not affiliated with the author, his publishers or HBO.
- The wiki covers all five published novels through *A Dance with Dragons* — expect spoilers.
