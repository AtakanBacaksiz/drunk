import { motion } from 'framer-motion'

export default function PlayerList({ players, currentPlayerId, showTurn, currentTurnIndex }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {players.map((player, index) => {
        const isCurrentTurn = showTurn && index === (currentTurnIndex % players.length)
        const isSelf = player.id === currentPlayerId

        return (
          <motion.div
            key={player.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`
              px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2
              transition-all duration-300
              ${isCurrentTurn
                ? 'bg-accent text-white ring-2 ring-accent/50 ring-offset-2 ring-offset-bg'
                : 'bg-surface-light text-text-dim border border-white/5'
              }
            `}
          >
            {player.isHost && <span className="text-xs">👑</span>}
            <span>{player.name}</span>
            {isSelf && <span className="text-[10px] opacity-50">(you)</span>}
          </motion.div>
        )
      })}
    </div>
  )
}
