import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// The static landing page lives directly in index.html (inside #landing) so it renders with no JavaScript
// and survives the platform's own build, which does not run project Vite plugins.
export default defineConfig({ plugins: [vue()] })
