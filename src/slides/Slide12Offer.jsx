import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronLeft, ChevronRight, Shield } from 'lucide-react'

const SECTIONS = [
  {
    id: 'system',
    tag: 'ASOSIY TIZIM',
    emoji: '💼',
    color: '#3b82f6',
    border: 'rgba(59,130,246,0.30)',
    bg: 'rgba(59,130,246,0.07)',
    glow: 'rgba(30,111,217,0.20)',
    type: 'checklist',
    items: [
      "24/7 avtomatik bron tizimi",
      "Kelmaydiganlarni kamaytiradigan aqlli eslatmalar",
      "Mijozlar o'zlari yoziladi — qo'ng'iroq yo'q",
      "To'liq jadval + xodimlar nazorati",
      "Telegram ichida hamma narsa",
    ],
  },
  {
    id: 'bonus',
    tag: 'BONUS STACK',
    emoji: '🎁',
    subtitle: 'Bu yerda qaror qilinadi',
    color: '#f59e0b',
    border: 'rgba(245,158,11,0.30)',
    bg: 'rgba(245,158,11,0.07)',
    glow: 'rgba(245,158,11,0.16)',
    type: 'emoji-list',
    items: [
      { emoji: '⚙️', text: "To'liq bepul o'rnatish — 0 dan ishga tushiramiz" },
      { emoji: '📄', text: "Siz uchun tayyor booking sahifasi" },
      { emoji: '👥', text: "Xodimlarni tizimga ulab beramiz" },
      { emoji: '✨', text: "Xizmatlaringizni professional joylashtirib beramiz" },
    ],
  },
  {
    id: 'growth',
    tag: 'GROWTH SYSTEM',
    emoji: '📈',
    subtitle: 'KILLER PART',
    color: '#a855f7',
    border: 'rgba(168,85,247,0.30)',
    bg: 'rgba(168,85,247,0.07)',
    glow: 'rgba(168,85,247,0.16)',
    type: 'emoji-list',
    items: [
      { emoji: '🗺️', text: "Tizim ichidagi katalogga qo'shamiz — kelajak trafik" },
      { emoji: '📣', text: "Siz uchun reklama yuritamiz — bizning hisobimizdan" },
      { emoji: '🌊', text: "Yangi mijoz oqimini ochamiz" },
    ],
  },
  {
    id: 'results',
    tag: 'NATIJA',
    emoji: '🎯',
    color: '#22c55e',
    border: 'rgba(34,197,94,0.30)',
    bg: 'rgba(34,197,94,0.07)',
    glow: 'rgba(34,197,94,0.16)',
    type: 'stats',
    stats: [
      { value: '-30–50%', label: "kelmay qolishlar" },
      { value: '+20–40%', label: "to'ldirilgan vaqt" },
      { value: "Ko'proq", label: "har kuni yangi mijozlar" },
      { value: "Kamroq", label: "stress, ko'proq vaqt" },
    ],
  },
  {
    id: 'close',
    tag: 'BOSHLANG',
    emoji: '⚡',
    color: '#60a5fa',
    border: 'rgba(96,165,250,0.30)',
    bg: 'rgba(30,111,217,0.07)',
    glow: 'rgba(30,111,217,0.22)',
    type: 'close',
  },
]

const slideVariants = {
  enter: (d) => ({ x: d > 0 ? '65%' : '-65%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d) => ({ x: d > 0 ? '-65%' : '65%', opacity: 0 }),
}

export default function Slide12Offer({ onBack }) {
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const touchX = useRef(null)
  const touchY = useRef(null)

  const go = (next) => {
    if (next < 0 || next >= SECTIONS.length) return
    setDir(next > idx ? 1 : -1)
    setIdx(next)
  }

  const handleTouchStart = (e) => {
    e.stopPropagation()
    touchX.current = e.touches[0].clientX
    touchY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    e.stopPropagation()
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    const dy = e.changedTouches[0].clientY - touchY.current
    touchX.current = null
    touchY.current = null
    if (Math.abs(dx) > Math.abs(dy) * 1.5 && Math.abs(dx) > 55) {
      if (dx < 0) go(idx + 1)
      else if (idx > 0) go(idx - 1)
      else onBack?.()
    }
  }

  const s = SECTIONS[idx]
  const isLast = idx === SECTIONS.length - 1

  return (
    <div
      className="relative flex flex-col h-full bg-bg overflow-hidden px-5 pb-32"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Ambient glow — shifts color per section */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: `radial-gradient(ellipse at 50% 20%, ${s.glow} 0%, transparent 55%)`,
        }}
        transition={{ duration: 0.55 }}
      />

      {/* ════ FIXED HEADER ════ */}
      <div className="flex-shrink-0 pt-5 pb-3">
        <motion.div
          className="flex items-center justify-center mb-3"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div
            className="flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(30,111,217,0.12)', border: '1px solid rgba(30,111,217,0.3)' }}
          >
            <span className="text-gradient-blue text-xs font-black tracking-[0.2em] uppercase" style={{ fontFamily: "'Sora', sans-serif" }}>
              Maxsus Taklif
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="text-center font-black text-white leading-snug"
          style={{ fontSize: 'clamp(20px, 5.5vw, 28px)', fontFamily: "'Sora', sans-serif" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
        >
          30 kun ichida barber shopingizni<br />
          <span className="text-gradient-blue">to'liq avtomatlashtiramiz</span>
        </motion.h1>

        <motion.div
          className="mt-2.5 flex items-center justify-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Shield size={13} color="#22c55e" strokeWidth={2.5} aria-hidden="true" />
          <p className="text-green-400 text-xs font-semibold">
            Qoniqmasangiz — pulingizni qaytarib oling
          </p>
        </motion.div>

        <div
          className="mt-3 h-px"
          style={{ background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.10),transparent)' }}
        />
      </div>

      {/* ════ SECTION DOTS ════ */}
      <div className="flex-shrink-0 flex items-center justify-center gap-2 py-2.5">
        {SECTIONS.map((sec, i) => (
          <motion.button
            key={sec.id}
            onClick={() => go(i)}
            animate={{
              width: i === idx ? 28 : 8,
              background: i === idx ? s.color : 'rgba(255,255,255,0.18)',
            }}
            transition={{ duration: 0.28 }}
            className="h-2 rounded-full"
            aria-label={`${i + 1}-bo'lim`}
          />
        ))}
      </div>

      {/* ════ ANIMATED CONTENT ════ */}
      <div className="flex-1 min-h-0 relative overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={idx}
            custom={dir}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="absolute inset-0 flex flex-col"
          >
            {/* Section header */}
            <div className="flex items-center gap-3 mb-3 flex-shrink-0">
              <span className="text-2xl">{s.emoji}</span>
              <div>
                <p
                  className="font-black tracking-[0.12em] uppercase"
                  style={{ color: s.color, fontSize: '0.8rem', fontFamily: "'Sora', sans-serif" }}
                >
                  {s.tag}
                </p>
                {s.subtitle && (
                  <p className="text-white/60 text-xs font-semibold mt-0.5">{s.subtitle}</p>
                )}
              </div>
            </div>

            {/* Content card */}
            <div
              className="flex-1 rounded-2xl px-4 py-4 overflow-y-auto"
              style={{ background: s.bg, border: `1px solid ${s.border}` }}
            >
              {/* CHECKLIST */}
              {s.type === 'checklist' && (
                <div className="flex flex-col gap-4">
                  {s.items.map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 }}
                    >
                      <CheckCircle2
                        size={18}
                        strokeWidth={2.5}
                        style={{ color: s.color, flexShrink: 0, marginTop: 3 }}
                        aria-hidden="true"
                      />
                      <p className="text-white font-semibold text-base leading-snug">{item}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* EMOJI LIST */}
              {s.type === 'emoji-list' && (
                <div className="flex flex-col gap-4">
                  {s.items.map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.09 }}
                    >
                      <span className="text-xl flex-shrink-0 leading-none mt-0.5">{item.emoji}</span>
                      <p className="text-white font-semibold text-base leading-snug">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* STATS GRID */}
              {s.type === 'stats' && (
                <div className="grid grid-cols-2 gap-3">
                  {s.stats.map((stat, i) => (
                    <motion.div
                      key={i}
                      className="rounded-xl p-4 text-center"
                      style={{ background: 'rgba(0,0,0,0.25)' }}
                      initial={{ opacity: 0, scale: 0.82 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.09, type: 'spring', stiffness: 220 }}
                    >
                      <p
                        className="font-black text-xl leading-none"
                        style={{ color: s.color, fontFamily: "'Sora', sans-serif" }}
                      >
                        {stat.value}
                      </p>
                      <p className="text-white/70 text-xs mt-2 leading-tight font-medium">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* CLOSE — guarantee + hook, no CTA (NavButtons handles it) */}
              {s.type === 'close' && (
                <div className="flex flex-col gap-4">
                  {/* Guarantee card */}
                  <motion.div
                    className="flex items-start gap-3 p-4 rounded-xl"
                    style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.28)' }}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 }}
                  >
                    <Shield size={22} color="#22c55e" strokeWidth={2} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="text-white font-bold text-base" style={{ fontFamily: "'Sora', sans-serif" }}>
                        30 kun kafolat
                      </p>
                      <p className="text-white/65 text-sm mt-1 leading-snug">
                        Natija yo'q bo'lsa — pulingizni qaytaramiz. Hech qanday savol yo'q.
                      </p>
                    </div>
                  </motion.div>

                  {/* Closing hook — 3 punchy lines */}
                  {[
                    "Ko'proq mijoz kerakmi?",
                    "Kamroq stress kerakmi?",
                    "Jadvalingiz ustida nazorat kerakmi?",
                  ].map((line, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: s.color }}
                      />
                      <p className="text-white font-semibold text-base">{line}</p>
                    </motion.div>
                  ))}

                  <motion.p
                    className="text-white/50 text-sm text-center mt-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.55 }}
                  >
                    Pastdagi tugmani bosing →
                  </motion.p>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ════ INTERNAL NAV — always same layout ════ */}
      <div className="flex-shrink-0 flex items-center justify-between pt-3 gap-3">
        {/* Back — always visible */}
        <motion.button
          onClick={() => idx > 0 ? go(idx - 1) : onBack?.()}
          className="flex items-center gap-1.5 px-4 rounded-xl"
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.10)',
            minHeight: 'var(--touch-min)',
          }}
          whileTap={{ scale: 0.94 }}
          aria-label="Oldingi bo'lim"
        >
          <ChevronLeft size={16} color="white" strokeWidth={2} aria-hidden="true" />
          <span className="text-white/70 text-xs font-semibold">Orqaga</span>
        </motion.button>

        {/* Section counter — always centered */}
        <p className="text-muted text-xs font-semibold tabular-nums flex-shrink-0">
          {idx + 1} / {SECTIONS.length}
        </p>

        {/* Next — always occupies same space; hidden (not removed) on last section */}
        <motion.button
          onClick={() => go(idx + 1)}
          disabled={isLast}
          className="flex items-center gap-1.5 px-4 rounded-xl"
          style={{
            background: isLast ? 'rgba(255,255,255,0.06)' : s.bg,
            border: `1px solid ${isLast ? 'rgba(255,255,255,0.10)' : s.border}`,
            minHeight: 'var(--touch-min)',
            visibility: isLast ? 'hidden' : 'visible',
          }}
          whileTap={{ scale: 0.94 }}
          aria-label="Keyingi bo'lim"
          aria-hidden={isLast}
        >
          <span className="text-xs font-semibold" style={{ color: s.color }}>Keyingi</span>
          <ChevronRight size={16} strokeWidth={2} style={{ color: s.color }} aria-hidden="true" />
        </motion.button>
      </div>
    </div>
  )
}
