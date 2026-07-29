# Knowledge Motion GIF

Animated GIF built from Figma frame `7088:12123` (Knowledge base + avatars).

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
cd motion-gif-knowledge
python3 -m http.server 8766
# open http://localhost:8766
```

## Regenerate the GIF

Requires Node.js, Playwright (from parent project), and ffmpeg.

```bash
cd /Users/nicaelarivera/Desktop/screenshots/prototype-launchpad-trial
node motion-gif-knowledge/scripts/capture-gif.mjs
```

Output: `motion-gif-knowledge/output/animation-knowledge.gif`

## Animation timing

| Phase | Start | Duration | Effect |
|-------|-------|----------|--------|
| FAQs row | 300ms | 350ms | Slide in from left + fade |
| Globe row | 700ms | 350ms | Slide in from left + fade |
| Google Drive row | 1100ms | 350ms | Slide in from left + fade |
| Green highlight (FAQs) | 1550ms | 450ms | Scale up bottom → top |
| Dashed connector line | 2100ms | 750ms | Horizontal stroke draw-on |
| AI avatar | 2950ms | 320ms | Scale + fade in |
| Agent avatar | 3250ms | 320ms | Scale + fade in |
| Customer avatar | 3550ms | 320ms | Scale + fade in |
| Hold | 4200ms | — | Final frame |

Total length: **4.2 seconds** at **15 fps** (63 animation frames + 21 hold frames).

## Assets

Figma MCP assets are stored in `assets/` (downloaded from the design file). Re-download if URLs expire (~7 days):

- `reference.png` — Figma screenshot reference
- `card-bg.svg`, `card-header.svg`, `card-divider.svg`, `row-highlight.svg` — card shell SVGs
- `icon-book.png`, `icon-globe.png`, `icon-drive.png` — list item icons
- `dashed-line.svg` — dashed connector reference
- `avatar-ai.svg` — purple AI agent avatar
- `avatar-agent-photo.png`, `avatar-customer-photo.png` — photo avatars
