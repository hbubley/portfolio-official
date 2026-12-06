import usePageTitle from '../usePageTitle'
import { Link, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery'
import PageHeader from '../components/PageHeader'
import ProjectCover from '../components/ProjectCover'
import Tag from '../components/Tag'
import { getProject } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined
  usePageTitle(project?.title ?? 'Not found')
  if (!project) return <NotFound />

  const { live, repo } = project.links ?? {}
  // The cover is already shown above, so leave it out of the gallery.
  const gallery = (project.images ?? []).filter((src) => src !== project.cover)

  return (
    <article className="py-20">
      <Link to="/projects" className="mb-10 inline-block hover:underline hover:underline-offset-4">
        ← All projects
      </Link>

      <PageHeader title={`${project.title}.`}>
        <p>{project.summary}</p>
      </PageHeader>

      <div className="mt-8 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <Link key={t} to={`/projects?tag=${encodeURIComponent(t)}`} className="[&>span]:hover:border-ink">
            <Tag label={t} />
          </Link>
        ))}
      </div>

      {(live || repo) && (
        <div className="mt-8 flex flex-wrap gap-4">
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className="border-2 border-ink bg-ink px-5 py-2.5 text-paper hover:bg-paper hover:text-ink">
              Live site ↗
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className="border-2 border-ink px-5 py-2.5 hover:bg-ink hover:text-paper">
              Source on GitHub ↗
            </a>
          )}
        </div>
      )}

      <div className="mt-16 border-2 border-sand">
        <ProjectCover project={project} />
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-[2fr_1fr]">
        <div className="max-w-xl space-y-6 text-lg leading-relaxed">
          {project.description.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        {project.highlights && (
          <aside>
            <h2 className="font-bold">Highlights.</h2>
            <ul className="mt-6 space-y-4">
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-ink" />
                  {h}
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>

      {gallery.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-bold">More screenshots.</h2>
          <Gallery images={gallery} title={project.title} />
        </section>
      )}
    </article>
  )
}
