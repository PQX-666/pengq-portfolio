import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vitest/config'

/**
 * GitHub Pages 没有 SPA rewrite，直接访问 /deepspace 这类深层链接会 404。
 * 把 index.html 复制成 404.html 交给 Pages 兜底，React Router 再接管路由。
 */
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-fallback-404',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    writeBundle() {
      copyFileSync(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

export default defineConfig({
  // Pages uses a project subpath. Vercel serves the same portfolio at its root.
  base: process.env.GITHUB_ACTIONS === 'true' ? '/pengq-portfolio/' : '/',
  plugins: [react(), tailwindcss(), spaFallback()],
  // three.js 不需要手动分包：只有 /deepspace 动态导入它，
  // Rollup 会自动把它切进该路由的 chunk，首屏不会下载。
  test: {
    environment: 'jsdom',
    css: false,
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
  },
})
