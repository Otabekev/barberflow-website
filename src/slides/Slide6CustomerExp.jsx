import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const features = [
  { emoji: '📱', text: 'Telegram orqali', sub: 'istalgan vaqt' },
  { emoji: '⚡', text: '60 soniyada bron', sub: 'tez va oson' },
  { emoji: '🔔', text: 'Avtomatik eslatma', sub: "unutish yo'q" },
]

export default function Slide6CustomerExp() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(180deg,rgba(30,111,217,0.10) 0%,transparent 55%)' }} />

      {/* Overline */}
      <motion.p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-3"
        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        Mijoz tajribasi
      </motion.p>

      {/* HERO — giant "1" */}
      <motion.div className="text-center mb-2"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 180, damping: 16 }}>
        <div className="font-black leading-none text-gradient-blue"
          style={{ fontSize: 'clamp(100px, 28vw, 140px)' }}>
          1
        </div>
      </motion.div>

      {/* Label beneath the number */}
      <motion.div className="text-center mb-6"
        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
        <h1 className="text-white font-black" style={{ fontSize: 'clamp(22px, 6vw, 32px)' }}>
          daqiqada bron qiladi
        </h1>
      </motion.div>

      {/* Success chip */}
      <motion.div
        className="mb-5 flex items-center gap-2 px-5 py-2.5 rounded-full"
        style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.35)' }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.65, type: 'spring', stiffness: 300 }}>
        <motion.div
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          aria-hidden="true">
          <CheckCircle2 size={18} color="var(--color-success)" strokeWidth={2.5} />
        </motion.div>
        <span className="text-green-400 font-bold text-sm">Bron qilindi!</span>
      </motion.div>

      {/* Feature chips */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {features.map((f, i) => (
          <motion.div key={i}
            className="card-glass rounded-xl px-5 py-3.5 flex items-center gap-4"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.14, type: 'spring', stiffness: 200 }}>
            <span className="text-2xl flex-shrink-0">{f.emoji}</span>
            <div>
              <p className="text-white font-bold text-base">{f.text}</p>
              <p className="text-muted text-sm">{f.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
