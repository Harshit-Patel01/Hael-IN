import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import '../styles/Cursor.css'

const Cursor = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)
  const cursorLensRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [isLensActive, setIsLensActive] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorDotRef.current && cursorRingRef.current) {
        gsap.to(cursorDotRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.1,
          ease: 'power2.out'
        })
        gsap.to(cursorRingRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.3,
          ease: 'power2.out'
        })
      }

      if (cursorLensRef.current) {
        gsap.to(cursorLensRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.15,
          ease: 'power2.out'
        })
      }
    }

    const handleMouseOver = (e: Event) => {
      const target = e.target as HTMLElement

      // Check for interactive elements
      if (target.closest('a, button, .nav-link, .logo, .grid-icon, .indicator-dot, .project-card, .profile-card, .contact-card')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }

      // Check for lens reveal elements
      if (target.closest('.lens-reveal')) {
        setIsLensActive(true)
      } else {
        setIsLensActive(false)
      }
    }

    const handleMouseLeave = () => {
      setIsHovering(false)
      setIsLensActive(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <>
      <div ref={cursorDotRef} className="cursor cursor-dot" />
      <div ref={cursorRingRef} className={`cursor cursor-ring ${isHovering ? 'hover' : ''}`} />
      <div ref={cursorLensRef} className={`cursor-lens ${isLensActive ? 'active' : ''}`}>
        <div className="lens-glass" />
      </div>
    </>
  )
}

export default Cursor
