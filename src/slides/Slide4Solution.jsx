import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const benefits = [
  "Mijoz o'zi bron qiladi",
  "Siz hech kimni quvib yurmaysiz",
  "Vaqtlar to'lib boradi avtomatik",
]

function Particles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 16 }).map((_, i) => (
        <motion.div key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 5 + 2, height: Math.random() * 5 + 2,
            left: `${Math.random() * 100}%`, bottom: 0,
            background: `rgba(30,111,217,${Math.random() * 0.5 + 0.2})`,
          }}
          animate={{ y: [0, -(Math.random() * 300 + 150)], opacity: [0.8, 0], x: [0, (Math.random() - 0.5) * 80] }}
          transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 3, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}

export default function Slide4Solution() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 bg-blue-glow pointer-events-none" />
      <Particles />

      {/* Scissors icon — animated */}
      <motion.div className="text-6xl mb-4 select-none"
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 220, damping: 14 }}
      >
        <motion.span
          animate={{ rotate: [0, -6, 6, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="inline-block"
        >✂️</motion.span>
      </motion.div>

      {/* HUGE brand name */}
      <motion.div className="text-center mb-3"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, type: 'spring', stiffness: 200 }}>
        <h1 className="font-black text-gradient-blue text-shadow-glow leading-none"
          style={{ fontSize: 'clamp(52px, 14vw, 80px)' }}>
          BarberFlow
        </h1>
        <motion.div className="h-[3px] rounded-full mt-3 mx-auto"
          style={{ background: 'linear-gradient(90deg,transparent,#1E6FD9,#3b82f6,transparent)', width: '70%' }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.6, ease: 'easeOut' }} />
      </motion.div>

      {/* Tagline */}
      <motion.p className="text-muted font-semibold tracking-[0.18em] uppercase text-xs mb-8"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}>
        Professional bron tizimi
      </motion.p>

      {/* Benefits — full width, bigger text */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {benefits.map((text, i) => (
          <motion.div key={i}
            className="flex items-center gap-4 card-glass rounded-2xl px-5 py-4"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 + i * 0.14, type: 'spring', stiffness: 220 }}>
            <CheckCircle2 size={22} color="var(--color-success)" strokeWidth={2} aria-hidden="true" className="flex-shrink-0" />
            <span className="text-white font-semibold text-base">{text}</span>
          </motion.div>
        ))}
      </div>

      {/* Animated blue line at bottom */}
      <motion.div className="absolute bottom-36 left-6 right-6 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(30,111,217,0.3),transparent)' }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
    </div>
  )
}
