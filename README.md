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

### Shareable prototype links

Private GitHub Pages (Zendesk GitHub SSO required). Logged-out browsers show a GitHub **404**, which looks broken even when the deploy is fine.

| Version | Path | Notes |
| --- | --- | --- |
| **V13 engagement** | [`/v13/engagement/`](./v13/engagement/) | Explorations hub (A1, …) — Launchpad + full flow |
| **V13 content baseline** | [`/v13/engagement/content/`](./v13/engagement/content/) | Latest RTLP copy/layout without wash, pulse, or tooltip |
| **V13** | [`/v13/`](./v13/) | Full journey → sample ticket modal → stronger launchpad highlights |
| **V13 A** | [`/v13/a/`](./v13/a/) | Spotlight strong |
| **V13 B** | [`/v13/b/`](./v13/b/) | Callout strong |
| **V13 C** | [`/v13/c/`](./v13/c/) | Pulse strong |
| **V11** | [`/v11/`](./v11/) | Full-screen story onboarding → Launchpad + agent floater |
| **V11 Retail** | [`/v11/retail/`](./v11/retail/) | Retail industry detect → confirm → starter skills setup |
| **V11.1** | [`/v11.1/`](./v11.1/) | Same flow in a modal over blurred Launchpad |

Local: `http://localhost:5173/v13/engagement/`, `http://localhost:5173/v13/`, etc.

Deployed base: `https://shiny-barnacle-pzl793m.pages.github.io/`

After pushing `dist/` to `main`, wait before sharing:

```bash
npm run pages:wait -- --path /v13/engagement/
```

Retail Labs prototype: `/retail-labs/`

ES Account Onboarding (Employee Service Launchpad): `/es-account-onboarding/`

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
