import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // .env.local (VITE_GOOGLE_MAPS_API_KEY) lives in the project root, one level up.
  envDir: '..',
})
