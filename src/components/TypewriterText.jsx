import { useEffect, useState } from 'react'

const TypewriterText = ({ text, speedMs = 18, className = '', doneDelayMs = 0, onDone }) => {
  const [visible, setVisible] = useState('')

  useEffect(() => {
    if (!text) {
      setVisible('')
      if (onDone) onDone()
      return undefined
    }

    let index = 0
    let doneTimer = null

    setVisible('')

    const intervalId = window.setInterval(() => {
      index += 1
      setVisible(text.slice(0, index))

      if (index >= text.length) {
        window.clearInterval(intervalId)

        if (onDone) {
          if (doneDelayMs > 0) {
            doneTimer = window.setTimeout(() => {
              onDone()
            }, doneDelayMs)
          } else {
            onDone()
          }
        }
      }
    }, speedMs)

    return () => {
      window.clearInterval(intervalId)
      if (doneTimer) {
        window.clearTimeout(doneTimer)
      }
    }
  }, [doneDelayMs, onDone, speedMs, text])

  return <p className={className}>{visible}</p>
}

export default TypewriterText