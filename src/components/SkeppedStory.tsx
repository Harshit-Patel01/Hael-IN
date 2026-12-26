import { useState } from 'react'
import ProjectMedia from './ProjectMedia'

const STEPS = [
  {
    n: '01',
    title: 'Open Skepped',
    copy: 'The visitor lands on the sneaker storefront. Featured drops and curated brands lead the page.',
  },
  {
    n: '02',
    title: 'Choose a collection',
    copy: 'Visitors jump directly into Shop Now or New Arrivals with fast catalog filtering and checkout clarity.',
  },
]

const SkeppedStory = () => {
  const [active, setActive] = useState(0)

  return (
    <div className="skepped-story project__grid">
      <div className="skepped-story__steps">
        <ol className="plain-steps">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="plain-steps__item"
              data-step={index}
              data-current={active === index}
            >
              <span className="idx-chip" data-current={active === index}>
                {step.n}
              </span>
              <div>
                <button
                  type="button"
                  className="plain-steps__btn"
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                >
                  {step.title}
                </button>
                <p className="plain-steps__copy">{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div id="skepped-screen" className="skepped-story__screen">
        <ProjectMedia
          src="/skepped.webp"
          alt="Skepped sneaker storefront landing screen"
          width={2559}
          height={1277}
          caption="05 — Skepped storefront"
          href="https://skepped.applepiee.com"
        />
      </div>
    </div>
  )
}

export default SkeppedStory
