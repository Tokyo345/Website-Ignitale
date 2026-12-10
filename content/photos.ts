// Stand-in photographs (Wikimedia Commons, found with the taste-skill live search). Each one holds a slot until the
// client's own frame exists: replace the file in public/assets/img and keep the id, or point `id` at the new file.
// Credits: public/credits.html (one footer line links it).
export type Photo = { id: string; w: number; h: number; alt: string; big?: boolean }

const p = (id: string, w: number, h: number, alt: string, big = true): Photo => ({ id, w, h, alt, big })

export const photos = {
  heroPoster: p('f142368912', 1280, 853, 'Pengendara motor melaju di persimpangan kota pada malam hari, lampu jalan memantul di aspal'),
  drink: p('f61878244', 1280, 853, 'Minuman merah dituang ke gelas koktail, cahaya hangat di belakangnya'),
  coffee: p('f70214599', 1280, 853, 'Kopi seduh manual dituang dari teko leher angsa, dilihat dari atas meja'),
  watch: p('f51440739', 1280, 853, 'Jam tangan dengan tali kulit hitam di atas permukaan kayu gelap'),
  skincare: p('f186098610', 1280, 853, 'Toples krim perawatan kulit berwarna merah muda di atas permukaan bertekstur'),
  perfume: p('f52221802', 1280, 962, 'Botol parfum kaca berisi cairan biru muda di atas meja putih'),
  cityNight: p('f50704582', 1280, 848, 'Jalan kota yang basah oleh hujan pada malam hari, lampu memantul di aspal'),
  studio: p('f62160701', 1280, 719, 'Studio foto kosong dengan latar putih, lampu softbox dan rig lampu di langit-langit'),
  rigging: p('f19490668', 960, 780, 'Dua tangan memasang kain difusi pada softbox studio', false),
  lipstickHand: p('f11003937', 1280, 853, 'Tangan memegang lipstik warna nude dengan kuku hitam'),
  lipstickGold: p('f17725171', 1280, 960, 'Lipstik merah dalam wadah emas di atas latar gelap'),
  rose: p('f138222753', 1280, 720, 'Mawar merah di antara daun, dengan warna film klasik'),
  lenses: p('f179988984', 1280, 853, 'Kamera film lama dan lensa sinema di atas meja putih'),
} satisfies Record<string, Photo>

export const src = (ph: Photo, size?: 500 | 960) =>
  `/assets/img/photo-${ph.id}${size ? `-${size}` : ph.big ? '' : '-960'}.webp`

export const srcSet = (ph: Photo) =>
  ph.big
    ? `${src(ph, 500)} 500w, ${src(ph, 960)} 960w, ${src(ph)} 1280w`
    : `${src(ph, 500)} 500w, ${src(ph, 960)} 960w`
