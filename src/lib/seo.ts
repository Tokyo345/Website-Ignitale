import { isFilled, site } from '~/config/site.config'

type Seo = { title: string; description: string; path: string; image?: string }

/** title, description, Open Graph and Twitter tags for one route (PRD 4.8). Canonical only once the domain is set. */
export function seo({ title, description, path, image = '/share.jpg' }: Seo) {
  const meta = [
    { title },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: isFilled(site.url) ? new URL(image, site.url).href : image },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
  const links = isFilled(site.url) ? [{ rel: 'canonical', href: new URL(path, site.url).href }] : []
  return { meta, links }
}
