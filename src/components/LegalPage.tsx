import '../styles/Contact.css'

interface LegalPageProps {
  kind: 'privacy' | 'terms'
  onBack: () => void
}

const LegalPage = ({ kind, onBack }: LegalPageProps) => {
  const isPrivacy = kind === 'privacy'

  return (
    <article className="container legal-page">
      <a
        href="/"
        className="legal-page__back"
        onClick={(e) => {
          e.preventDefault()
          onBack()
        }}
      >
        ← Back to portfolio
      </a>

      <h1 className="legal-page__title">{isPrivacy ? 'Privacy Policy' : 'Terms of Use'}</h1>
      <p className="legal-page__updated">Last updated: December 26, 2026 · applepiee.com</p>

      {isPrivacy ? (
        <>
          <section className="legal-page__section">
            <h2>Overview</h2>
            <p>
              Applepiee.com is the personal portfolio of Harshit Patel. This site does not run
              third-party advertising trackers, behavioral profiling scripts, or sell visitor data.
            </p>
          </section>
          <section className="legal-page__section">
            <h2>Data &amp; Local Storage</h2>
            <p>
              Your browser stores only your light or dark theme preference in localStorage.
              Standard hosting access logs (IP address, user agent, timestamp) may be processed by
              Vercel strictly for security and reliability.
            </p>
          </section>
          <section className="legal-page__section">
            <h2>External Links &amp; Contact</h2>
            <p>
              Clicking external project links or emailing Harshit.Patel01@outlook.com routes you
              to third-party services governed by their respective privacy policies. For privacy
              questions, write to Harshit.Patel01@outlook.com.
            </p>
          </section>
        </>
      ) : (
        <>
          <section className="legal-page__section">
            <h2>Use of Content</h2>
            <p>
              All portfolio copy, visual layouts, and case study descriptions on applepiee.com are
              provided for informational and recruitment purposes. Open-source project code remains
              subject to each repository&rsquo;s respective license on GitHub.
            </p>
          </section>
          <section className="legal-page__section">
            <h2>Disclaimer</h2>
            <p>
              This website and linked demonstrations are provided &ldquo;as is&rdquo; without
              warranties of availability or fitness for a particular purpose. Security research
              writeups are documented strictly for educational and defensive awareness.
            </p>
          </section>
          <section className="legal-page__section">
            <h2>Contact</h2>
            <p>
              Questions regarding these terms or project attribution can be sent to
              Harshit.Patel01@outlook.com.
            </p>
          </section>
        </>
      )}
    </article>
  )
}

export default LegalPage
