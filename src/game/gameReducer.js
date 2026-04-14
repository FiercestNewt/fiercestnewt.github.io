import { EVENTS } from './events'

const INITIAL_STATS = {
  energy: 70,
  gpa: 3.25,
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
const clampGPA = (value) => Math.max(0, Math.min(4.0, value))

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
  if (stats.energy <= 15) return FAIL_MESSAGES.energy
  if (stats.gpa <= 2.0) return FAIL_MESSAGES.gpa
  if (stats.performance <= 25) return FAIL_MESSAGES.performance
  if (stats.stress >= 75) return FAIL_MESSAGES.stress
  return null
}

const resolveNextEvent = (state) => {
  const pool = state.remainingEvents.length ? state.remainingEvents : EVENTS
  const nextPick = pickRandomEvent(pool)

  return {
    ...state,
    currentRound: state.currentRound + 1,
    currentEvent: nextPick.picked,
    remainingEvents: nextPick.remaining,
  }
}

const getFinishSummary = (stats) => {
  if (stats.stress >= 80) return 'You survived, but at a cost'
  if (stats.gpa <= 2.5) return 'You struggled academically'
  if (stats.energy >= 55 && stats.gpa >= 3.0 && stats.performance >= 55 && stats.stress <= 60) {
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
    case 'CHOOSE_OPTION':
    case 'RESOLVE_TURN': {
      if (state.status !== 'playing') return state

      const payload = action.payload ?? {}
      const effects = payload.effects ?? {}
      const historyEntry = {
        round: state.currentRound,
        eventTitle: payload.eventTitle ?? state.currentEvent.title,
        choiceText: payload.choiceText ?? payload.text ?? 'Unknown decision',
        effects,
      }
      const updatedStats = {
        energy: clamp(state.energy + (effects.energy ?? 0)),
        gpa: clampGPA(state.gpa + (effects.gpa ?? 0)),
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

      const nextState = resolveNextEvent({ ...state, ...updatedStats })

      return {
        ...state,
        ...updatedStats,
        currentRound: nextState.currentRound,
        currentEvent: nextState.currentEvent,
        remainingEvents: nextState.remainingEvents,
        history: [historyEntry, ...state.history].slice(0, 6),
      }
    }

    case 'NEXT_ROUND': {
      if (state.status !== 'playing') return state
      if (state.currentRound >= state.totalRounds) return state

      const nextState = resolveNextEvent(state)

      return nextState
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
