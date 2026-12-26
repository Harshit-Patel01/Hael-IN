import Section from './Section'
import ProjectMedia from './ProjectMedia'
import SkeppedStory from './SkeppedStory'
import '../styles/Work.css'

const ProjectLink = ({ href, children }: { href: string; children: string }) => (
  <a
    className="project__link u-ltr"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    data-cursor="Open"
  >
    <span>{children}</span>
    <span className="project__link-arrow" aria-hidden="true">↗</span>
  </a>
)

const TagList = ({ items }: { items: string[] }) => (
  <ul className="tags">
    {items.map((t) => (
      <li key={t} className="tag">{t}</li>
    ))}
  </ul>
)

const Work = () => {
  return (
    <Section
      id="work"
      index="04"
      label="Selected work"
      variant="circ"
      title={<>Things I&rsquo;ve <em>built</em></>}
      lede="Seven pieces of shipped work — a self-hosted Linux PaaS, client real estate platform, air quality engine, AI grading, commerce, roommate matching, and security research."
    >
      <div className="work-stories">
        {/* 01 — WebEl */}
        <article id="webel" className="project" data-reveal>
          <div className="project__grid">
            <aside className="project__margin">
              <div className="project__num">
                <span className="idx-chip">01</span>
                <span className="project__year">2026</span>
              </div>
              <p className="project__kicker">Self-Hosted Edge PaaS</p>
              <TagList items={['Go', 'Next.js', 'LXD', 'Nginx', 'Linux']} />
              <ProjectLink href="https://github.com/Harshit-Patel01/WebEl">
                View repository
              </ProjectLink>
            </aside>

            <div className="project__offset">
              <h3 className="project__title">WebEl</h3>
              <p className="project__statement">
                Turns a Raspberry Pi or Linux host into a self-hosted PaaS.
              </p>
              <p className="project__copy">
                Deploying GitHub apps into isolated LXD containers behind Nginx, mDNS, and
                Cloudflare Tunnels. A Linux host, a WiFi network, and a live deployment dashboard
                at <code>webel.local</code>.
              </p>
            </div>
          </div>

          <ProjectMedia
            src="/webel.webp"
            alt="WebEl OpenDeploy dashboard showing infrastructure services, deployed GitHub projects, and live request logs."
            width={1200}
            height={618}
            caption="01 — WebEl / OpenDeploy dashboard"
            href="https://github.com/Harshit-Patel01/WebEl"
          />
        </article>

        {/* 02 — Global Noida */}
        <article id="global-noida" className="project project--sunk" data-reveal>
          <div className="project__grid project__split-head">
            <div>
              <div className="project__num">
                <span className="idx-chip">02</span>
                <span className="project__year">2026</span>
              </div>
              <h3 className="project__title">Global Noida</h3>
              <p className="project__kicker">Client Production Platform</p>
              <ProjectLink href="https://globalnoida.com">Visit Global Noida</ProjectLink>
            </div>

            <div>
              <p className="project__statement">
                Production real estate brokerage platform built for Global Noida.
              </p>
              <p className="project__copy">
                Serving commercial and residential listings and structured deal inquiries across
                Noida and the NCR region.
              </p>
              <TagList items={['TypeScript', 'Next.js', 'React', 'Client Work']} />
            </div>
          </div>

          <ProjectMedia
            src="/globalnoida.webp"
            alt="Global Noida brokerage website showcasing commercial and residential property listings."
            width={1200}
            height={588}
            caption="02 — Global Noida client platform"
            href="https://globalnoida.com"
          />

          <div className="project__grid delivery">
            <p className="project__margin label">What the platform supports</p>
            <div className="project__offset">
              <ul className="delivery__line">
                <li className="delivery__item">
                  <h4>Property listings</h4>
                  <p>Commercial and residential inventory curated across Noida and NCR.</p>
                </li>
                <li className="delivery__item">
                  <h4>Deal inquiries</h4>
                  <p>Direct lead capture and consultation routing for the Global Noida brokerage.</p>
                </li>
              </ul>
            </div>
          </div>
        </article>

        {/* 03 — Vaayu */}
        <article id="vaayu" className="project" data-reveal>
          <div className="project__grid">
            <div className="project__narrow">
              <div className="project__num">
                <span className="idx-chip">03</span>
                <span className="project__year">2026</span>
              </div>
              <h3 className="project__title">Vaayu</h3>
              <p className="project__kicker">Urban Air Quality &amp; Exposure</p>
              <p className="project__statement">
                Urban air quality &amp; winter smog assistant.
              </p>
              <p className="project__copy">
                Pairs deterministic particulate exposure modeling with grounded Gemini daily routines
                and live Open-Meteo telemetry.
              </p>
              <TagList items={['Next.js', 'TypeScript', 'Gemini AI', 'Vitest']} />
              <ProjectLink href="https://vaayu-flax.vercel.app">Open Vaayu</ProjectLink>
            </div>

            <div className="project__wide">
              <ProjectMedia
                src="/vaayu.webp"
                alt="Vaayu urban air quality and winter smog assistant showing live particulate metrics and daily guidance."
                width={1200}
                height={571}
                caption="03 — Vaayu live telemetry & routine view"
                href="https://vaayu-flax.vercel.app"
              />
            </div>
          </div>
        </article>

        {/* 04 — AI Evaluator (compact media Left, copy Right) */}
        <article id="ai-evaluator" className="project project--sunk" data-reveal>
          <div className="project__grid">
            <div className="project__media-sm">
              <ProjectMedia
                src="/evaluator.webp"
                alt="AI Evaluator answer sheet grading interface."
                width={949}
                height={949}
                caption="04 — AI Evaluator"
                href="https://github.com/Harshit-Patel01/AI-Evaluator"
              />
            </div>

            <div className="project__copy-right">
              <div className="project__num">
                <span className="idx-chip">04</span>
                <span className="project__year">2025</span>
              </div>
              <h3 className="project__title">AI Evaluator</h3>
              <p className="project__kicker">AI Grading, Real Results</p>
              <p className="project__statement">
                Intelligent answer sheet evaluation.
              </p>
              <p className="project__copy">
                Automated student exam grading pipeline built with AI/ML scoring and structured
                feedback generation.
              </p>
              <TagList items={['TypeScript', 'NodeJS', 'React', 'Docker', 'PostgreSQL']} />
              <ProjectLink href="https://github.com/Harshit-Patel01/AI-Evaluator">
                View repository
              </ProjectLink>
            </div>
          </div>
        </article>

        {/* 05 — Skepped (larger sticky media Right) */}
        <article id="skepped" className="project">
          <div className="project__skepped-head" data-reveal>
            <div className="project__num">
              <span className="idx-chip">05</span>
              <span className="project__year">2025</span>
            </div>
            <h3 className="project__title">Skepped</h3>
            <p className="project__kicker">Buy Sneakers, Not Hassles</p>
            <p className="project__statement">
              Sneaker storefront built for speed and checkout clarity.
            </p>
            <p className="project__copy">
              Carries leading footwear brands with snappy browsing and streamlined collection entry
              points.
            </p>
            <TagList items={['TypeScript', 'React', 'NodeJS', 'Supabase']} />
            <ProjectLink href="https://skepped.applepiee.com">Visit Skepped</ProjectLink>
          </div>

          <SkeppedStory />
        </article>

        {/* 06 — Room Finder (media Left, copy Right) */}
        <article id="room-finder" className="project project--sunk" data-reveal>
          <div className="project__grid">
            <div className="project__wide--left">
              <ProjectMedia
                src="/roommate.webp"
                alt="Room Finder application showing roommate matching filters and listings."
                width={1200}
                height={809}
                caption="06 — Room Finder matching interface"
              />
            </div>

            <div className="project__narrow--right">
              <div className="project__num">
                <span className="idx-chip">06</span>
                <span className="project__year">2025</span>
              </div>
              <h3 className="project__title">Room Finder</h3>
              <p className="project__kicker">Simplify Your Search</p>
              <p className="project__statement">
                Compatibility-first roommate matching.
              </p>
              <p className="project__copy">
                Narrows compatible housemates down by location, budget, and daily living habits.
              </p>
              <TagList items={['TypeScript', 'React', 'NodeJS', 'Supabase']} />
            </div>
          </div>
        </article>

        {/* 07 — Secure Exam Exploit (copy Left, media Right) */}
        <article id="secure-exam" className="project" data-reveal>
          <div className="project__grid">
            <div className="project__copy-left">
              <div className="project__num">
                <span className="idx-chip">07</span>
                <span className="project__year">2024</span>
              </div>
              <h3 className="project__title">Secure Exam Exploit</h3>
              <p className="project__kicker">Finding Flaws, Building Strength</p>
              <p className="project__statement">
                Security research on locked exam environments.
              </p>
              <p className="project__copy">
                Identified and documented a vulnerability in secure exam tooling that enabled
                escaping the locked Electron runtime and sharing answers in real time.
              </p>
              <TagList items={['C++', 'Python', 'Electron', 'DLL Injection']} />
              <ProjectLink href="https://github.com/Harshit-Patel01/CodeTantra-Vulnerability">
                Read the public repository
              </ProjectLink>
            </div>

            <div className="project__media-right">
              <ProjectMedia
                src="/exploit.webp"
                alt="Secure Exam Exploit repository and vulnerability demonstration capture."
                width={703}
                height={701}
                caption="07 — Secure Exam Exploit research"
                href="https://github.com/Harshit-Patel01/CodeTantra-Vulnerability"
              />
            </div>
          </div>
        </article>
      </div>
    </Section>
  )
}

export default Work
