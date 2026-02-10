import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import '../styles/Loader.css'

interface LoaderProps {
  onComplete: () => void
}

const Loader = ({ onComplete }: LoaderProps) => {
  const loaderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const tl = gsap.timeline()

    tl.to(loaderRef.current, {
      opacity: 0,
      duration: 0.8,
      delay: 0.5,
      ease: 'power2.inOut',
      onComplete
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
