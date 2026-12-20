import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {fileURLToPath} from 'node:url'
import tailwind from '@tailwindcss/vite'
export default defineConfig({
  plugins:[react(),tailwind()],
  resolve:{alias:{'@':fileURLToPath(new URL('./',import.meta.url))}},
  server:{host:'127.0.0.1'}
})
