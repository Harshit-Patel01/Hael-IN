import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import '../styles/Loader.css'

const Loader = ({ onComplete }: { onComplete?: () => void }) => {
  const loaderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.to(loaderRef.current, {
      opacity: 0,
      duration: 0.8,
      delay: 0.5,
      ease: 'power2.inOut',
      onComplete: () => {
        // Dispatch custom event for components listening (Hero)
        window.dispatchEvent(new CustomEvent('loader-complete'))
        // Call parent onComplete to unlock scroll and show other components
        if (onComplete) onComplete()
      }
    })

    return () => tl.kill()
  }, [onComplete])

  return (
    <div ref={loaderRef} className="loader">
      <div className="loader-bg-grid" />
    </div>
  )
}

export default Loader
