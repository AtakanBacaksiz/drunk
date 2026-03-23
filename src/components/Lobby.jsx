import { motion } from 'framer-motion'
import Button from './Button'
import PlayerList from './PlayerList'

export default function Lobby({ room, isHost, playerId, onStart, onLeave }) {
  const code = room.code

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm flex flex-col items-center gap-8"
      >
        <div className="text-center">
          <p className="text-sm text-text-dim mb-2">Room Code</p>
          <div className="flex items-center justify-center gap-2">
            {code.split('').map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="w-14 h-16 rounded-xl bg-surface-light border border-white/10
                  flex items-center justify-center text-3xl font-mono font-bold text-accent"
              >
                {char}
              </motion.span>
            ))}
          </div>
          <button
            onClick={() => navigator.clipboard.writeText(code)}
            className="mt-3 text-xs text-text-dim hover:text-accent transition-colors cursor-pointer"
          >
            Tap to copy
          </button>
        </div>

        <div className="w-full">
          <p className="text-sm text-text-dim mb-3 text-center">
            Players ({room.players.length})
          </p>
          <PlayerList players={room.players} currentPlayerId={playerId} />
        </div>

        {room.players.length < 2 && (
          <p className="text-text-dim text-sm text-center animate-pulse">
            Waiting for more players to join...
          </p>
        )}

        <div className="w-full flex flex-col gap-3">
          {isHost && (
            <Button
              onClick={onStart}
              disabled={room.players.length < 2}
              className="w-full"
            >
              Start Game
            </Button>
          )}
          {!isHost && (
            <p className="text-text-dim text-sm text-center animate-pulse">
              Waiting for host to start...
            </p>
          )}
          <Button variant="secondary" onClick={onLeave} className="w-full">
            Leave
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
