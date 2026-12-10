import type { Work } from '../../content/works'
import { serviceBySlug } from '../../content/services'
import { Img } from './Img'

/** One work as a linked open tile: the poster (zooms inside its frame on hover), the title, the length. */
export function WorkTile({ work, span = 'span-4' }: { work: Work; span?: string }) {
  return (
    <a className={`tile tile--portrait ${span}`} href={`/karya/${work.slug}`}>
      <div className="tile__media">
        <Img photo={work.poster} sizes={span === "span-4" ? "(max-width: 639px) 480px, 960px" : "(max-width: 639px) 700px, 960px"} className="" />
      </div>
      <div className="tile__head">
        <h3>{work.title}</h3>
      </div>
      <p className="tile__facts">{serviceBySlug(work.service)?.name} · {work.ratios}</p>
    </a>
  )
}
