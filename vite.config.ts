import { defineConfig } from 'vite'

export default defineConfig({
  base: '/meet-mo-portfolio/', // GitHub Pages repo name
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    minify: 'terser',
    terserOptions: {
      compress: { drop_console: true, drop_debugger: true }
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['gsap']
        }
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
})