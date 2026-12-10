import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page, PageHead } from '~/components/Page'
import { WorkTile } from '~/components/WorkTile'
import { pricing, rupiah, priceNote } from '../../content/pricing'
import { workBySlug } from '../../content/works'

export const Route = createFileRoute('/harga')({
  head: () => seo({
    title: 'Harga Ignitale: paket video mulai Rp 3,5 juta',
    description: 'Paket Spark, Ignite dan Full Heat untuk video iklan, video produk dan brand film, dengan isi paket dan waktu pengerjaan.',
    path: '/harga',
  }),
  component: Harga,
})

// [DUMMY] every figure on this page comes from content/pricing.ts
function Harga() {
  const examples = ['iklan-minuman-30-detik', 'video-produk-jam-tangan-20-detik', 'brand-film-kota-malam-90-detik']
    .map(workBySlug).filter((w) => !!w)
  return (
    <Page current="harga">
      <PageHead id="harga" title="Paket dan harga video" lead={`Pilih paket yang paling dekat dengan kebutuhanmu, harga final kami kirim setelah membaca brief. ${priceNote}`}>
        <div className="grid">
          {pricing.map((p) => (
            <article key={p.id} className={`card card--plan span-3${p.highlight ? ' is-featured' : ''}`}>
              <h3>{p.name}</h3>
              {p.highlight && <span className="badge">Paling populer</span>}
              <p className="muted">{p.bestFor}</p>
              <div className="price">
                {p.priceFrom ? <><span className="t-small muted">mulai</span><span className="t-stat">{rupiah(p.priceFrom)}</span></> : <span className="t-stat">Sesuai brief</span>}
              </div>
              <a className="btn btn--secondary" href={`/kontak?paket=${p.id}#brief`}>Minta penawaran</a>
              <ul className="checks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            </article>
          ))}
        </div>
      </PageHead>
      <section className="section flow" aria-labelledby="cmp-h">
        <div className="wrap">
          <div className="section-head"><h2 id="cmp-h">Perbandingan paket</h2></div>
          <div className="table-scroll">
            <table className="compare">
              <thead><tr><th scope="col">Isi</th><th scope="col">Spark</th><th scope="col">Ignite</th><th scope="col">Full Heat</th></tr></thead>
              <tbody>
                <tr><th scope="row">Durasi video</th><td>15 sampai 30 detik</td><td>30 sampai 60 detik</td><td>60 sampai 120 detik</td></tr>
                <tr><th scope="row">Cutdown</th><td>Tidak ada</td><td>2</td><td>4</td></tr>
                <tr><th scope="row">Rasio</th><td>1</td><td>2</td><td>Semua</td></tr>
                <tr><th scope="row">Naskah dan storyboard</th><td>Tidak</td><td>Naskah</td><td>Naskah dan storyboard</td></tr>
                <tr><th scope="row">Voice over</th><td>Tidak</td><td>AI atau talent</td><td>Profesional</td></tr>
                <tr><th scope="row">Revisi</th><td>2 kali</td><td>3 kali</td><td>4 kali</td></tr>
                <tr><th scope="row">Selesai dalam</th><td>5 hari kerja</td><td>7 sampai 10 hari kerja</td><td>14 sampai 21 hari kerja</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section flow" aria-labelledby="hx-h">
        <div className="wrap">
          <div className="section-head"><h2 id="hx-h">Contoh karya per paket</h2></div>
          <div className="grid">{examples.map((w) => <WorkTile key={w!.slug} work={w!} />)}</div>
        </div>
      </section>
      <section className="section flow" aria-labelledby="hfaq-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-5"><h2 id="hfaq-h">Pertanyaan soal harga</h2></div>
            <div className="faq span-7">
              <div className="faq__item"><h3>Kapan harga final diberikan?</h3><p>Setelah kami membaca brief, biasanya dalam 1x24 jam kerja, lengkap dengan jadwal.</p></div>
              <div className="faq__item"><h3>Bagaimana cara pembayarannya?</h3><p>Uang muka sebelum produksi dan pelunasan sebelum file final dikirim. Rinciannya ada di penawaran.</p></div>
              <div className="faq__item"><h3>Apakah bisa menambah revisi?</h3><p>Bisa. Revisi di luar paket dihitung per putaran dan kami sebutkan harganya sebelum dikerjakan.</p></div>
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
