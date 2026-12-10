import { createFileRoute, notFound } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page } from '~/components/Page'
import { Img } from '~/components/Img'
import { WorkTile } from '~/components/WorkTile'
import { workBySlug, works } from '../../../content/works'
import { serviceBySlug } from '../../../content/services'
import { src } from '../../../content/photos'

export const Route = createFileRoute('/karya/$slug')({
  loader: ({ params }) => {
    const work = workBySlug(params.slug)
    if (!work) throw notFound()
    return { work }
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {}
    const w = loaderData.work
    return seo({ title: `${w.title}: karya Ignitale`, description: w.brief, path: `/karya/${w.slug}`, image: src(w.poster) })
  },
  component: Work,
})

function Work() {
  const { work } = Route.useLoaderData()
  const service = serviceBySlug(work.service)
  const i = works.findIndex((w) => w.slug === work.slug)
  const next = works[(i + 1) % works.length]!
  return (
    <Page current="karya">
      <section className="section flow" aria-labelledby="work-h">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="t-small muted"><a className="link" href="/karya">Karya</a> / {service?.name}</nav>
          <div className="section-head">
            <h1 id="work-h">{work.title}</h1>
            <p className="t-lead">{service?.name}, {work.length}, {work.ratios}.</p>
          </div>
          {/* CLIENT FILE work video: set `video` in content/works.ts (1080p, about 5 Mbps, preload none, .vtt
              captions for dialogue). Until then the poster holds the frame and no play control shows. */}
          <div className="player">
            {work.video ? (
              <video controls preload="none" playsInline poster={src(work.poster)}>
                <source src={work.video.src} type={work.video.type} />
                {work.video.captions && <track kind="subtitles" srcLang="id" label="Indonesia" src={work.video.captions} default />}
              </video>
            ) : (
              <Img photo={work.poster} sizes="(max-width: 1023px) 100vw, 1280px" className="" eager />
            )}
          </div>
          <div className="grid case-cols">
            <div className="span-4"><h3>Brief</h3><p>{work.brief}</p></div>
            <div className="span-4"><h3>Ide cerita</h3><p>{work.idea}</p></div>
            <div className="span-4"><h3>Hasil</h3><p>{work.result}</p></div>
          </div>
          <div className="btn-row case-cta">
            <a className="btn btn--secondary" href={`/kontak?layanan=${work.service}#brief`}>Minta video seperti ini</a>
          </div>
        </div>
      </section>
      <section className="section flow" aria-labelledby="next-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <div><h2 id="next-h">Karya berikutnya</h2></div>
            <a className="link" href="/karya">Lihat semua karya</a>
          </div>
          <div className="grid">
            <WorkTile work={next} />
            <WorkTile work={works[(i + 2) % works.length]!} />
            <WorkTile work={works[(i + 3) % works.length]!} />
          </div>
        </div>
      </section>
    </Page>
  )
}
