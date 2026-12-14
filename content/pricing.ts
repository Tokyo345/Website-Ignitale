// [DUMMY] Replace these values with the real prices (PRD 2.4a). This file is the only place prices live.
import { z } from 'zod'

const Plan = z.object({
  id: z.enum(['spark', 'ignite', 'full-heat', 'custom']),
  name: z.string(),
  priceFrom: z.number().int().positive().nullable(), // Rupiah; null = price on request
  bestFor: z.string(),
  highlight: z.boolean(),
  features: z.array(z.string()).min(1),
  relatedWorks: z.array(z.string()),
})
export type Plan = z.infer<typeof Plan>

export const pricing: Plan[] = z.array(Plan).parse([
  {
    id: 'spark',
    name: 'Spark',
    priceFrom: 3_500_000,
    bestFor: 'Konten sosial dan teaser produk',
    highlight: false,
    features: ['1 video 15 sampai 30 detik', '1 rasio, 9:16 atau 16:9', 'Musik berlisensi', '2 kali revisi', 'Selesai 5 hari kerja'],
    relatedWorks: ['iklan-perawatan-kulit-15-detik', 'video-produk-jam-tangan-20-detik'],
  },
  {
    id: 'ignite',
    name: 'Ignite',
    priceFrom: 8_500_000,
    bestFor: 'Video produk dan iklan digital',
    highlight: true,
    features: ['1 video 30 sampai 60 detik dan 2 cutdown', '2 rasio', 'Voice over AI atau talent', 'Color grading', '3 kali revisi', 'Selesai 7 sampai 10 hari kerja'],
    relatedWorks: ['iklan-minuman-30-detik', 'video-produk-kopi-45-detik'],
  },
  {
    id: 'full-heat',
    name: 'Full Heat',
    priceFrom: 18_000_000,
    bestFor: 'Brand film, TVC dan peluncuran',
    highlight: false,
    features: ['1 video 60 sampai 120 detik dan 4 cutdown', 'Semua rasio', 'Storyboard dan naskah', 'Voice over profesional', 'Sound design', '4 kali revisi', 'Selesai 14 sampai 21 hari kerja'],
    relatedWorks: ['brand-film-kota-malam-90-detik', 'video-produk-parfum-30-detik'],
  },
  {
    id: 'custom',
    name: 'Custom',
    priceFrom: null,
    bestFor: 'Kampanye multi-video dan retainer bulanan',
    highlight: false,
    features: ['Disesuaikan dengan brief'],
    relatedWorks: [],
  },
])

export const rupiah = (n: number) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)

/** "Rp 3,5 juta" for running text */
export const juta = (n: number) => `Rp ${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 1 }).format(n / 1_000_000)} juta`

export const priceNote = 'Harga belum termasuk PPN dan bisa berubah sesuai brief.'

/** The billing toggle on the price cards (Hostinger-style period switch).
 *  [DUMMY] The retainer terms below are an example. Set the real discount, length and wording, or set
 *  `retainer.enabled` to false to hide the toggle and show per-project prices only. */
export const billing = {
  project: {
    label: 'Per proyek',
    note: 'Uang muka 50%, pelunasan sebelum file final dikirim.', // [DUMMY]
  },
  retainer: {
    enabled: true,
    label: 'Retainer 3 bulan',
    months: 3, // [DUMMY] one video a month for this many months
    discount: 0.15, // [DUMMY] 15% off each video
  },
}

/** the per-video price on the retainer, rounded to the nearest Rp 25.000 */
export const retainerPrice = (n: number) => Math.round((n * (1 - billing.retainer.discount)) / 25_000) * 25_000
