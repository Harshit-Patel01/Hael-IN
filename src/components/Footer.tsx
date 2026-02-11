import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Footer.css'

gsap.registerPlugin(ScrollTrigger)

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on background year
      gsap.to('.footer-bg-year', {
        y: -30,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2
        }
      })

      // Footer Push Effect - Pushes Contact section up
      const contactSection = document.querySelector('.contact-section')
      if (contactSection) {
        gsap.to(contactSection, {
          y: () => -window.innerHeight,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: true,
            invalidateOnRefresh: true
          }
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={footerRef} className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <svg className="footer-logo" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon
              points="20,3 35,11 35,29 20,37 5,29 5,11"
              stroke="var(--primary)"
              strokeWidth="1.5"
              fill="none"
              opacity="0.7"
            />
            <polygon
              points="20,8 30,25 10,25"
              stroke="var(--cream)"
              strokeWidth="1"
              fill="none"
              opacity="0.6"
            />
            <polygon
              points="20,30 27,15 13,15"
              fill="var(--brown-dark)"
              opacity="0.5"
            />
            <circle cx="20" cy="20" r="4" fill="var(--primary)" opacity="0.8"/>
            <circle cx="20" cy="20" r="2" fill="var(--cream)"/>
          </svg>
          <div className="footer-brand-text">
            <span className="footer-name">HAEL</span>
            <span className="footer-tagline-new">Harshit Patel</span>
          </div>
        </div>

        <nav className="footer-nav-new">
          <a href="#home" className="footer-nav-item">Home</a>
          <a href="#about" className="footer-nav-item">About</a>
          <a href="#work" className="footer-nav-item">Work</a>
          <a href="#stats" className="footer-nav-item">Stats</a>
          <a href="#contact" className="footer-nav-item">Contact</a>
        </nav>

        <div className="footer-social">
          <a href="https://github.com/Harshit-Patel01" target="_blank" rel="noopener noreferrer" className="footer-social-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 1C19.91 1 18.73 0.650001 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.650001 5.09 1 5.09 1C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/Harshit-Patel01" target="_blank" rel="noopener noreferrer" className="footer-social-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" />
              <path d="M6 9H2V21H6V9Z" />
              <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" />
            </svg>
          </a>
          <a href="https://twitter.com/hxrshit_s" target="_blank" rel="noopener noreferrer" className="footer-social-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4L20 20M20 4L4 20" />
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-bottom-new">
        <span className="footer-copyright">Built with curiosity & code</span>
        <span className="footer-year-text">2026</span>
      </div>

      <div className="footer-bg-year">2026</div>
    </footer>
  )
}

export default Footer
