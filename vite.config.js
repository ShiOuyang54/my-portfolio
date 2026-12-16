import { defineConfig } from 'vite'

export default defineConfig({
  base: '/my-portfolio/',
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    force: true,
  },
  devtools: {
    apply: 'serve',
  },
})