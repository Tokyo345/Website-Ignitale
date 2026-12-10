import { useEffect } from 'react'

// The taste-skill kit (public/assets) runs as plain module scripts. They change the DOM (the hero entrance, the
// phone menu, moments, diagrams), so they load only after React has hydrated the prerendered page: loading them
// earlier would make the server HTML and the client tree disagree. Each script starts itself whether or not the
// document has finished loading.
const KIT = ['/assets/system.js', '/assets/motion/motion.js', '/assets/layout/layout.js', '/assets/diagrams/mount.js']

export function KitLoader() {
  useEffect(() => {
    if (document.documentElement.dataset.kit) return
    document.documentElement.dataset.kit = '1'
    for (const src of KIT) {
      const s = document.createElement('script')
      s.type = 'module'
      s.src = src
      document.body.appendChild(s)
    }
  }, [])
  return null
}
