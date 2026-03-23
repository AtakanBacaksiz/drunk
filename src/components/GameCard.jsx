import { motion, AnimatePresence } from 'framer-motion'
import { getCardTypeLabel } from '../data/cards'

export default function GameCard({ card, isRevealed }) {
  return (
    <div className="w-full max-w-sm mx-auto aspect-[3/4] perspective-1000">
      <AnimatePresence mode="wait">
        {card && isRevealed ? (
          <motion.div
            key={card.text}
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className={`
              w-full h-full rounded-3xl p-6 flex flex-col items-center justify-center
              bg-gradient-to-br ${card.color} shadow-2xl shadow-black/40
              border border-white/10 relative overflow-hidden
            `}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1),transparent)]" />
            <div className="relative z-10 flex flex-col items-center gap-4 text-center">
              <span className="text-5xl">{card.emoji}</span>
              <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                {getCardTypeLabel(card.type)}
              </span>
              <p className="text-xl md:text-2xl font-bold text-white leading-tight">
                {card.text}
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full rounded-3xl bg-surface-light border-2 border-dashed border-white/10
              flex flex-col items-center justify-center gap-3 cursor-pointer"
          >
            <span className="text-6xl opacity-40">🍻</span>
            <span className="text-text-dim text-sm font-medium">Tap to draw</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
