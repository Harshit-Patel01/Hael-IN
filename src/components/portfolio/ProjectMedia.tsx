import { useState } from 'react'

export default function ProjectMedia({ src, alt, width, height, caption, href }: {
  src: string
  alt: string
  width: number
  height: number
  caption: string
  href: string
}) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className="project-media">
      <a className="project-media__image" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${caption} Open project in a new tab.`}>
        {failed ? (
          <span className="media-fallback">This preview couldn’t load. Open the project instead.</span>
        ) : (
          <picture>
            <source srcSet={src.replace(/\.png$/, '.webp')} type="image/webp" />
            <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" onError={() => setFailed(true)} />
          </picture>
        )}
      </a>
      <figcaption>{caption}<span>Open project <span aria-hidden="true">↗</span></span></figcaption>
    </figure>
  )
}
