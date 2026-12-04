import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'

// The product portfolio and the design portfolio are the same source on two
// hosts, so the domain is deployment configuration, not a constant. See
// src/seo/site.js for what goes wrong when it isn't.
//
// This branch is the design portfolio, so both defaults describe that site:
// its own host, and noindex on. The apex copy on `main` defaults the other
// way. Defaulting noindex to on is the safe direction — a secondary build
// that loses its environment variables drops out of search rather than
// competing with the product site for the same case-study URLs.
const DEFAULT_SITE_URL = 'https://design.sumansourabh.com'
const DEFAULT_NOINDEX = 'true'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Guarantee the two variables have values before Vite resolves them.
  //
  // index.html interpolates %VITE_SITE_URL%, and Vite leaves an unset
  // placeholder in the output verbatim — a build without the variable would
  // ship `<meta property="og:url" content="%VITE_SITE_URL%/">`. Filling the
  // gap here cannot override a deployment: real environment variables
  // outrank .env files in Vite, and Vercel sets real ones.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  process.env.VITE_SITE_URL = (env.VITE_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, '')
  process.env.VITE_NOINDEX = env.VITE_NOINDEX || DEFAULT_NOINDEX

  return {
  plugins: [
    // Images in src/assets are pre-optimized (resized to a 2000px cap +
    // compressed via scripts/optimize-images), so no build-time image plugin
    // is needed. This keeps `vite build` fast (seconds, not minutes).
    react(),
  ],
  build: {
    // The pre-render renders through Vite's SSR pipeline, where an imported
    // image resolves to its source path (/src/assets/foo.png). That path does
    // not exist in dist, so without a translation table every pre-rendered
    // page would ship broken images and mismatch the hashed URLs the client
    // bundle uses. The manifest is that table.
    manifest: true,
    // Surface oversized chunks — anything > 500KB gzipped should be
    // investigated, not silently bundled.
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        // Split vendor libs into their own long-lived chunk so app code
        // changes don't invalidate React/Router in the user's browser cache.
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'helmet': ['react-helmet-async'],
          'icons': ['lucide-react'],
          'charts': ['recharts'],
        },
      },
    },
  },
  }
})
