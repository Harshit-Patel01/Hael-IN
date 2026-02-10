import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import '../styles/Cursor.css'

const Cursor = () => {
  const cursorDotRef = useRef<HTMLDivElement>(null)
  const cursorRingRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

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
    }

    const handleMouseOver = (e: Event) => {
      const target = e.target as HTMLElement

      // Check for interactive elements
      // Exclude Work and Stats cards from the "lens" hover effect per user request
      if (target.closest('.project-card') || target.closest('.profile-card') || target.closest('.github-card-large')) {
        setIsHovering(false)
        return
      }

      if (target.closest('a, button, .nav-link, .logo, .indicator-dot, .contact-card')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    const handleMouseLeave = () => {
      setIsHovering(false)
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
    </>
  )
}

export default Cursor
