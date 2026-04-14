export const EVENTS = [
  {
    title: 'Midterms Week',
    description: 'You have two exams and an away game in the same 48 hours.',
    choices: [
      { text: 'Study on the bus', effects: { gpa: 0.3, energy: -10, stress: 6 } },
      { text: 'Prioritize practice', effects: { performance: 10, gpa: -0.2, stress: 4 } },
      { text: 'Split your time carefully', effects: { gpa: 0.1, performance: 4, energy: -6, stress: 2 } },
    ],
  },
  {
    title: 'Team Lift at 5 AM',
    description: 'Your alarm rings early after a late-night study session.',
    choices: [
      { text: 'Go hard in the weight room', effects: { performance: 9, energy: -12, stress: 4 } },
      { text: 'Sleep in and recover', effects: { energy: 10, performance: -8, stress: -2 } },
      { text: 'Do a lighter session', effects: { performance: 4, energy: -5, stress: 1 } },
    ],
  },
  {
    title: 'Group Project Chaos',
    description: 'Your teammates disappear right before the deadline.',
    choices: [
      { text: 'Carry the project yourself', effects: { gpa: 0.25, stress: 8, energy: -9 } },
      { text: 'Confront your teammates', effects: { stress: 3, performance: -3, gpa: 0.1 } },
      { text: 'Ask professor for an extension', effects: { stress: -4, gpa: -0.1, energy: 3 } },
    ],
  },
    {
    title: 'Party at 7 PM',
    description: 'There is an awesome party at 7pm, but you are exhausted from practice and need to study for a big exam tomorrow.',
    choices: [
      { text: 'Go to the party and have fun', effects: { gpa: -0.25, stress: 8, energy: -9 } },
      { text: 'Sleep ', effects: { stress: 3, performance: -3, gpa: 0.25 } },
      { text: 'Miss the party and study for a little then sleep', effects: { stress: -4, gpa: 0.25, energy: 3 } },
    ],
  },
  {
    title: 'Rivalry Game Night',
    description: 'Campus is electric and everyone expects a big performance.',
    choices: [
      { text: 'Push through every minute', effects: { performance: 12, energy: -12, stress: 6 } },
      { text: 'Play disciplined and steady', effects: { performance: 6, stress: -2, energy: -5 } },
      { text: 'Focus on leadership', effects: { performance: 4, gpa: 0.1, stress: -1 } },
    ],
  },
  {
    title: 'Priority Drill',
    description: 'Coach throws out situations and you have to decide what matters first before the buzzer sounds.',
    kind: 'minigame',
    minigame: {
      type: 'priority-drill',
      label: 'Priority Drill',
      rounds: 5,
      timeLimitMs: 4500,
    },
  },
  {
    title: 'Nutrition Slump',
    description: 'You have skipped real meals for days.',
    choices: [
      { text: 'Meal prep for the week', effects: { energy: 12, stress: -4 } },
      { text: 'Grab fast food between classes', effects: { energy: 4, performance: -4, stress: 1 } },
      { text: 'Ignore it and keep grinding', effects: { performance: 2, energy: -10, stress: 6 } },
    ],
  },
  {
    title: 'Pop Quiz Surprise',
    description: 'Professor announces a quiz at the start of class.',
    choices: [
      { text: 'Trust your notes', effects: { gpa: 0.25, stress: 3 } },
      { text: 'Panic and rush answers', effects: { gpa: -0.25, stress: 8, energy: -3 } },
      { text: 'Stay calm and strategize', effects: { gpa: 0.1, stress: -3, performance: 2 } },
    ],
  },
  {
    title: 'Film Study Session',
    description: 'Coaches offer optional late film review tonight.',
    choices: [
      { text: 'Attend the full session', effects: { performance: 9, energy: -8, stress: 3 } },
      { text: 'Attend half, then study', effects: { performance: 4, gpa: 0.2, energy: -6 } },
      { text: 'Skip for recovery', effects: { energy: 8, performance: -5, stress: -1 } },
    ],
  },
  {
    title: 'Family Weekend',
    description: 'Your family is in town and wants your full attention.',
    choices: [
      { text: 'Spend all weekend with them', effects: { stress: -8, energy: 6, gpa: -0.1 } },
      { text: 'Keep normal routine', effects: { performance: 4, gpa: 0.1, stress: 2 } },
      { text: 'Balance quality time and prep', effects: { stress: -4, gpa: 0.1, performance: 2 } },
    ],
  },
  {
    title: 'Travel Delay',
    description: 'Your return bus gets delayed and you miss evening study time.',
    choices: [
      { text: 'Study as soon as you get back', effects: { gpa: 0.2, energy: -8, stress: 4 } },
      { text: 'Sleep immediately', effects: { energy: 9, gpa: -0.1, stress: -2 } },
      { text: 'Review flashcards quickly', effects: { gpa: 0.1, energy: -3, stress: 1 } },
    ],
  },
  {
    title: 'Captain Calls a Team Meeting',
    description: 'Team morale is shaky after two close losses.',
    choices: [
      { text: 'Step up and motivate', effects: { performance: 7, stress: 2 } },
      { text: 'Keep your head down', effects: { stress: -2, performance: -4 } },
      { text: 'Suggest a reset day', effects: { stress: -6, energy: 4, performance: -2 } },
    ],
  },
  {
    title: 'Late Assignment Reminder',
    description: 'An assignment due at midnight slipped your mind.',
    choices: [
      { text: 'Finish it tonight no matter what', effects: { gpa: 0.25, energy: -9, stress: 7 } },
      { text: 'Take the partial credit', effects: { gpa: -0.1, stress: -2, energy: 3 } },
      { text: 'Ask for grace and explain travel', effects: { gpa: 0.1, stress: -1, performance: 1 } },
    ],
  },
]
