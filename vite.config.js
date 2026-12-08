import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const __dirname = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  base: process.env.VITE_BASE_PATH || './',
  build: {
    rollupOptions: {
      input: {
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
        v13EngagementA1: resolve(__dirname, 'v13/engagement/a1/index.html'),
        v13EngagementA1Flow: resolve(__dirname, 'v13/engagement/a1/flow/index.html'),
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
      },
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
