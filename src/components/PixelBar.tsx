interface PixelBarProps {
  /** Total number of blocks */
  total?: number
  /** Number of filled blocks; the last filled one is the orange "cursor" */
  filled?: number
  className?: string
}

/** Signature element: a row of square blocks, mostly filled, with an orange cursor. */
export default function PixelBar({ total = 24, filled = 19, className = '' }: PixelBarProps) {
  return (
    <div
      aria-hidden="true"
      className={`grid w-full max-w-[620px] gap-1 ${className}`}
      // Blocks are 22px squares, shrinking to fit narrow screens.
      style={{ gridTemplateColumns: `repeat(${total}, minmax(0, 22px))` }}
    >
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={`aspect-square ${i < filled - 1 ? 'bg-ink' : i === filled - 1 ? 'bg-accent' : 'bg-sand'}`}
        />
      ))}
    </div>
  )
}
