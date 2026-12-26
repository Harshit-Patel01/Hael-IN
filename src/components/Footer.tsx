import '../styles/Contact.css'

interface FooterProps {
  onNavigate: (path: string) => void
}

const Footer = ({ onNavigate }: FooterProps) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <span className="label">Harshit Patel — Noida, India</span>
        <nav className="site-footer__legal" aria-label="Legal">
          <a href="/privacy" className="site-footer__link" onClick={(e) => go(e, '/privacy')}>
            Privacy Policy
          </a>
          <a href="/terms" className="site-footer__link" onClick={(e) => go(e, '/terms')}>
            Terms
          </a>
        </nav>
        <span className="label">© 2026 Applepiee.com</span>
      </div>
    </footer>
  )
}

export default Footer
