import { motion } from 'framer-motion'
import { Send } from 'lucide-react'

function Confetti() {
  const colors = ['#1E6FD9', '#3b82f6', '#f59e0b', '#22c55e', '#ef4444', '#a855f7']
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-sm"
          style={{
            left: `${Math.random() * 100}%`,
            top: '-10px',
            background: colors[i % colors.length],
            rotate: Math.random() * 360,
          }}
          animate={{
            y: ['0vh', '110vh'],
            x: [(Math.random() - 0.5) * 100],
            rotate: [0, Math.random() * 720],
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}

function BlueParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: Math.random() * 8 + 2,
            height: Math.random() * 8 + 2,
            left: `${Math.random() * 100}%`,
            bottom: 0,
            background: `rgba(30, 111, 217, ${Math.random() * 0.7 + 0.3})`,
          }}
          animate={{
            y: [0, -(Math.random() * 300 + 100)],
            opacity: [0.9, 0],
            x: [(Math.random() - 0.5) * 80],
            scale: [1, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 2,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

export default function Slide11CTA() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 pointer-events-none bg-blue-glow-hero" />
      <Confetti />
      <BlueParticles />

      {/* Logo */}
      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 14 }}
      >
        <motion.div
          className="text-6xl mb-3 select-none"
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          ✂️
        </motion.div>
        <h1
          className="font-black text-gradient-blue text-shadow-glow leading-none"
          style={{ fontSize: 'clamp(44px, 12vw, 64px)' }}
        >
          BarberFlow
        </h1>
        <motion.div
          className="h-1 rounded-full mt-3 mx-auto"
          style={{ background: 'linear-gradient(90deg, transparent, #1E6FD9, #3b82f6, transparent)', width: '70%' }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>

      {/* Headline */}
      <motion.div
        className="text-center mb-7"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45 }}
      >
        <p className="text-white font-bold leading-snug" style={{ fontSize: 'clamp(17px, 4.5vw, 22px)' }}>
          Sartaroshxonangizni
        </p>
        <p className="font-black text-gradient-gold leading-tight" style={{ fontSize: 'clamp(22px, 6vw, 30px)' }}>
          professional darajaga
        </p>
        <p className="text-white font-bold leading-snug" style={{ fontSize: 'clamp(17px, 4.5vw, 22px)' }}>
          olib chiqing.
        </p>
        <p className="text-muted text-sm mt-2">Bepul sinab ko'ring — hech qanday to'lov yo'q</p>
      </motion.div>

      {/* CTA Button */}
      <motion.a
        href="https://t.me/BerberMiniApp_bot"
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-full max-w-xs rounded-2xl font-black text-white flex flex-col items-center justify-center gap-1 animate-pulse_glow btn-shimmer"
        style={{
          background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary), var(--color-primary-light))',
          minHeight: 'var(--touch-min)',
          paddingTop: '1.1rem',
          paddingBottom: '1.1rem',
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, type: 'spring', stiffness: 200 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="flex items-center gap-2 text-base">
          <Send size={18} strokeWidth={2.5} aria-hidden="true" className="flex-shrink-0" />
          Telegram orqali boshlang
        </span>
        <span className="text-blue-200 text-xs font-semibold">Bepul · 60 soniyada</span>
      </motion.a>

      {/* Social proof numbers */}
      <motion.div
        className="mt-6 w-full max-w-xs"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <div className="flex justify-between text-center">
          {[
            { value: '-70%', label: 'kamroq no-show',  colorClass: 'text-gradient-red'   },
            { value: '+40%', label: "ko'proq bron",    colorClass: 'text-gradient-green' },
            { value: '+35%', label: "ko'proq daromad", colorClass: 'text-gradient-gold'  },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 + i * 0.1 }}
            >
              <p className={`font-black text-xl leading-none ${stat.colorClass}`}>{stat.value}</p>
              <p className="text-muted text-xs mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>
        {/* Divider */}
        <div className="mt-3 h-px" style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.1),transparent)' }} />
      </motion.div>

      {/* Stars + handle */}
      <motion.div
        className="mt-4 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="flex justify-center gap-0.5 mb-1">
          {[0,1,2,3,4].map(i => (
            <motion.span
              key={i}
              className="text-gold text-base"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.25 + i * 0.08, type: 'spring', stiffness: 300 }}
            >
              ⭐
            </motion.span>
          ))}
        </div>
        <p className="text-muted text-xs">@BerberMiniApp_bot</p>
      </motion.div>
    </div>
  )
}
