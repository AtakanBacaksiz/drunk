import { useState, useCallback } from 'react'
import { getRandomCard } from '../data/cards'

export function useGame(players) {
  const [currentTurn, setCurrentTurn] = useState(0)
  const [currentCard, setCurrentCard] = useState(null)
  const [isRevealed, setIsRevealed] = useState(false)
  const [history, setHistory] = useState([])

  const currentPlayer = players[currentTurn % players.length]

  const drawCard = useCallback(() => {
    const card = getRandomCard(currentCard)
    setCurrentCard(card)
    setIsRevealed(true)
    setHistory(prev => [...prev, { player: currentPlayer, card }])
  }, [currentCard, currentPlayer])

  const nextTurn = useCallback(() => {
    setCurrentTurn(prev => prev + 1)
    setIsRevealed(false)
    setCurrentCard(null)
  }, [])

  const resetGame = useCallback(() => {
    setCurrentTurn(0)
    setCurrentCard(null)
    setIsRevealed(false)
    setHistory([])
  }, [])

  return {
    currentTurn,
    currentPlayer,
    currentCard,
    isRevealed,
    history,
    drawCard,
    nextTurn,
    resetGame,
  }
}
