/// <reference types="vitest/config" />
import process from 'node:process'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  // Vite inlines VITE_* variables at BUILD time. If the key is missing on the
  // build machine (e.g. Vercel without the env var set), the site would build
  // "successfully" and then show no movies, because every TMDB call would
  // return 401. Fail the build loudly instead.
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  if (command === 'build' && !env.VITE_API_KEY) {
    throw new Error(
      '\n\nVITE_API_KEY is not set.\n' +
        'Add your TMDB v3 API key as the environment variable VITE_API_KEY\n' +
        '(locally in .env, on Vercel under Project Settings > Environment Variables),\n' +
        'then build again.\n',
    )
  }

  return {
    plugins: [react()],
    // Vitest and `vite build` both use node_modules/.vite for the dependency
    // optimizer cache. Sharing one directory lets a stale cache break test
    // collection with "Cannot read properties of undefined (reading 'config')",
    // which looks like a broken suite but is fixed by deleting the cache.
    // Vitest runs with mode "test", so give it a directory of its own.
    cacheDir: mode === 'test' ? 'node_modules/.vite-test' : 'node_modules/.vite',
    test: {
      // The suite covers pure helpers, so no browser globals are needed.
      // Switch to "jsdom" (and install it) when component tests are added.
      environment: 'node',
      include: ['src/**/*.test.{js,jsx}'],
    },
  }
})
