import { useEffect, useMemo, useRef, useState } from 'react'
import TypewriterText from './TypewriterText'

const DEFAULT_TIME_LIMIT_MS = 10000
const DEFAULT_TIMEOUT_CHOICE = {
  text: 'Hesitated too long',
  effects: {
    energy: -4,
    gpa: -0.1,
    performance: -2,
    stress: 6,
  },
}

const EventCard = ({ event, onChoose }) => {
  const timerRef = useRef(null)
  const tickRef = useRef(null)
  const [timeLeftMs, setTimeLeftMs] = useState(DEFAULT_TIME_LIMIT_MS)
  const [locked, setLocked] = useState(false)
  const timeLimitMs = useMemo(() => event?.timeLimitMs ?? DEFAULT_TIME_LIMIT_MS, [event?.timeLimitMs])

  useEffect(() => {
    setLocked(false)
    setTimeLeftMs(timeLimitMs)

    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (tickRef.current) {
      window.clearInterval(tickRef.current)
      tickRef.current = null
    }

    const startedAt = Date.now()

    tickRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt
      setTimeLeftMs(Math.max(0, timeLimitMs - elapsed))
    }, 100)

    timerRef.current = window.setTimeout(() => {
      setLocked(true)
      onChoose(event?.timeoutChoice ?? DEFAULT_TIMEOUT_CHOICE)
    }, timeLimitMs)

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
        timerRef.current = null
      }

      if (tickRef.current) {
        window.clearInterval(tickRef.current)
        tickRef.current = null
      }
    }
  }, [event, onChoose, timeLimitMs])

  const handleChoose = (choice) => {
    if (locked) return

    setLocked(true)

    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (tickRef.current) {
      window.clearInterval(tickRef.current)
      tickRef.current = null
    }

    onChoose(choice)
  }

  return (
    <section className="trail-panel space-y-5">
      <header className="space-y-3">
        <h2 className="text-xl font-bold uppercase tracking-[0.08em] text-amber-100 sm:text-2xl">
          {event.title}
        </h2>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.1em] text-amber-100/80 sm:text-xs">
            <span>Decision timer</span>
            <span>{Math.ceil(timeLeftMs / 1000)}s</span>
          </div>
          <div className="h-2 overflow-hidden border border-amber-300/70 bg-[#1b130b]">
            <div
              className="h-full bg-amber-400 transition-all duration-100"
              style={{ width: `${Math.round((timeLeftMs / timeLimitMs) * 100)}%` }}
            />
          </div>
        </div>
        <TypewriterText
          key={event.description}
          text={event.description}
          speedMs={14}
          className="text-sm leading-relaxed text-amber-100/90 sm:text-base"
        />
      </header>

      <div className="grid gap-3">
        {event.choices.map((choice) => (
          <button
            key={choice.text}
            onClick={() => handleChoose(choice)}
            disabled={locked}
            className="trail-button disabled:cursor-not-allowed disabled:opacity-60"
          >
            {choice.text}
          </button>
        ))}
      </div>
    </section>
  )
}

export default EventCard
