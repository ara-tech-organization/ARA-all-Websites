import './Advantage.css'

const ADVANTAGES = [
  {
    icon: 'palette-icon',
    title: 'AI-Assisted Design — 3x Traffic',
    description:
      'AI helps us build websites that look stunning and are optimized for user engagement from day one.',
  },
  {
    icon: 'gauge-icon',
    title: 'Auto Performance — 95% SEO Score',
    description:
      'Automated performance optimization ensures your site loads fast and ranks higher on search engines.',
  },
  {
    icon: 'activity-icon',
    title: 'Behavior Insights — 40% More Leads',
    description:
      'User behavior tracking and heatmaps reveal exactly what drives conversions and what holds them back.',
  },
  {
    icon: 'trending-icon',
    title: 'Post-Launch Growth',
    description:
      'We keep improving your website after launch through A/B testing, updates, and new features.',
  },
]

function Advantage() {
  return (
    <section className="wd-advantage">
      <div className="wd-advantage__glow wd-advantage__glow--red" aria-hidden="true" />
      <div className="wd-advantage__glow wd-advantage__glow--blue" aria-hidden="true" />

      <div className="wd-advantage__inner">
        <h2 className="wd-advantage__heading">Smarter Websites. Better Conversions.</h2>
        <p className="wd-advantage__subheading">
          Unlike traditional agencies, we use AI and automation at every stage, turning your
          visitors into customers faster and more efficiently.
        </p>

        <div className="wd-advantage__grid">
          {ADVANTAGES.map(({ icon, title, description }) => (
            <div className="wd-advantage-card" key={title}>
              <div className="wd-advantage-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="wd-advantage-card__title">{title}</h3>
              <p className="wd-advantage-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Advantage
