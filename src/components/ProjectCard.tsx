import { Link } from 'react-router-dom'
import type { Project } from '../types/project'
import ProjectCover from './ProjectCover'
import Tag from './Tag'

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-col border-2 border-sand transition-colors hover:border-ink"
    >
      <ProjectCover project={project} />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="text-xl font-bold group-hover:underline group-hover:underline-offset-4">{project.title}</h3>
        <p className="flex-1 leading-relaxed">{project.summary}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((t) => (
            <Tag key={t} label={t} />
          ))}
        </div>
      </div>
    </Link>
  )
}
