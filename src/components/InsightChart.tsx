import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import { insights, type Insight } from '../../content/insights'

/*
  "Angka di balik cerita": three small charts behind one segmented switch (the Hostinger-style toggle).
  One axis per chart. Ember marks Ignitale or the story-led video; Ash (dashed line, outlined bar) marks the
  comparison, so identity never rests on colour alone. Every chart has a hover/focus tooltip, direct end
  labels, a legend and a table view. Lines trace in and bars rise from the baseline when the panel scrolls
  into view or the tab changes; the stat numbers count up in Soft Gold.
  [DUMMY] data lives in content/insights.ts and is labelled "Data ilustrasi" on the chart until replaced.
*/

const useIso = typeof window === 'undefined' ? useEffect : useLayoutEffect
const fmt = (v: number, u: { prefix?: string; suffix?: string; decimals?: number }) =>
  `${u.prefix ?? ''}${v.toLocaleString('id-ID', { maximumFractionDigits: u.decimals ?? 0, minimumFractionDigits: 0 })}${u.suffix ?? ''}`

function useInView<T extends Element>(ref: React.RefObject<T | null>) {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.35 })
    io.observe(el); return () => io.disconnect()
  }, [ref])
  return seen
}

function CountUp({ to, decimals = 0, run, prefix = '', suffix = '' }: { to: number; decimals?: number; run: number; prefix?: string; suffix?: string }) {
  const [v, setV] = useState(to)
  useEffect(() => {
    if (!run) { setV(0); return }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(to); return }
    let raf = 0; const t0 = performance.now(); const d = 1300
    const tick = (now: number) => { const t = Math.min(1, (now - t0) / d); setV(to * (1 - Math.pow(1 - t, 3))); if (t < 1) raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf)
  }, [to, run])
  return <>{prefix}{v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}{suffix}</>
}

const M = { l: 48, r: 132, t: 16, b: 36 }

function Chart({ d, w }: { d: Insight; w: number }) {
  const h = w < 520 ? 280 : 340
  const r = w < 520 ? 16 : M.r
  const iw = Math.max(10, w - M.l - (d.kind === 'line' ? r : 16)); const ih = h - M.t - M.b
  const y = (v: number) => M.t + ih - (v / d.yMax) * ih
  const [hover, setHover] = useState<number | null>(null)
  const lineRefs = useRef<(SVGPathElement | null)[]>([])
  const [lens, setLens] = useState<number[]>([])
  useIso(() => { setLens(lineRefs.current.map((p) => (p ? Math.ceil(p.getTotalLength()) : 0))) }, [w, d.id])

  const n = d.x.length
  const xLine = (i: number) => M.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw)
  const groupW = iw / n
  const barW = Math.min(44, groupW * 0.3)
  const xGroup = (i: number) => M.l + groupW * i + groupW / 2
  const xAt = d.kind === 'line' ? xLine : xGroup

  // end labels, nudged apart when two lines end close together
  const ends = d.series.map((s) => ({ id: s.id, label: s.label, y: y(s.values[n - 1]!) }))
  if (ends.length === 2 && Math.abs(ends[0]!.y - ends[1]!.y) < 18) { const m = (ends[0]!.y + ends[1]!.y) / 2; const up = ends[0]!.y < ends[1]!.y ? 0 : 1; ends[up]!.y = m - 10; ends[1 - up]!.y = m + 10 }

  const barPath = (x: number, v: number) => {
    const top = y(v); const bot = y(0); const rr = Math.min(4, (bot - top) / 2, barW / 2)
    return `M${x} ${bot}V${top + rr}Q${x} ${top} ${x + rr} ${top}H${x + barW - rr}Q${x + barW} ${top} ${x + barW} ${top + rr}V${bot}Z`
  }
  const tipX = hover === null ? 0 : xAt(hover)
  const tipY = hover === null ? 0 : Math.min(...d.series.map((s) => y(s.values[hover]!)))

  return (
    <div className="ix__plot" style={{ position: 'relative' }} onMouseLeave={() => setHover(null)}>
      <svg className="ix__svg" viewBox={`0 0 ${w} ${h}`} width={w} height={h} role="img" aria-label={`${d.title}. Rincian ada di tabel di bawah grafik.`}>
        <g className="ix__grid" aria-hidden="true">
          {d.yTicks.map((t) => <line key={t} x1={M.l} x2={M.l + iw} y1={y(t)} y2={y(t)} strokeOpacity={t === 0 ? 1 : 0.55} />)}
        </g>
        <g className="ix__axis" aria-hidden="true">
          {d.yTicks.map((t) => <text key={t} x={M.l - 10} y={y(t) + 4} textAnchor="end">{fmt(t, { ...d.unit, prefix: '', suffix: d.unit.suffix === '%' ? '%' : '' })}</text>)}
          {d.x.map((lab, i) => (
            <text key={lab} x={xAt(i)} y={h - 10} textAnchor={d.kind === 'line' && i === 0 ? 'start' : d.kind === 'line' && i === n - 1 ? 'end' : 'middle'}>
              {w < 520 && d.kind === 'bars' ? lab.split(' ')[0] : w < 520 && d.kind === 'line' ? `'${lab.slice(2)}` : lab}
            </text>
          ))}
        </g>

        {d.kind === 'line' && (
          <g>
            {d.series.filter((s) => s.tone === 'accent').map((s) => (
              <path key={`a${s.id}`} className="ix__area" d={`M${xLine(0)} ${y(0)}${s.values.map((v, i) => `L${xLine(i)} ${y(v)}`).join('')}L${xLine(n - 1)} ${y(0)}Z`} />
            ))}
            {d.series.map((s, si) => (
              <path
                key={s.id} ref={(el) => { lineRefs.current[si] = el }}
                className={`ix__line ix__line--${s.tone}`} style={{ ['--len' as string]: lens[si] ?? 2000 }}
                d={s.values.map((v, i) => `${i ? 'L' : 'M'}${xLine(i)} ${y(v)}`).join('')}
              />
            ))}
            {hover !== null && <line className="ix__cross" x1={tipX} x2={tipX} y1={M.t} y2={M.t + ih} />}
            {d.series.map((s) => s.values.map((v, i) => (
              <circle key={`${s.id}${i}`} className={`ix__dot ix__dot--${s.tone}`} cx={xLine(i)} cy={y(v)} r={hover === i ? 6 : i === n - 1 ? 5 : 0} />
            )))}
            {w >= 520 && ends.map((e) => <text key={e.id} className="ix__endlabel" x={xLine(n - 1) + 12} y={e.y + 4}>{e.label}</text>)}
          </g>
        )}

        {d.kind === 'bars' && d.x.map((lab, i) => (
          <g key={lab} className="ix__barg" style={{ ['--i' as string]: i }}>
            {d.series.map((s, si) => {
              const x = xGroup(i) - barW - 1 + si * (barW + 2)
              const v = s.values[i]!
              return (
                <g key={s.id}>
                  <path className={`ix__bar--${s.tone}`} d={barPath(x, v)} opacity={hover === null || hover === i ? 1 : 0.45} />
                  {s.tone === 'accent' && <text className="ix__val" x={x + barW / 2} y={y(v) - 8} textAnchor="middle">{fmt(v, d.unit)}</text>}
                </g>
              )
            })}
          </g>
        ))}

        {/* hit columns: wider than the marks, focusable for keyboard */}
        {d.x.map((lab, i) => {
          const cw = d.kind === 'line' ? iw / Math.max(1, n - 1) : groupW
          const cx = d.kind === 'line' ? xLine(i) - cw / 2 : M.l + groupW * i
          return (
            <rect
              key={`h${lab}`} className="ix__hit" x={Math.max(M.l - 8, cx)} y={M.t} width={cw} height={ih} tabIndex={0}
              aria-label={`${lab}: ${d.series.map((s) => `${s.label} ${fmt(s.values[i]!, d.unit)}`).join(', ')}`}
              onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)}
            />
          )
        })}
      </svg>
      <div className={`ix__tip${hover !== null ? ' is-on' : ''}`} style={{ left: `${Math.min(Math.max(tipX, 90), w - 90)}px`, top: `${tipY}px` }} aria-hidden="true">
        {hover !== null && (
          <>
            <p>{d.x[hover]}</p>
            <dl>
              {[...d.series].sort((a, b) => b.values[hover]! - a.values[hover]!).map((s) => (
                <div key={s.id}><dt><span className={`ix__key${d.kind === 'bars' ? ' ix__key--bar' : ''}${s.tone === 'base' ? ' ix__key--base' : ''}`} />{s.label}</dt><dd>{fmt(s.values[hover]!, d.unit)}</dd></div>
              ))}
            </dl>
          </>
        )}
      </div>
    </div>
  )
}

export function InsightChart() {
  const [tab, setTab] = useState(0)
  const [w, setW] = useState(760)
  const sec = useRef<HTMLElement>(null)
  const plot = useRef<HTMLDivElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null)
  const seen = useInView(sec)
  const [anim, setAnim] = useState(1) // the server and no-script render the finished chart
  const [run, setRun] = useState(0)
  const d = insights[tab]!

  useEffect(() => { setAnim(0) }, [])
  useEffect(() => {
    if (!seen) return
    setAnim(0)
    const id = requestAnimationFrame(() => requestAnimationFrame(() => { setAnim(1); setRun((r) => r + 1) }))
    return () => cancelAnimationFrame(id)
  }, [seen, tab])

  useEffect(() => {
    const el = plot.current; if (!el) return
    const ro = new ResizeObserver(([e]) => { if (e) setW(Math.round(e.contentRect.width)) })
    ro.observe(el); return () => ro.disconnect()
  }, [])
  useIso(() => {
    const b = tabs.current[tab]; if (b) setThumb({ x: b.offsetLeft, w: b.offsetWidth })
  }, [tab, w])

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key; let n = tab
    if (k === 'ArrowRight') n = (tab + 1) % insights.length
    else if (k === 'ArrowLeft') n = (tab - 1 + insights.length) % insights.length
    else if (k === 'Home') n = 0
    else if (k === 'End') n = insights.length - 1
    else return
    e.preventDefault(); setTab(n); tabs.current[n]?.focus()
  }

  return (
    <section className="section ix" id="angka" ref={sec} aria-labelledby="angka-h" data-anim={anim}>
      <div className="wrap">
        <div className="ix__head">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2 id="angka-h">Angka di balik <em>cerita yang menyala.</em></h2>
            <p>Kenapa brand memindahkan anggarannya ke video, dan kenapa cerita yang membuatnya berhasil.</p>
          </div>
          <div className="seg" role="group" aria-label="Pilih grafik" onKeyDown={onKey}>
            {thumb && <span className="seg__thumb" style={{ transform: `translateX(${thumb.x - 4}px)`, width: thumb.w }} aria-hidden="true" />}
            {insights.map((it, i) => (
              <button
                key={it.id} ref={(el) => { tabs.current[i] = el }} type="button"
                aria-pressed={i === tab} aria-controls="ix-panel" onClick={() => setTab(i)}
                style={!thumb && i === tab ? { background: 'var(--ig-ivory)', color: 'var(--ig-black)' } : undefined}
              >{it.tab}</button>
            ))}
          </div>
        </div>

        <div className="ix__panel" id="ix-panel">
          <div className="ix__chart">
            <div className="ix__charthead">
              <p className="ix__title" aria-live="polite">{d.title}</p>
              {d.illustrative && <span className="ix__flag" title="Contoh data, belum diganti dengan data asli">Data ilustrasi</span>}
            </div>
            <ul className="ix__legend">
              {d.series.map((s) => (
                <li key={s.id}><span className={`ix__key${d.kind === 'bars' ? ' ix__key--bar' : ''}${s.tone === 'base' ? ' ix__key--base' : ''}`} aria-hidden="true" />{s.label}</li>
              ))}
            </ul>
            <div ref={plot}><Chart key={d.id} d={d} w={w} /></div>
            <details className="ix__table">
              <summary>Lihat data dalam tabel</summary>
              <table>
                <thead><tr><th scope="col">{d.kind === 'line' ? 'Tahun' : 'Metrik'}</th>{d.series.map((s) => <th key={s.id} scope="col">{s.label}</th>)}</tr></thead>
                <tbody>{d.x.map((lab, i) => <tr key={lab}><th scope="row">{lab}</th>{d.series.map((s) => <td key={s.id}>{fmt(s.values[i]!, d.unit)}</td>)}</tr>)}</tbody>
              </table>
            </details>
          </div>
          <div className="ix__side">
            {d.kpis.map((k) => (
              <div className="ix__kpi" key={k.label}>
                <b><CountUp to={k.value} decimals={k.decimals ?? 0} prefix={k.prefix} suffix={k.suffix} run={anim ? run : 0} /></b>
                <span>{k.label}</span>
              </div>
            ))}
            <p className="ix__note">{d.note}</p>
            <p className="ix__src">Sumber: {d.source}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
