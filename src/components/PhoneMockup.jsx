import { useState, useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const SIZES = {
  sm: { width: 180, height: 360, borderRadius: 28, notchW: 56, notchH: 14 },
  md: { width: 220, height: 440, borderRadius: 36, notchW: 70, notchH: 18 },
  lg: { width: 260, height: 520, borderRadius: 44, notchW: 84, notchH: 20 },
}

export default function PhoneMockup({ screenshots, className = '', size = 'md' }) {
  const dim = SIZES[size] || SIZES.md
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const prefersReducedMotion = useReducedMotion()
  const srcs = Array.isArray(screenshots) ? screenshots : [screenshots]

  useEffect(() => {
    if (srcs.length <= 1) return
    const t = setInterval(() => {
      setDir(1)
      setIdx(i => (i + 1) % srcs.length)
    }, 3800)
    return () => clearInterval(t)
  }, [srcs.length])

  const slideVariants = {
    enter: (d) => ({ x: d > 0 ? '60%' : '-60%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d) => ({ x: d > 0 ? '-60%' : '60%', opacity: 0 }),
  }

  return (
    // Outer div: receives className (e.g. scale-75) — no animation here
    <div className={`relative ${className}`} style={{ width: dim.width, height: dim.height }}>

      {/* Floating wrapper — suppressed when reduced motion is preferred */}
      <motion.div
        className="absolute inset-0"
        animate={prefersReducedMotion ? {} : { y: [0, -7, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Ambient glow behind phone */}
        <motion.div
          className="absolute -inset-4 rounded-[50px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(30,111,217,0.2) 0%, transparent 70%)' }}
          animate={prefersReducedMotion ? {} : { opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Phone frame */}
        <div
          className="absolute inset-0 border-2 border-white/20 overflow-hidden"
          style={{ borderRadius: dim.borderRadius }}
          style={{
            background: '#050505',
            boxShadow: '0 0 0 2px #1a1a1a, 0 24px 64px rgba(0,0,0,0.85), 0 0 50px rgba(30,111,217,0.22)',
          }}
        >
          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 z-20 h-7 flex items-center justify-between px-5"
            style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.85) 60%, transparent)' }}>
            <span className="text-white/40 text-[7px] font-medium">9:41</span>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-[12px]"
              style={{ width: dim.notchW, height: dim.notchH }} />
            <div className="flex items-center gap-0.5">
              <span className="text-white/40 text-[7px]">▐▐▐</span>
            </div>
          </div>

          {/* Screenshot carousel */}
          <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.img
                key={srcs[idx]}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 340, damping: 34, mass: 0.7 }}
                src={srcs[idx]}
                alt="App screenshot"
                className={`w-full h-full object-cover ${prefersReducedMotion ? '' : 'screenshot-scroll'}`}
                draggable={false}
              />
            </AnimatePresence>
          </div>

          {/* Glare */}
          <div
            className="absolute inset-0 pointer-events-none rounded-[34px]"
            style={{
              background: 'linear-gradient(130deg, rgba(255,255,255,0.06) 0%, transparent 40%, transparent 60%, rgba(255,255,255,0.02) 100%)',
            }}
          />

          {/* Home indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-14 h-[3px] bg-white/25 rounded-full z-20" />
        </div>
      </motion.div>

      {/* Dots — outside float wrapper so they stay anchored */}
      {srcs.length > 1 && (
        <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 flex gap-1.5 items-center">
          {srcs.map((_, i) => (
            <motion.div
              key={i}
              animate={{
                width: i === idx ? 20 : 6,
                backgroundColor: i === idx ? 'var(--color-primary)' : 'rgba(255,255,255,0.25)',
              }}
              transition={{ duration: 0.3 }}
              className="h-1.5 rounded-full"
            />
          ))}
        </div>
      )}
    </div>
  )
}
