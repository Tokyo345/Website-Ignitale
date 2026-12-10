import { useEffect, useRef } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { seo } from '~/lib/seo'
import { Page } from '~/components/Page'
import { budgetOptions, packageOptions, sentMessage, serviceOptions } from '~/config/contact-form.config'
import { isFilled, site, whatsappHref } from '~/config/site.config'

export const Route = createFileRoute('/kontak')({
  head: () => {
    const s = seo({
      title: 'Kontak Ignitale: kirim brief video',
      description: 'Kirim brief video iklan, video produk atau brand film. Tim Ignitale membalas dalam 1x24 jam kerja dengan paket dan jadwal.',
      path: '/kontak',
    })
    const key = import.meta.env.VITE_TURNSTILE_SITE_KEY
    return key ? { ...s, scripts: [{ src: 'https://challenges.cloudflare.com/turnstile/v0/api.js', async: true, defer: true }] } : s
  },
  component: Kontak,
})

function Kontak() {
  const service = useRef<HTMLSelectElement>(null)
  const pkg = useRef<HTMLSelectElement>(null)
  // ?layanan= and ?paket= (from a work, a service or a price card) preselect the form once the page is live
  useEffect(() => {
    const q = new URLSearchParams(location.search)
    const l = q.get('layanan'), p = q.get('paket')
    if (l && service.current && serviceOptions.some((o) => o.value === l)) service.current.value = l
    if (p && pkg.current && packageOptions.some((o) => o.value === p)) pkg.current.value = p
  }, [])
  const wa = whatsappHref()
  const turnstile = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined

  return (
    <Page current="kontak" close={false}>
      <section className="section flow" id="brief" aria-labelledby="brief-h">
        <div className="wrap">
          <div className="grid grid--top">
            <div className="span-5 stack-6">
              <div className="section-head">
                <h1 id="brief-h">Kirim brief video</h1>
                <p className="t-lead">Ceritakan produk, tujuan dan tanggal tayangnya. Kami membalas dalam 1x24 jam kerja dengan paket dan jadwal yang cocok.</p>
              </div>
              <p>Belum punya brief lengkap? Tulis idenya saja, kami bantu merapikannya. Referensi cukup berupa link di dalam brief.</p>
              {(wa || isFilled(site.contact.email)) && (
                <div className="btn-row">
                  {wa && <a className="btn btn--secondary" href={wa} rel="noopener noreferrer">Chat lewat WhatsApp</a>}
                  {isFilled(site.contact.email) && <a className="link" href={`mailto:${site.contact.email}`}>Email kami</a>}
                </div>
              )}
              {isFilled(site.contact.address) && <address className="visit__address">{site.contact.address}</address>}
              {isFilled(site.contact.hours) && <p className="muted">{site.contact.hours}</p>}
            </div>
            <div className="span-6 start-7 form-panel">
              <form className="form" action="/api/brief" method="post" data-endpoint="/api/brief" data-sent={sentMessage} noValidate>
                <div className="field"><label htmlFor="f-name">Nama</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Tulis nama kamu, minimal 2 huruf.</p></div>
                <div className="field"><label htmlFor="f-email">Email kerja</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required maxLength={254} aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Tulis alamat email dengan @, seperti nama@brand.co.id.</p></div>
                <div className="field"><label htmlFor="f-brand">Nama brand</label>
                  <input id="f-brand" name="brand" type="text" autoComplete="organization" required maxLength={120} aria-describedby="f-brand-err" />
                  <p className="field__error" id="f-brand-err" hidden>Tulis nama brand atau perusahaan.</p></div>
                <div className="field"><label htmlFor="f-service">Jenis video</label>
                  <select id="f-service" name="service" required ref={service} defaultValue="" aria-describedby="f-service-err">
                    <option value="" disabled>Pilih satu</option>
                    {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                  <p className="field__error" id="f-service-err" hidden>Pilih jenis video, atau Belum tahu.</p></div>
                <div className="field"><label htmlFor="f-budget">Kisaran budget</label>
                  <select id="f-budget" name="budget" defaultValue="">
                    <option value="">Belum ditentukan</option>
                    {budgetOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select></div>
                <div className="field"><label htmlFor="f-brief">Brief</label>
                  <textarea id="f-brief" name="brief" required minLength={20} maxLength={2000} aria-describedby="f-brief-err" />
                  <p className="field__error" id="f-brief-err" hidden>Ceritakan brief kamu, minimal 20 karakter.</p></div>
                {/* the package chosen on /harga rides along; the honeypot stays empty */}
                <select name="package" ref={pkg} defaultValue="" hidden aria-hidden="true" tabIndex={-1}>
                  <option value="" />
                  {packageOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <div className="hp" aria-hidden="true"><label htmlFor="f-website">Website</label><input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
                <div className="field field--check">
                  <input id="f-consent" name="consent" type="checkbox" value="ya" required aria-describedby="f-consent-err" />
                  <label htmlFor="f-consent">Saya setuju data ini dipakai untuk membalas brief, sesuai <a className="link" href="/kebijakan-privasi">kebijakan privasi</a>.</label>
                  <p className="field__error" id="f-consent-err" hidden>Centang persetujuan untuk mengirim brief.</p>
                </div>
                {turnstile && <div className="cf-turnstile" data-sitekey={turnstile} data-theme="dark" />}
                <div className="btn-row"><button className="btn btn--primary" type="submit">Kirim brief</button></div>
                <p className="form__status" role="status" data-form-status />
                <p className="t-small muted">Kami membalas dalam 1x24 jam kerja.</p>
                <noscript><p className="t-small">Formulir ini butuh JavaScript. Kirim brief lewat WhatsApp atau email di samping.</p></noscript>
              </form>
            </div>
          </div>
        </div>
      </section>
    </Page>
  )
}
