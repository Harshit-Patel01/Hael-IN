import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/Contact.css'
import SVG from '../../public/favicon.svg'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const contactTitleRef = useRef<HTMLHeadingElement>(null)
  const contactContentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Contact title animation
      if (contactTitleRef.current) {
        const lines = contactTitleRef.current.querySelectorAll('.line-1, .line-2')
        gsap.to(lines, {
          opacity: 1,
          x: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        })
      }

      // Parallax effect on visual
      const visual = document.querySelector('.contact-visual')
      if (visual) {
        gsap.to(visual, {
          y: -30,
          rotation: 10,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 2
          }
        })
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-wrapper">
          <div ref={contactContentRef} className="contact-content">
            <div className="contact-header">
              <div className="section-label">get in touch</div>
              <h2 ref={contactTitleRef} className="contact-title">
                <span className="line-1">Let's build</span><br />
                <span className="line-2">something</span>
              </h2>
            </div>
            <p className="contact-desc">
              Have a project in mind or want to collaborate? I'm always open to discussing new ideas, creative projects, or opportunities to contribute to something meaningful.
            </p>

            <div className="contact-grid">
              <a href="mailto:Harshit.Patel01@outlook.com" className="contact-card contact-card-primary">
                <div className="contact-card-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C19.5304 19 20.0391 18.7893 20.4142 18.4142C20.7893 18.0391 21 17.5304 21 17V7C21 6.46957 20.7893 5.96086 20.4142 5.58579C20.0391 5.21071 19.5304 5 19 5H5C4.46957 5 3.96086 5.21071 3.58579 5.58579C3.21071 5.96086 3 6.46957 3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19Z" />
                  </svg>
                </div>
                <div className="contact-card-content">
                  <span className="contact-card-label">Email</span>
                  <span className="contact-card-value">Harshit.Patel01@outlook.com</span>
                </div>
                <svg className="contact-card-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>

              <div className="contact-socials">
                <a href="https://github.com/Harshit-Patel01" target="_blank" rel="noopener noreferrer" className="contact-social">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 1C19.91 1 18.73 0.650001 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.650001 5.09 1 5.09 1C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a href="https://linkedin.com/in/Harshit-Patel01" target="_blank" rel="noopener noreferrer" className="contact-social">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" />
                    <path d="M6 9H2V21H6V9Z" />
                    <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a href="https://twitter.com/hxrshit_s" target="_blank" rel="noopener noreferrer" className="contact-social">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4L20 20M20 4L4 20" />
                  </svg>
                  <span>@hxrshit_s</span>
                </a>
              </div>
            </div>
          </div>

          {/* Decorative Element */}
          <div className="contact-visual">
            <svg viewBox="0 0 400 400" fill="none">
              <circle cx="200" cy="200" r="150" stroke="var(--primary)" strokeWidth="0.5" opacity="0.2" className="contact-orbit" />
              <circle cx="200" cy="200" r="100" stroke="var(--cream)" strokeWidth="0.5" opacity="0.15" className="contact-orbit-reverse" />
              <circle cx="200" cy="200" r="50" stroke="var(--brown-dark)" strokeWidth="0.5" opacity="0.2" className="contact-orbit" />
              <polygon points="200,50 300,200 200,350 100,200" stroke="var(--primary)" strokeWidth="0.5" opacity="0.15" fill="none" />
              <circle cx="200" cy="50" r="8" fill="var(--primary)" opacity="0.4" className="contact-node" />
              <circle cx="300" cy="200" r="6" stroke="var(--cream)" strokeWidth="1" fill="none" opacity="0.4" />
              <circle cx="100" cy="200" r="6" fill="var(--brown-dark)" opacity="0.4" className="contact-node" />
              <circle cx="200" cy="200" r="15" fill="var(--primary)" opacity="0.1" />
              <circle cx="200" cy="200" r="8" fill="var(--primary)" opacity="0.2" />
              <circle cx="200" cy="200" r="3" fill="var(--cream)" opacity="0.6" />
            </svg>
          </div>
        </div>

        {/* Integrated Footer */}
        <div className="contact-footer-row">
          <div className="footer-brand">
            <img src={SVG} alt="HAEL Logo" className="footer-logo" />
            <div className="footer-brand-text">
              <span className="footer-name">HAEL</span>
              <span className="footer-tagline-new">Harshit Patel</span>
            </div>
          </div>

          <div className="footer-copyright-group">
            <span className="footer-copyright">Built with curiosity & code</span>
            <span className="footer-year-text">2026</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
