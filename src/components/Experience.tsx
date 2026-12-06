import { experience } from '../data/site'

export default function Experience() {
  return (
    <ol className="divide-y-2 divide-sand border-y-2 border-sand">
      {experience.map((job) => (
        <li key={job.company} className="grid gap-4 py-8 md:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="text-xl font-bold">{job.company}</h3>
            <p className="mt-1">{job.title}</p>
            <p className="mt-1 text-sm text-ink/70">{job.dates}</p>
          </div>
          <ul className="space-y-3">
            {job.points.map((pt) => (
              <li key={pt} className="flex gap-3">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 bg-ink" />
                {pt}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
