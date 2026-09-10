# Launchpad for Trial

Interactive prototype of the **Launchpad for Trial** feature page in Zendesk Admin Center.

Design source: [Launchpad for Trial (Figma)](https://www.figma.com/design/VTVdLdEPaguhD0wWTGoYu9/Launchpad-for-Trial?node-id=735-54421)

## What's included

- Admin Center GlobalNav shell (TopBar + left nav)
- Launchpad page with progress tracker (`2 of 6 completed`)
- Setup step cards: Done, Next (expanded knowledge section), and Not started
- Garden Design System components and typography

## Getting started

```bash
npm install --legacy-peer-deps --ignore-scripts
npm run dev
```

Open the local URL shown in the terminal (typically `http://localhost:5173`).

Retail Labs prototype: `/retail-labs/`

## Build

```bash
npm run build
npm run preview
```

## Project structure

- `src/App.jsx` — GlobalNav shell defaulting to Admin Center
- `src/components/LaunchpadMainContent.jsx` — Launchpad feature page
- `vendor/zendesk-globalnav-template/` — Vendored GlobalNav template package

## Figma reference frame

The prototype implements the **gave website** frame from the Launchpad for Trial file, focusing on the main content area inside Admin Center chrome.
