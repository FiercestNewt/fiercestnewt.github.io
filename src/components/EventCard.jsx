const EventCard = ({ event, onChoose }) => {
  return (
    <section className="trail-panel space-y-5">
      <header className="space-y-3">
        <h2 className="text-xl font-bold uppercase tracking-[0.08em] text-amber-100 sm:text-2xl">
          {event.title}
        </h2>
        <p className="text-sm leading-relaxed text-amber-100/90 sm:text-base">{event.description}</p>
      </header>

      <div className="grid gap-3">
        {event.choices.map((choice) => (
          <button
            key={choice.text}
            onClick={() => onChoose(choice)}
            className="trail-button"
          >
            {choice.text}
          </button>
        ))}
      </div>
    </section>
  )
}

export default EventCard
