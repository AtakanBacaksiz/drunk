import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from './Button'
import { isSupabaseConfigured } from '../services/supabase'

export default function HomeScreen({ onCreateRoom, onJoinRoom, onLocalMode, onSettings }) {
  const [view, setView] = useState('home')
  const [name, setName] = useState('')
  const [roomCode, setRoomCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const online = isSupabaseConfigured()

  const handleCreate = async () => {
    if (!name.trim()) return setError('Enter your name')
    setLoading(true)
    setError('')
    try {
      await onCreateRoom(name.trim())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleJoin = async () => {
    if (!name.trim()) return setError('Enter your name')
    if (!roomCode.trim() || roomCode.trim().length !== 4) return setError('Enter a valid 4-letter code')
    setLoading(true)
    setError('')
    try {
      await onJoinRoom(roomCode.trim().toUpperCase(), name.trim())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-full flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm flex flex-col items-center gap-8"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.1 }}
            className="text-7xl mb-4"
          >
            🍻
          </motion.div>
          <h1 className="text-4xl font-black tracking-tight">DRUNK</h1>
          <p className="text-text-dim mt-1">The party game</p>
        </div>

        {view === 'home' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full flex flex-col gap-3"
          >
            {online && (
              <>
                <Button onClick={() => setView('create')} className="w-full">
                  Create Room
                </Button>
                <Button variant="secondary" onClick={() => setView('join')} className="w-full">
                  Join Room
                </Button>
                <div className="flex items-center gap-3 my-2">
                  <div className="flex-1 h-px bg-white/10" />
                  <span className="text-xs text-text-dim">or</span>
                  <div className="flex-1 h-px bg-white/10" />
                </div>
              </>
            )}
            <Button
              variant={online ? 'secondary' : 'primary'}
              onClick={() => setView('local')}
              className="w-full"
            >
              Play on This Device
            </Button>
            {!online && (
              <p className="text-xs text-text-dim text-center mt-2">
                Configure Supabase in .env to enable online multiplayer
              </p>
            )}
          </motion.div>
        )}

        {view === 'create' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={20}
              className="w-full px-4 py-3.5 rounded-2xl bg-surface-light border border-white/10
                text-text placeholder-text-dim focus:outline-none focus:border-accent/50 text-center text-lg"
              autoFocus
            />
            {error && <p className="text-danger text-sm text-center">{error}</p>}
            <Button onClick={handleCreate} disabled={loading} className="w-full">
              {loading ? 'Creating...' : 'Create Room'}
            </Button>
            <Button variant="secondary" onClick={() => { setView('home'); setError('') }} className="w-full">
              Back
            </Button>
          </motion.div>
        )}

        {view === 'join' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={20}
              className="w-full px-4 py-3.5 rounded-2xl bg-surface-light border border-white/10
                text-text placeholder-text-dim focus:outline-none focus:border-accent/50 text-center text-lg"
              autoFocus
            />
            <input
              type="text"
              placeholder="Room code"
              value={roomCode}
              onChange={e => setRoomCode(e.target.value.toUpperCase().slice(0, 4))}
              maxLength={4}
              className="w-full px-4 py-3.5 rounded-2xl bg-surface-light border border-white/10
                text-text placeholder-text-dim focus:outline-none focus:border-accent/50 text-center text-2xl
                tracking-[0.3em] font-mono font-bold uppercase"
            />
            {error && <p className="text-danger text-sm text-center">{error}</p>}
            <Button onClick={handleJoin} disabled={loading} className="w-full">
              {loading ? 'Joining...' : 'Join Room'}
            </Button>
            <Button variant="secondary" onClick={() => { setView('home'); setError('') }} className="w-full">
              Back
            </Button>
          </motion.div>
        )}

        {view === 'local' && (
          <LocalSetup onStart={onLocalMode} onBack={() => setView('home')} />
        )}

        {view === 'home' && (
          <button
            onClick={() => setView('settings')}
            className="text-xs text-text-dim hover:text-accent transition-colors cursor-pointer mt-2"
          >
            ⚙ Game Settings
          </button>
        )}

        {view === 'settings' && (
          <GameSettings onSave={(s) => { onSettings(s); setView('home') }} onBack={() => setView('home')} />
        )}
      </motion.div>
    </div>
  )
}

function LocalSetup({ onStart, onBack }) {
  const [players, setPlayers] = useState(['', ''])
  const [error, setError] = useState('')
  const [settings, setSettings] = useState({
    punishmentMode: false,
    selectionMethod: 'random',
    allowSelfVote: false,
    allowSkip: true,
  })
  const [showSettings, setShowSettings] = useState(false)

  const addPlayer = () => {
    if (players.length >= 12) return
    setPlayers(prev => [...prev, ''])
  }

  const removePlayer = (index) => {
    if (players.length <= 2) return
    setPlayers(prev => prev.filter((_, i) => i !== index))
  }

  const updatePlayer = (index, value) => {
    setPlayers(prev => prev.map((p, i) => i === index ? value : p))
  }

  const handleStart = () => {
    const names = players.map(p => p.trim()).filter(Boolean)
    if (names.length < 2) return setError('Need at least 2 players')
    if (new Set(names).size !== names.length) return setError('Names must be unique')
    onStart(names, settings)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col gap-4">
      <p className="text-sm text-text-dim text-center">Add players (2-12)</p>
      <div className="flex flex-col gap-2 max-h-48 overflow-y-auto">
        {players.map((player, i) => (
          <div key={i} className="flex gap-2">
            <input
              type="text"
              placeholder={`Player ${i + 1}`}
              value={player}
              onChange={e => updatePlayer(i, e.target.value)}
              maxLength={20}
              className="flex-1 px-4 py-3 rounded-xl bg-surface-light border border-white/10
                text-text placeholder-text-dim focus:outline-none focus:border-accent/50 text-center"
              autoFocus={i === 0}
            />
            {players.length > 2 && (
              <button
                onClick={() => removePlayer(i)}
                className="px-3 rounded-xl bg-surface-light border border-white/10 text-text-dim
                  hover:text-danger hover:border-danger/30 transition-colors cursor-pointer"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      <button
        onClick={addPlayer}
        disabled={players.length >= 12}
        className="w-full py-2.5 rounded-xl border-2 border-dashed border-white/10 text-text-dim
          hover:border-accent/30 hover:text-accent transition-colors text-sm disabled:opacity-30 cursor-pointer"
      >
        + Add Player
      </button>

      {/* Punishment Mode quick-toggle */}
      <button
        onClick={() => setShowSettings(s => !s)}
        className="flex items-center justify-between w-full px-4 py-3 rounded-xl bg-surface-light
          border border-white/10 hover:border-white/20 transition-colors cursor-pointer"
      >
        <span className="text-sm font-medium flex items-center gap-2">
          <span>💀</span> Punishment Mode
        </span>
        <div className={`w-10 h-6 rounded-full transition-colors relative ${settings.punishmentMode ? 'bg-accent' : 'bg-white/10'}`}>
          <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${settings.punishmentMode ? 'left-5' : 'left-1'}`} />
        </div>
      </button>

      {showSettings && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="bg-surface-light rounded-2xl border border-white/10 p-4 flex flex-col gap-4"
        >
          <SettingsToggle
            label="Enable Punishment Mode"
            value={settings.punishmentMode}
            onChange={v => setSettings(s => ({ ...s, punishmentMode: v }))}
          />
          {settings.punishmentMode && (
            <>
              <div>
                <p className="text-xs text-text-dim mb-2">Loser selection method</p>
                <div className="flex gap-2">
                  {['random', 'vote', 'rule'].map(method => (
                    <button
                      key={method}
                      onClick={() => setSettings(s => ({ ...s, selectionMethod: method }))}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold capitalize transition-colors cursor-pointer
                        ${settings.selectionMethod === method
                          ? 'bg-accent text-white'
                          : 'bg-bg border border-white/10 text-text-dim hover:border-white/20'
                        }`}
                    >
                      {method === 'random' ? '🎲 Random' : method === 'vote' ? '🗳 Vote' : '⚖️ Rule'}
                    </button>
                  ))}
                </div>
              </div>
              {settings.selectionMethod === 'vote' && (
                <SettingsToggle
                  label="Allow voting for yourself"
                  value={settings.allowSelfVote}
                  onChange={v => setSettings(s => ({ ...s, allowSelfVote: v }))}
                />
              )}
              <SettingsToggle
                label="Allow skipping punishment"
                value={settings.allowSkip}
                onChange={v => setSettings(s => ({ ...s, allowSkip: v }))}
              />
            </>
          )}
        </motion.div>
      )}

      {error && <p className="text-danger text-sm text-center">{error}</p>}
      <Button onClick={handleStart} className="w-full">Start Game</Button>
      <Button variant="secondary" onClick={onBack} className="w-full">Back</Button>
    </motion.div>
  )
}

function SettingsToggle({ label, value, onChange }) {
  return (
    <button
      onClick={() => onChange(!value)}
      className="flex items-center justify-between w-full cursor-pointer"
    >
      <span className="text-sm text-text">{label}</span>
      <div className={`w-10 h-6 rounded-full transition-colors relative flex-shrink-0 ${value ? 'bg-accent' : 'bg-white/10'}`}>
        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${value ? 'left-5' : 'left-1'}`} />
      </div>
    </button>
  )
}

function GameSettings({ onSave, onBack }) {
  const [settings, setSettings] = useState({
    punishmentMode: false,
    selectionMethod: 'random',
    allowSelfVote: false,
    allowSkip: true,
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full flex flex-col gap-5">
      <p className="text-sm text-text-dim text-center">Game Settings</p>

      <div className="bg-surface-light rounded-2xl border border-white/10 p-4 flex flex-col gap-4">
        <SettingsToggle
          label="💀 Punishment Mode"
          value={settings.punishmentMode}
          onChange={v => setSettings(s => ({ ...s, punishmentMode: v }))}
        />
        {settings.punishmentMode && (
          <>
            <div>
              <p className="text-xs text-text-dim mb-2">Loser selection method</p>
              <div className="flex gap-2">
                {['random', 'vote', 'rule'].map(method => (
                  <button
                    key={method}
                    onClick={() => setSettings(s => ({ ...s, selectionMethod: method }))}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold capitalize transition-colors cursor-pointer
                      ${settings.selectionMethod === method
                        ? 'bg-accent text-white'
                        : 'bg-bg border border-white/10 text-text-dim hover:border-white/20'
                      }`}
                  >
                    {method === 'random' ? '🎲 Random' : method === 'vote' ? '🗳 Vote' : '⚖️ Rule'}
                  </button>
                ))}
              </div>
            </div>
            {settings.selectionMethod === 'vote' && (
              <SettingsToggle
                label="Allow voting for yourself"
                value={settings.allowSelfVote}
                onChange={v => setSettings(s => ({ ...s, allowSelfVote: v }))}
              />
            )}
            <SettingsToggle
              label="Allow skipping punishment"
              value={settings.allowSkip}
              onChange={v => setSettings(s => ({ ...s, allowSkip: v }))}
            />
          </>
        )}
      </div>

      <Button onClick={() => onSave(settings)} className="w-full">Save Settings</Button>
      <Button variant="secondary" onClick={onBack} className="w-full">Back</Button>
    </motion.div>
  )
}
