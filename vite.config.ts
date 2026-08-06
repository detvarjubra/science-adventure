import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    // Phaser is a large game engine; raise the warning limit to avoid noise.
    chunkSizeWarningLimit: 2000,
  },
})
