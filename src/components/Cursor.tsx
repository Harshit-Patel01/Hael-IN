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

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement
      setIsHovering(true)

      // Check if element has lens-reveal class
      if (target.closest('.lens-reveal')) {
        setIsLensActive(true)
      }
    }

    const handleMouseLeave = (e: Event) => {
      const target = e.target as HTMLElement
      setIsHovering(false)

      if (target.closest('.lens-reveal')) {
        setIsLensActive(false)
      }
    }

    const interactiveElements = document.querySelectorAll('a, button, .nav-link, .logo, .grid-icon, .indicator-dot, .project-card, .profile-card, .contact-card')
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    const lensElements = document.querySelectorAll('.lens-reveal')
    lensElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter)
      el.addEventListener('mouseleave', handleMouseLeave)
    })

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
      lensElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter)
        el.removeEventListener('mouseleave', handleMouseLeave)
      })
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
