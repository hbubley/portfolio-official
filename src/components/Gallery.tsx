import { useEffect, useState } from 'react'

/** Thumbnail grid with a click-to-open lightbox (Esc / arrow keys supported). */
export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null)
      if (e.key === 'ArrowRight') setOpen((i) => (i! + 1) % images.length)
      if (e.key === 'ArrowLeft') setOpen((i) => (i! - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, images.length])

  if (images.length === 0) return null

  return (
    <>
      <div className="grid items-start gap-8 sm:grid-cols-2">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setOpen(i)}
            className="cursor-zoom-in border-2 border-sand hover:border-ink"
          >
            <img src={src} alt={`${title} screenshot ${i + 1}`} className="w-full" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-6"
        >
          <img
            src={images[open]}
            alt={`${title} screenshot ${open + 1}`}
            className="max-h-full max-w-full"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-4 text-sm text-paper">
            {open + 1} / {images.length}. Esc to close.
          </p>
        </div>
      )}
    </>
  )
}
