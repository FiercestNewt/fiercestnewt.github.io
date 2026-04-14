import { useEffect, useMemo, useRef, useState } from 'react'
import TypewriterText from './TypewriterText'

const DRILL_OPTIONS = ['Study', 'Train', 'Recover', 'Plan']

const DRILL_SCENARIOS = [
  {
    prompt: 'Your bus leaves in 20 minutes and a quiz is first period tomorrow.',
    answer: 'Study',
    success: 'You lock in on the coursework and keep the academic edge.',
  },
  {
    prompt: 'The coaching staff wants a sharper first step in the next practice block.',
    answer: 'Train',
    success: 'You commit to the rep and sharpen your game-day habits.',
  },
  {
    prompt: 'You feel stiff after back-to-back games and a long travel day.',
    answer: 'Recover',
    success: 'You protect your body and buy yourself some energy back.',
  },
  {
    prompt: 'You have one open block between lift, class, and tutoring.',
    answer: 'Plan',
    success: 'You map the week before it controls you.',
  },
  {
    prompt: 'A road trip stole your normal study window for the night.',
    answer: 'Plan',
    success: 'You restructure the day instead of losing it.',
  },
  {
    prompt: 'The trainer warns that ignoring soreness will cost you later.',
    answer: 'Recover',
    success: 'You stay ahead of fatigue instead of chasing it.',
  },
  {
    prompt: 'Your position group needs cleaner execution before film review.',
    answer: 'Train',
    success: 'You get another quality rep and tighten the details.',
  },
  {
    prompt: 'You have a paper due and the team schedule keeps shifting.',
    answer: 'Study',
    success: 'You get the work done before the schedule gets louder.',
  },
]

const shuffle = (items) => {
  const copy = [...items]

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]]
  }

  return copy
}

const buildDrill = (rounds) => shuffle(DRILL_SCENARIOS).slice(0, rounds)

const MiniGame = ({ challenge, eventTitle, eventDescription, onComplete }) => {
  const rounds = useMemo(() => buildDrill(challenge?.rounds ?? 5), [challenge?.rounds])
  const timeLimitMs = challenge?.timeLimitMs ?? 4500
  const label = challenge?.label ?? 'Priority Drill'
  const timerRef = useRef(null)
  const tickRef = useRef(null)
  const advanceRef = useRef(null)
  const scoreRef = useRef(0)

  const [roundIndex, setRoundIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(timeLimitMs)
  const [feedback, setFeedback] = useState('Read the situation and choose the right priority.')
  const [locked, setLocked] = useState(false)

  const clearTimers = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (tickRef.current) {
      window.clearInterval(tickRef.current)
      tickRef.current = null
    }

    if (advanceRef.current) {
      window.clearTimeout(advanceRef.current)
      advanceRef.current = null
    }
  }

  const finishGame = (finalScore) => {
    clearTimers()

    const passed = finalScore >= Math.ceil(rounds.length / 2)
    const effects = passed
      ? {
          performance: 8 + finalScore * 2,
          gpa: 0.2,
          energy: 4,
          stress: -6,
        }
      : {
          performance: 2 + finalScore,
          gpa: -0.1,
          energy: -4,
          stress: 6,
        }

    onComplete({
      choiceText: `${label}: ${finalScore}/${rounds.length} correct`,
      effects,
      outcomeMessage: passed
        ? 'You handled the pressure and kept your routine together.'
        : 'The pace got away from you, but you learned where the weak spots are.',
    })
  }

  useEffect(() => {
    if (roundIndex >= rounds.length) {
      finishGame(scoreRef.current)
      return undefined
    }

    clearTimers()
    setLocked(false)
    setTimeLeft(timeLimitMs)
    setFeedback('Choose fast. The clock is part of the challenge.')

    const roundStartedAt = Date.now()

    tickRef.current = window.setInterval(() => {
      const elapsed = Date.now() - roundStartedAt
      setTimeLeft(Math.max(0, timeLimitMs - elapsed))
    }, 100)

    timerRef.current = window.setTimeout(() => {
      setLocked(true)
      setFeedback(`Time expired. The correct answer was ${rounds[roundIndex].answer}.`)

      advanceRef.current = window.setTimeout(() => {
        setRoundIndex((current) => current + 1)
      }, 650)
    }, timeLimitMs)

    return clearTimers
  }, [roundIndex, rounds, timeLimitMs])

  const handlePick = (pick) => {
    if (locked) return

    clearTimers()

    const currentRound = rounds[roundIndex]
    const isCorrect = pick === currentRound.answer
    const nextScore = score + (isCorrect ? 1 : 0)

    setLocked(true)
    setScore(nextScore)
    scoreRef.current = nextScore
    setFeedback(isCorrect ? currentRound.success : `Not quite. The right move was ${currentRound.answer}.`)

    advanceRef.current = window.setTimeout(() => {
      if (roundIndex + 1 >= rounds.length) {
        finishGame(nextScore)
        return
      }

      setRoundIndex((current) => current + 1)
    }, 700)
  }

  const currentRound = rounds[roundIndex]
  const progressPercent = Math.round((roundIndex / rounds.length) * 100)

  return (
    <section className="trail-panel space-y-5">
      <header className="space-y-3">
        <p className="text-[10px] uppercase tracking-[0.12em] text-amber-100/70 sm:text-xs">Minigame</p>
        <h2 className="text-xl font-bold uppercase tracking-[0.08em] text-amber-100 sm:text-2xl">
          {eventTitle}
        </h2>
        <p className="text-sm leading-relaxed text-amber-100/90 sm:text-base">{eventDescription}</p>
      </header>

      <div className="space-y-3 border border-amber-400/50 bg-[#120d07] p-4">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.1em] text-amber-100/80 sm:text-xs">
          <span>
            Drill {Math.min(roundIndex + 1, rounds.length)} of {rounds.length}
          </span>
          <span>Score {score}</span>
        </div>
        <div className="h-2 overflow-hidden border border-amber-300/70 bg-[#1b130b]">
          <div className="h-full bg-amber-400 transition-all duration-300" style={{ width: `${progressPercent}%` }} />
        </div>
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.1em] text-amber-100/80 sm:text-xs">
          <span>Time remaining</span>
          <span>{Math.ceil(timeLeft / 1000)}s</span>
        </div>
      </div>

      <article className="space-y-4 border border-amber-400/60 bg-[#130e08] p-4">
        <p className="text-xs uppercase tracking-[0.1em] text-amber-200/80 sm:text-sm">Current situation</p>
        <TypewriterText
          key={currentRound?.prompt}
          text={currentRound?.prompt ?? ''}
          speedMs={14}
          className="text-sm leading-relaxed text-amber-50 sm:text-base"
        />
        <p className="text-xs leading-relaxed text-amber-100/75 sm:text-sm">{feedback}</p>
      </article>

      <div className="grid gap-3 sm:grid-cols-2">
        {DRILL_OPTIONS.map((option) => (
          <button
            key={option}
            onClick={() => handlePick(option)}
            disabled={locked}
            className="trail-button text-center disabled:cursor-not-allowed disabled:opacity-60"
          >
            {option}
          </button>
        ))}
      </div>
    </section>
  )
}

export default MiniGame