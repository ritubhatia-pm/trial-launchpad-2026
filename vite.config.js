import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

/**
 * Multi-page HTML entries. Keep as a map so build inputs and the trailing-slash
 * redirect plugin stay in sync.
 */
const htmlInputs = {
  main: resolve(__dirname, 'index.html'),
  v2: resolve(__dirname, 'v2/index.html'),
  v3: resolve(__dirname, 'v3/index.html'),
  v4: resolve(__dirname, 'v4/index.html'),
  v5: resolve(__dirname, 'v5/index.html'),
  v6: resolve(__dirname, 'v6/index.html'),
  v6Mobile: resolve(__dirname, 'v6-mobile/index.html'),
  v7: resolve(__dirname, 'v7/index.html'),
  v8: resolve(__dirname, 'v8/index.html'),
  v9: resolve(__dirname, 'v9/index.html'),
  v10: resolve(__dirname, 'v10/index.html'),
  v10Engagement: resolve(__dirname, 'v10/engagement/index.html'),
  v10EngagementA: resolve(__dirname, 'v10/engagement/a/index.html'),
  v10EngagementB: resolve(__dirname, 'v10/engagement/b/index.html'),
  v10EngagementC: resolve(__dirname, 'v10/engagement/c/index.html'),
  v11: resolve(__dirname, 'v11/index.html'),
  v11Retail: resolve(__dirname, 'v11/retail/index.html'),
  v11BusinessProfile: resolve(__dirname, 'v11/business-profile/index.html'),
  v11_1: resolve(__dirname, 'v11.1/index.html'),
  v12: resolve(__dirname, 'v12/index.html'),
  v12Retail: resolve(__dirname, 'v12/retail/index.html'),
  v13: resolve(__dirname, 'v13/index.html'),
  v13A: resolve(__dirname, 'v13/a/index.html'),
  v13B: resolve(__dirname, 'v13/b/index.html'),
  v13C: resolve(__dirname, 'v13/c/index.html'),
  v13Engagement: resolve(__dirname, 'v13/engagement/index.html'),
  v13EngagementContent: resolve(__dirname, 'v13/engagement/content/index.html'),
  v13EngagementContentFlow: resolve(__dirname, 'v13/engagement/content/flow/index.html'),
  v13EngagementA1: resolve(__dirname, 'v13/engagement/a1/index.html'),
  v13EngagementA1Flow: resolve(__dirname, 'v13/engagement/a1/flow/index.html'),
  v13EngagementA1Dark: resolve(__dirname, 'v13/engagement/a1-dark/index.html'),
  v13EngagementA1DarkFlow: resolve(__dirname, 'v13/engagement/a1-dark/flow/index.html'),
  v13EngagementA1Compact: resolve(__dirname, 'v13/engagement/a1-compact/index.html'),
  v13EngagementA1CompactFlow: resolve(__dirname, 'v13/engagement/a1-compact/flow/index.html'),
  v13EngagementA1Body: resolve(__dirname, 'v13/engagement/a1-body/index.html'),
  v13EngagementA1BodyFlow: resolve(__dirname, 'v13/engagement/a1-body/flow/index.html'),
  v13EngagementB2: resolve(__dirname, 'v13/engagement/b2/index.html'),
  v13EngagementB2Flow: resolve(__dirname, 'v13/engagement/b2/flow/index.html'),
  v13EngagementC3: resolve(__dirname, 'v13/engagement/c3/index.html'),
  v13EngagementC3Flow: resolve(__dirname, 'v13/engagement/c3/flow/index.html'),
  v12Failure: resolve(__dirname, 'v12/failure/index.html'),
  v12RetailFailure: resolve(__dirname, 'v12/retail/failure/index.html'),
  v12Newlayout: resolve(__dirname, 'v12/newlayout/index.html'),
  v12SidePreview: resolve(__dirname, 'v12/side-preview/index.html'),
  v12NowebsiteError: resolve(__dirname, 'v12/nowebsite-error/index.html'),
  v01Tg: resolve(__dirname, 'v01-tg/index.html'),
  v01TgRetail: resolve(__dirname, 'v01-tg/retail/index.html'),
  retailLabs: resolve(__dirname, 'retail-labs/index.html'),
  aiSummitLabs: resolve(__dirname, 'ai-summit-labs/index.html'),
  esAccountOnboarding: resolve(__dirname, 'es-account-onboarding/index.html'),
}

/** Directory URLs for MPA entries (e.g. /es-account-onboarding). */
const mpaDirPaths = Object.values(htmlInputs)
  .map((abs) => {
    const rel = abs.slice(__dirname.length).replace(/\\/g, '/')
    if (!rel.endsWith('/index.html')) return null
    const dir = rel.slice(0, -'/index.html'.length)
    return dir === '' ? null : dir.startsWith('/') ? dir : `/${dir}`
  })
  .filter(Boolean)

/**
 * Vite's default SPA fallback serves root index.html (trial Launchpad) for
 * unknown paths — including MPA dirs missing a trailing slash
 * (`/es-account-onboarding` → old trial UI). Redirect those dirs to `/…/` and
 * use appType: 'mpa' so unknown paths 404 instead of showing the wrong prototype.
 */
function mpaTrailingSlashRedirect() {
  const dirs = new Set(mpaDirPaths)

  const redirect = (req, res, next) => {
    const raw = req.url || ''
    const qIndex = raw.indexOf('?')
    const pathname = qIndex === -1 ? raw : raw.slice(0, qIndex)
    const search = qIndex === -1 ? '' : raw.slice(qIndex)

    if (dirs.has(pathname)) {
      res.statusCode = 302
      res.setHeader('Location', `${pathname}/${search}`)
      res.end()
      return
    }
    next()
  }

  return {
    name: 'mpa-trailing-slash-redirect',
    configureServer(server) {
      server.middlewares.use(redirect)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirect)
    },
  }
}

export default defineConfig({
  // Disable SPA history fallback so missing paths don't silently load the
  // root trial Launchpad (critical for /es-account-onboarding without `/`).
  appType: 'mpa',
  base: process.env.VITE_BASE_PATH || './',
  build: {
    rollupOptions: {
      input: htmlInputs,
    },
  },
  server: {
    watch: {
      // Poll the filesystem instead of relying on FSEvents so edits are
      // detected reliably even when the dev server runs in a sandbox.
      usePolling: true,
      interval: 300,
    },
  },
  plugins: [
    mpaTrailingSlashRedirect(),
    react(),
    svgr({
      svgrOptions: {
        exportType: 'default',
        ref: true,
        svgo: false,
        titleProp: true,
      },
      include: ['**/*.svg?react', '**/@zendesk-ui/assets/icons/**/*.svg'],
    }),
  ],
})
