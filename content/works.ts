// [DUMMY] Example works until the real ones are uploaded (PRD 2.3 Karya, Lampiran B). Each photograph is a
// stand-in poster; `video` stays null until the encoded file exists on the video host (PRD 4.2a). No client
// name is invented: a work is named by what it is until the client approves its real name for publication.
import { photos, type Photo } from './photos'
import type { Service } from './services'

export type Work = {
  slug: string
  title: string
  service: Service['slug']
  length: string
  ratios: string
  poster: Photo
  video: { src: string; type: string; captions?: string } | null
  brief: string
  idea: string
  result: string
  stills: Photo[]
}

export const works: Work[] = [
  {
    slug: 'iklan-minuman-30-detik',
    title: 'Iklan minuman, 30 detik',
    service: 'tvc-iklan-digital',
    length: '30 detik',
    ratios: '16:9 dan 9:16',
    poster: photos.drink,
    video: null,
    brief: 'Peluncuran rasa baru untuk minuman siap saji, tayang di YouTube dan Instagram dalam dua minggu.',
    idea: 'Satu tuangan dalam gerak lambat, cahaya senja dari belakang gelas, rasa baru disebut di detik terakhir.',
    result: 'Satu spot 30 detik dan dua cutdown 6 detik, selesai dalam 9 hari kerja.',
    stills: [photos.drink, photos.coffee],
  },
  {
    slug: 'video-produk-kopi-45-detik',
    title: 'Video produk kopi seduh, 45 detik',
    service: 'video-produk',
    length: '45 detik',
    ratios: '9:16 dan 1:1',
    poster: photos.coffee,
    video: null,
    brief: 'Biji kopi baru untuk toko online, perlu video yang menunjukkan cara menyeduhnya.',
    idea: 'Ritual menyeduh pagi dilihat dari atas meja, setiap langkah satu potongan.',
    result: 'Video 45 detik untuk halaman produk dan versi 15 detik untuk iklan sosial.',
    stills: [photos.coffee, photos.drink],
  },
  {
    slug: 'video-produk-jam-tangan-20-detik',
    title: 'Video produk jam tangan, 20 detik',
    service: 'video-produk',
    length: '20 detik',
    ratios: '9:16 dan 1:1',
    poster: photos.watch,
    video: null,
    brief: 'Koleksi jam tangan baru perlu video pendek untuk marketplace dan Reels.',
    idea: 'Cahaya tipis menyapu dial dan tali kulit, detail demi detail, tanpa narasi.',
    result: 'Tiga video 20 detik, satu per warna tali.',
    stills: [photos.watch, photos.perfume],
  },
  {
    slug: 'iklan-perawatan-kulit-15-detik',
    title: 'Iklan perawatan kulit, 15 detik',
    service: 'tvc-iklan-digital',
    length: '15 detik',
    ratios: '9:16',
    poster: photos.skincare,
    video: null,
    brief: 'Krim malam baru untuk kampanye TikTok, perlu lima variasi untuk diuji.',
    idea: 'Tekstur krim dari dekat, lima latar warna, satu kalimat di akhir.',
    result: 'Lima variasi 15 detik dari satu produksi.',
    stills: [photos.skincare, photos.perfume],
  },
  {
    slug: 'video-produk-parfum-30-detik',
    title: 'Video produk parfum, 30 detik',
    service: 'video-produk',
    length: '30 detik',
    ratios: '16:9 dan 9:16',
    poster: photos.perfume,
    video: null,
    brief: 'Parfum dengan aroma laut untuk peluncuran di pusat perbelanjaan dan media sosial.',
    idea: 'Botol berdiri diam, cahaya air bergerak di sekitarnya seperti di dasar laut.',
    result: 'Video 30 detik untuk layar toko dan versi vertikal untuk Instagram.',
    stills: [photos.perfume, photos.watch],
  },
  {
    slug: 'brand-film-kota-malam-90-detik',
    title: 'Brand film kota malam, 90 detik',
    service: 'brand-film',
    length: '90 detik',
    ratios: 'Semua rasio',
    poster: photos.cityNight,
    video: null,
    brief: 'Brand fesyen yang berganti identitas ingin film pendek tentang kota tempat mereka lahir.',
    idea: 'Satu malam hujan di kota, dari toko pertama sampai koleksi hari ini, dengan voice over pendiri.',
    result: 'Brand film 90 detik dan empat cutdown untuk media sosial.',
    stills: [photos.cityNight, photos.heroPoster],
  },
]

export const workBySlug = (slug: string) => works.find((w) => w.slug === slug)
