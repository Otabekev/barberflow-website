import { motion } from 'framer-motion'

const stats = [
  {
    value: '-70%',
    label: 'Kamroq no-show',
    sub: "Mijozlar unutmasdan keladi",
    colorClass: 'text-gradient-red',
    bg: 'rgba(239,68,68,0.07)',
    border: 'rgba(239,68,68,0.2)',
  },
  {
    value: '+40%',
    label: "Ko'proq bron",
    sub: "24/7 avtomatik bron olinadi",
    colorClass: 'text-gradient-green',
    bg: 'rgba(34,197,94,0.07)',
    border: 'rgba(34,197,94,0.2)',
  },
  {
    value: '+35%',
    label: "Ko'proq daromad",
    sub: 'Har oy qo\'shimcha pul',
    colorClass: 'text-gradient-gold',
    bg: 'rgba(245,158,11,0.07)',
    border: 'rgba(245,158,11,0.2)',
  },
]

const perks = [
  { emoji: '⏰', text: "Ko'proq vaqt" },
  { emoji: '☮️', text: 'Tinchlik' },
  { emoji: '😌', text: 'Kamroq stress' },
]

export default function Slide8Value() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 bg-gold-glow pointer-events-none" />

      {/* Title */}
      <motion.div className="text-center mb-7"
        initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-2">Natijalar</p>
        <h1 className="text-white font-black leading-tight" style={{ fontSize: 'clamp(26px, 7vw, 38px)' }}>
          Bu tizim sizga<br />
          <span className="text-gradient-gold">pul ishlab beradi</span>
        </h1>
      </motion.div>

      {/* HERO stat rows — huge numbers */}
      <div className="flex flex-col gap-3 w-full max-w-xs mb-6">
        {stats.map((s, i) => (
          <motion.div key={i}
            className="rounded-2xl px-5 py-4 flex items-center gap-5"
            style={{ background: s.bg, border: `1px solid ${s.border}` }}
            initial={{ opacity: 0, x: -40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.25 + i * 0.16, type: 'spring', stiffness: 200, damping: 16 }}>
            {/* Giant stat number */}
            <div className={`font-black leading-none flex-shrink-0 ${s.colorClass}`}
              style={{ fontSize: 'clamp(44px, 12vw, 60px)', minWidth: '5rem' }}>
              {s.value}
            </div>
            {/* Label */}
            <div>
              <p className="text-white font-bold text-base leading-tight">{s.label}</p>
              <p className="text-muted text-sm mt-0.5">{s.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Perks row */}
      <div className="flex gap-2.5 w-full max-w-xs">
        {perks.map((p, i) => (
          <motion.div key={i}
            className="flex-1 card-glass rounded-xl py-3 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85 + i * 0.1 }}>
            <div className="text-2xl">{p.emoji}</div>
            <p className="text-white text-sm font-semibold mt-1">{p.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
