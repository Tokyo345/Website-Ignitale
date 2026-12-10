import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page, PageHead } from '~/components/Page'

export const Route = createFileRoute('/kebijakan-privasi')({
  head: () => seo({ title: 'Kebijakan privasi Ignitale', description: 'Data apa yang dikumpulkan formulir brief Ignitale, untuk apa, berapa lama disimpan dan cara meminta penghapusannya.', path: '/kebijakan-privasi' }),
  component: Privasi,
})

// Draft for review before launch (UU No. 27 Tahun 2022, PDP). Retention period and the controller's legal name
// are still to be confirmed by the owner.
function Privasi() {
  return (
    <Page close={false}>
      <PageHead id="privasi" title="Kebijakan privasi" lead="Berlaku untuk situs ini dan formulir brief Ignitale.">
        <div className="legal-text">
          <h2>Data yang kami kumpulkan</h2>
          <p>Lewat formulir brief: nama, email kerja, nama brand, jenis video, kisaran budget, paket yang dipilih dan isi brief. Kami tidak meminta unggahan file.</p>
          <h2>Untuk apa data dipakai</h2>
          <p>Hanya untuk membalas brief kamu, menyusun penawaran dan menjalankan proyek bila kamu setuju. Data tidak dijual atau dibagikan untuk iklan.</p>
          <h2>Di mana data disimpan</h2>
          <p>Isi formulir tidak disimpan di database situs. Isinya diteruskan sebagai email ke tim Ignitale melalui penyedia email kami dan disimpan di kotak masuk kami.</p>
          <h2>Analitik</h2>
          <p>Situs ini memakai analitik tanpa cookie yang tidak mengenali orang per orang.</p>
          <h2>Hak kamu</h2>
          <p>Kamu bisa meminta salinan, perbaikan atau penghapusan data kamu kapan saja dengan membalas email dari kami. Kami menanggapinya dalam 3x24 jam kerja.</p>
        </div>
      </PageHead>
    </Page>
  )
}
