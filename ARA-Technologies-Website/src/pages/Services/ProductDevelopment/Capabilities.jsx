import './Capabilities.css'

const CAPABILITIES = [
  {
    title: 'SaaS Products',
    body: 'Cloud-based platforms built for global users, with subscription billing and multi-tenant architecture — including CRM tools, business automation platforms, subscription software, and multi-tenant systems.',
  },
  {
    title: 'Startup MVP Development',
    body: "Looking for MVP development in Thanjavur to test your idea fast? We build a lean, functional Minimum Viable Product focused on your core features, deployed rapidly on a foundation that's ready to scale the moment you find product-market fit.",
  },
  {
    title: 'AI-Based Products',
    body: 'As specialists in AI product development in Thanjavur, we build next-generation products with smart recommendations, predictive analytics, AI assistants, and intelligent automation baked into the core experience.',
  },
  {
    title: 'Web & Mobile Products',
    body: 'Full digital products engineered across web and mobile — web applications, mobile apps, cross-platform systems, and API-first architecture for maximum reach.',
  },
  {
    title: 'Internal Business Products',
    body: 'Custom internal tools that streamline operations, including workflow systems, automation dashboards, reporting tools, and admin portals — a core part of our digital product development services in Thanjavur.',
  },
]

function Capabilities() {
  return (
    <section className="pd-capabilities">
      <div className="pd-capabilities__inner">
        <h2 className="pd-capabilities__heading">What We Build — Our Product Development Capabilities</h2>
        <p className="pd-capabilities__subheading">
          As a full-service product development company in Thanjavur, our teams design and
          engineer:
        </p>

        <div className="pd-capabilities__rows">
          {CAPABILITIES.map(({ title, body }) => (
            <div className="pd-capability-row" key={title}>
              <h3 className="pd-capability-row__title">{title}</h3>
              <p className="pd-capability-row__body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Capabilities
