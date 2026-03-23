import { useState } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import HomeScreen from './components/HomeScreen'
import Lobby from './components/Lobby'
import GameScreen from './components/GameScreen'
import { useRoom } from './hooks/useRoom'

const SCREENS = {
  HOME: 'home',
  LOBBY: 'lobby',
  GAME: 'game',
  LOCAL_GAME: 'local_game',
}

const DEFAULT_SETTINGS = {
  punishmentMode: false,
  selectionMethod: 'random',
  allowSelfVote: false,
  allowSkip: true,
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.HOME)
  const [localPlayers, setLocalPlayers] = useState([])
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const room = useRoom()

  const handleCreateRoom = async (name) => {
    await room.createRoom(name)
    setScreen(SCREENS.LOBBY)
    toast.success('Room created!')
  }

  const handleJoinRoom = async (code, name) => {
    await room.joinRoom(code, name)
    setScreen(SCREENS.LOBBY)
    toast.success('Joined room!')
  }

  const handleLocalMode = (playerNames, gameSettings) => {
    const players = playerNames.map((name, i) => ({
      id: `local-${i}`,
      name,
      isHost: i === 0,
    }))
    setLocalPlayers(players)
    if (gameSettings) setSettings(gameSettings)
    setScreen(SCREENS.LOCAL_GAME)
  }

  const handleStartGame = async () => {
    await room.startGame()
    setScreen(SCREENS.GAME)
  }

  const handleEndGame = () => {
    setScreen(SCREENS.HOME)
    setLocalPlayers([])
    setSettings(DEFAULT_SETTINGS)
    room.setRoom(null)
  }

  const handleLeave = () => {
    setScreen(SCREENS.HOME)
    room.setRoom(null)
  }

  return (
    <div className="min-h-full bg-bg">
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#1e1e2e',
            color: '#f1f1f6',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '1rem',
          },
        }}
      />

      {screen === SCREENS.HOME && (
        <HomeScreen
          onCreateRoom={handleCreateRoom}
          onJoinRoom={handleJoinRoom}
          onLocalMode={handleLocalMode}
          onSettings={setSettings}
        />
      )}

      {screen === SCREENS.LOBBY && room.room && (
        <Lobby
          room={room.room}
          isHost={room.isHost}
          playerId={room.playerId}
          onStart={handleStartGame}
          onLeave={handleLeave}
        />
      )}

      {screen === SCREENS.GAME && room.room && (
        <GameScreen
          players={room.room.players}
          playerId={room.playerId}
          settings={settings}
          onEnd={handleEndGame}
        />
      )}

      {screen === SCREENS.LOCAL_GAME && (
        <GameScreen
          players={localPlayers}
          playerId={localPlayers[0]?.id}
          settings={settings}
          onEnd={handleEndGame}
        />
      )}
    </div>
  )
}
