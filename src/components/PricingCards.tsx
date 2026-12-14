import { useLayoutEffect, useEffect, useRef, useState } from 'react'
import { Arrow } from '~/components/Arrow'
import { pricing, rupiah, priceNote, billing, retainerPrice } from '../../content/pricing'

/*
  The price cards, laid out for a fast, calm decision (the Hostinger pattern): a period switch with its saving
  on it, three cards with one "Paling populer", the price as the largest thing on each card, the old price
  struck through when the retainer applies, what you are billed written under the button, then the 3-6 things
  that change between plans. Custom sits as one line under the three. [DUMMY] figures: content/pricing.ts.
*/
type Mode = 'project' | 'retainer'
const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect
const pct = Math.round(billing.retainer.discount * 100)

const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
const amount = (n: number) => new Intl.NumberFormat('id-ID').format(n)

export function PricingCards() {
  const [mode, setMode] = useState<Mode>('project')
  const [switching, setSwitching] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const btns = useRef<(HTMLButtonElement | null)[]>([])
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null)
  const plans = pricing.filter((p) => p.priceFrom !== null)
  const custom = pricing.find((p) => p.priceFrom === null)
  const modes: Mode[] = billing.retainer.enabled ? ['project', 'retainer'] : ['project']

  useIso(() => {
    const place = () => { const b = btns.current[modes.indexOf(mode)]; if (b) setThumb({ x: b.offsetLeft, w: b.offsetWidth }) }
    place(); addEventListener('resize', place); return () => removeEventListener('resize', place)
  }, [mode])

  const choose = (m: Mode) => {
    if (m === mode) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setMode(m); return }
    setSwitching(true)
    setTimeout(() => { setMode(m); setSwitching(false) }, 200)
  }

  return (
    <div className={`px${switching ? ' is-switching' : ''}`} ref={wrap}>
      {modes.length > 1 && (
        <div className="px__toggle">
          <div className="seg" role="group" aria-label="Cara bayar">
            {thumb && <span className="seg__thumb" style={{ transform: `translateX(${thumb.x - 4}px)`, width: thumb.w }} aria-hidden="true" />}
            {modes.map((m, i) => (
              <button
                key={m} ref={(el) => { btns.current[i] = el }} type="button" aria-pressed={mode === m} onClick={() => choose(m)}
                style={!thumb && mode === m ? { background: 'var(--ig-ivory)', color: 'var(--ig-black)' } : undefined}
              >
                {billing[m].label}
                {m === 'retainer' && <span className="seg__save">Hemat {pct}%</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="px__grid">
        {plans.map((p) => {
          const base = p.priceFrom!
          const now = mode === 'retainer' ? retainerPrice(base) : base
          const months = billing.retainer.months
          return (
            <article key={p.id} className={`px__card${p.highlight ? ' is-featured' : ''}`} aria-labelledby={`px-${p.id}`}>
              {p.highlight && <span className="px__ribbon">Paling populer</span>}
              <div className="px__top">
                <h3 className="px__name" id={`px-${p.id}`}>{p.name}</h3>
                <span className="px__save" hidden={mode !== 'retainer'}>Hemat {pct}%</span>
              </div>
              <p className="px__for">{p.bestFor}</p>
              <div className="px__price">
                <span className="px__from">Mulai dari, per video</span>
                <span className="px__was" aria-hidden="true">{mode === 'retainer' && <s>{rupiah(base)}</s>}</span>
                <div className="px__now">
                  <span className="px__cur">Rp</span>
                  <span className="px__amt">{amount(now)}</span>
                </div>
                {mode === 'retainer' && <span className="sr-only">Harga normal {rupiah(base)}, hemat {pct} persen.</span>}
              </div>
              <a className={`btn ${p.highlight ? 'btn--primary' : 'btn--secondary'}`} href={`/kontak?paket=${p.id}&bayar=${mode}#brief`}>
                Pilih {p.name}{p.highlight && <Arrow />}
              </a>
              <p className="px__bill">
                {mode === 'retainer'
                  ? <>Ditagih <b>{rupiah(now)}</b> per bulan selama {months} bulan, satu video setiap bulan.</>
                  : billing.project.note}
              </p>
              <hr className="px__rule" />
              <ul className="px__feat">
                {p.features.slice(0, 6).map((f) => <li key={f}><Check />{f}</li>)}
              </ul>
              {p.relatedWorks[0] && <p className="px__ex"><a href={`/karya/${p.relatedWorks[0]}`}>Lihat contoh karya {p.name}</a></p>}
            </article>
          )
        })}
      </div>

      {custom && (
        <div className="px__custom">
          <div>
            <h3>{custom.name}</h3>
            <p>{custom.bestFor}. Harga disusun dari brief kamu.</p>
          </div>
          <a className="btn btn--secondary" href={`/kontak?paket=${custom.id}#brief`}>Diskusikan kebutuhan</a>
        </div>
      )}
      <p className="px__foot">{priceNote} <a href="/harga#cmp-h">Bandingkan semua isi paket</a></p>
    </div>
  )
}
