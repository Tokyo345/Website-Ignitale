import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'

export function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <section className="section page-head" aria-labelledby="nf-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="nf-h">Halaman ini tidak ada</h1>
              <p className="t-lead">Mungkin tautannya lama atau salah ketik. Karya terbaru kami ada di halaman karya.</p>
            </div>
            <div className="btn-row">
              <a className="btn btn--secondary" href="/karya">Lihat karya</a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
