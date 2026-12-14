import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import netlify from '@netlify/vite-plugin-tanstack-start'
import { works } from './content/works.ts'
import { services } from './content/services.ts'

// Every content page is prerendered to static HTML at build time (PRD 4.1). Only /api/brief runs as a function.
const pages = [
  '/', '/karya', '/layanan', '/harga', '/tentang', '/kontak',
  '/kebijakan-privasi', '/syarat-ketentuan',
  ...works.map((w) => `/karya/${w.slug}`),
  ...services.map((s) => `/layanan/${s.slug}`),
]

export default defineConfig({
  server: { port: 3000 },
  // the 3D modules (the process objects) load lazily; listing them pre-bundles them at start, so the dev server never re-optimises
  // mid-session (a re-optimise renames node_modules/.vite/deps, which OneDrive's file lock refuses with EPERM)
  optimizeDeps: {
    include: [
      'three',
      'three/examples/jsm/environments/RoomEnvironment.js',
      'three/examples/jsm/geometries/RoundedBoxGeometry.js',
    ],
  },
  resolve: {
    alias: {
      '~': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  plugins: [
    tanstackStart({
      prerender: { enabled: true, crawlLinks: false, failOnError: true },
      pages: pages.map((path) => ({ path, prerender: { enabled: true } })),
    }),
    netlify({
      dev: {
        edgeFunctions: { enabled: false },
      },
    }),
    viteReact(),
  ],
})
