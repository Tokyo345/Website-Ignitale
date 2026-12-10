import { createRouter } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  // a static host or a checker may open a prerendered page as /path/index.html: the route is /path/
  if (typeof window !== 'undefined' && /\/index\.html$/.test(window.location.pathname)) {
    const { pathname, search, hash } = window.location
    window.history.replaceState(window.history.state, '', pathname.replace(/index\.html$/, '') + search + hash)
  }
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: false,
  })
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
