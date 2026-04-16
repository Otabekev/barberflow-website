import { motion } from 'framer-motion'
import { XCircle } from 'lucide-react'

const problems = [
  { title: "Eslatma yo'q", sub: "Mijoz kelishni unutadi — siz ham bilmaysiz" },
  { title: "Jadval yo'q", sub: 'Kim, qachon keladi? Hech kim bilmaydi' },
  { title: "Nazorat yo'q", sub: "Har kun bir xil tartibsizlik davom etadi" },
]

export default function Slide2Problem() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <motion.div
        className="absolute inset-0 pointer-events-none bg-red-glow-bottom"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      />

      {/* Chaos visual */}
      <div className="relative mb-6 w-28 h-28 flex items-center justify-center">
        {['?', '!', '?', '!'].map((c, i) => (
          <motion.span key={i}
            className="absolute text-4xl font-black"
            style={{ color: i % 2 === 0 ? '#ef4444' : '#555', top: `${[0, 55, 75, 20][i]}%`, left: `${[15, 0, 65, 78][i]}%` }}
            animate={{ rotate: [0, 360], scale: [1, 1.3, 1], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.3, ease: 'linear' }}
          >
            {c}
          </motion.span>
        ))}
        <motion.span className="text-5xl" animate={{ rotate: [0, -6, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          😤
        </motion.span>
      </div>

      {/* Title */}
      <motion.div className="text-center mb-7"
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-3">Muammo</p>
        <h1 className="text-white font-black leading-tight" style={{ fontSize: 'clamp(32px, 9vw, 48px)' }}>
          Chalkashlik.<br />
          <span className="text-gradient-red">Tizim yo'q.</span>
        </h1>
      </motion.div>

      {/* Problem cards — text bigger than before */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {problems.map((p, i) => (
          <motion.div key={i}
            className="card-glass rounded-2xl px-5 py-4"
            initial={{ opacity: 0, y: 24, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: 0.5 + i * 0.18, type: 'spring', stiffness: 180 }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [-6, 6, -6] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                aria-hidden="true"
              >
                <XCircle size={26} color="var(--color-danger)" strokeWidth={2} />
              </motion.div>
              <div>
                <p className="text-white font-bold text-base">{p.title}</p>
                <p className="text-muted text-sm mt-0.5">{p.sub}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p className="text-muted text-sm text-center mt-5 font-medium"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
        Har kun shunday ketmoqda...
      </motion.p>
    </div>
  )
}
