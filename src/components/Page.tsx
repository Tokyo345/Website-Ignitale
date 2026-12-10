import type { ReactNode } from 'react'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'

type Current = Parameters<typeof SiteHeader>[0]['current']

/** The shell every inner page shares: the fixed nav, main#top, the close and the footer. */
export function Page({ current, children, close = true }: { current?: Current; children: ReactNode; close?: boolean }) {
  return (
    <>
      <SiteHeader current={current} />
      <main id="top">{children}</main>
      <SiteFooter close={close} />
    </>
  )
}

/** An inner page's first section: the h1 and one line, then what the page holds. Grows with its content. */
export function PageHead({ id, title, lead, children }: { id: string; title: ReactNode; lead?: ReactNode; children?: ReactNode }) {
  return (
    <section className="section flow page-head" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="section-head">
          <h1 id={`${id}-h`}>{title}</h1>
          {lead && <p className="t-lead">{lead}</p>}
        </div>
        {children}
      </div>
    </section>
  )
}
