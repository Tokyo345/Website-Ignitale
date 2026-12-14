import { useEffect, useRef } from 'react'
import type { Shelf } from './objects'

/*
  PROSES: four steps, each a card with its own lit 3D object (after threeui.com/saltmere's feature section).
  The words are plain DOM; the objects load after the page, only in the browser, and turn under the pointer.
*/
export interface Step { title: string; text: string; meta: string }

export function ProcessObjects({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const mq = matchMedia('(prefers-reduced-motion: reduce)')
    let shelf: Shelf | null = null, gone = false
    const start = () => {
      import('./objects').then(({ createShelf }) => {
        if (gone) return
        try {
          shelf = createShelf([...el.querySelectorAll<HTMLElement>('.po__card')], () => mq.matches)
          el.dataset['ready'] = ''
        } catch { /* no WebGL: the cards keep their numbered stages */ }
      }).catch(() => {})
    }
    // start when the section comes near, so the hero has the GPU to itself on load
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); start() } }, { rootMargin: '400px' })
    io.observe(el)
    return () => { gone = true; io.disconnect(); shelf?.dispose() }
  }, [])

  return (
    <ol ref={root} className="po grid fill" aria-label="Empat langkah produksi">
      {steps.map((s, i) => (
        <li key={s.title} className="po__card span-3" tabIndex={0}>
          <div className="po__stage" data-stage="">
            <span className="po__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <div className="po__body">
            <p className="po__meta"><span>Langkah {i + 1}</span><span>{s.meta}</span></p>
            <h3 className="po__title">{s.title}</h3>
            <p className="po__text">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
