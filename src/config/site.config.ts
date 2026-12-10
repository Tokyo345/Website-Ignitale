// The one source of contact and social details (PRD 4.3a). Replace every {{PLACEHOLDER: ...}} with the real value.
// Components never hardcode a contact: they read `site`, and a value that is still a placeholder is left off the
// page (isFilled). `pnpm check:placeholders` lists what is left; a production build fails while any remain.
export const site = {
  name: 'Ignitale',
  tagline: 'Every brand has a tale. We ignite it.',
  url: '{{PLACEHOLDER: https://domain-final}}',
  contact: {
    email: '{{PLACEHOLDER: email bisnis}}',
    whatsapp: '{{PLACEHOLDER: 62xxxxxxxxxx}}', // wa.me format, no +
    whatsappMessage: 'Halo Ignitale, saya ingin diskusi project video.', // [DUMMY]
    address: '{{PLACEHOLDER: alamat / kota studio}}', // street and district only, no house number or postcode
    hours: '{{PLACEHOLDER: jam operasional}}',
    bookingUrl: '{{PLACEHOLDER: link booking call, opsional}}',
  },
  social: {
    instagram: '{{PLACEHOLDER: https://instagram.com/ignitale}}',
    tiktok: '{{PLACEHOLDER: https://tiktok.com/@ignitale}}',
    linkedin: '{{PLACEHOLDER: https://linkedin.com/company/ignitale}}',
    youtube: '{{PLACEHOLDER: https://youtube.com/@ignitale}}',
  },
  legal: {
    companyName: '{{PLACEHOLDER: nama badan usaha}}',
    nib: '{{PLACEHOLDER: NIB, opsional}}',
  },
  /** The showreel files on the video host (PRD 4.2a). Null until encoded and uploaded. */
  showreel: {
    heroLoop: null as null | { mp4_720: string; mp4_1080: string },
    full: null as null | { src: string; captions?: string },
  },
} as const

export const isFilled = (v: string | null | undefined): v is string => !!v && !v.includes('{{PLACEHOLDER')

export const whatsappHref = () =>
  isFilled(site.contact.whatsapp)
    ? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`
    : null
