// [DUMMY] Fields and options of the brief form (PRD 2.4b). The server schema (src/features/contact/schema.ts) is
// built from this file, so the client form and the server validation never drift apart.
// The page shows six fields at most; package, consent and the honeypot ride along.
export const serviceOptions = [
  { value: 'tvc-iklan-digital', label: 'TVC dan iklan digital' },
  { value: 'video-produk', label: 'Video produk' },
  { value: 'brand-film', label: 'Brand film' },
  { value: 'belum-tahu', label: 'Belum tahu' },
] as const

export const packageOptions = [
  { value: 'spark', label: 'Spark' },
  { value: 'ignite', label: 'Ignite' },
  { value: 'full-heat', label: 'Full Heat' },
  { value: 'custom', label: 'Custom' },
] as const

export const budgetOptions = [
  { value: 'lt-5', label: 'Di bawah Rp 5 juta' },
  { value: '5-10', label: 'Rp 5 sampai 10 juta' },
  { value: '10-25', label: 'Rp 10 sampai 25 juta' },
  { value: 'gt-25', label: 'Di atas Rp 25 juta' },
] as const

export const limits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  brand: { max: 120 },
  brief: { min: 20, max: 2000 },
} as const

export const sentMessage = 'Brief kamu sudah kami terima. Tim Ignitale membalas dalam 1x24 jam kerja.' // [DUMMY]
