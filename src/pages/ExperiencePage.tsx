import usePageTitle from '../usePageTitle'
import Experience from '../components/Experience'
import PageHeader from '../components/PageHeader'
import Patent from '../components/Patent'
import { education, site } from '../data/site'

export default function ExperiencePage() {
  usePageTitle('Experience')
  return (
    <section className="py-20">
      <PageHeader title="Experience.">
        <p>{site.tagline}</p>
      </PageHeader>

      <div className="mt-16">
        <Experience />
      </div>

      <h2 className="mt-20 mb-8 text-3xl font-bold">Patent.</h2>
      <Patent />

      <h2 className="mt-20 text-3xl font-bold">Education.</h2>
      <p className="mt-6 text-lg">{education}.</p>
    </section>
  )
}
