import { useState, useEffect, useCallback } from 'react'
import { createRoom, joinRoom, updateRoom, subscribeToRoom } from '../services/roomService'
import { isSupabaseConfigured } from '../services/supabase'

export function useRoom() {
  const [room, setRoom] = useState(null)
  const [playerId, setPlayerId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const isHost = room?.players?.find(p => p.id === playerId)?.isHost ?? false
  const isOnline = isSupabaseConfigured()

  useEffect(() => {
    if (!room?.id || !isOnline) return
    const unsubscribe = subscribeToRoom(room.id, (updated) => {
      setRoom(updated)
    })
    return unsubscribe
  }, [room?.id, isOnline])

  const handleCreateRoom = useCallback(async (hostName) => {
    setLoading(true)
    setError(null)
    try {
      const data = await createRoom(hostName)
      const host = data.players[0]
      setPlayerId(host.id)
      setRoom(data)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const handleJoinRoom = useCallback(async (code, playerName) => {
    setLoading(true)
    setError(null)
    try {
      const data = await joinRoom(code, playerName)
      setPlayerId(data.playerId)
      setRoom(data)
      return data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const startGame = useCallback(async () => {
    if (!room) return
    if (isOnline) {
      const updated = await updateRoom(room.id, { status: 'playing' })
      setRoom(updated)
    } else {
      setRoom(prev => ({ ...prev, status: 'playing' }))
    }
  }, [room, isOnline])

  const endGame = useCallback(async () => {
    if (!room) return
    if (isOnline) {
      const updated = await updateRoom(room.id, { status: 'lobby', current_turn: 0, current_card: null })
      setRoom(updated)
    } else {
      setRoom(prev => ({ ...prev, status: 'lobby' }))
    }
  }, [room, isOnline])

  return {
    room,
    playerId,
    isHost,
    isOnline,
    loading,
    error,
    createRoom: handleCreateRoom,
    joinRoom: handleJoinRoom,
    startGame,
    endGame,
    setRoom,
  }
}
