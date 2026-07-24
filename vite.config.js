import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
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
      include: '**/*.svg?react',
    }),
  ],
})
