import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { SiteHeader } from '~/components/SiteHeader'
import { SiteFooter } from '~/components/SiteFooter'
import { Img } from '~/components/Img'
import { Arrow } from '~/components/Arrow'
import { WorkTile } from '~/components/WorkTile'
import { photos } from '../../content/photos'
import { works } from '../../content/works'
import { services } from '../../content/services'
import { pricing, juta, priceNote } from '../../content/pricing'
import { site } from '~/config/site.config'

/*
  type: software (an AI video studio: page-type software, site-kind software)
  deal: hero film, nav nav-mega, close close-type, footer footer-dark, rhythm space, buttons arrow,
        mark the client's logo (dealt dots, replaced), palette the client's own (start.mjs brand: Cinema Black
        ground, Ivory ink, Ember action) with Urbanist + DM Mono, lit ground sand, CSS grounds none,
        effect grain-gradient in the one [data-visual] frame (#proses), moments word-highlight (#cerita) and
        liquid-hover (#tentang), scene none
  screens: hero 1 · karya 2 · cerita 1 · layanan 1 · proses 1 · harga 1 · tentang 1 · footer 1
*/

const PLAN_PHOTO: Record<string, typeof photos.rose> = { spark: photos.lipstickHand, ignite: photos.lipstickGold, 'full-heat': photos.rose }

const PROCESS_DIAGRAM = JSON.stringify({
  layout: 'lanes',
  alt: 'Satu brief menjadi satu cerita, lalu diproduksi dalam tiga rasio dan dikirim siap tayang.',
  curve: 'curve',
  input: { label: 'Brief', icon: 'ui:file' },
  core: { label: 'Produksi', icon: 'ui:film' },
  lanes: [
    { label: '16:9', icon: 'ui:film', meta: 'YouTube' },
    { label: '9:16', icon: 'ui:film', meta: 'Reels' },
    { label: '1:1', icon: 'ui:film', meta: 'Feed' },
  ],
  output: { label: 'Tayang', icon: 'ui:globe', done: true },
})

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
  const plans = pricing.filter((p) => p.priceFrom !== null)
  const first = works.slice(0, 3)
  const second = works.slice(3, 6)
  return (
    <>
      <SiteHeader />
      <main id="top">
        {/* HERO film: the cinema frame. CLIENT FILE showreel loop: set site.showreel.heroLoop (720p <= 2.5 MB,
            1080p <= 6 MB, 8-15 s, no audio) and this frame plays it muted with a pause button; the stand-in
            poster below holds the slot until then. */}
        <section className="hero hero--film" data-enter aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-text hero__in">
              <div className="hero__media hero__fill">
                {site.showreel.heroLoop ? (
                  <video className="hero__video" autoPlay muted loop playsInline poster="/assets/img/photo-f142368912.webp" data-film-loop>
                    <source src={site.showreel.heroLoop.mp4_1080} type="video/mp4" media="(min-width: 1024px)" />
                    <source src={site.showreel.heroLoop.mp4_720} type="video/mp4" />
                  </video>
                ) : (
                  <Img photo={photos.heroPoster} sizes="(max-width: 639px) 1100px, 100vw" className="" eager style={{ ['--ly-pos' as string]: '62% 50%', ['--ly-pos-phone' as string]: '58% 50%' }} />
                )}
                <div className="hero__over">
                  <div>
                    <h1 id="hero-h">Studio video iklan AI untuk brand</h1>
                    <p className="hero__lead">Tim kreatif kami menulis cerita dan mengarahkan setiap frame, AI mempercepat produksinya. Paket mulai Rp 3,5 juta, selesai dalam 5 hari kerja.</p>
                    <div className="btn-row">
                      <a className="btn btn--primary" href="/kontak#brief">Kirim brief<Arrow /></a>
                      <a className="btn btn--secondary" href="#karya">Lihat karya</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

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
            <div className="group">
            <div className="section-head"><h2 id="proses-h">Dari brief ke video dalam 4 langkah</h2></div>
            <ol className="grid steps-row">
              <li className="span-3"><span className="step-num">1</span><p className="step-title">Brief dan jadwal</p><p>Kamu kirim tujuan, produk dan tanggal tayang. Kami balas dengan paket dan jadwal.</p></li>
              <li className="span-3"><span className="step-num">2</span><p className="step-title">Naskah dan storyboard</p><p>Tim kreatif menulis naskah dan storyboard untuk kamu setujui.</p></li>
              <li className="span-3"><span className="step-num">3</span><p className="step-title">Produksi adegan dengan AI</p><p>Adegan diproduksi dengan AI, lalu diedit, di-grading dan diberi suara.</p></li>
              <li className="span-3"><span className="step-num">4</span><p className="step-title">File final dalam 3 rasio</p><p>File final dikirim dalam setiap rasio, siap tayang.</p></li>
            </ol>
            </div>
            <div
              className="frame fill proses-frame"
              data-visual=""
              data-fx="grain-gradient"
              data-fx-seed="11"
              data-fx-palette='{"bg":"#0E0E10","surface":"#1A1A1F","accent":"#F53B02","ink":"#F5F1EA","muted":"#A09A92"}'
            >
              <div className="dg" data-diagram={PROCESS_DIAGRAM} />
            </div>
          </div>
        </section>

        {/* HARGA: the three packages with a price; Custom as a line under them. [DUMMY] prices from content/pricing.ts */}
        <section className="section" id="harga" aria-labelledby="harga-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <div><h2 id="harga-h">3 paket video. <span className="muted">Harga final mengikuti brief.</span></h2><p>Kampanye multi-video dan retainer bulanan masuk paket Custom. {priceNote}</p></div>
              <a className="link" href="/harga">Bandingkan paket</a>
            </div>
            <div className="grid">
              {plans.map((p) => (
                <article key={p.id} className={`card card--plan span-4${p.highlight ? ' is-featured' : ''}`}>
                  <a className="plan-panel m-zoom" href={`/karya/${p.relatedWorks[0]}`} aria-label={`Contoh karya paket ${p.name}`}>
                    <Img photo={PLAN_PHOTO[p.id]!} sizes="(max-width: 639px) 100vw, 640px" className="" />
                  </a>
                  <h3>{p.name}</h3>
                  {p.highlight && <span className="badge">Paling populer</span>}
                  <div className="price"><span className="t-small muted">mulai</span><span className="t-stat">{juta(p.priceFrom!)}</span></div>
                  <a className="btn btn--secondary" href={`/kontak?paket=${p.id}#brief`}>Minta penawaran</a>
                </article>
              ))}
            </div>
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
