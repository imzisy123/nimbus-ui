import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

// Two outputs from one config:
// - default: the component library (ES module + one CSS file, Vue left external)
// - `--mode demo`: the playground app, deployed to GitHub Pages
export default defineConfig(({ mode }) => ({
  plugins: [vue()],
  base: mode === 'demo' ? '/nimbus-ui/' : '/',
  build:
    mode === 'demo'
      ? { outDir: 'dist-demo' }
      : {
          lib: {
            entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
            formats: ['es'],
            fileName: 'nimbus-ui',
            cssFileName: 'nimbus-ui',
          },
          rollupOptions: { external: ['vue'] },
        },
  test: {
    environment: 'jsdom',
    include: ['src/**/__tests__/**/*.spec.ts'],
  },
}))
