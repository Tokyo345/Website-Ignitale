import { useEffect, useRef, useState } from 'react'
import { formats, heroCopy, heroLinks } from '../../../content/hero'
import { services } from '../../../content/services'
import { loopOrder, loops, stillOrder, stills } from './stamps'

/*
  HERO, after the Loop Dept reference: a large wordmark over three rails of facts, a stage holding one abstract
  frame, and the statement with its two actions at the foot. Moving the pointer leaves a trail of flat abstract
  frames (stamps.ts) that pop in, hold and fall away; stills alternate with moving loops. "Putar jejak" plays a
  trail for keyboard and touch; a tap on the stage leaves one frame. Reduced motion: no trail on movement, and the
  button shows one still frame.
*/
const TILTS = [-8, 5, 10, -4, 7, -6]
const MAX = 7

export function TrailHero() {
  const inner = useRef<HTMLDivElement>(null)
  const layer = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)
  const [touch, setTouch] = useState(false)
  const play = useRef<() => void>(() => {})

  useEffect(() => {
    const hero = inner.current, trail = layer.current
    if (!hero || !trail) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    setTouch(!matchMedia('(hover: hover) and (pointer: fine)').matches)
    let seq = 0, last: [number, number] | null = null, at = -Infinity, rest = 0
    let auto: number[] = []
    const timers = new Set<number>()
    const later = (fn: () => void, ms: number) => { const t = window.setTimeout(() => { timers.delete(t); fn() }, ms); timers.add(t); return t }

    const stamp = (x: number, y: number) => {
      const n = seq++, isLoop = n % 2 === 1
      const key = isLoop ? loopOrder[Math.floor(n / 2) % loopOrder.length]! : stillOrder[Math.floor(n / 2) % stillOrder.length]!
      const el = document.createElement('div')
      el.className = 'th__stamp' + (isLoop ? ' is-loop' : '')
      el.setAttribute('aria-hidden', 'true')
      el.innerHTML = isLoop ? loops[key]! : stills[key]!
      while (trail.childElementCount >= MAX) trail.firstElementChild?.remove()
      trail.append(el)
      const base = `translate(${Math.round(x - el.offsetWidth / 2)}px, ${Math.round(y - el.offsetHeight / 2)}px) rotate(${TILTS[n % TILTS.length]}deg)`
      el.style.transform = base
      setActive(true)
      clearTimeout(rest)
      const life = reduced.matches ? 850 : 1330
      if (!reduced.matches) {
        el.animate([
          { transform: base + ' scale(.79)', opacity: 0.2 },
          { transform: base + ' scale(1)', opacity: 1, offset: 0.16 },
          { transform: base + ' scale(1)', opacity: 1, offset: 0.73 },
          { transform: base + ' translateY(12px) scale(.95)', opacity: 0 },
        ], { duration: life, easing: 'linear', fill: 'forwards' })
      }
      later(() => el.remove(), life)
      rest = later(() => setActive(false), life + 120)
    }
    const stopAuto = () => { auto.forEach((t) => { clearTimeout(t); timers.delete(t) }); auto = [] }

    const point = (e: PointerEvent, force = false) => {
      if ((e.target as Element | null)?.closest?.('a, button, nav')) return
      if (!force && reduced.matches) return
      const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, t = performance.now()
      if (!force && (t - at < 62 || (last && Math.hypot(x - last[0], y - last[1]) < Math.max(56, Math.min(96, r.width * 0.072))))) return
      stopAuto(); last = [x, y]; at = t; stamp(x, y)
    }
    const onMove = (e: PointerEvent) => { if (e.pointerType !== 'touch') point(e) }
    const onDown = (e: PointerEvent) => { if (e.pointerType === 'touch') point(e, true) }
    const onLeave = () => { last = null }

    play.current = () => {
      stopAuto()
      const r = hero.getBoundingClientRect()
      const poses = reduced.matches ? [[0.56, 0.5]] : [[0.3, 0.52], [0.42, 0.45], [0.55, 0.42], [0.66, 0.47], [0.73, 0.55], [0.63, 0.6], [0.51, 0.57], [0.42, 0.51]]
      poses.forEach(([px, py], i) => auto.push(later(() => stamp(px! * r.width, py! * r.height), i * 165)))
    }
    const onVis = () => { if (document.hidden) { stopAuto(); trail.replaceChildren(); setActive(false) } }

    hero.addEventListener('pointermove', onMove)
    hero.addEventListener('pointerdown', onDown)
    hero.addEventListener('pointerleave', onLeave)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      timers.forEach((t) => clearTimeout(t)); timers.clear()
      hero.removeEventListener('pointermove', onMove)
      hero.removeEventListener('pointerdown', onDown)
      hero.removeEventListener('pointerleave', onLeave)
      document.removeEventListener('visibilitychange', onVis)
      trail.replaceChildren()
    }
  }, [])

  return (
    <section className="th section--hero" id="hero" aria-labelledby="hero-h">
      <div ref={inner} className={`wrap th__inner${active ? ' is-trailing' : ''}`}>
        <div className="th__top">
          <h1 id="hero-h" className="th__word">Ignitale<span className="sr-only">, studio video iklan AI</span></h1>
          <div className="th__rails">
            <ul aria-label="Layanan">{services.map((s) => <li key={s.slug}>{s.name}</li>)}</ul>
            <ul aria-label="Format">{formats.map((f) => <li key={f}>{f}</li>)}</ul>
            <ul className="th__links" aria-label="Jelajahi">
              {heroLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label} <span aria-hidden="true">↗</span></a></li>)}
            </ul>
          </div>
        </div>

        <div className="th__stage" aria-hidden="true">
          <div className="th__intro">
            <div className="th__art" dangerouslySetInnerHTML={{ __html: stills['spark']! }} />
            <span>01 / Percikan pertama</span>
          </div>
        </div>
        <div ref={layer} className="th__trail" aria-hidden="true" />

        <div className="th__experiment">
          <button type="button" onClick={() => play.current()}><i aria-hidden="true" />{heroCopy.play}</button>
          <span className="th__hint">{touch ? heroCopy.hintTouch : heroCopy.hintPointer}</span>
        </div>

        <div className="th__foot">
          <h2>{heroCopy.title} <span className="th__accent">{heroCopy.accent}</span></h2>
          <div>
            <p>{heroCopy.lead}</p>
            <div className="th__actions">
              <a className="btn btn--primary" href={heroCopy.primary.href}>{heroCopy.primary.label}</a>
              <a className="pill-link" href={heroCopy.secondary.href}>
                {heroCopy.secondary.label}
                <span className="pill-link__disc" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M5 11 11 5M6 5h5v5" /></svg></span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
