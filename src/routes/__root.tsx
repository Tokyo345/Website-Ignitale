/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { createRootRoute, HeadContent, Scripts } from '@tanstack/react-router'
import urbanist400 from '@fontsource/urbanist/400.css?url'
import urbanist500 from '@fontsource/urbanist/500.css?url'
import urbanist600 from '@fontsource/urbanist/600.css?url'
import mono400 from '@fontsource/dm-mono/400.css?url'
import { KitLoader } from '~/components/KitLoader'
import { NotFound } from '~/components/NotFound'

// Kit stylesheets in the order starter.html gives (system, cards, motion, backgrounds, layout, icons), then the
// UI base, the diagram card, and site.css (the :root block start.mjs printed for the client's colours + page CSS).
const css = [
  '/assets/system.css',
  '/assets/ui/cards.css',
  '/assets/motion/motion.css',
  '/assets/backgrounds/backgrounds.css',
  '/assets/layout/layout.css',
  '/assets/icons/icon.css',
  '/assets/diagrams/diagram.css',
  '/site.css',
  '/ignitale.css',
]

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
      // the kind (SKILL.md section 1): an AI video studio, judged as software so the dark cinematic theme,
      // the film hero and the effect the brief asks for are allowed
      { name: 'site-kind', content: 'software' },
      { name: 'page-type', content: 'software' },
      { name: 'theme-color', content: '#0E0E10' },
    ],
    links: [
      { rel: 'stylesheet', href: urbanist400 },
      { rel: 'stylesheet', href: urbanist500 },
      { rel: 'stylesheet', href: urbanist600 },
      { rel: 'stylesheet', href: mono400 },
      ...css.map((href) => ({ rel: 'stylesheet', href })),
      { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      { rel: 'manifest', href: '/site.webmanifest' },
      { rel: 'modulepreload', href: '/assets/moments/moments.js' },
      { rel: 'modulepreload', href: '/assets/moments/lib.js' },
    ],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

// The hero's entrance and the moments' guard, set before the first paint (motion.md, moments.md).
const ENTER = "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700)"
const MOMENTS = "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)"

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-type="software" data-radius="soft" data-buttons="arrow" data-ground="sand" data-motion="" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <script dangerouslySetInnerHTML={{ __html: MOMENTS }} />
      </head>
      <body>
        {children}
        <KitLoader />
        <Scripts />
      </body>
    </html>
  )
}
