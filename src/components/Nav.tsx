import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site'

const links = [
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-sand bg-paper">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5 sm:px-12">
        <Link to="/" className="font-pixel font-bold">
          {site.name}
        </Link>
        <ul className="flex gap-5 sm:gap-8">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  isActive ? 'underline decoration-2 underline-offset-[6px]' : 'hover:underline hover:underline-offset-[6px]'
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
