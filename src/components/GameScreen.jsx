import { motion } from 'framer-motion'
import Button from './Button'
import GameCard from './GameCard'
import PlayerList from './PlayerList'
import VoteScreen from './VoteScreen'
import PunishmentScreen from './PunishmentScreen'
import { useGameState } from '../hooks/useGameState'

export default function GameScreen({ players, playerId, settings, onEnd }) {
  const isHost = players.find(p => p.id === playerId)?.isHost ?? false

  const {
    currentTurn,
    currentPlayer,
    currentCard,
    isRevealed,
    gameState,
    loser,
    votes,
    currentPunishment,
    drawCard,
    endTurn,
    submitVote,
    resolveVotes,
    pickLoser,
    acceptPunishment,
    skipPunishment,
    selectionMethod,
    allowSelfVote,
    punishmentMode,
  } = useGameState(players, settings)

  return (
    <div className="min-h-full flex flex-col p-4 pb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onEnd}
          className="text-sm text-text-dim hover:text-text transition-colors cursor-pointer"
        >
          ← End
        </button>
        <div className="flex items-center gap-3">
          {punishmentMode && (
            <span className="text-xs bg-danger/20 text-danger border border-danger/20 px-2 py-0.5 rounded-full">
              Punishment Mode
            </span>
          )}
          <span className="text-xs text-text-dim font-mono">
            Round {Math.floor(currentTurn / players.length) + 1}
          </span>
        </div>
      </div>

      {/* Players */}
      <div className="mb-6">
        <PlayerList
          players={players}
          currentPlayerId={playerId}
          showTurn
          currentTurnIndex={currentTurn}
        />
      </div>

      {/* Current Player Banner */}
      <motion.div
        key={currentPlayer?.name}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-center mb-6"
      >
        <p className="text-text-dim text-sm">It's</p>
        <p className="text-2xl font-bold text-accent">{currentPlayer?.name}'s turn</p>
      </motion.div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center mb-6">
        <div onClick={!isRevealed ? drawCard : undefined} className="w-full">
          <GameCard card={currentCard} isRevealed={isRevealed} />
        </div>
      </div>

      {/* Actions */}
      <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
        {!isRevealed ? (
          <Button onClick={drawCard} className="w-full text-lg">
            Draw Card
          </Button>
        ) : (
          <Button onClick={endTurn} className="w-full text-lg">
            {punishmentMode ? 'Pick a Loser →' : 'Next Turn →'}
          </Button>
        )}
      </div>

      {/* ── Loser Selection overlay ── */}
      {gameState === 'loserSelection' && (
        <VoteScreen
          players={players}
          currentPlayerId={playerId}
          votes={votes}
          onSubmitVote={submitVote}
          onResolveVotes={resolveVotes}
          onPickLoser={pickLoser}
          selectionMethod={selectionMethod}
          allowSelfVote={allowSelfVote}
          isHost={isHost}
        />
      )}

      {/* ── Punishment Reveal overlay ── */}
      {gameState === 'punishmentReveal' && (
        <PunishmentScreen
          loser={loser}
          punishment={currentPunishment}
          onAccept={acceptPunishment}
          onSkip={skipPunishment}
          allowSkip={settings?.allowSkip ?? true}
        />
      )}
    </div>
  )
}
