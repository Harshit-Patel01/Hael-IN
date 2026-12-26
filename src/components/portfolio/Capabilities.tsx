const Tools = ({ items }: { items: string[] }) => (
  <ul className="tool-list" aria-label="Technologies">
    {items.map((item) => <li key={item}>{item}</li>)}
  </ul>
)

export default function Capabilities() {
  return (
    <div id="skills">
      <section className="capability capability--cloud page-width" aria-labelledby="cloud-title">
        <div className="grid-12">
          <h2 id="cloud-title">Cloud &amp; DevOps</h2>
          <div className="capability__copy">
            <p className="large-copy">Automated infrastructure, container orchestration, and CI/CD pipelines.</p>
            <Tools items={['AWS', 'Docker', 'Kubernetes', 'Linux', 'Terraform', 'CI/CD', 'Helm', 'GitOps']} />
            <p className="support-copy">From kernel configurations up to the browser. A stack for scalable cloud infrastructure and resilient digital products.</p>
          </div>
        </div>
      </section>

      <section className="capability capability--backend" aria-labelledby="backend-title">
        <div className="page-width">
          <h2 id="backend-title">Backend &amp; Systems</h2>
          <p className="capability__statement">Robust server-side architecture, distributed logic, and data layers.</p>
          <div className="reading-column">
            <p>Systems from scratch, ideas into interfaces. Driven by curiosity &amp; code.</p>
            <Tools items={['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'Supabase', 'Express']} />
          </div>
        </div>
      </section>

      <section className="capability capability--systems page-width" aria-labelledby="systems-title">
        <div className="grid-12">
          <aside className="margin-fact">
            <a className="text-link" href="#webel">WebEl <span aria-hidden="true">↗</span></a>
            <p>Raspberry Pi / Linux</p>
          </aside>
          <div className="offset-column">
            <h2 id="systems-title">Sys Ops &amp; Architecture</h2>
            <p className="large-copy">Resilient system design, cloud security, and event-driven patterns.</p>
            <p>WebEl brings that work onto a Linux host, with LXD containers, Nginx, mDNS, and Cloudflare Tunnels.</p>
            <Tools items={['System Design', 'Microservices', 'Event-Driven', 'Cloud Security', 'IoT']} />
          </div>
        </div>
      </section>

      <section className="capability capability--frontend page-width" aria-labelledby="frontend-title">
        <div className="grid-12">
          <h2 id="frontend-title">Frontend</h2>
          <div className="capability__copy">
            <p className="large-copy">Responsive, performant, accessible interfaces.</p>
            <p>Global Noida is the client production platform: a real estate brokerage website serving commercial and residential listings and deal inquiries across Noida and NCR.</p>
            <Tools items={['React', 'TypeScript', 'Next.js', 'Tailwind', 'GSAP']} />
            <a className="text-link" href="#global-noida">See Global Noida <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </div>
  )
}
