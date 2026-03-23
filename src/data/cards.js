const cards = [
  // Questions
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'What is the most embarrassing thing you have done while drunk?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'Who in this room would survive the longest in a zombie apocalypse?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'What is your most controversial food opinion?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'If you could swap lives with someone in this room for a day, who would it be?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'What is the worst date you have ever been on?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'What is a secret talent nobody here knows about?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'If you had to delete all social media except one, which would you keep?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'What is the weirdest thing in your search history?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'Who here do you think has the wildest hidden life?' },
  { type: 'question', color: 'from-purple-600 to-indigo-700', emoji: '🤔', text: 'What is a hill you will absolutely die on?' },

  // Dares
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Take 2 sips and do your best celebrity impression.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Let the group go through your last 10 photos or drink 3 sips.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Call the 3rd contact in your phone and sing happy birthday.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Do a dramatic reading of your last sent text message.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Speak in an accent for the next 3 rounds or drink.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Post a story right now or take 3 sips.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Do 10 push-ups or finish your drink.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Let someone send a text from your phone or drink 4 sips.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Dance for 15 seconds with no music.' },
  { type: 'dare', color: 'from-red-600 to-orange-600', emoji: '🔥', text: 'Keep a straight face while everyone tries to make you laugh. Fail = drink.' },

  // Rules
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'New rule: No one can say "drink" for the rest of the game. Violators drink.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Thumb Master! Place your thumb on the table at any time. Last person to do it drinks.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'For the next 3 rounds, everyone must speak in questions only. Statements = drink.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Pick a mate. They drink whenever you drink for the rest of the game.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Waterfall! Everyone starts drinking. You can only stop when the person before you stops.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Category time! Current player picks a category. Go around until someone fails. They drink.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Rhyme time! Say a word. Go around rhyming. First to fail drinks.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Everyone with a phone on the table drinks right now.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Floor is lava! Last person to raise their feet drinks.' },
  { type: 'rule', color: 'from-emerald-600 to-teal-600', emoji: '📜', text: 'Most likely to... Current player asks, everyone points. Person with most votes drinks.' },

  // Wildcards
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Everyone drinks!' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'You are safe! Pick someone else to drink.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Hot seat! Everyone asks you one question. Refuse to answer = drink.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Reverse! The turn order is now reversed.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Double trouble! Next card applies to two players.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Never have I ever... Current player starts. Three fingers down and you drink.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Social! Everyone clinks and drinks together.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Truth or drink! The group asks you one truth. Refuse = drink twice.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Staring contest with the player to your left. Loser drinks.' },
  { type: 'wildcard', color: 'from-yellow-500 to-amber-600', emoji: '🎲', text: 'Make a rule that lasts the entire game. Breaking it = drink.' },
]

export function getRandomCard(previous) {
  let card
  do {
    card = cards[Math.floor(Math.random() * cards.length)]
  } while (previous && card.text === previous.text)
  return card
}

export function getCardTypeLabel(type) {
  const labels = { question: 'Question', dare: 'Dare', rule: 'Rule', wildcard: 'Wildcard' }
  return labels[type] || type
}

export default cards
