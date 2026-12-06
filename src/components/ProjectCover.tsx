import type { Project } from '../types/project'

/** The project's cover image, or a flat sand block with its name if it has none. */
export default function ProjectCover({ project }: { project: Project }) {
  if (project.cover && project.coverFit !== 'contain') {
    return <img src={project.cover} alt="" className="aspect-video w-full object-cover object-top" />
  }

  return (
    <div className="flex aspect-video w-full items-center justify-center bg-sand">
      {project.cover ? (
        <img src={project.cover} alt="" className="max-h-[85%] max-w-[90%] object-contain" />
      ) : (
        <span className="text-2xl font-bold">{project.title}.</span>
      )}
    </div>
  )
}
