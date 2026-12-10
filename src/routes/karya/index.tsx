import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'
import { seo } from '~/lib/seo'
import { Page, PageHead } from '~/components/Page'
import { WorkTile } from '~/components/WorkTile'
import { works } from '../../../content/works'
import { services } from '../../../content/services'

const Search = z.object({ kategori: z.enum(['tvc-iklan-digital', 'video-produk', 'brand-film']).optional().catch(undefined) })

export const Route = createFileRoute('/karya/')({
  validateSearch: Search,
  head: () => seo({
    title: 'Karya Ignitale: iklan, video produk dan brand film',
    description: 'Contoh TVC, iklan digital, video produk dan brand film dari Ignitale, dengan brief, ide dan hasil setiap proyek.',
    path: '/karya',
  }),
  component: Karya,
})

function Karya() {
  // The page is prerendered without a filter; the filter from the URL applies once the page is live, so the
  // server HTML and the first client render match. Changing it updates ?kategori= (shareable, PRD US-02).
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const [live, setLive] = useState(false)
  useEffect(() => setLive(true), [])
  const active = live ? search.kategori : undefined
  const list = active ? works.filter((w) => w.service === active) : works
  const set = (kategori?: z.infer<typeof Search>['kategori']) =>
    navigate({ search: kategori ? { kategori } : {}, replace: true, resetScroll: false })

  return (
    <Page current="karya">
      <PageHead id="karya" title="Karya Ignitale" lead="Iklan, video produk dan brand film. Buka satu karya untuk melihat brief, ide dan hasilnya.">
        <div className="filters" role="group" aria-label="Saring menurut layanan">
          <button type="button" className="btn btn--secondary" aria-pressed={!active} onClick={() => set()}>Semua</button>
          {services.map((s) => (
            <button key={s.slug} type="button" className="btn btn--secondary" aria-pressed={active === s.slug} onClick={() => set(s.slug)}>{s.name}</button>
          ))}
        </div>
        <div className="grid">
          {list.map((w) => <WorkTile key={w.slug} work={w} />)}
        </div>
      </PageHead>
    </Page>
  )
}
