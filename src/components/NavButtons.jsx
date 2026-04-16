import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Send } from 'lucide-react'

export default function NavButtons({ current, total, onNext, onBack }) {
  const isFirst = current === 0
  const isLast = current === total - 1

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 px-5 pt-3"
      style={{
        background: 'linear-gradient(to top, rgba(10,10,10,0.95) 60%, transparent)',
        paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom, 0px))',
      }}
    >
      {/* Progress dots */}
      <div className="flex justify-center gap-1.5 mb-4">
        {Array.from({ length: total }).map((_, i) => (
          <motion.div
            key={i}
            animate={{
              width: i === current ? 24 : 6,
              backgroundColor:
                i === current ? 'var(--color-primary)'
                : i < current ? 'var(--color-primary-light)'
                : '#333',
              boxShadow: i === current
                ? '0 0 8px rgba(30,111,217,0.9), 0 0 16px rgba(30,111,217,0.45)'
                : 'none',
            }}
            transition={{ duration: 0.3 }}
            className="h-1.5 rounded-full"
          />
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-3 max-w-sm mx-auto">
        {!isFirst && (
          <motion.button
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={onBack}
            aria-label="Orqaga"
            className="flex-1 flex items-center justify-center gap-2 rounded-2xl font-semibold text-sm text-white border border-white/20 bg-white/5 active:scale-95 transition-transform"
            style={{ minHeight: 'var(--touch-min)' }}
          >
            <ArrowLeft size={16} strokeWidth={2.5} aria-hidden="true" />
            Orqaga
          </motion.button>
        )}

        {!isLast ? (
          <motion.button
            onClick={onNext}
            whileTap={{ scale: 0.96 }}
            aria-label="Davom etish"
            className={`flex items-center justify-center gap-2 rounded-2xl font-semibold text-sm text-white transition-all ${isFirst ? 'w-full' : 'flex-[2]'}`}
            style={{
              background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary), var(--color-primary-light))',
              minHeight: 'var(--touch-min)',
            }}
          >
            Davom etish
            <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </motion.button>
        ) : (
          <motion.a
            href="https://t.me/BerberMiniApp_bot"
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.96 }}
            aria-label="Telegram orqali boshlang"
            className="flex-[2] flex items-center justify-center gap-2 rounded-2xl font-bold text-sm text-white text-center animate-pulse_glow btn-shimmer"
            style={{
              background: 'linear-gradient(135deg, var(--color-primary-dark), var(--color-primary), var(--color-primary-light))',
              minHeight: 'var(--touch-min)',
            }}
          >
            <Send size={16} strokeWidth={2.5} aria-hidden="true" />
            Telegram orqali boshlang
          </motion.a>
        )}
      </div>
    </div>
  )
}
