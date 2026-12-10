import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page, PageHead } from '~/components/Page'
import { Img } from '~/components/Img'
import { photos } from '../../content/photos'

export const Route = createFileRoute('/tentang')({
  head: () => seo({
    title: 'Tentang Ignitale: studio video komersial AI',
    description: 'Ignitale memadukan arahan kreatif manusia dan produksi AI untuk video komersial berkualitas sinema bagi brand menengah dan atas.',
    path: '/tentang',
  }),
  component: Tentang,
})

function Tentang() {
  return (
    <Page current="tentang">
      <PageHead id="tentang" title="Tentang Ignitale" lead="Ignitale berasal dari ignite, menyalakan, dan tale, cerita. Kami menyalakan cerita setiap brand lewat video komersial berkualitas sinema.">
        <div className="grid grid--top">
          <div className="span-5 stack-6">
            <p>Banyak cerita brand tenggelam karena videonya generik, lambat diproduksi atau terlalu mahal. Ignitale memadukan arahan kreatif manusia dengan teknologi AI, sehingga brand menengah dan atas bisa tampil berkualitas sinema dalam waktu jauh lebih singkat.</p>
            <p>AI memberi kecepatan dan skala. Cerita, naskah, arahan visual dan edit akhir tetap dikerjakan orang.</p>
          </div>
          <div className="frame frame--photo span-6 start-7" style={{ ['--ratio' as string]: '75%' }}>
            <Img photo={photos.lenses} sizes="(max-width: 1023px) 100vw, 628px" eager />
          </div>
        </div>
      </PageHead>
      <section className="section flow" aria-labelledby="misi-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-5 stack-4">
              <h2 id="misi-h">Cara kami bekerja</h2>
              <p className="muted">Visi kami: menjadi studio video komersial AI terdepan di Indonesia yang menyalakan cerita brand dengan kualitas sinema.</p>
            </div>
            <ol className="rows span-6 start-7">
              <li><span className="rows__name">Cerita dulu, teknologi kemudian</span><p>Setiap proyek dimulai dari naskah, bukan dari alat.</p></li>
              <li><span className="rows__name">Kualitas sinema, waktu produksi singkat</span><p>Cahaya, set dan variasi dikerjakan AI dalam hitungan hari.</p></li>
              <li><span className="rows__name">Sentuhan manusia di setiap frame</span><p>Editor memeriksa wajah, tangan, teks dan produk sebelum file dikirim.</p></li>
              <li><span className="rows__name">Tumbuh bersama klien</span><p>Untuk brand yang naik kelas, meluncurkan produk atau berganti identitas.</p></li>
            </ol>
          </div>
        </div>
      </section>
    </Page>
  )
}
