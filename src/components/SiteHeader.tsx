import { photos } from '../../content/photos'
import { Img } from './Img'
import { Chev } from './Arrow'

type Current = 'karya' | 'layanan' | 'harga' | 'tentang' | 'kontak' | null

// nav-mega (sections-library.md): one fixed opaque bar; "Karya" opens the full-width panel. Plain <a> links:
// every page is prerendered, so a link is a full page load and the kit starts fresh on each page.
export function SiteHeader({ current = null }: { current?: Current }) {
  const cur = (k: Current) => (current === k ? { 'aria-current': 'page' as const } : {})
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Langsung ke isi</a>
        <a className="nav__logo" href="/">
          <img src="/brand/ignitale-horizontal-fullcolor-dark.svg" alt="Ignitale" width={123} height={32} className="site-logo" />
        </a>
        <nav className="nav__links" aria-label="Utama">
          <div className="nav__item">
            <a className="nav__link" href="/karya" {...cur('karya')}>Karya <Chev /></a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">Menurut layanan</p>
                  <a href="/karya?kategori=tvc-iklan-digital">TVC dan iklan<span>Spot 15 sampai 60 detik</span></a>
                  <a href="/karya?kategori=video-produk">Video produk<span>Produk di set buatan AI</span></a>
                  <a href="/karya?kategori=brand-film">Brand film<span>Cerita brand 60 sampai 120 detik</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">Mulai di sini</p>
                  <a href="/karya">Semua karya<span>Enam video terbaru</span></a>
                  <a href="/harga">Paket dan harga<span>Mulai Rp 3,5 juta</span></a>
                </div>
                <a className="menu-card span-3 start-10" href="/karya/brand-film-kota-malam-90-detik">
                  <div className="panel"><Img photo={photos.cityNight} sizes="300px" /></div>
                  <span className="t-card">Brand film kota malam</span>
                  <span className="t-small muted">90 detik, semua rasio</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="/layanan" {...cur('layanan')}>Layanan</a></div>
          <div className="nav__item"><a className="nav__link" href="/harga" {...cur('harga')}>Harga</a></div>
          <div className="nav__item"><a className="nav__link" href="/tentang" {...cur('tentang')}>Tentang</a></div>
          <div className="nav__item"><a className="nav__link" href="/kontak" {...cur('kontak')}>Kontak</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/kontak#brief">Kirim brief</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  )
}
