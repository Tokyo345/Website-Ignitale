import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { SiteHeader } from '~/components/SiteHeader'
import { SiteFooter } from '~/components/SiteFooter'
import { Img } from '~/components/Img'
import { WorkTile } from '~/components/WorkTile'
import { photos } from '../../content/photos'
import { works } from '../../content/works'
import { services } from '../../content/services'
import { site } from '~/config/site.config'
import { TrailHero } from '~/components/hero/TrailHero'
import { InsightChart } from '~/components/InsightChart'
import { PricingCards } from '~/components/PricingCards'
import { ProcessObjects } from '~/components/process/ProcessObjects'
import { SectionMotion } from '~/components/SectionMotion'

/*
  type: software (an AI video studio: page-type software, site-kind software)
  deal: hero film, nav nav-mega, close close-type, footer footer-dark, rhythm space, buttons arrow,
        mark the client's logo (dealt dots, replaced), palette the client's own (start.mjs brand: Cinema Black
        ground, Ivory ink, Ember action) with Urbanist + DM Mono, lit ground sand, CSS grounds none,
        3D objects in #proses (no gradient effects: the palette is solid), moments word-highlight (#cerita) and
        liquid-hover (#tentang), scene none
  screens: hero 1 · karya 2 · cerita 1 · layanan 1 · proses 1 · harga 1 · tentang 1 · footer 1
*/

// the four steps of #proses, each drawn as a lit 3D object (src/components/process)
const PROCESS = [
  { title: 'Brief dan jadwal', text: 'Kamu kirim tujuan, produk dan tanggal tayang. Kami balas dengan paket dan jadwal.', meta: 'Kamu dan kami' },
  { title: 'Naskah dan storyboard', text: 'Tim kreatif menulis naskah dan storyboard untuk kamu setujui.', meta: 'Tim kreatif' },
  { title: 'Produksi adegan dengan AI', text: 'Adegan diproduksi dengan AI, lalu diedit, di-grading dan diberi suara.', meta: 'AI dan editor' },
  { title: 'File final dalam 3 rasio', text: 'File final dikirim dalam setiap rasio, siap tayang.', meta: '16:9 · 9:16 · 1:1' },
]

export const Route = createFileRoute('/')({
  head: () => {
    const s = seo({
      title: 'Ignitale: studio video iklan AI untuk brand Indonesia',
      description: 'TVC, video produk dan brand film berkualitas sinema, ditulis tim kreatif dan diproduksi dengan AI. Paket mulai Rp 3,5 juta.',
      path: '/',
    })
    return {
      ...s,
      links: [
        ...s.links,
        { rel: 'modulepreload', href: '/assets/moments/word-highlight/moment.js' },
        { rel: 'modulepreload', href: '/assets/moments/liquid-hover/moment.js' },
      ],
    }
  },
  component: Home,
})

function Home() {
  const first = works.slice(0, 3)
  const second = works.slice(3, 6)
  return (
    <>
      <SiteHeader />
      <SectionMotion />
      <main id="top">
        {/* HERO: the wordmark, three rails and a stage where the pointer leaves a trail of flat abstract frames
            (after the Loop Dept reference). src/components/hero/TrailHero.tsx; copy in content/hero.ts */}
        <TrailHero />

        {/* KARYA: six works, two screens (g2). [DUMMY] works with stand-in posters until the real ones land. */}
        <section className="section g2" id="karya" aria-labelledby="karya-h">
          <div className="wrap">
            <div className="group">
              <div className="section-head section-head--split">
                <div><h2 id="karya-h">6 karya terbaru</h2></div>
                <a className="link" href="/karya">Lihat semua karya</a>
              </div>
              <div className="grid">{first.map((w) => <WorkTile key={w.slug} work={w} />)}</div>
            </div>
            <div className="grid">{second.map((w) => <WorkTile key={w.slug} work={w} />)}</div>
          </div>
        </section>

        {/* CERITA: the page's one brand line, then the statement that turns to ink as it is read (word-highlight) */}
        <section className="section" id="cerita" data-moment="word-highlight" aria-labelledby="cerita-h">
          <div className="wrap">
            <h2 id="cerita-h" className="mo-wh__text">
              {site.tagline} Tim kreatif kami menulis ceritanya, AI mengerjakan set, cahaya dan variasi rasio, dan videonya
              selesai dalam hitungan hari dengan kualitas <strong>sinema</strong>.
            </h2>
          </div>
        </section>

        {/* LAYANAN: services-list beside one photograph of the work */}
        <section className="section" id="layanan" aria-labelledby="layanan-h">
          <div className="wrap">
            <div className="grid grid--top fill">
              <div className="span-5 stack-6">
                <div className="section-head">
                  <h2 id="layanan-h">Tiga layanan video</h2>
                  <p>Semua dikerjakan dari satu brief, dalam setiap rasio yang kamu butuhkan.</p>
                </div>
                <ul className="rows">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <a className="rows__name m-link" href={`/layanan/${s.slug}`}>{s.name}</a>
                      <p>{s.line}</p>
                      <span className="rows__value">{s.length}</span>
                    </li>
                  ))}
                </ul>
                <a className="link" href="/layanan">Bandingkan layanan</a>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <Img photo={photos.rigging} sizes="(max-width: 639px) 960px, (max-width: 1023px) 100vw, 960px" />
              </div>
            </div>
          </div>
        </section>

        {/* PROSES: four steps, then the one [data-visual] frame: the dealt effect (grain-gradient in the ember
            colours) under a pulsing lanes diagram of how one brief becomes every ratio */}
        <section className="section g2m" id="proses" aria-labelledby="proses-h">
          <div className="wrap">
            <div className="section-head"><h2 id="proses-h">Dari brief ke video dalam 4 langkah</h2></div>
            <ProcessObjects steps={PROCESS} />
          </div>
        </section>

        {/* ANGKA: three insight charts behind one switch. [DUMMY] data in content/insights.ts */}
        <InsightChart />

        {/* HARGA: the three packages, Hostinger-style: a period switch, one "Paling populer", the price first.
            [DUMMY] prices and retainer terms in content/pricing.ts */}
        <section className="section px-sec" id="harga" aria-labelledby="harga-h">
          <div className="wrap">
            <div className="px__head">
              <h2 id="harga-h">Pilih paket, <span className="muted">harga final menyusul brief.</span></h2>
              <p>Tiga paket untuk kebutuhan yang paling sering. Semua dikerjakan dari satu brief, dalam rasio yang kamu butuhkan.</p>
              <ul className="px__assure">
                <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Revisi termasuk di setiap paket</li>
                <li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>Penawaran final dalam 1x24 jam kerja</li>
                <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v12H4z" /><path d="M10 9.5v5l4-2.5z" /></svg>Siap tayang di setiap rasio</li>
              </ul>
            </div>
            <PricingCards />
          </div>
        </section>

        {/* TENTANG: the studio, beside one photograph that ripples under the pointer (liquid-hover) */}
        <section className="section" id="tentang" aria-labelledby="tentang-h">
          <div className="wrap">
            <div className="grid grid--top fill">
              <div className="span-5 stack-6">
                <div className="section-head">
                  <h2 id="tentang-h">Nama Ignitale. <span className="muted">Ignite dan tale, menyalakan cerita.</span></h2>
                </div>
                <p className="t-lead">Penulis dan editor kami memegang cerita dan memeriksa setiap frame. AI mengerjakan set, cahaya dan variasi, sehingga brand menengah dan atas bisa tampil sekelas iklan TV tanpa jadwal produksi berbulan-bulan.</p>
                <a className="link" href="/tentang">Baca tentang Ignitale</a>
              </div>
              <figure className="frame frame--photo frame--fill span-6 start-7" data-moment="liquid-hover" data-moment-opts='{"strength": 0.6}'>
                <Img photo={photos.studio} sizes="(max-width: 639px) 1280px, (max-width: 1023px) 100vw, 1280px" />
              </figure>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
