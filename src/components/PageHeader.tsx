import type { ReactNode } from 'react'
import PixelBar from './PixelBar'

/** Headline, pixel bar 28px below it, then an optional short line of copy. */
export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header>
      <h1 tabIndex={-1} className="text-[40px] leading-[1.1] font-bold sm:text-[52px]">{title}</h1>
      <PixelBar className="mt-7" />
      {children && <div className="mt-8 max-w-xl text-lg">{children}</div>}
    </header>
  )
}
