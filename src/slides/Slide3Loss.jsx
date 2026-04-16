import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

function CountUp({ target, duration, active, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!active) return
    gsap.to({ val: 0 }, {
      val: target,
      duration,
      ease: 'power2.out',
      onUpdate: function () {
        if (ref.current)
          ref.current.textContent = Math.round(this.targets()[0].val).toLocaleString('uz-UZ')
      },
    })
  }, [active, target, duration])
  return <span ref={ref} className={className}>0</span>
}

export default function Slide3Loss() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setActive(true), 500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 pointer-events-none bg-red-glow-deep" />

      {/* Overline */}
      <motion.p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-4"
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        Hisoblang
      </motion.p>

      {/* Title */}
      <motion.h1 className="text-white font-black text-center leading-tight mb-8"
        style={{ fontSize: 'clamp(28px, 8vw, 42px)' }}
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        Qancha pul<br />
        <span className="text-gradient-red">yo'qotdingiz?</span>
      </motion.h1>

      {/* Context line — before numbers */}
      <motion.div
        className="w-full max-w-xs mb-5 px-5 py-3 rounded-2xl text-center"
        style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)' }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <p className="text-white font-semibold text-sm">Agar bir kunda <span className="text-gradient-red font-black">1 ta</span> mijoz yo'qotsangiz...</p>
      </motion.div>

      {/* HERO — yearly loss number */}
      <motion.div className="text-center mb-8"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, type: 'spring', stiffness: 160, damping: 16 }}>
        <p className="text-muted text-xs uppercase tracking-widest mb-1">Har yili yo'qotasiz</p>
        <div className="font-black leading-none text-gradient-red tabular-nums"
          style={{ fontSize: 'clamp(48px, 13vw, 72px)' }}>
          <CountUp target={18000000} duration={2.2} active={active} />
        </div>
        <p className="text-white/60 font-semibold text-lg mt-1">so'm</p>
        <motion.p
          className="text-muted text-xs mt-2"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}>
          Bu — 2 ta yangi iPhone narxi 📱📱
        </motion.p>
      </motion.div>

      {/* Secondary numbers — daily & monthly */}
      <div className="flex gap-3 w-full max-w-xs mb-6">
        {[
          { label: 'Har kuni', value: 50000, color: '#f59e0b', delay: 0.9 },
          { label: 'Har oyda', value: 1500000, color: '#ef4444', delay: 1.3 },
        ].map((row, i) => (
          <motion.div key={i}
            className="flex-1 card-glass rounded-2xl px-4 py-4 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: row.delay, type: 'spring', stiffness: 200 }}>
            <p className="text-muted text-xs mb-1">{row.label}</p>
            <div className="font-black tabular-nums" style={{ fontSize: 'clamp(18px, 5vw, 24px)', color: row.color }}>
              <CountUp target={row.value} duration={1.5} active={active} />
            </div>
            <p className="text-muted text-xs mt-0.5">so'm</p>
          </motion.div>
        ))}
      </div>

      {/* Pulsing banner */}
      <motion.div
        className="w-full max-w-xs px-5 py-3 rounded-2xl text-center"
        style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}>
        <motion.p className="text-danger font-bold text-sm"
          animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
          Faqat yo'qotilgan bronlar uchun
        </motion.p>
        <p className="text-muted text-xs mt-1">Hoziroq to'xtatish mumkin</p>
      </motion.div>
    </div>
  )
}
