import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import gsap from 'gsap'

const items = [
  { emoji: '📵', text: "Siz ko'tarmaysiz" },
  { emoji: '🚶', text: 'Mijoz ketadi' },
  { emoji: '💸', text: 'Pul ketadi' },
]

const headlineWords = ['Siz', 'pul', "yo'qotyapsiz"]

export default function Slide1Hook() {
  // Outer ref: framer-motion handles scale/rotate entry — GSAP never touches this
  const outerRef = useRef(null)
  // Inner ref: GSAP handles x shake — framer-motion never touches this
  const shakeRef = useRef(null)
  const badgeRef = useRef(null)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    // Badge count-up (always runs, motion-safe)
    let count = 1
    if (badgeRef.current) badgeRef.current.textContent = count
    const interval = setInterval(() => {
      count += 1
      if (badgeRef.current) badgeRef.current.textContent = count
      if (count >= 9) clearInterval(interval)
    }, 600)

    if (prefersReducedMotion) return () => clearInterval(interval)

    // Shake animation on INNER wrapper only — no conflict with framer-motion
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.5, delay: 1.2 })
    tl.to(shakeRef.current, { x: -9, duration: 0.06, ease: 'power1.inOut' })
      .to(shakeRef.current, { x: 9, duration: 0.06, ease: 'power1.inOut', repeat: 5, yoyo: true })
      .to(shakeRef.current, { x: 0, duration: 0.08 })

    return () => { tl.kill(); clearInterval(interval) }
  }, [prefersReducedMotion])

  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 bg-red-glow pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* ── PHONE — outer: framer-motion scale/rotate, inner: GSAP shake ── */}
      <motion.div
        ref={outerRef}
        className="relative mb-6"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
      >
        {/* Inner wrapper: GSAP targets this for the x shake only */}
        <div ref={shakeRef} className="relative">
          <div className="text-7xl select-none">📱</div>

          {/* Notification badge */}
          <motion.div
            ref={badgeRef}
            className="absolute -top-1 -right-1 bg-danger text-white text-xs font-black w-7 h-7 rounded-full flex items-center justify-center shadow-lg"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: 'spring', stiffness: 300 }}
          >1</motion.div>

          {/* Ring waves */}
          {[0, 1, 2].map(i => (
            <motion.div key={i}
              className="absolute inset-0 rounded-full border border-danger/40"
              initial={{ scale: 1, opacity: 0.6 }}
              animate={{ scale: 2.5 + i * 0.5, opacity: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 1.5,
                repeat: prefersReducedMotion ? 0 : Infinity,
                delay: i * 0.4,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Headline */}
      <div className="text-center mb-3">
        <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-3">Har kuni</p>
        <h1 className="font-black leading-none tracking-tight" style={{ fontSize: 'clamp(38px, 10vw, 56px)' }}>
          {headlineWords.map((word, i) => (
            <motion.span
              key={word}
              className={`inline-block ${i === 2 ? 'text-gradient-red' : 'text-white'} ${i < 2 ? 'mr-3' : ''}`}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -4 : 4 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.3 + i * 0.14, type: 'spring', stiffness: 260, damping: 20 }}
            >
              {word}
            </motion.span>
          ))}
        </h1>
      </div>

      {/* Scenario setup */}
      <motion.div
        className="mb-5 px-5 py-2.5 rounded-2xl w-full max-w-xs"
        style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.18)' }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
      >
        <p className="text-white/90 font-semibold text-sm text-center">
          Agar siz bandligingizda mijoz telefon qilsa...
        </p>
      </motion.div>

      {/* Items */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-4 card-glass rounded-2xl px-5 py-4"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + i * 0.18, type: 'spring', stiffness: 220 }}
          >
            <span className="text-2xl flex-shrink-0">{item.emoji}</span>
            <span className="text-white font-bold text-base">{item.text}</span>
            <motion.div
              className="ml-auto w-2.5 h-2.5 rounded-full bg-danger flex-shrink-0"
              animate={prefersReducedMotion ? {} : { scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.3 }}
            />
          </motion.div>
        ))}
      </div>

      {/* Conclusion */}
      <motion.p
        className="text-white text-sm text-center mt-5 font-bold leading-relaxed"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.65 }}
      >
        Bu ish emas, bu —{' '}
        <span className="text-gradient-red">doimiy bezovtalik.</span>
      </motion.p>
    </div>
  )
}
