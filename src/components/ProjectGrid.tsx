import type { Project } from '../types/project'
import ProjectCard from './ProjectCard'

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p>Nothing matches that filter.</p>
  }
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {projects.map((p) => (
        <ProjectCard key={p.slug} project={p} />
      ))}
    </div>
  )
}
