import usePageTitle from '../usePageTitle'
import { Link } from 'react-router-dom'
import Experience from '../components/Experience'
import PageHeader from '../components/PageHeader'
import Patent from '../components/Patent'
import ProjectGrid from '../components/ProjectGrid'
import { sortedProjects } from '../data/projects'
import { site } from '../data/site'

const solid = 'border-2 border-ink bg-ink px-5 py-2.5 text-paper hover:bg-paper hover:text-ink'
const outline = 'border-2 border-ink px-5 py-2.5 hover:bg-ink hover:text-paper'

function SectionTitle({ children }: { children: string }) {
  return <h2 className="mb-8 text-3xl font-bold">{children}</h2>
}

export default function Home() {
  usePageTitle()
  const featured = sortedProjects.filter((p) => p.featured)

  return (
    <>
      {/* Kept compact so Experience starts near the fold for people skimming. */}
      <section className="pt-20 pb-8 sm:pt-28">
        <p className="mb-6">
          {site.role} · {site.location}
        </p>
        <PageHeader title={`Hi, I'm ${site.name.split(' ')[0]}.`}>
          <p>{site.tagline}</p>
        </PageHeader>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/projects" className={solid}>
            View projects
          </Link>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={outline}>
            LinkedIn
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className={outline}>
            GitHub
          </a>
        </div>
      </section>

      <section className="py-16">
        <SectionTitle>Experience.</SectionTitle>
        <Experience />
      </section>

      <section className="py-16">
        <SectionTitle>Patent.</SectionTitle>
        <Patent />
      </section>

      <section className="py-16">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 className="text-3xl font-bold">Recent builds.</h2>
          <Link to="/projects" className="hover:underline hover:underline-offset-4">
            All projects →
          </Link>
        </div>
        <ProjectGrid projects={featured} />
      </section>
    </>
  )
}
