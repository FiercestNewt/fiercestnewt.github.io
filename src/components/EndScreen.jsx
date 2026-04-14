const EndScreen = ({ status, message, stats, onRestart }) => {
  const title = status === 'finished' ? 'Semester Complete' : 'Season Ended Early'

  return (
    <section className="trail-panel space-y-5 text-center">
      <h2 className="text-2xl font-bold uppercase tracking-[0.08em] text-amber-100">{title}</h2>
      <p className="text-base text-amber-100/90">{message}</p>

      <div className="grid grid-cols-2 gap-3 text-sm text-amber-100/95 sm:grid-cols-4">
        <div className="border border-amber-400/60 bg-[#120d07] p-3">Energy: {stats.energy}</div>
        <div className="border border-amber-400/60 bg-[#120d07] p-3">GPA: {stats.gpa.toFixed(2)}</div>
        <div className="border border-amber-400/60 bg-[#120d07] p-3">Performance: {stats.performance}</div>
        <div className="border border-amber-400/60 bg-[#120d07] p-3">Stress: {stats.stress}</div>
      </div>

      <button onClick={onRestart} className="trail-button mx-auto w-full max-w-xs">
        Restart Trail
      </button>
    </section>
  )
}

export default EndScreen
