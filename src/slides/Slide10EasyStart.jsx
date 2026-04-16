import { motion } from 'framer-motion'

const steps = [
  {
    num: '01',
    emoji: '📝',
    title: "Ro'yxatdan o'ting",
    sub: 'Telegram orqali 1 daqiqada',
    color: 'var(--color-primary)',
    borderColor: 'rgba(30,111,217,0.5)',
  },
  {
    num: '02',
    emoji: '🏪',
    title: "Do'koningizni sozlang",
    sub: 'Ism, manzil, ish vaqti',
    color: 'var(--color-primary-light)',
    borderColor: 'rgba(59,130,246,0.5)',
  },
  {
    num: '03',
    emoji: '🎉',
    title: 'Bronlarni qabul qiling',
    sub: '24/7 avtomatik — hech narsa qilmasdan',
    color: 'var(--color-success)',
    borderColor: 'rgba(34,197,94,0.5)',
  },
]

export default function Slide10EasyStart() {
  return (
    <div className="relative flex flex-col items-center justify-center h-full bg-bg overflow-hidden px-6 pb-32">
      <div className="absolute inset-0 pointer-events-none bg-blue-glow-center" />

      {/* Title */}
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <p className="text-muted text-xs font-semibold tracking-[0.2em] uppercase mb-2">Boshlash</p>
        <h1 className="font-black leading-tight text-white" style={{ fontSize: 'clamp(30px, 8vw, 44px)' }}>
          3 qadamda<br />
          <span className="text-gradient-blue">tayyor!</span>
        </h1>
        <p className="text-muted text-sm mt-2">Texnik bilim shart emas</p>
      </motion.div>

      {/* Steps */}
      <div className="relative flex flex-col gap-4 w-full max-w-xs mb-8">
        {/* Vertical connector line */}
        <motion.div
          className="absolute left-7 top-10 w-0.5"
          style={{
            height: 'calc(100% - 5rem)',
            background: 'linear-gradient(to bottom, var(--color-primary), var(--color-primary-light), var(--color-success))',
          }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          style2={{ originY: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
        />

        {steps.map((s, i) => (
          <motion.div
            key={i}
            className="flex items-center gap-4 z-10"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35 + i * 0.2, type: 'spring', stiffness: 200 }}
          >
            {/* Step circle */}
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 text-2xl border-2"
              style={{ background: '#111', borderColor: s.borderColor }}
            >
              {s.emoji}
            </div>

            {/* Card */}
            <div className="card-glass rounded-2xl px-4 py-4 flex-1">
              <div className="flex items-baseline gap-2 mb-0.5">
                <span className="text-xs font-black tabular-nums" style={{ color: s.color }}>{s.num}</span>
                <p className="text-white font-bold text-base">{s.title}</p>
              </div>
              <p className="text-muted text-sm">{s.sub}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Closing teaser */}
      <motion.div
        className="text-center px-4"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
      >
        <p className="text-white font-bold text-base">3 qadamda tayyor.</p>
        <p className="text-gradient-blue font-black text-lg">Hoziroq boshlang.</p>
      </motion.div>
    </div>
  )
}
