import { site } from '../data/site'

const year = new Date().getFullYear()
const link = 'hover:underline underline-offset-4'

export default function Footer() {
  return (
    <footer className="mt-32 border-t-2 border-sand">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm sm:px-12">
        <p>
          © {year} {site.name}.
        </p>
        <div className="flex gap-6">
          <a href={site.github} target="_blank" rel="noreferrer" className={link}>
            GitHub
          </a>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noreferrer" className={link}>
              LinkedIn
            </a>
          )}
          <a href={`mailto:${site.email}`} className={link}>
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
