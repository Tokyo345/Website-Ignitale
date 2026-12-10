import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page, PageHead } from '~/components/Page'

export const Route = createFileRoute('/syarat-ketentuan')({
  head: () => seo({ title: 'Syarat dan ketentuan Ignitale', description: 'Ketentuan pemakaian situs Ignitale, penawaran harga, pembayaran, revisi dan hak atas video yang kami produksi.', path: '/syarat-ketentuan' }),
  component: Syarat,
})

// Draft for review before launch; the contract of each project wins over this page.
function Syarat() {
  return (
    <Page close={false}>
      <PageHead id="syarat" title="Syarat dan ketentuan" lead="Ketentuan umum. Setiap proyek diatur lebih rinci dalam penawaran dan kontraknya.">
        <div className="legal-text">
          <h2>Harga dan penawaran</h2>
          <p>Harga di situs ini adalah harga mulai, belum termasuk PPN. Harga final tertulis di penawaran setelah kami membaca brief.</p>
          <h2>Pembayaran</h2>
          <p>Uang muka dibayar sebelum produksi dimulai dan pelunasan sebelum file final dikirim, kecuali penawaran menyebut lain.</p>
          <h2>Revisi</h2>
          <p>Jumlah revisi mengikuti paket. Revisi tambahan dihitung per putaran dan disetujui sebelum dikerjakan.</p>
          <h2>Hak atas video</h2>
          <p>Setelah pelunasan, hak pakai video final menjadi milik klien sesuai kontrak. Ignitale boleh menampilkan karya di portofolio kecuali klien meminta sebaliknya secara tertulis.</p>
          <h2>Pemakaian situs</h2>
          <p>Isi situs ini, termasuk logo dan karya, tidak boleh disalin untuk keperluan komersial tanpa izin tertulis.</p>
        </div>
      </PageHead>
    </Page>
  )
}
