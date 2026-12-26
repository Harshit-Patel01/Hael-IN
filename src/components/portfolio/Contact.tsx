import FooterWordmark from './FooterWordmark'

const CHANNELS = [
  { name: 'GitHub', handle: 'Harshit-Patel01', url: 'https://github.com/Harshit-Patel01' },
  { name: 'LinkedIn', handle: 'Harshit-Patel01', url: 'https://linkedin.com/in/Harshit-Patel01' },
]

export default function Contact() {
  return (
    <footer id="contact" className="contact-field" aria-labelledby="contact-title">
      <div className="page-width">
        <div className="grid-12 contact-field__intro">
          <h2 id="contact-title">Let’s build something.</h2>
          <div>
            <p>Have a project in mind, or want to collaborate? I’m always open to discussing new ideas, cloud architecture, and opportunities to build resilient systems.</p>
            <a className="button" href="mailto:Harshit.Patel01@outlook.com">Write to Harshit <span aria-hidden="true">↗</span></a>
            <a className="contact-field__email text-link" href="mailto:Harshit.Patel01@outlook.com">Harshit.Patel01@outlook.com</a>
          </div>
        </div>
        <ul className="contact-field__channels">
          {CHANNELS.map((channel) => (
            <li key={channel.name}>
              <a href={channel.url} target="_blank" rel="noopener noreferrer">
                <span className="text-link">{channel.name}</span>
                <span>{channel.handle} <span aria-hidden="true">↗</span></span>
              </a>
            </li>
          ))}
        </ul>
        <FooterWordmark />
        <div className="contact-field__imprint">
          <span>All Rights Reserved</span>
          <span>Noida, India — Remote</span>
          <span>© 2026</span>
        </div>
        <details className="personal-notes">
          <summary>Notes behind the work</summary>
          <p>Vinnoventional.</p>
          <blockquote>“A grid is an aid, not a guarantee.”<cite>Josef Müller-Brockmann, 1961</cite></blockquote>
          <p>“The loneliest moment in someone’s life is when they are watching their whole world fall apart, and all they can do is stare blankly.”</p>
        </details>
      </div>
    </footer>
  )
}
