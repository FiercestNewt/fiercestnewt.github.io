import { useEffect, useReducer, useRef, useState } from 'react'
import EndScreen from './components/EndScreen'
import EventCard from './components/EventCard'
import MiniGame from './components/MiniGame'
import StatBar from './components/StatBar'
import { gameReducer, initialState } from './game/gameReducer'
import { playChoiceSound, playOutcomeSound, startBackgroundMusic, stopBackgroundMusic } from './utils/sound'

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const previousStatusRef = useRef(state.status)
  const [musicEnabled, setMusicEnabled] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem('music-enabled') === 'true'
  })

  useEffect(() => {
    const previousStatus = previousStatusRef.current
    if (state.status !== previousStatus && (state.status === 'finished' || state.status === 'gameOver')) {
      playOutcomeSound(state.status)
    }
    previousStatusRef.current = state.status
  }, [state.status])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('music-enabled', String(musicEnabled))
    }

    if (musicEnabled) {
      void startBackgroundMusic()
    } else {
      stopBackgroundMusic()
    }

    return () => {
      stopBackgroundMusic()
    }
  }, [musicEnabled])

  const handleChoice = (choice) => {
    playChoiceSound(choice.effects)
    dispatch({
      type: 'RESOLVE_TURN',
      payload: {
        eventTitle: state.currentEvent.title,
        choiceText: choice.text,
        effects: choice.effects,
      },
    })
  }

  const handleMiniGameComplete = (result) => {
    playChoiceSound(result.effects)
    dispatch({
      type: 'RESOLVE_TURN',
      payload: {
        eventTitle: state.currentEvent.title,
        choiceText: result.choiceText,
        effects: result.effects,
      },
    })
  }

  const progressPercent = Math.round((state.currentRound / state.totalRounds) * 100)

  const statConfig = [
    { key: 'energy', label: 'Energy', colorClass: 'bg-emerald-500', maxValue: 100 },
    {
      key: 'gpa',
      label: 'GPA',
      colorClass: 'bg-sky-500',
      maxValue: 4,
      formatValue: (value) => value.toFixed(2),
    },
    { key: 'performance', label: 'Performance', colorClass: 'bg-yellow-500', maxValue: 100 },
    { key: 'stress', label: 'Stress', colorClass: 'bg-rose-500', maxValue: 100 },
  ]

  const formatEffect = (value, stat) => {
    const normalized = stat === 'gpa' ? Number(value).toFixed(2) : `${value}`
    return value > 0 ? `+${normalized}` : normalized
  }

  const effectOrder = ['energy', 'gpa', 'performance', 'stress']
  const currentEventIsMinigame = state.currentEvent?.kind === 'minigame'

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#2f2316_0%,_#110c07_45%,_#080604_100%)] px-4 py-8 text-amber-50 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header className="trail-panel animate-fade-in space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold uppercase tracking-[0.1em] text-amber-100 sm:text-4xl">
                Cougar Quest: Surviving BYU
              </h1>
              <p className="max-w-xl text-[10px] leading-relaxed text-amber-100/75 sm:text-xs">
                A survival story about balancing classes, training, travel, and the pressure that comes with being a student athlete.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMusicEnabled((enabled) => !enabled)}
              className="trail-button w-full text-center sm:w-auto sm:min-w-40"
            >
              {musicEnabled ? 'Music On' : 'Music Off'}
            </button>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em] text-amber-100/90 sm:text-sm">
              <span>
                Round {state.currentRound} of {state.totalRounds}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-3 overflow-hidden border border-amber-300/70 bg-[#16110a]">
              <div
                className="h-full bg-amber-400 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {statConfig.map((stat) => (
              <StatBar
                key={stat.key}
                label={stat.label}
                value={state[stat.key]}
                colorClass={stat.colorClass}
                maxValue={stat.maxValue}
                formatValue={stat.formatValue}
              />
            ))}
          </div>
        </header>

        {state.status === 'playing' ? (
          currentEventIsMinigame ? (
            <MiniGame
              challenge={state.currentEvent.minigame}
              eventTitle={state.currentEvent.title}
              eventDescription={state.currentEvent.description}
              onComplete={handleMiniGameComplete}
            />
          ) : (
            <EventCard event={state.currentEvent} onChoose={handleChoice} />
          )
        ) : (
          <EndScreen
            status={state.status}
            message={state.outcomeMessage}
            stats={{
              energy: state.energy,
              gpa: state.gpa,
              performance: state.performance,
              stress: state.stress,
            }}
            onRestart={() => dispatch({ type: 'RESTART' })}
          />
        )}

        <section className="trail-panel space-y-4">
          <h3 className="text-sm uppercase tracking-[0.1em] text-amber-100 sm:text-base">Trail Log</h3>
          {state.history.length === 0 ? (
            <p className="text-xs text-amber-100/70 sm:text-sm">No decisions yet. Choose an option to begin your story.</p>
          ) : (
            <div className="space-y-3">
              {state.history.map((entry, index) => (
                <article
                  key={`${entry.round}-${entry.choiceText}-${index}`}
                  className="border border-amber-400/60 bg-[#120d07] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.08em] text-amber-200/90 sm:text-xs">
                    <span>Round {entry.round}</span>
                    <span>{entry.eventTitle}</span>
                  </div>
                  <p className="mt-2 text-[11px] text-amber-50 sm:text-sm">{entry.choiceText}</p>
                  <div className="mt-2 flex flex-wrap gap-2 text-[10px] sm:text-xs">
                    {effectOrder
                      .filter((stat) => (entry.effects[stat] ?? 0) !== 0)
                      .map((stat) => (
                        <span
                          key={stat}
                          className="border border-amber-300/60 bg-[#1b130b] px-2 py-1 uppercase text-amber-100"
                        >
                          {stat}: {formatEffect(entry.effects[stat], stat)}
                        </span>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default App
