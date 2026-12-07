import { Link, NavLink } from 'react-router-dom'
import Seo from '../../components/seo/Seo'
import { POLICIES } from './policies'
import styles from './LegalPage.module.css'

const CONTACT = [
  { label: 'Company Name', value: 'ARA Discover Technologies' },
  { label: 'Email', value: 'aradiscoveries@gmail.com', href: 'mailto:aradiscoveries@gmail.com' },
  { label: 'Website', value: 'https://araschoolmate.com/', href: 'https://araschoolmate.com/' },
  { label: 'Phone', value: '81100 15152', href: 'tel:+918110015152' },
  {
    label: 'Registered Office',
    value: 'Second Floor, 3/53, Giri Rd, Srinivasapuram, Balaganapathy Nagar, Thanjavur, Tamil Nadu 613009',
  },
]

// Bold the "Label:" lead-in that some bullets start with.
function withLead(text) {
  const match = text.match(/^([^:.]{1,40}:)(.*)$/)
  if (!match) return text
  return (
    <>
      <strong>{match[1]}</strong>
      {match[2]}
    </>
  )
}

function Block({ block }) {
  if (block.type === 'subheading') return <h3 className={styles.subheading}>{block.text}</h3>
  if (block.type === 'list') {
    return (
      <ul className={styles.list}>
        {block.items.map((item) => (
          <li key={item}>{withLead(item)}</li>
        ))}
      </ul>
    )
  }
  if (block.type === 'contact') {
    return (
      <dl className={styles.contact}>
        {CONTACT.map((row) => (
          <div key={row.label}>
            <dt>{row.label}:</dt>
            <dd>{row.href ? <a href={row.href}>{row.value}</a> : row.value}</dd>
          </div>
        ))}
      </dl>
    )
  }
  return <p>{block.text}</p>
}

function LegalPage({ slug }) {
  const policy = POLICIES.find((item) => item.slug === slug)

  return (
    <>
      <Seo
        title={`${policy.title} | ARA SchoolMate`}
        description={`Read the ${policy.title} of ARA Discover Technologies, the company behind ARA SchoolMate.`}
        path={`/${policy.slug}`}
      />
      <section className={styles.section}>
        <div className={`container ${styles.layout}`}>
          <aside className={styles.sidebar}>
            <Link to="/" className={styles.back}>
              <span aria-hidden="true">&larr;</span> Back to Home
            </Link>

            <nav className={styles.menu} aria-label="Legal pages">
              {POLICIES.map((item) => (
                <NavLink
                  key={item.slug}
                  to={`/${item.slug}`}
                  className={({ isActive }) =>
                    isActive ? `${styles.menuItem} ${styles.menuItemActive}` : styles.menuItem
                  }
                >
                  {item.title}
                </NavLink>
              ))}
            </nav>
          </aside>

          <article className={styles.content}>
            <h1 className={styles.title}>{policy.title}</h1>
            <p className={styles.updated}>Last Updated: {policy.updated}</p>

            {policy.sections.map((section) => (
              <div key={section.heading} className={styles.group}>
                <h2 className={styles.heading}>{section.heading}</h2>
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
              </div>
            ))}
          </article>
        </div>
      </section>
    </>
  )
}

export default LegalPage
