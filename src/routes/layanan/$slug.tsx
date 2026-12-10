import { createFileRoute, notFound } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page } from '~/components/Page'
import { Img } from '~/components/Img'
import { WorkTile } from '~/components/WorkTile'
import { serviceBySlug } from '../../../content/services'
import { works } from '../../../content/works'
import { src } from '../../../content/photos'

export const Route = createFileRoute('/layanan/$slug')({
  loader: ({ params }) => {
    const service = serviceBySlug(params.slug)
    if (!service) throw notFound()
    return { service }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const s = loaderData.service
    return seo({ title: `${s.name}: layanan Ignitale`, description: `${s.line} ${s.length}, selesai ${s.time}.`, path: `/layanan/${s.slug}`, image: src(s.photo) })
  },
  component: Service,
})

function Service() {
  const { service: s } = Route.useLoaderData()
  const related = works.filter((w) => w.service === s.slug)
  const shown = (related.length >= 2 ? related : [...related, ...works.filter((w) => w.service !== s.slug)]).slice(0, 3)
  return (
    <Page current="layanan">
      <section className="section flow" aria-labelledby="svc-h">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="t-small muted"><a className="link" href="/layanan">Layanan</a> / {s.name}</nav>
          <div className="grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h1 id="svc-h">{s.name}</h1>
                <p className="t-lead">{s.problem}</p>
              </div>
              <ul className="rows rows--spec">
                <li><span className="rows__name">Durasi</span><span className="rows__value">{s.length}</span></li>
                <li><span className="rows__name">Waktu pengerjaan</span><span className="rows__value">{s.time}</span></li>
                <li><span className="rows__name">Proses</span><span className="rows__value">Brief, Story, Ignite, Deliver</span></li>
              </ul>
              <div className="btn-row"><a className="btn btn--secondary" href={`/kontak?layanan=${s.slug}#brief`}>Minta penawaran</a></div>
            </div>
            <div className="frame frame--photo span-6 start-7" style={{ ['--ratio' as string]: '125%' }}>
              <Img photo={s.photo} sizes="(max-width: 1023px) 100vw, 628px" eager />
            </div>
          </div>
        </div>
      </section>
      <section className="section flow" aria-labelledby="scope-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-6">
              <h2 id="scope-h">Yang kami kerjakan</h2>
              <ul className="checks scope-list">{s.scope.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <div className="span-6">
              <h2>Yang kamu terima</h2>
              <ul className="checks scope-list">{s.deliverables.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section flow" aria-labelledby="ex-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div><h2 id="ex-h">Contoh karya</h2></div>
            <a className="link" href={`/karya?kategori=${s.slug}`}>Lihat semua karya {s.name.toLowerCase()}</a>
          </div>
          <div className="grid">{shown.map((w) => <WorkTile key={w.slug} work={w} />)}</div>
        </div>
      </section>
      <section className="section flow" aria-labelledby="faq-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-5"><h2 id="faq-h">Pertanyaan</h2></div>
            <div className="faq span-7">
              {s.faq.map((f) => <div className="faq__item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
