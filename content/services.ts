// Services from the brand document (PRD 2.3). The list of extra post-production services is still open [TBD].
import { photos, type Photo } from './photos'

export type Service = {
  slug: 'tvc-iklan-digital' | 'video-produk' | 'brand-film'
  name: string
  line: string
  length: string
  problem: string
  scope: string[]
  deliverables: string[]
  time: string
  photo: Photo
  faq: { q: string; a: string }[]
}

const sharedFaq = [
  {
    q: 'Siapa pemilik hak cipta videonya?',
    a: 'Brand kamu. Setelah pelunasan, semua file final dan hak pakainya kami serahkan sesuai kontrak proyek.',
  },
  {
    q: 'Bagian mana yang dikerjakan AI?',
    a: 'Set, cahaya, variasi adegan dan rasio. Cerita, naskah, arahan visual dan edit akhir dikerjakan tim kreatif kami.',
  },
  {
    q: 'Apakah videonya akan terlihat seperti buatan AI?',
    a: 'Setiap frame diperiksa editor. Wajah, tangan, teks dan produk yang janggal kami perbaiki atau buat ulang sebelum dikirim.',
  },
]

export const services: Service[] = [
  {
    slug: 'tvc-iklan-digital',
    name: 'TVC dan iklan digital',
    line: 'Spot untuk TV, YouTube dan media sosial, dari teaser sampai kampanye peluncuran.',
    length: '15 sampai 60 detik',
    problem: 'Kampanye butuh beberapa versi iklan dalam waktu singkat, tanpa biaya syuting di banyak lokasi.',
    scope: ['Konsep dan naskah', 'Storyboard', 'Produksi adegan dengan AI', 'Edit, color grading dan sound design'],
    deliverables: ['Durasi 15, 30 atau 60 detik', 'Rasio 16:9, 9:16 dan 1:1', 'Cutdown 6 detik untuk bumper', '2 sampai 4 kali revisi'],
    time: '7 sampai 21 hari kerja',
    photo: photos.drink,
    faq: sharedFaq,
  },
  {
    slug: 'video-produk',
    name: 'Video produk',
    line: 'Produk kamu tampil di set yang tidak perlu dibangun: dapur, studio, alam atau kota.',
    length: '15 sampai 45 detik',
    problem: 'Foto produk sudah ada, tapi video yang menampilkannya dengan cahaya dan suasana yang tepat belum.',
    scope: ['Pemotretan atau foto produk dari kamu', 'Desain set dan cahaya', 'Animasi produk', 'Edit dan musik berlisensi'],
    deliverables: ['Durasi 15 sampai 45 detik', 'Rasio 9:16 dan 1:1 untuk marketplace dan sosial', 'Versi tanpa teks', '2 sampai 3 kali revisi'],
    time: '5 sampai 10 hari kerja',
    photo: photos.coffee,
    faq: sharedFaq,
  },
  {
    slug: 'brand-film',
    name: 'Brand film',
    line: 'Film pendek tentang asal-usul, nilai dan orang-orang di balik brand kamu.',
    length: '60 sampai 120 detik',
    problem: 'Brand yang naik kelas atau berganti identitas butuh cerita yang bisa ditonton, bukan hanya dibaca.',
    scope: ['Riset brand dan wawancara', 'Naskah dan voice over', 'Produksi adegan dengan AI', 'Sound design dan scoring'],
    deliverables: ['Durasi 60 sampai 120 detik', 'Semua rasio', '4 cutdown untuk media sosial', '4 kali revisi'],
    time: '14 sampai 21 hari kerja',
    photo: photos.cityNight,
    faq: sharedFaq,
  },
]

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)
