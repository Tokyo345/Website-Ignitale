import { isFilled, site, whatsappHref } from '~/config/site.config'
import { services } from '../../content/services'
import { Arrow } from './Arrow'

// footer.closing: row 1 the dealt close (close-type), row 2 the links (footer-dark). Contacts come from
// site.config.ts and show only once they are filled in (PRD 4.3a).
export function SiteFooter({ close = true }: { close?: boolean }) {
  const wa = whatsappHref()
  const year = 2026
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby={close ? 'close-h' : undefined} aria-label={close ? undefined : 'Footer'}>
      <div className="wrap">
        {close ? (
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Ceritakan video yang kamu butuhkan</h2>
              <p>Kami membalas setiap brief dalam 1x24 jam kerja, lengkap dengan paket yang cocok.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="/kontak#brief">Kirim brief<Arrow /></a>
          </div>
        ) : (
          <div className="closing__cta" />
        )}
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="/">
                <img src="/brand/ignitale-horizontal-fullcolor-dark.svg" alt="Ignitale" width={154} height={40} className="site-logo site-logo--footer" />
              </a>
              <p className="footer__lede">Studio video komersial AI untuk brand menengah dan atas di Indonesia.</p>
            </div>
            <div className="span-2 footer__col">
              <h3>Karya</h3>
              <ul>
                <li><a href="/karya">Semua karya</a></li>
                {services.map((s) => (
                  <li key={s.slug}><a href={`/karya?kategori=${s.slug}`}>{s.name}</a></li>
                ))}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Layanan</h3>
              <ul>
                {services.map((s) => (
                  <li key={s.slug}><a href={`/layanan/${s.slug}`}>{s.name}</a></li>
                ))}
                <li><a href="/harga">Paket dan harga</a></li>
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Studio</h3>
              <ul>
                <li><a href="/tentang">Tentang Ignitale</a></li>
                <li><a href="/kontak">Kontak</a></li>
                {wa && <li><a href={wa} rel="noopener noreferrer">WhatsApp</a></li>}
                {isFilled(site.contact.email) && <li><a href={`mailto:${site.contact.email}`}>Email</a></li>}
              </ul>
            </div>
            <div className="span-2 footer__col">
              <h3>Legal</h3>
              <ul>
                <li><a href="/kebijakan-privasi">Kebijakan privasi</a></li>
                <li><a href="/syarat-ketentuan">Syarat dan ketentuan</a></li>
              </ul>
            </div>
          </div>
          <div className="footer__legal">
            <span>&copy; {year} Ignitale</span>
            <div className="socials">
              {Object.entries(site.social).filter(([, v]) => isFilled(v)).map(([k, v]) => (
                <a key={k} href={v} rel="noopener noreferrer" aria-label={k}>{k}</a>
              ))}
            </div>
            <a className="credits" href="/credits.html">Foto via Wikimedia Commons</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
