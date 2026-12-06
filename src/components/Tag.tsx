interface TagProps {
  label: string
  active?: boolean
  onClick?: () => void
}

export default function Tag({ label, active, onClick }: TagProps) {
  const base = 'inline-block border-2 px-2 py-0.5 font-pixel text-sm'
  const style = active ? 'border-ink bg-ink text-paper' : 'border-sand'

  if (!onClick) return <span className={`${base} ${style}`}>{label}</span>
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`${base} ${style} cursor-pointer hover:border-ink`}
    >
      {label}
    </button>
  )
}
