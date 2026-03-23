import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Button from './Button'

// selectionMethod: "vote" | "rule"
export default function VoteScreen({
  players,
  currentPlayerId,
  votes,
  onSubmitVote,
  onResolveVotes,
  onPickLoser,
  selectionMethod,
  allowSelfVote = false,
  isHost,
}) {
  const [myVote, setMyVote] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  // Auto-resolve once everyone has voted
  useEffect(() => {
    if (selectionMethod !== 'vote') return
    const eligibleVoters = allowSelfVote ? players : players
    if (eligibleVoters.length > 0 && Object.keys(votes).length >= eligibleVoters.length) {
      onResolveVotes(votes)
    }
  }, [votes, players, selectionMethod, onResolveVotes, allowSelfVote])

  const handleVoteConfirm = () => {
    if (!myVote) return
    onSubmitVote(currentPlayerId, myVote)
    setConfirmed(true)
  }

  const tallyFor = (playerId) => Object.values(votes).filter(v => v === playerId).length
  const totalVotes = Object.keys(votes).length
  const waitingFor = players.length - totalVotes
  const hasVoted = !!votes[currentPlayerId]

  if (selectionMethod === 'rule') {
    // Host manually picks the loser
    return (
      <div className="fixed inset-0 bg-bg/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm flex flex-col items-center gap-6"
        >
          <div className="text-center">
            <span className="text-4xl">⚖️</span>
            <h2 className="text-2xl font-black mt-3">Pick the Loser</h2>
            <p className="text-text-dim text-sm mt-1">
              {isHost ? 'Host picks who lost this round' : 'Waiting for host to decide...'}
            </p>
          </div>

          {isHost ? (
            <div className="w-full flex flex-col gap-3">
              {players.map(player => (
                <motion.button
                  key={player.id}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onPickLoser(player)}
                  className="w-full px-5 py-4 rounded-2xl bg-surface-light border border-white/10
                    hover:border-accent/50 hover:bg-accent/10 transition-all text-left flex items-center gap-3 cursor-pointer"
                >
                  <span className="text-2xl">👤</span>
                  <span className="font-semibold">{player.name}</span>
                  {player.isHost && <span className="text-xs text-text-dim ml-auto">host</span>}
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="flex gap-2 items-center text-text-dim">
              <span className="animate-pulse text-2xl">⏳</span>
              <span>Waiting for host...</span>
            </div>
          )}
        </motion.div>
      </div>
    )
  }

  // Vote mode
  return (
    <div className="fixed inset-0 bg-bg/95 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm flex flex-col items-center gap-6"
      >
        <div className="text-center">
          <span className="text-4xl">🗳️</span>
          <h2 className="text-2xl font-black mt-3">Vote for the Loser</h2>
          <p className="text-text-dim text-sm mt-1">
            {confirmed || hasVoted
              ? `Waiting for ${waitingFor} more vote${waitingFor !== 1 ? 's' : ''}...`
              : 'Who deserves the punishment?'}
          </p>
        </div>

        {/* Vote progress */}
        <div className="w-full bg-surface-light rounded-full h-1.5">
          <motion.div
            className="bg-accent h-1.5 rounded-full"
            animate={{ width: `${(totalVotes / players.length) * 100}%` }}
            transition={{ type: 'spring', bounce: 0 }}
          />
        </div>
        <p className="text-xs text-text-dim -mt-4">{totalVotes}/{players.length} voted</p>

        {/* Player cards */}
        <div className="w-full flex flex-col gap-3">
          <AnimatePresence>
            {players.map(player => {
              const isSelf = player.id === currentPlayerId
              const isDisabled = (isSelf && !allowSelfVote) || confirmed || hasVoted
              const isSelected = myVote === player.id
              const voteCount = tallyFor(player.id)

              return (
                <motion.button
                  key={player.id}
                  layout
                  whileTap={isDisabled ? {} : { scale: 0.97 }}
                  onClick={() => !isDisabled && setMyVote(player.id)}
                  disabled={isDisabled}
                  className={`
                    w-full px-5 py-4 rounded-2xl border transition-all text-left
                    flex items-center gap-3 cursor-pointer
                    ${isSelected
                      ? 'bg-accent/20 border-accent text-white'
                      : 'bg-surface-light border-white/10 text-text'}
                    ${isDisabled && !isSelected ? 'opacity-50 cursor-not-allowed' : ''}
                    ${isSelf && !allowSelfVote ? 'opacity-30' : ''}
                  `}
                >
                  <span className="text-xl">{isSelected ? '✓' : '👤'}</span>
                  <span className="font-semibold flex-1">{player.name}</span>
                  {isSelf && <span className="text-xs text-text-dim">(you)</span>}
                  {(confirmed || hasVoted) && voteCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="text-xs bg-accent/20 text-accent px-2 py-0.5 rounded-full"
                    >
                      {voteCount} vote{voteCount !== 1 ? 's' : ''}
                    </motion.span>
                  )}
                </motion.button>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Confirm button — only before voting */}
        {!confirmed && !hasVoted && (
          <Button
            onClick={handleVoteConfirm}
            disabled={!myVote}
            className="w-full"
          >
            Confirm Vote
          </Button>
        )}

        {(confirmed || hasVoted) && (
          <p className="text-text-dim text-sm animate-pulse">Vote locked in ✓</p>
        )}
      </motion.div>
    </div>
  )
}
