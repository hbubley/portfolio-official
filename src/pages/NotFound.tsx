import usePageTitle from '../usePageTitle'
import { Link } from 'react-router-dom'
import PixelBar from '../components/PixelBar'

export default function NotFound() {
  usePageTitle('Not found')
  return (
    <section className="flex min-h-[60svh] flex-col justify-center py-20">
      <h1 tabIndex={-1} className="text-[52px] leading-[1.1] font-bold">Nothing here.</h1>
      {/* Mostly empty bar: this page is a dead end. */}
      <PixelBar filled={4} className="mt-7" />
      <Link to="/" className="mt-8 self-start underline decoration-2 underline-offset-4 hover:decoration-sand">
        Go home.
      </Link>
    </section>
  )
}
