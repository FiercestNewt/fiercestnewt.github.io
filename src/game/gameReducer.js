import { EVENTS } from './events'

const INITIAL_STATS = {
  energy: 70,
  gpa: 70,
  performance: 70,
  stress: 30,
}

const FAIL_MESSAGES = {
  energy: 'You collapsed from exhaustion',
  gpa: 'You failed academically',
  performance: 'You got benched',
  stress: 'You burned out',
}

const clamp = (value) => Math.max(0, Math.min(100, value))

const pickRandomEvent = (pool) => {
  if (!pool.length) {
    return { picked: EVENTS[0], remaining: EVENTS.slice(1) }
  }

  const index = Math.floor(Math.random() * pool.length)
  const picked = pool[index]
  const remaining = pool.filter((_, i) => i !== index)
  return { picked, remaining }
}

const evaluateFailure = (stats) => {
  if (stats.energy <= 0) return FAIL_MESSAGES.energy
  if (stats.gpa <= 0) return FAIL_MESSAGES.gpa
  if (stats.performance <= 0) return FAIL_MESSAGES.performance
  if (stats.stress >= 100) return FAIL_MESSAGES.stress
  return null
}

const getFinishSummary = (stats) => {
  if (stats.stress >= 80) return 'You survived, but at a cost'
  if (stats.gpa <= 40) return 'You struggled academically'
  if (stats.energy >= 55 && stats.gpa >= 55 && stats.performance >= 55 && stats.stress <= 60) {
    return 'You thrived as a student athlete'
  }
  return 'You survived, but at a cost'
}

const buildInitialState = () => {
  const totalRounds = 5 + Math.floor(Math.random() * 3)
  const firstPick = pickRandomEvent(EVENTS)

  return {
    ...INITIAL_STATS,
    currentRound: 1,
    totalRounds,
    status: 'playing',
    outcomeMessage: '',
    history: [],
    currentEvent: firstPick.picked,
    remainingEvents: firstPick.remaining,
  }
}

export const initialState = buildInitialState()

export const gameReducer = (state, action) => {
  switch (action.type) {
    case 'CHOOSE_OPTION': {
      if (state.status !== 'playing') return state

      const choice = action.payload
      const effects = choice.effects ?? {}
      const historyEntry = {
        round: state.currentRound,
        eventTitle: choice.eventTitle,
        choiceText: choice.text,
        effects,
      }
      const updatedStats = {
        energy: clamp(state.energy + (effects.energy ?? 0)),
        gpa: clamp(state.gpa + (effects.gpa ?? 0)),
        performance: clamp(state.performance + (effects.performance ?? 0)),
        stress: clamp(state.stress + (effects.stress ?? 0)),
      }

      const failMessage = evaluateFailure(updatedStats)
      if (failMessage) {
        return {
          ...state,
          ...updatedStats,
          status: 'gameOver',
          outcomeMessage: failMessage,
          history: [historyEntry, ...state.history].slice(0, 6),
        }
      }

      if (state.currentRound >= state.totalRounds) {
        return {
          ...state,
          ...updatedStats,
          status: 'finished',
          outcomeMessage: getFinishSummary(updatedStats),
          history: [historyEntry, ...state.history].slice(0, 6),
        }
      }

      return {
        ...state,
        ...updatedStats,
        history: [historyEntry, ...state.history].slice(0, 6),
      }
    }

    case 'NEXT_ROUND': {
      if (state.status !== 'playing') return state
      if (state.currentRound >= state.totalRounds) return state

      const pool = state.remainingEvents.length ? state.remainingEvents : EVENTS
      const nextPick = pickRandomEvent(pool)

      return {
        ...state,
        currentRound: state.currentRound + 1,
        currentEvent: nextPick.picked,
        remainingEvents: nextPick.remaining,
      }
    }

    case 'GAME_OVER': {
      return {
        ...state,
        status: 'gameOver',
        outcomeMessage: action.payload ?? state.outcomeMessage,
      }
    }

    case 'RESTART': {
      return buildInitialState()
    }

    default:
      return state
  }
}
