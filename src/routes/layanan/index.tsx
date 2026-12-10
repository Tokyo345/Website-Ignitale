import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page, PageHead } from '~/components/Page'
import { Img } from '~/components/Img'
import { services } from '../../../content/services'

export const Route = createFileRoute('/layanan/')({
  head: () => seo({
    title: 'Layanan Ignitale: TVC, video produk dan brand film',
    description: 'Tiga layanan video komersial dengan AI: TVC dan iklan digital, video produk, dan brand film, dengan durasi dan waktu pengerjaan.',
    path: '/layanan',
  }),
  component: Layanan,
})

function Layanan() {
  return (
    <Page current="layanan">
      <PageHead id="layanan" title="Layanan video Ignitale" lead="Setiap layanan dimulai dari brief yang sama dan dikirim dalam setiap rasio yang kamu butuhkan.">
        <div className="grid">
          {services.map((s) => (
            <a key={s.slug} className="tile span-4" href={`/layanan/${s.slug}`}>
              <div className="tile__media"><Img photo={s.photo} sizes="(max-width: 1023px) 100vw, 410px" className="" /></div>
              <div className="tile__head"><h3>{s.name}</h3><span className="tile__price">{s.length}</span></div>
              <p>{s.line}</p>
              <p className="tile__facts">Selesai {s.time}</p>
            </a>
          ))}
        </div>
      </PageHead>
    </Page>
  )
}
