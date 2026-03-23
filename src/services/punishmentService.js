const punishments = [
  // funny
  { type: 'funny', text: 'Let someone post a message from your phone.' },
  { type: 'funny', text: 'Do your best impression of someone in the room. Group decides if it passes.' },
  { type: 'funny', text: 'Text your most recent contact a random emoji — no explanation.' },
  { type: 'funny', text: 'Speak in an accent chosen by the group for the next 3 rounds.' },
  { type: 'funny', text: 'Let the group change your profile picture for 10 minutes.' },
  { type: 'funny', text: 'Narrate everything you do out loud for the next 2 rounds.' },
  { type: 'funny', text: 'Wear something embarrassing on your head for the next round.' },
  { type: 'funny', text: 'Do a 15-second stand-up comedy routine. Right now.' },
  { type: 'funny', text: 'Let someone pick a song you must listen to on full volume for 30 seconds.' },
  { type: 'funny', text: 'Do your best catwalk across the room.' },

  // extreme
  { type: 'extreme', text: 'Finish your entire drink.' },
  { type: 'extreme', text: 'Take 3 sips every time someone says your name this round.' },
  { type: 'extreme', text: 'You are the "drink butler" — refill anyone\'s drink on demand for 2 rounds.' },
  { type: 'extreme', text: 'Down your drink OR answer a truth chosen by the group.' },
  { type: 'extreme', text: 'Add something to your drink chosen by the person to your right.' },
  { type: 'extreme', text: 'No hands — drink without using your hands this round.' },
  { type: 'extreme', text: 'Swap drinks with the person who voted for you (or a random player).' },
  { type: 'extreme', text: 'Drink every time you speak for the next 2 rounds.' },
  { type: 'extreme', text: 'Pour a shot and pass it — last person to pass it must drink it.' },
  { type: 'extreme', text: 'Everyone gives you one rule to follow for the rest of the game.' },

  // social
  { type: 'social', text: 'Call someone not in the room and tell them you miss them.' },
  { type: 'social', text: 'Send a voice note to someone saying "I need to tell you something" then hang up.' },
  { type: 'social', text: 'Post a story with a caption chosen by the group.' },
  { type: 'social', text: 'DM your crush (or last crush) a gif. Group picks the gif.' },
  { type: 'social', text: 'Read your most recent DM conversation out loud to the group.' },
  { type: 'social', text: 'Describe the last person you dated using only emojis. Group guesses who.' },
  { type: 'social', text: 'Let the group write and send a tweet/post from your account.' },
  { type: 'social', text: 'Send a wholesome compliment to 3 people in your contacts right now.' },
  { type: 'social', text: 'Share your screen for 60 seconds. No hiding anything.' },
  { type: 'social', text: 'Let the group write your next Instagram bio. Must stay for 24 hours.' },
]

export function getRandomPunishment(previous) {
  let p
  do {
    p = punishments[Math.floor(Math.random() * punishments.length)]
  } while (previous && p.text === previous.text)
  return p
}

export const PUNISHMENT_TYPE_META = {
  funny:   { label: 'Funny',   color: 'from-yellow-500 to-amber-600',   emoji: '😂' },
  extreme: { label: 'Extreme', color: 'from-red-600 to-rose-700',       emoji: '💀' },
  social:  { label: 'Social',  color: 'from-blue-600 to-indigo-700',    emoji: '📱' },
}

export default punishments
