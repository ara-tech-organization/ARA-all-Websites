import { Link } from 'react-router-dom'
import './ServicesGrid.css'

const DETAIL_PAGE_SLUGS = [
  'software-development',
  'mobile-app-development',
  'website-development',
  'ai-automation',
  'ui-ux-design',
  'product-development',
]

const SERVICES = [
  {
    slug: 'software-development',
    tone: 'dark',
    icon: 'code-icon',
    badge: 'Enterprise',
    title: 'Software Development',
    description:
      "Custom software development means building applications and systems designed specifically around how your business operates, rather than forcing you to adapt to generic, off-the-shelf tools. We combine automation with intelligent engineering to create software that's secure, scalable, and genuinely useful from day one.",
    bullets: [
      'Custom business software — developed around your exact workflows',
      'ERP systems — unify operations across departments',
      'CRM solutions — manage customer relationships efficiently',
      'SaaS platforms — scalable, subscription-ready products',
    ],
    tileBg: 'var(--surface-tile-blue)',
    tileBorder: 'var(--border-inverse)',
    tileIcon: 'var(--icon-on-dark-blue)',
    accent: 'var(--brand-primary)',
  },
  {
    slug: 'mobile-app-development',
    tone: 'light',
    icon: 'mobile-icon',
    badge: 'iOS & Android',
    title: 'Mobile App Development',
    description:
      "Mobile app development is about turning your idea into a fast, reliable app your users genuinely enjoy using — whether that's a customer-facing product or an internal business tool. We build for performance and usability from the first wireframe to launch.",
    bullets: [
      'Android app development — reach the widest user base',
      'iOS app development — polished, App Store-ready builds',
      'Cross-platform (Flutter / React Native) — one code for both platforms',
      'Post-launch support — updates, fixes, and improvements',
    ],
    tileBg: 'var(--brand-tertiary-light)',
    tileIcon: 'var(--brand-tertiary)',
    accent: 'var(--brand-primary)',
  },
  {
    slug: 'website-development',
    tone: 'light',
    icon: 'globe-icon',
    badge: 'Website',
    title: 'Website Development',
    description:
      "Website development is more than making a site look good, it's about building a site that loads fast, works on every device, and is structured to turn visitors into leads or customers. We build websites that balance user experience with search engine optimization.",
    bullets: [
      'Business websites — professional, brand-focused design',
      'E-commerce platforms — built to sell, not just showcase',
      'Landing pages — optimized for conversions',
      'Portfolio websites — showcase your work effectively',
    ],
    tileBg: 'var(--brand-accent-light)',
    tileIcon: 'var(--brand-accent)',
    accent: 'var(--brand-primary)',
  },
  {
    slug: 'ai-automation',
    tone: 'dark',
    icon: 'automation-icon',
    badge: 'Core USP',
    title: 'AI & Automation',
    description:
      'AI & Automation means embedding artificial intelligence directly into your everyday operations, so repetitive tasks get handled automatically and your team can focus on higher-value work. This is where we go beyond typical software development to deliver a genuine efficiency advantage.',
    bullets: [
      'AI chatbots — automate customer support and queries',
      'Workflow automation — eliminate repetitive manual tasks',
      'Intelligent data processing — extract insights automatically',
      'Predictive analytics — make decisions backed by data',
    ],
    tileBg: 'var(--surface-tile-cyan)',
    tileBorder: 'var(--border-inverse)',
    tileIcon: 'var(--brand-accent-bright)',
    accent: 'var(--brand-accent-bright)',
  },
  {
    slug: 'ui-ux-design',
    tone: 'light',
    icon: 'pen-icon',
    badge: 'Premium',
    title: 'UI/UX Design',
    description:
      "UI/UX design is the process of shaping how people interact with your product, focusing on making every screen intuitive, accessible, and genuinely pleasant to use. Good design isn't just visual polish, it directly drives engagement and conversions.",
    bullets: [
      'UI design — clean, modern visual interfaces',
      'UX strategy — research-backed user journeys',
      'Wireframing & prototyping — validate ideas before development',
      'Design systems & branding — consistent identity across products',
    ],
    tileBg: 'var(--brand-tertiary-light)',
    tileIcon: 'var(--brand-tertiary)',
    accent: 'var(--brand-primary)',
  },
  {
    slug: 'product-development',
    tone: 'dark',
    icon: 'layers-icon',
    badge: 'Startup',
    title: 'Product Development',
    description:
      'Product development is how we take a raw idea and turn it into a working, market-ready digital product, step by step. From validating the concept to launching an MVP, we build with scalability in mind so your product can grow alongside your business.',
    bullets: [
      'MVP development — launch and validate quickly',
      'Product strategy — align features with real business goals',
      'SaaS platforms — subscription-based product architecture',
      'Continuous improvements — evolve based on real user feedback',
    ],
    tileBg: 'var(--surface-tile-blue)',
    tileBorder: 'var(--border-inverse)',
    tileIcon: 'var(--icon-on-dark-blue)',
    accent: 'var(--icon-on-dark-blue)',
  },
]

function ServicesGrid() {
  return (
    <section className="services-grid-section">
      <div className="services-grid-section__inner">
        <div className="services-grid">
          {SERVICES.map(
            ({ slug, tone, icon, badge, title, description, bullets, tileBg, tileBorder, tileIcon, accent }) => {
              const hasDetailPage = DETAIL_PAGE_SLUGS.includes(slug)
              const detailHref = hasDetailPage
                ? `/services/${slug}`
                : `${import.meta.env.BASE_URL}contact`
              return (
                <article
                  className={`service-detail-card service-detail-card--${tone}`}
                  key={title}
                  id={slug}
                  style={{ '--card-accent': accent, '--card-tile-icon': tileIcon }}
                >
                  <div className="service-detail-card__head">
                    <div
                      className="service-detail-card__tile"
                      style={{ background: tileBg, borderColor: tileBorder, color: tileIcon }}
                    >
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                      </svg>
                    </div>
                    <span className="service-detail-card__badge">{badge}</span>
                  </div>

                  <h3 className="service-detail-card__title">{title}</h3>
                  <p className="service-detail-card__desc">{description}</p>

                  <div className="service-detail-card__divider" />

                  <ul className="service-detail-card__bullets">
                    {bullets.map((bullet) => (
                      <li key={bullet}>
                        <svg role="presentation" aria-hidden="true">
                          <use href={`${import.meta.env.BASE_URL}icons.svg#check-icon`}></use>
                        </svg>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {hasDetailPage ? (
                    <Link className="service-detail-card__cta" to={detailHref}>
                      Explore Service
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
                      </svg>
                    </Link>
                  ) : (
                    <a className="service-detail-card__cta" href={detailHref}>
                      Explore Service
                      <svg role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
                      </svg>
                    </a>
                  )}
                </article>
              )
            },
          )}
        </div>
      </div>
    </section>
  )
}

export default ServicesGrid
