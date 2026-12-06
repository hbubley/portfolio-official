import { patent } from '../data/site'

export default function Patent() {
  return (
    <div className="border-2 border-ink p-8">
      <p className="text-sm">
        {patent.number} · Granted {patent.granted}
      </p>
      <h3 className="mt-3 text-2xl font-bold">{patent.title}.</h3>
      <p className="mt-4 max-w-2xl leading-relaxed">{patent.summary}</p>
      <a
        href={patent.url}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-block underline decoration-2 underline-offset-4 hover:decoration-sand"
      >
        Read the patent ↗
      </a>
    </div>
  )
}
