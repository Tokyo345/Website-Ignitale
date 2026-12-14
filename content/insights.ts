// The "Angka di balik cerita" charts on the home page (src/components/InsightChart.tsx).
// [DUMMY] Every number in this file is ILLUSTRATIVE ONLY. Replace each dataset with a real, citable source
// (a market report, your own project data) and set `source` to it, then set `illustrative: false` so the
// "Data ilustrasi" badge leaves the chart. Keep units consistent inside a dataset: one chart, one axis.

export type Series = {
  id: string
  label: string
  /** 'accent' = Ember (Ignitale), 'base' = Ash dashed (the comparison) */
  tone: 'accent' | 'base'
  values: number[]
}

export type Insight = {
  id: string
  tab: string
  kind: 'line' | 'bars'
  title: string
  /** the x categories (years, or metrics for kind 'bars') */
  x: string[]
  series: Series[]
  /** how a value reads, e.g. "Rp 45 jt" */
  unit: { prefix?: string; suffix?: string; decimals?: number }
  yMax: number
  yTicks: number[]
  kpis: { value: number; prefix?: string; suffix?: string; decimals?: number; label: string }[]
  note: string
  source: string
  illustrative: boolean
}

export const insights: Insight[] = [
  {
    id: 'tren',
    tab: 'Tren video',
    kind: 'line',
    title: 'Porsi anggaran pemasaran brand yang dipakai untuk video',
    x: ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
    series: [
      { id: 'video', label: 'Anggaran video', tone: 'accent', values: [18, 22, 27, 31, 36, 40, 44, 47] }, // [DUMMY]
      { id: 'statis', label: 'Konten statis', tone: 'base', values: [41, 38, 35, 31, 28, 25, 22, 20] }, // [DUMMY]
    ],
    unit: { suffix: '%' },
    yMax: 50,
    yTicks: [0, 10, 20, 30, 40, 50],
    kpis: [
      { value: 2.6, suffix: 'x', decimals: 1, label: 'kenaikan porsi video sejak 2019' }, // [DUMMY]
      { value: 47, suffix: '%', label: 'anggaran kini mengalir ke video' }, // [DUMMY]
    ],
    note: 'Brand memindahkan anggaran dari konten statis ke video, karena di sanalah perhatian audiens berada.',
    source: 'Data ilustrasi. Ganti dengan riset pasar yang bisa dikutip.', // [DUMMY]
    illustrative: true,
  },
  {
    id: 'biaya',
    tab: 'Biaya produksi',
    kind: 'line',
    title: 'Biaya rata-rata satu video iklan 30 detik (juta rupiah)',
    x: ['2021', '2022', '2023', '2024', '2025', '2026'],
    series: [
      { id: 'konvensional', label: 'Produksi konvensional', tone: 'base', values: [42, 48, 55, 61, 69, 78] }, // [DUMMY]
      { id: 'ignitale', label: 'Ignitale', tone: 'accent', values: [12, 11, 10, 9.5, 9, 8.5] }, // [DUMMY]
    ],
    unit: { prefix: 'Rp ', suffix: ' jt', decimals: 1 },
    yMax: 80,
    yTicks: [0, 20, 40, 60, 80],
    kpis: [
      { value: 89, suffix: '%', label: 'lebih hemat dari produksi konvensional di 2026' }, // [DUMMY]
      { value: 5, suffix: ' hari', label: 'waktu produksi paket Spark' }, // [DUMMY]
    ],
    note: 'Biaya kru, lokasi dan alat terus naik. Set dan cahaya yang dibuat dengan AI memotong biaya itu tanpa memotong kualitas.',
    source: 'Data ilustrasi. Ganti dengan rata-rata harga proyek nyata.', // [DUMMY]
    illustrative: true,
  },
  {
    id: 'dampak',
    tab: 'Dampak cerita',
    kind: 'bars',
    title: 'Hasil kampanye: video generik dibanding video yang bercerita (indeks)',
    x: ['Brand recall', 'Ditonton sampai habis', 'Klik ke situs', 'Niat membeli'],
    series: [
      { id: 'generik', label: 'Video generik', tone: 'base', values: [31, 24, 18, 22] }, // [DUMMY]
      { id: 'cerita', label: 'Video bercerita', tone: 'accent', values: [66, 58, 37, 45] }, // [DUMMY]
    ],
    unit: {},
    yMax: 80,
    yTicks: [0, 20, 40, 60, 80],
    kpis: [
      { value: 2.1, suffix: 'x', decimals: 1, label: 'brand recall dari video yang bercerita' }, // [DUMMY]
      { value: 2.4, suffix: 'x', decimals: 1, label: 'lebih banyak ditonton sampai habis' }, // [DUMMY]
    ],
    note: 'Pemasaran yang baik bukan soal tayang lebih sering, tapi soal cerita yang diingat. Di situ brand tumbuh.',
    source: 'Data ilustrasi. Ganti dengan hasil kampanye klien atau studi yang bisa dikutip.', // [DUMMY]
    illustrative: true,
  },
]
