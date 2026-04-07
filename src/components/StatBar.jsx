const StatBar = ({ label, value, colorClass }) => {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em] text-amber-100/90">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-4 w-full overflow-hidden border-2 border-amber-300/70 bg-[#16110a]">
        <div
          className={`h-full ${colorClass} transition-all duration-500 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}

export default StatBar
