import { useState, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Slide1Hook from './slides/Slide1Hook'
import Slide2Problem from './slides/Slide2Problem'
import Slide3Loss from './slides/Slide3Loss'
import Slide4Solution from './slides/Slide4Solution'
import Slide5HowItWorks from './slides/Slide5HowItWorks'
import Slide6CustomerExp from './slides/Slide6CustomerExp'
import Slide7BarberControl from './slides/Slide7BarberControl'
import Slide8Value from './slides/Slide8Value'
import Slide9Future from './slides/Slide9Future'
import Slide10EasyStart from './slides/Slide10EasyStart'
import Slide11CTA from './slides/Slide11CTA'
import Slide12Offer from './slides/Slide12Offer'
import NavButtons from './components/NavButtons'

const slides = [
  Slide1Hook,
  Slide2Problem,
  Slide3Loss,
  Slide4Solution,
  Slide5HowItWorks,
  Slide6CustomerExp,
  Slide7BarberControl,
  Slide8Value,
  Slide9Future,
  Slide10EasyStart,
  Slide11CTA,
  Slide12Offer,
]

export default function App() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const prefersReducedMotion = useReducedMotion()
  const touchStartX = useRef(null)
  const touchStartY = useRef(null)

  const goTo = (next) => {
    if (next < 0 || next >= slides.length) return
    setDirection(next > current ? 1 : -1)
    setCurrent(next)
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    const dy = e.changedTouches[0].clientY - touchStartY.current
    // Only trigger slide navigation for clearly horizontal swipes
    if (Math.abs(dx) > Math.abs(dy) * 1.5 && Math.abs(dx) > 60) {
      if (dx < 0) goTo(current + 1)
      else goTo(current - 1)
    }
    touchStartX.current = null
    touchStartY.current = null
  }

  // Reduced-motion: fade-only transitions instead of horizontal slide
  const variants = prefersReducedMotion
    ? {
        enter: () => ({ opacity: 0 }),
        center: { opacity: 1 },
        exit: () => ({ opacity: 0 }),
      }
    : {
        enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0, scale: 0.97 }),
        center: { x: 0, opacity: 1, scale: 1 },
        exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, scale: 0.97 }),
      }

  const transitionProps = prefersReducedMotion
    ? { duration: 0.15 }
    : { type: 'spring', stiffness: 220, damping: 26, mass: 0.9 }

  const CurrentSlide = slides[current]

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-bg"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={transitionProps}
          className="absolute inset-0 w-full h-full"
        >
          <CurrentSlide onNext={() => goTo(current + 1)} onBack={() => goTo(current - 1)} />
        </motion.div>
      </AnimatePresence>

      <NavButtons
        current={current}
        total={slides.length}
        onNext={() => goTo(current + 1)}
        onBack={() => goTo(current - 1)}
      />
    </div>
  )
}
