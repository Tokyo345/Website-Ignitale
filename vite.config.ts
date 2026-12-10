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
