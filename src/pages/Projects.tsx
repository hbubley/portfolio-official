import usePageTitle from '../usePageTitle'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ProjectGrid from '../components/ProjectGrid'
import Tag from '../components/Tag'
import { allTags, sortedProjects } from '../data/projects'

export default function Projects() {
  usePageTitle('Projects')
  // Keep the filter in the URL (?tag=React) so filtered views are linkable.
  const [params, setParams] = useSearchParams()
  const active = params.get('tag')
  const visible = active ? sortedProjects.filter((p) => p.tags.includes(active)) : sortedProjects

  const toggle = (tag: string) => setParams(active === tag ? {} : { tag })

  return (
    <section className="py-20">
      <PageHeader title="Projects.">
        <p>Things I've built. Filter by tech.</p>
      </PageHeader>

      <div className="mt-8 mb-12 flex flex-wrap gap-2">
        <Tag label="All" active={!active} onClick={() => setParams({})} />
        {allTags.map((t) => (
          <Tag key={t} label={t} active={active === t} onClick={() => toggle(t)} />
        ))}
      </div>

      <ProjectGrid projects={visible} />
    </section>
  )
}
