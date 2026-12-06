import usePageTitle from '../usePageTitle'
import PageHeader from '../components/PageHeader'
import { education, site, skills } from '../data/site'

const link = 'underline decoration-2 underline-offset-4 hover:decoration-sand'

export default function About() {
  usePageTitle('About')
  return (
    <section className="py-20">
      <PageHeader title="About." />
      <div className="mt-8 max-w-xl space-y-6 text-lg leading-relaxed">
        {site.about.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <h2 className="mt-20 text-3xl font-bold">Skills.</h2>
      <dl className="mt-6 max-w-2xl divide-y-2 divide-sand border-y-2 border-sand">
        {skills.map((s) => (
          <div key={s.group} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="font-bold">{s.group}</dt>
            <dd>{s.items}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6">{education}.</p>

      <h2 className="mt-20 text-3xl font-bold">Get in touch.</h2>
      <ul className="mt-6 space-y-3 text-lg">
        <li>
          Email:{' '}
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
        </li>
        <li>
          LinkedIn:{' '}
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={link}>
            {site.linkedin.replace('https://www.', '')}
          </a>
        </li>
        <li>
          GitHub:{' '}
          <a href={site.github} target="_blank" rel="noreferrer" className={link}>
            {site.github.replace('https://', '')}
          </a>
        </li>
        {site.resume && (
          <li>
            <a href={site.resume} className={link}>
              Download résumé.
            </a>
          </li>
        )}
      </ul>
    </section>
  )
}
