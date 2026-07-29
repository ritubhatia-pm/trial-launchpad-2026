# Bubbles → Knowledge Motion GIF

Animated GIF from Figma frame `7090:12131` — three avatars connect via a dashed line to a Knowledge card.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
cd motion-gif-bubbles-knowledge
python3 -m http.server 8767
# open http://localhost:8767
```

## Regenerate the GIF

Requires Node.js, Playwright (`@playwright/test` from the Desktop prototype project), and ffmpeg.

```bash
cd /Users/nicaelarivera/Desktop/screenshots/prototype-launchpad-trial
node motion-gif-bubbles-knowledge/scripts/capture-gif.mjs
```

Output: `motion-gif-bubbles-knowledge/output/animation-bubbles-knowledge.gif`

## Animation timing

| Phase | Start | Duration | Effect |
|-------|-------|----------|--------|
| AI bubble | 0ms | 320ms | Slide down + fade in |
| Agent bubble | 220ms | 320ms | Slide down + fade in |
| Customer bubble | 440ms | 320ms | Slide down + fade in |
| Dashed connector line | 950ms | 650ms | Vertical stroke draw-on |
| Knowledge card shell | 1200ms | 250ms | Fade in |
| Book row | 1550ms | 350ms | Slide in from left + fade |
| Globe row | 1950ms | 350ms | Slide in from left + fade |
| Google Drive row | 2350ms | 350ms | Slide in from left + fade |
| Hold | 3200ms | — | Final frame |

Total length: **3.2 seconds** at **15 fps** (48 animation frames + 21 hold frames).

## Assets

Figma MCP assets are stored in `assets/`. Re-download if URLs expire (~7 days).
