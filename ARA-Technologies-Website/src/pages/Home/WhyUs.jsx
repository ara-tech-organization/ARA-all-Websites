import './WhyUs.css'

const FEATURES = [
  {
    icon: 'ai-chip-icon',
    title: 'AI-Driven Development',
    description:
      'AI-assisted coding, testing, and QA at every stage means fewer bugs, faster builds, and higher-quality software from day one.',
  },
  {
    icon: 'workflow-icon',
    title: 'Automation-Based Workflows',
    description:
      'We eliminate repetitive manual work across our own delivery pipeline, which means shorter timelines and more predictable project delivery for you.',
  },
  {
    icon: 'rocket-icon',
    title: 'Faster Time to Market',
    description:
      'We ship working products quickly without cutting corners on quality, stability, or security.',
  },
  {
    icon: 'wallet-icon',
    title: 'Cost-Effective Solutions',
    description:
      'Because automation reduces our overhead, we can offer enterprise-quality development at a more accessible price point, a real advantage for growing businesses in Thanjavur and across Tamil Nadu.',
  },
  {
    icon: 'layers-icon',
    title: 'Scalable Architecture',
    description:
      'Every product we build is designed to grow, whether you’re launching an MVP today or scaling to enterprise-level traffic tomorrow.',
  },
  {
    icon: 'spark-icon',
    title: 'Future-Ready Technology',
    description:
      'We build with emerging tools and frameworks so your business stays ahead of the curve, not playing catch-up.',
  },
]

function WhyUs() {
  return (
    <section className="why-us">
      <div className="why-us__glow why-us__glow--red" aria-hidden="true" />
      <div className="why-us__glow why-us__glow--blue" aria-hidden="true" />
      <div className="why-us__glow why-us__glow--purple" aria-hidden="true" />

      <div className="why-us__inner">
        <div className="why-us__header">
          <h2 className="why-us__heading">Built Differently. Delivered Better.</h2>
          <p className="why-us__subheading">
            As a full-service digital agency in Thanjavur, we combine AI, automation, and modern
            engineering to deliver results other agencies simply can&apos;t match.
          </p>
        </div>

        <div className="why-us__grid">
          {FEATURES.map(({ icon, title, description }) => (
            <div className="why-card" key={title}>
              <div className="why-card__icon">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <h3 className="why-card__title">{title}</h3>
              <p className="why-card__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyUs
