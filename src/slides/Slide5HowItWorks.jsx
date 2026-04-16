import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import PhoneMockup from '../components/PhoneMockup'

const steps = [
  { num: '1', emoji: '💈', text: 'Barber tanlang' },
  { num: '2', emoji: '📅', text: 'Vaqt tanlang' },
  { num: '3', emoji: null, text: 'Bron qilindi!' },
]

export default function Slide5HowItWorks() {
  return (
    <div className="relative flex flex-col items-center justify-start h-full bg-bg overflow-y-auto px-6 pt-6 pb-36">
      <div className="absolute inset-0 pointer-events-none bg-blue-glow-top" />

      {/* Title */}
      <motion.div className="text-center mb-5 w-full"
        initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-2">Jarayon</p>
        <h1 className="text-white font-black" style={{ fontSize: 'clamp(28px, 8vw, 42px)' }}>
          Qanday <span className="text-gradient-blue">ishlaydi?</span>
        </h1>
      </motion.div>

      {/* Phone + steps — side by side */}
      <div className="flex items-start gap-4 w-full max-w-sm">
        <motion.div className="flex-shrink-0"
          initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 160 }}>
          <PhoneMockup
            size="md"
            screenshots={[
              '/screenshots/s1-barber-select.jpg',
              '/screenshots/s2-day-select.jpg',
              '/screenshots/s3-time-select.jpg',
              '/screenshots/s5-confirmed.jpg',
            ]}
          />
        </motion.div>

        {/* Steps — bigger text */}
        <div className="flex flex-col gap-4 flex-1 pt-3">
          {steps.map((s, i) => (
            <motion.div key={i}
              className="card-glass rounded-2xl p-4"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.2, type: 'spring', stiffness: 180 }}>
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-7 h-7 rounded-full bg-blue flex items-center justify-center text-white text-xs font-black flex-shrink-0">
                  {s.num}
                </div>
                {s.num === '3'
                  ? <CheckCircle2 size={20} color="var(--color-success)" strokeWidth={2} aria-hidden="true" />
                  : <span className="text-xl">{s.emoji}</span>}
              </div>
              <p className="text-white font-bold text-base">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div className="mt-6 text-center"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
        <p className="text-muted text-sm">Telegram orqali — hech qanday yuklab olish shart emas</p>
      </motion.div>
    </div>
  )
}
