import ProjectMedia from './ProjectMedia'
import SkeppedStory from './SkeppedStory'

const ProjectLink = ({ href, children }: { href: string; children: string }) => (
  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">{children} <span aria-hidden="true">↗</span></a>
)

export default function Projects() {
  return (
    <section id="work" className="projects" aria-labelledby="work-title">
      <header className="projects__intro page-width grid-12">
        <h2 id="work-title">Things I’ve built.</h2>
        <p>Six pieces of shipped work. Self-hosted Linux infrastructure, a client real estate platform, air quality, AI grading, commerce, and security research.</p>
      </header>

      <article id="webel" className="project project--webel page-width" aria-labelledby="webel-title">
        <div className="grid-12">
          <aside className="margin-fact">
            <p>2026</p>
            <p>Self-Hosted Edge PaaS</p>
            <ul className="fact-stack" aria-label="WebEl technologies"><li>Go</li><li>Next.js</li><li>LXD</li><li>Nginx</li><li>Linux</li></ul>
            <ProjectLink href="https://github.com/Harshit-Patel01/WebEl">View repository</ProjectLink>
          </aside>
          <div className="offset-column">
            <h3 id="webel-title">WebEl</h3>
            <p className="project__statement">Turns a Raspberry Pi or Linux host into a self-hosted PaaS.</p>
            <p>Deploying GitHub apps into LXD containers behind Nginx, mDNS, and Cloudflare Tunnels. A Linux host, a WiFi network, and a deployment dashboard at <code>webel.local</code>.</p>
          </div>
        </div>
        <ProjectMedia src="/webel.png" alt="Full WebEl OpenDeploy dashboard, showing infrastructure services, deployed GitHub projects, and request logs." width={1919} height={988} caption="WebEl / OpenDeploy. The actual dashboard." href="https://github.com/Harshit-Patel01/WebEl" />
      </article>

      <article id="global-noida" className="project project--global" aria-labelledby="global-title">
        <div className="page-width">
          <div className="grid-12 project__split-head">
            <div>
              <h3 id="global-title">Global Noida</h3>
              <p className="support-copy">2026 · Client Production Platform</p>
              <ProjectLink href="https://globalnoida.com">Visit Global Noida</ProjectLink>
            </div>
            <div>
              <p className="project__statement">Production real estate brokerage platform built for Global Noida.</p>
              <p>Serving commercial and residential listings and deal inquiries across Noida and NCR.</p>
              <ul className="tool-list" aria-label="Global Noida technologies"><li>TypeScript</li><li>Next.js</li><li>React</li><li>Client Work</li></ul>
            </div>
          </div>
          <ProjectMedia src="/globalnoida.png" alt="Global Noida website showing its commercial and residential brokerage positioning and Browse Properties action." width={2551} height={1251} caption="Global Noida. The delivered client website." href="https://globalnoida.com" />
          <div className="grid-12 delivery">
            <p className="margin-fact">What the platform supports</p>
            <div className="offset-column">
              <ul className="delivery__line">
                <li><h4>Property listings</h4><p>Commercial and residential property across Noida and NCR.</p></li>
                <li><h4>Deal inquiries</h4><p>Property inquiries for the Global Noida brokerage.</p></li>
              </ul>
              <p className="content-gap">Case-study gap: confirm the listing-to-inquiry workflow, response times, previous tooling, and a named client reference.</p>
            </div>
          </div>
        </div>
      </article>

      <article id="vaayu" className="project project--vaayu page-width" aria-labelledby="vaayu-title">
        <div className="grid-12">
          <div className="project__narrow">
            <h3 id="vaayu-title">Vaayu</h3>
            <p className="project__statement">Urban air quality &amp; winter smog.</p>
            <p>A winter smog assistant pairing deterministic particulate exposure modeling with grounded Gemini daily routines and live Open-Meteo telemetry.</p>
            <ul className="tool-list" aria-label="Vaayu technologies"><li>Next.js</li><li>TypeScript</li><li>Gemini AI</li><li>Vitest</li></ul>
            <p className="support-copy">2026 · Air Quality Assistant</p>
            <ProjectLink href="https://vaayu-flax.vercel.app">Open Vaayu</ProjectLink>
          </div>
          <div className="project__wide">
            <ProjectMedia src="/vaayu.png" alt="Vaayu urban air quality and winter smog assistant. Captured from the live application." width={2033} height={967} caption="Vaayu. Existing application capture." href="https://vaayu-flax.vercel.app" />
          </div>
        </div>
      </article>

      <article id="ai-evaluator" className="project project--evaluator" aria-labelledby="evaluator-title">
        <div className="page-width grid-12">
          <aside className="margin-fact">
            <p>2025</p>
            <p>AI Grading, Real Results</p>
            <ProjectLink href="https://github.com/Harshit-Patel01/AI-Evaluator">View repository</ProjectLink>
          </aside>
          <div className="offset-column">
            <h3 id="evaluator-title">AI Evaluator</h3>
            <p className="project__statement">Intelligent answer sheet evaluation.</p>
            <p>Leverages AI/ML to automatically grade student exam papers.</p>
            <ul className="tool-list" aria-label="AI Evaluator technologies"><li>TypeScript</li><li>NodeJS</li><li>React</li><li>Docker</li><li>PostgreSQL</li></ul>
            <details className="screen-disclosure">
              <summary>View the existing evaluation screen</summary>
              <ProjectMedia src="/evaluator.png" alt="AI Evaluator answer sheet grading interface." width={949} height={949} caption="AI Evaluator. Existing project screen." href="https://github.com/Harshit-Patel01/AI-Evaluator" />
            </details>
          </div>
        </div>
      </article>

      <article id="skepped" className="project project--skepped page-width" aria-labelledby="skepped-title">
        <div className="project__skepped-head">
          <h3 id="skepped-title">Skepped</h3>
          <p className="project__statement">Buy sneakers, not hassles.</p>
          <p>A premium sneaker storefront carrying the world’s most popular brands, built for speed and checkout clarity.</p>
          <ul className="tool-list" aria-label="Skepped technologies"><li>TypeScript</li><li>React</li><li>NodeJS</li><li>Supabase</li></ul>
          <ProjectLink href="https://skepped.applepiee.com">Visit Skepped</ProjectLink>
        </div>
        <SkeppedStory />
      </article>

      <article id="secure-exam" className="project project--security page-width" aria-labelledby="security-title">
        <div className="grid-12">
          <aside className="margin-fact"><p>2024</p><p>Security research</p></aside>
          <div className="offset-column">
            <h3 id="security-title">Secure Exam Exploit</h3>
            <p className="project__statement">Finding flaws, building strength.</p>
            <p>A security weakness in secure exam tooling that allowed escaping the locked environment and sharing answers in real time.</p>
            <ul className="tool-list" aria-label="Security project technologies"><li>C++</li><li>Python</li><li>Electron</li><li>DLL Injection</li></ul>
            <ProjectLink href="https://github.com/Harshit-Patel01/CodeTantra-Vulnerability">Read the public repository</ProjectLink>
            <details className="screen-disclosure">
              <summary>View the existing research screen</summary>
              <ProjectMedia src="/exploit.png" alt="Existing Secure Exam Exploit project capture." width={703} height={701} caption="Secure Exam Exploit. Existing project screen." href="https://github.com/Harshit-Patel01/CodeTantra-Vulnerability" />
            </details>
          </div>
        </div>
      </article>
    </section>
  )
}
