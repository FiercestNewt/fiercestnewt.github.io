let audioContext
let backgroundMusic

const getAudioContext = () => {
  if (typeof window === 'undefined') return null
  if (!audioContext) {
    const Context = window.AudioContext || window.webkitAudioContext
    if (!Context) return null
    audioContext = new Context()
  }
  return audioContext
}

const tone = (ctx, frequency, duration, type = 'square', volume = 0.04) => {
  const now = ctx.currentTime
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()

  oscillator.type = type
  oscillator.frequency.setValueAtTime(frequency, now)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(now)
  oscillator.stop(now + duration)
}

const stopBackgroundMusic = () => {
  if (backgroundMusic) {
    backgroundMusic.pause()
    backgroundMusic.currentTime = 0
    backgroundMusic = undefined
  }
}

export const startBackgroundMusic = async () => {
  if (typeof window === 'undefined') return false

  const ctx = getAudioContext()
  if (ctx?.state === 'suspended') {
    await ctx.resume()
  }

  if (backgroundMusic) {
    return true
  }

  backgroundMusic = new Audio('/music/background.mp3')
  backgroundMusic.loop = true
  backgroundMusic.volume = 0.35
  backgroundMusic.preload = 'auto'

  try {
    await backgroundMusic.play()
  } catch {
    stopBackgroundMusic()
    return false
  }

  return true
}

export { stopBackgroundMusic }

export const playChoiceSound = (effects) => {
  const ctx = getAudioContext()
  if (!ctx) return

  const positive = (effects.gpa ?? 0) + (effects.performance ?? 0) + (effects.energy ?? 0)
  const penalty = (effects.stress ?? 0) + Math.abs(Math.min(0, effects.energy ?? 0))

  if (positive >= penalty) {
    tone(ctx, 460, 0.08)
    tone(ctx, 620, 0.08)
  } else {
    tone(ctx, 320, 0.1)
    tone(ctx, 240, 0.12, 'sawtooth', 0.03)
  }
}

export const playOutcomeSound = (status) => {
  const ctx = getAudioContext()
  if (!ctx) return

  if (status === 'finished') {
    tone(ctx, 440, 0.08)
    tone(ctx, 554, 0.1)
    tone(ctx, 659, 0.12)
  } else if (status === 'gameOver') {
    tone(ctx, 280, 0.1, 'triangle', 0.03)
    tone(ctx, 180, 0.14, 'triangle', 0.03)
  }
}
