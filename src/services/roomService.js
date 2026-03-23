import { supabase, isSupabaseConfigured } from './supabase'

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ'
  let code = ''
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)]
  }
  return code
}

export async function createRoom(hostName) {
  const code = generateRoomCode()

  if (!isSupabaseConfigured()) {
    return { code, players: [{ id: crypto.randomUUID(), name: hostName, isHost: true }] }
  }

  const roomData = {
    code,
    host_name: hostName,
    players: [{ id: crypto.randomUUID(), name: hostName, isHost: true }],
    status: 'lobby',
    current_turn: 0,
    current_card: null,
    created_at: new Date().toISOString(),
  }

  const { data, error } = await supabase
    .from('rooms')
    .insert(roomData)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function joinRoom(code, playerName) {
  if (!isSupabaseConfigured()) {
    throw new Error('Supabase not configured. Use local mode instead.')
  }

  const { data: room, error: fetchError } = await supabase
    .from('rooms')
    .select('*')
    .eq('code', code.toUpperCase())
    .eq('status', 'lobby')
    .single()

  if (fetchError || !room) throw new Error('Room not found or game already started.')

  const newPlayer = { id: crypto.randomUUID(), name: playerName, isHost: false }
  const updatedPlayers = [...room.players, newPlayer]

  const { error: updateError } = await supabase
    .from('rooms')
    .update({ players: updatedPlayers })
    .eq('id', room.id)

  if (updateError) throw updateError

  return { ...room, players: updatedPlayers, playerId: newPlayer.id }
}

export async function updateRoom(roomId, updates) {
  if (!isSupabaseConfigured()) return updates

  const { data, error } = await supabase
    .from('rooms')
    .update(updates)
    .eq('id', roomId)
    .select()
    .single()

  if (error) throw error
  return data
}

export function subscribeToRoom(roomId, callback) {
  if (!isSupabaseConfigured()) return () => {}

  const channel = supabase
    .channel(`room:${roomId}`)
    .on('postgres_changes', {
      event: 'UPDATE',
      schema: 'public',
      table: 'rooms',
      filter: `id=eq.${roomId}`,
    }, (payload) => {
      callback(payload.new)
    })
    .subscribe()

  return () => supabase.removeChannel(channel)
}
