import { useEffect } from 'react'

/*
  The change from one section to the next (after the paper-cinder-transition skill's burn line, in CSS and DOM):
  - entering: an ember thread burns across the section's top edge and cools to a hairline, its h2 rises word by
    word out of a mask, and its cards follow one after another (ignitale.css, section 7)
  - leaving: as the next section scrolls over it, the one going recedes (scales to .96, dims), scroll-linked
    with CSS scroll-driven animations where the browser has them
  Content is visible without script: the hidden starting states apply only under html.sm, which this adds.
  Reduced motion: the thread is drawn and the words and cards are simply there.
*/
const ITEMS = '.grid > *, .po__card, .px__card, .ix__panel, .ix__stat, .section-head p, .moment-quote'

function splitWords(h: HTMLElement) {
  if (h.dataset['smSplit'] !== undefined) return
  h.dataset['smSplit'] = ''
  let i = 0
  const walk = (node: Node) => {
    for (const child of [...node.childNodes]) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/)
        const frag = document.createDocumentFragment()
        for (const p of parts) {
          if (!p) continue
          if (/^\s+$/.test(p)) { frag.append(p); continue }
          const outer = document.createElement('span'); outer.className = 'sm-w'
          const inner = document.createElement('span'); inner.textContent = p; inner.style.setProperty('--w', String(i++))
          outer.append(inner); frag.append(outer)
        }
        child.replaceWith(frag)
      } else if (child.nodeType === Node.ELEMENT_NODE) walk(child)
    }
  }
  walk(h)
}

export function SectionMotion() {
  useEffect(() => {
    const html = document.documentElement
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    const sections = [...document.querySelectorAll<HTMLElement>('main > section:not(.section--hero)')]
    if (!sections.length) return

    for (const s of sections) {
      if (!s.querySelector(':scope > .sm-thread')) {
        const t = document.createElement('div'); t.className = 'sm-thread'; t.setAttribute('aria-hidden', 'true')
        t.innerHTML = '<i></i>'
        s.prepend(t)
      }
      // the moment section (#cerita) moves its own words; leave its heading alone
      const h = s.querySelector<HTMLElement>('h2')
      if (h && !s.hasAttribute('data-moment') && !reduced) splitWords(h)
      let n = 0
      s.querySelectorAll<HTMLElement>(ITEMS).forEach((el) => {
        if (el.closest('[data-moment]') && el.closest('[data-moment]') !== s) return
        if (el.parentElement?.closest('.sm-item')) return
        el.classList.add('sm-item'); el.style.setProperty('--sm-i', String(Math.min(n++, 8)))
      })
    }
    // a section already on screen when the page opens (a reload halfway down) shows at once
    const vh = innerHeight
    for (const s of sections) { const r = s.getBoundingClientRect(); if (r.top < vh * 0.9 && r.bottom > 0) s.classList.add('is-in', 'is-instant') }
    html.classList.add('sm')

    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -18% 0px', threshold: 0 })
    sections.forEach((s) => { if (!s.classList.contains('is-in')) io.observe(s) })
    return () => { io.disconnect(); html.classList.remove('sm') }
  }, [])
  return null
}
