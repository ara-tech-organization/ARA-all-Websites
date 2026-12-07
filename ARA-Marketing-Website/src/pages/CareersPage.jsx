import { useMemo } from 'react'
import useReveal from '../hooks/useReveal'
import useSEO    from '../hooks/useSEO'
import useVacancies from '../hooks/useVacancies'
import Navbar    from '../components/home/Navbar'
import Footer    from '../components/home/Footer'
import CareersHero     from '../components/careers/CareersHero'
import CareersIntro    from '../components/careers/CareersIntro'
import CareersWhyJoin  from '../components/careers/CareersWhyJoin'
import CareersOpenings from '../components/careers/CareersOpenings'
import CareersTrackCta from '../components/careers/CareersTrackCta'
import { CAREERS_NAME, SCHEMA_EMPLOYMENT } from '../utils/careersApi'
import { ORG_NAME, JOB_LOCATION } from '../data/careers'

/* /careers (the canonical home) and /careers/:careersName both land here. */
export default function CareersPage() {
  useReveal()
  const { status, vacancies, error, retry } = useVacancies(CAREERS_NAME)

  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Career Opportunities at ${ORG_NAME}`,
    itemListElement: vacancies.map((job, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'JobPosting',
        title: job.title,
        description: job.description || job.title,
        employmentType: SCHEMA_EMPLOYMENT[job.employmentType] || 'FULL_TIME',
        hiringOrganization: { '@type': 'Organization', name: ORG_NAME, sameAs: 'https://discovermarketing.co/' },
        jobLocation: JOB_LOCATION,
      },
    })),
  }), [vacancies])

  useSEO({
    title: 'Careers | ARA Discover Marketing',
    description: 'Explore career opportunities at ARA Discover Marketing and join a growing digital marketing team in Thanjavur. Build your career with us.',
    keywords: 'careers at ara discover marketing, jobs in thanjavur, digital marketing jobs in thanjavur, seo jobs in thanjavur, digital marketing careers in thanjavur, seo career opportunities in thanjavur, digital marketing company jobs in thanjavur, careers in digital marketing thanjavur',
    canonical: 'https://discovermarketing.co/careers/',
    schema: vacancies.length ? schema : undefined,
  })

  return (
    <>
      <Navbar />
      <main className="page-transition">
        <CareersHero status={status} vacancies={vacancies} />
        <CareersIntro />
        <CareersWhyJoin />
        <CareersOpenings status={status} vacancies={vacancies} error={error} onRetry={retry} />
        <CareersTrackCta />
      </main>
      <Footer />
    </>
  )
}
