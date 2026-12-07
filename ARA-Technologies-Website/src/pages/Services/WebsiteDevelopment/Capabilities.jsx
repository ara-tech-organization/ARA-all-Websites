import './Capabilities.css'

const CAPABILITIES = [
  {
    title: 'Business Websites',
    description:
      'As specialists in business website development in Thanjavur, we build professional websites with company profiles, service pages, and SEO-optimized structure designed to convert visitors into customers.',
  },
  {
    title: 'E-Commerce Website Development',
    description:
      'Our ecommerce website development in Thanjavur includes secure payment gateway integration, product management, order tracking, and AI-powered recommendations to boost sales.',
  },
  {
    title: 'Landing Pages',
    description:
      'High-converting pages built specifically for marketing campaigns, lead generation, and product launches, complete with A/B testing capability.',
  },
  {
    title: 'Custom Web Applications',
    description:
      'Through custom website design and development in Thanjavur, we build advanced platforms like client portals, booking systems, and admin dashboards tailored to your workflows.',
  },
  {
    title: 'AI-Integrated Websites',
    description:
      'Next-generation websites featuring AI chatbots, personalized content, and behavior analytics that adapt to each visitor.',
  },
]

function Capabilities() {
  return (
    <section className="wd-capabilities">
      <div className="wd-capabilities__inner">
        <h2 className="wd-capabilities__heading">What We Build</h2>

        <div className="wd-capabilities__rows">
          {CAPABILITIES.map(({ title, description }) => (
            <div className="wd-capability-row" key={title}>
              <h3 className="wd-capability-row__title">{title}</h3>
              <p className="wd-capability-row__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Capabilities
