import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base: './'` produit des chemins relatifs dans le build.
// Le site fonctionne ainsi aussi bien sur Vercel que sur GitHub Pages (sous-dossier).
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'docs',
    sourcemap: false,
    target: 'es2019',
  },
})
