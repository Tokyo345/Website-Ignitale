import { src, srcSet, type Photo } from '../../content/photos'

type Props = {
  photo: Photo
  sizes: string
  className?: string
  eager?: boolean
  style?: React.CSSProperties
}

/** One photograph as the kit expects it: srcset, real size, data-source and data-subject (photos.md). */
export function Img({ photo, sizes, className = 'frame__img', eager = false, style }: Props) {
  return (
    <img
      className={className}
      src={src(photo)}
      srcSet={srcSet(photo)}
      sizes={sizes}
      width={photo.big ? 1280 : 960}
      height={Math.round(((photo.big ? 1280 : 960) * photo.h) / photo.w)}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      data-source="stand-in"
      data-subject={photo.alt}
      style={style}
    />
  )
}
