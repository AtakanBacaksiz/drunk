import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'
import { PUNISHMENT_TYPE_META } from '../services/punishmentService'

export default function PunishmentScreen({ loser, punishment, onAccept, onSkip, allowSkip = true }) {
  const [phase, setPhase] = useState('reveal-loser') // 'reveal-loser' | 'reveal-punishment'

  // Auto-advance from loser reveal to punishment reveal after short delay
  useEffect(() => {
    const t = setTimeout(() => setPhase('reveal-punishment'), 1800)
    return () => clearTimeout(t)
  }, [])

  const meta = punishment ? PUNISHMENT_TYPE_META[punishment.type] : null

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6">
      <AnimatePresence mode="wait">

        {/* ── Phase 1: Loser reveal ── */}
        {phase === 'reveal-loser' && (
          <motion.div
            key="loser"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ type: 'spring', bounce: 0.4, duration: 0.6 }}
            className="flex flex-col items-center gap-4 text-center"
          >
            <motion.div
              animate={{ rotate: [0, -8, 8, -8, 8, 0] }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-8xl"
            >
              💀
            </motion.div>
            <p className="text-text-dim text-lg uppercase tracking-widest font-bold">The Loser Is</p>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-6xl font-black text-white leading-none"
            >
              {loser?.name}
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-1 mt-2"
            >
              {[...Array(5)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9 + i * 0.08 }}
                  className="text-2xl"
                >
                  🔥
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* ── Phase 2: Punishment reveal ── */}
        {phase === 'reveal-punishment' && punishment && meta && (
          <motion.div
            key="punishment"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.3, duration: 0.5 }}
            className="w-full max-w-sm flex flex-col items-center gap-6"
          >
            {/* Loser name (smaller, above card) */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="text-text-dim text-sm"
            >
              <span className="text-white font-bold">{loser?.name}</span>'s punishment
            </motion.p>

            {/* Punishment card */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', bounce: 0.35 }}
              className={`
                w-full rounded-3xl p-7 flex flex-col items-center gap-4 text-center
                bg-gradient-to-br ${meta.color} shadow-2xl shadow-black/50
                border border-white/10 relative overflow-hidden
              `}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
              <span className="relative text-5xl">{meta.emoji}</span>
              <span className="relative text-xs font-bold uppercase tracking-widest text-white/60">
                {meta.label} Punishment
              </span>
              <p className="relative text-xl font-bold text-white leading-snug">
                {punishment.text}
              </p>
            </motion.div>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="w-full flex flex-col gap-3"
            >
              <Button onClick={onAccept} className="w-full text-lg">
                Done ✓
              </Button>
              {allowSkip && (
                <button
                  onClick={onSkip}
                  className="text-sm text-text-dim hover:text-text transition-colors cursor-pointer"
                >
                  Skip punishment
                </button>
              )}
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  )
}
