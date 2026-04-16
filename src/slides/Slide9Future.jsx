import { motion } from 'framer-motion'
import { CheckCircle2, ChevronDown } from 'lucide-react'

function Stars() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 70}%`,
          }}
          animate={{ opacity: [0.1, 0.7, 0.1], scale: [0.8, 1.2, 0.8] }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 4,
          }}
        />
      ))}
    </div>
  )
}

const nowItems = [
  'Bron tizimi',
  'Avtomatik eslatmalar',
  'Jadval nazorati',
  'Tahlil va statistika',
]

const futureItems = [
  { emoji: '🚀', text: "Biz o'zimiz reklama qilamiz" },
  { emoji: '📈', text: 'Sizga yangi mijozlar olib kelamiz' },
]

export default function Slide9Future() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <Stars />
      <div className="absolute inset-0 pointer-events-none bg-blue-glow-top" />

      {/* HERO bold statement */}
      <motion.div
        className="text-center mb-7"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 180 }}
      >
        <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-3">Kelajak</p>
        <h1 className="font-black leading-tight text-white" style={{ fontSize: 'clamp(30px, 8.5vw, 48px)' }}>
          Tizim ishlaydi.<br />
          <span className="text-gradient-blue">Siz dam olasiz.</span>
        </h1>
      </motion.div>

      {/* NOW list */}
      <motion.div
        className="w-full max-w-xs mb-3"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-muted text-xs uppercase tracking-widest mb-2 font-semibold">Hozir mavjud</p>
        <div className="card-glass rounded-2xl px-5 py-4 flex flex-col gap-3">
          {nowItems.map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.42 + i * 0.1 }}
            >
              <CheckCircle2
                size={18}
                color="var(--color-success)"
                strokeWidth={2.5}
                aria-hidden="true"
                className="flex-shrink-0"
              />
              <p className="text-white font-semibold text-base">{item}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Animated arrow divider */}
      <motion.div
        className="flex flex-col items-center mb-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            animate={{ y: [0, 5, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
            aria-hidden="true"
          >
            <ChevronDown size={20} color="var(--color-primary-light)" />
          </motion.div>
        ))}
      </motion.div>

      {/* FUTURE cards */}
      <div className="w-full max-w-xs">
        <p className="text-muted text-xs uppercase tracking-widest mb-2 font-semibold">Keyinchalik</p>
        <div className="flex flex-col gap-3">
          {futureItems.map((item, i) => (
            <motion.div
              key={i}
              className="rounded-2xl px-5 py-4 flex items-center gap-4"
              style={{ background: 'rgba(30,111,217,0.10)', border: '1px solid rgba(30,111,217,0.30)' }}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.05 + i * 0.16, type: 'spring', stiffness: 200 }}
            >
              <span className="text-2xl flex-shrink-0">{item.emoji}</span>
              <p className="text-white font-semibold text-base">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
