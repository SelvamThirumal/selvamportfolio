import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // Idhai import pannunga

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // Inga call pannunga
  ],
})