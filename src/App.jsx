import { useEffect, useReducer, useRef } from 'react'
import EndScreen from './components/EndScreen'
import EventCard from './components/EventCard'
import StatBar from './components/StatBar'
import { gameReducer, initialState } from './game/gameReducer'
import { playChoiceSound, playOutcomeSound } from './utils/sound'

function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState)
  const previousStatusRef = useRef(state.status)

  useEffect(() => {
    const previousStatus = previousStatusRef.current
    if (state.status !== previousStatus && (state.status === 'finished' || state.status === 'gameOver')) {
      playOutcomeSound(state.status)
    }
    previousStatusRef.current = state.status
  }, [state.status])

  const handleChoice = (choice) => {
    playChoiceSound(choice.effects)
    dispatch({
      type: 'CHOOSE_OPTION',
      payload: {
        ...choice,
        eventTitle: state.currentEvent.title,
      },
    })
    dispatch({ type: 'NEXT_ROUND' })
  }

  const progressPercent = Math.round((state.currentRound / state.totalRounds) * 100)

  const statConfig = [
    { key: 'energy', label: 'Energy', colorClass: 'bg-emerald-500' },
    { key: 'gpa', label: 'GPA', colorClass: 'bg-sky-500' },
    { key: 'performance', label: 'Performance', colorClass: 'bg-yellow-500' },
    { key: 'stress', label: 'Stress', colorClass: 'bg-rose-500' },
  ]

  const formatEffect = (value) => (value > 0 ? `+${value}` : `${value}`)

  const effectOrder = ['energy', 'gpa', 'performance', 'stress']

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#2f2316_0%,_#110c07_45%,_#080604_100%)] px-4 py-8 text-amber-50 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <header className="trail-panel animate-fade-in space-y-4">
          <h1 className="text-center text-2xl font-bold uppercase tracking-[0.1em] text-amber-100 sm:text-4xl">
            Cougar Quest: Surviving BYU
          </h1>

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
              />
            ))}
          </div>
        </header>

        {state.status === 'playing' ? (
          <EventCard event={state.currentEvent} onChoose={handleChoice} />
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
                          {stat}: {formatEffect(entry.effects[stat])}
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
