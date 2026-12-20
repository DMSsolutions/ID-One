import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Les sources de l'application vivent dans `app/`.
// Le build est généré à la RACINE du dépôt (index.html + assets/) pour que
// GitHub Pages serve le site directement depuis la racine de la branche `main`.
export default defineConfig({
  root: 'app',
  base: './',
  plugins: [react()],
  build: {
    outDir: '..',
    emptyOutDir: false,
    sourcemap: false,
    target: 'es2019',
  },
})
