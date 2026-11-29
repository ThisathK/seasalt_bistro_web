import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { imagetools } from 'vite-imagetools'

/**
 * `vite preview` only: serve prerendered pages like a static host does
 * ("/menu" → dist/menu/index.html) instead of falling back to the home page.
 */
function prerenderedRoutes(): Plugin {
  return {
    name: 'prerendered-routes',
    configurePreviewServer(server) {
      const outDir = path.resolve(server.config.root, server.config.build.outDir)
      server.middlewares.use((req, _res, next) => {
        const [pathname, query = ''] = (req.url ?? '/').split('?')
        if (pathname !== '/' && !path.extname(pathname)) {
          const clean = pathname.replace(/\/$/, '')
          if (existsSync(path.join(outDir, clean, 'index.html'))) {
            req.url = `${clean}/index.html${query && `?${query}`}`
          }
        }
        next()
      })
    },
  }
}

/**
 * The production security headers from vercel.json, so `vite preview` behaves
 * like the live site (e.g. a CSP violation shows up locally). HSTS and the
 * HTTPS upgrade are left out because preview runs on plain http://localhost.
 */
function productionHeaders(): Record<string, string> {
  const config = JSON.parse(readFileSync(path.resolve(import.meta.dirname, 'vercel.json'), 'utf8')) as {
    headers: { source: string; headers: { key: string; value: string }[] }[]
  }
  const all = config.headers.find((h) => h.source === '/(.*)')?.headers ?? []
  return Object.fromEntries(
    all
      .filter((h) => h.key !== 'Strict-Transport-Security')
      .map((h) => [h.key, h.value.replace(/;\s*upgrade-insecure-requests/, '')]),
  )
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), imagetools(), prerenderedRoutes()],
  preview: { headers: productionHeaders() },
  build: {
    // Never ship source maps (this is Vite's default; stated so it stays that way).
    sourcemap: false,
  },
})
