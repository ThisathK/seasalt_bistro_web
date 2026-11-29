import { existsSync } from 'node:fs'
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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), imagetools(), prerenderedRoutes()],
})
