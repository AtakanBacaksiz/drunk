import { useState, useCallback } from 'react'
import { getRandomCard } from '../data/cards'
import { getRandomPunishment } from '../services/punishmentService'

// gameState machine:
//   "playing"         → card drawn / turn active
//   "loserSelection"  → random picks immediately; vote waits for all votes
//   "punishmentReveal"→ loser + punishment shown

export function useGameState(players, settings) {
  const { punishmentMode = false, selectionMethod = 'random', allowSelfVote = false } = settings || {}

  const [currentTurn, setCurrentTurn]         = useState(0)
  const [currentCard, setCurrentCard]         = useState(null)
  const [isRevealed, setIsRevealed]           = useState(false)
  const [gameState, setGameState]             = useState('playing')
  const [loser, setLoser]                     = useState(null)       // player object
  const [votes, setVotes]                     = useState({})         // { voterId: targetId }
  const [currentPunishment, setCurrentPunishment] = useState(null)

  const currentPlayer = players[currentTurn % players.length]

  // ─── Draw card ────────────────────────────────────────────────────────────
  const drawCard = useCallback(() => {
    const card = getRandomCard(currentCard)
    setCurrentCard(card)
    setIsRevealed(true)
  }, [currentCard])

  // ─── After card revealed → move to loser selection or next turn ───────────
  const endTurn = useCallback(() => {
    if (!punishmentMode) {
      setCurrentTurn(t => t + 1)
      setIsRevealed(false)
      setCurrentCard(null)
      return
    }

    if (selectionMethod === 'random') {
      const picked = players[Math.floor(Math.random() * players.length)]
      setLoser(picked)
      setCurrentPunishment(getRandomPunishment(null))
      setGameState('punishmentReveal')
    } else {
      // vote or rule-based → show vote/selection UI
      setGameState('loserSelection')
    }
  }, [punishmentMode, selectionMethod, players])

  // ─── Submit a vote (vote mode) ─────────────────────────────────────────────
  const submitVote = useCallback((voterId, targetId) => {
    setVotes(prev => ({ ...prev, [voterId]: targetId }))
  }, [])

  // ─── Resolve votes → determine loser ──────────────────────────────────────
  const resolveVotes = useCallback((finalVotes) => {
    const tally = {}
    Object.values(finalVotes).forEach(targetId => {
      tally[targetId] = (tally[targetId] || 0) + 1
    })
    const maxVotes = Math.max(...Object.values(tally))
    const tied = Object.keys(tally).filter(id => tally[id] === maxVotes)
    const loserId = tied[Math.floor(Math.random() * tied.length)]
    const loserPlayer = players.find(p => p.id === loserId) || players[0]
    setLoser(loserPlayer)
    setCurrentPunishment(getRandomPunishment(null))
    setGameState('punishmentReveal')
  }, [players])

  // ─── Rule-based: host manually picks the loser ────────────────────────────
  const pickLoser = useCallback((player) => {
    setLoser(player)
    setCurrentPunishment(getRandomPunishment(null))
    setGameState('punishmentReveal')
  }, [])

  // ─── Accept punishment → advance turn ─────────────────────────────────────
  const acceptPunishment = useCallback(() => {
    setLoser(null)
    setVotes({})
    setCurrentPunishment(null)
    setCurrentTurn(t => t + 1)
    setIsRevealed(false)
    setCurrentCard(null)
    setGameState('playing')
  }, [])

  // ─── Skip punishment ──────────────────────────────────────────────────────
  const skipPunishment = acceptPunishment

  // ─── Reset ────────────────────────────────────────────────────────────────
  const resetGame = useCallback(() => {
    setCurrentTurn(0)
    setCurrentCard(null)
    setIsRevealed(false)
    setGameState('playing')
    setLoser(null)
    setVotes({})
    setCurrentPunishment(null)
  }, [])

  return {
    // playing state
    currentTurn,
    currentPlayer,
    currentCard,
    isRevealed,
    gameState,
    // punishment state
    loser,
    votes,
    currentPunishment,
    // actions
    drawCard,
    endTurn,
    submitVote,
    resolveVotes,
    pickLoser,
    acceptPunishment,
    skipPunishment,
    resetGame,
    // config passthrough
    selectionMethod,
    allowSelfVote,
    punishmentMode,
  }
}
