import { useState } from 'react'

interface ProjectMediaProps {
  src: string
  alt: string
  width: number
  height: number
  caption: string
  href?: string
}

const ProjectMedia = ({ src, alt, width, height, caption, href }: ProjectMediaProps) => {
  const [failed, setFailed] = useState(false)

  const picture = failed ? (
    <span className="media-fallback">Preview unavailable. Use the link below to open the project.</span>
  ) : (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="eager"
      decoding="sync"
      onError={() => setFailed(true)}
    />
  )

  return (
    <figure className="project-media">
      {href ? (
        <a
          className="project-media__frame plate"
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Open"
          aria-label={`${caption} — open project in a new tab`}
        >
          {picture}
        </a>
      ) : (
        <div className="project-media__frame plate">{picture}</div>
      )}
      <figcaption className="project-media__caption">
        <span>{caption}</span>
        {href && (
          <span className="project-media__action" aria-hidden="true">
            Open project ↗
          </span>
        )}
      </figcaption>
    </figure>
  )
}

export default ProjectMedia
