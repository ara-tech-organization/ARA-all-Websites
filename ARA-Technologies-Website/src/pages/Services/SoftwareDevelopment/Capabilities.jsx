import './Capabilities.css'

const CAPABILITIES = [
  {
    title: 'Enterprise Business Software',
    description:
      'As a trusted provider of enterprise software development in Thanjavur, we build custom systems that manage every part of your operations, including ERP/CRM software development in Thanjavur, inventory management, and HR & payroll systems.',
  },
  {
    title: 'SaaS Product Development',
    description:
      'We design scalable SaaS product development in Thanjavur, built with multi-tenant architecture, flexible subscription models, and secure cloud deployment from day one.',
  },
  {
    title: 'Custom Web Applications',
    description:
      'From booking systems to admin dashboards and customer portals, we build custom web applications engineered for real-world performance.',
  },
  {
    title: 'Business Process Automation',
    description:
      'We automate repetitive workflows end-to-end, covering data processing, notifications, and reporting, so your team can focus on higher-value work.',
  },
  {
    title: 'AI-Integrated Software',
    description:
      'Our AI software development in Thanjavur includes chatbots, predictive analytics, and smart recommendation engines built directly into your software.',
  },
]

function Capabilities() {
  return (
    <section className="sd-capabilities">
      <div className="sd-capabilities__inner">
        <h2 className="sd-capabilities__heading">
          What We Build — Our Software Development Capabilities
        </h2>

        <div className="sd-capabilities__rows">
          {CAPABILITIES.map(({ title, description }) => (
            <div className="sd-capability-row" key={title}>
              <h3 className="sd-capability-row__title">{title}</h3>
              <p className="sd-capability-row__desc">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Capabilities
