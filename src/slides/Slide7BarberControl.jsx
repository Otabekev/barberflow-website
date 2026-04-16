import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'

const controls = [
  { text: 'Kim keladi — bilasiz', highlight: false },
  { text: 'Qachon keladi — bilasiz', highlight: false },
  { text: 'Kim bekor qildi — darhol bilasiz', highlight: false },
  { text: "Tizim doim eslatib turadi — Siz yozib yurishingiz shart emas", highlight: true },
]


export default function Slide7BarberControl() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 pointer-events-none bg-blue-glow-soft" />

      {/* Title */}
      <motion.div className="text-center mb-7"
        initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-2">Sartarosh uchun</p>
        <h1 className="text-white font-black leading-tight" style={{ fontSize: 'clamp(30px, 8vw, 44px)' }}>
          Sizda <span className="text-gradient-blue">to'liq</span><br />nazorat bo'ladi
        </h1>
      </motion.div>

      {/* Full-width control list — no phone competing */}
      <div className="flex flex-col gap-3 w-full max-w-xs mb-6">
        {controls.map((c, i) => (
          <motion.div key={i}
            className={`flex items-center gap-4 rounded-2xl px-5 py-4 ${c.highlight ? 'border border-blue/40' : 'card-glass'}`}
            style={c.highlight ? { background: 'rgba(30,111,217,0.10)' } : {}}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + i * 0.14, type: 'spring', stiffness: 200 }}>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4 + i * 0.14, type: 'spring', stiffness: 300 }}
              aria-hidden="true">
              <CheckCircle2 size={22} color={c.highlight ? 'var(--color-primary-light)' : 'var(--color-success)'} strokeWidth={2} />
            </motion.div>
            <p className={`font-semibold text-base ${c.highlight ? 'text-blue-light' : 'text-white'}`}>{c.text}</p>
          </motion.div>
        ))}
      </div>

    </div>
  )
}
