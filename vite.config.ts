// @ts-expect-error node types are not installed; vite provides fs at runtime
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';

/** After the build, bake every emitted file into sw.js so the worker can precache the whole game. */
function precacheManifest(): Plugin {
  return {
    name: 'precache-manifest',
    apply: 'build',
    closeBundle() {
      const assets = readdirSync('dist/assets').filter((n: string) => !n.endsWith('.map')).map((n: string) => `assets/${n}`);
      // './' is the directory URL the game is published at; exact cache keys would otherwise miss it offline.
      const pages = ['./', 'index.html', 'board.html', 'manifest.webmanifest', 'icon.svg', 'sw.js'];
      const sw = readFileSync('dist/sw.js', 'utf8');
      writeFileSync('dist/sw.js', sw.replace('__PRECACHE__', JSON.stringify([...pages, ...assets])));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [precacheManifest()],
  build: {
    target: 'es2022',
    rollupOptions: { input: { main: 'index.html', board: 'board.html' } },
  },
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
});
