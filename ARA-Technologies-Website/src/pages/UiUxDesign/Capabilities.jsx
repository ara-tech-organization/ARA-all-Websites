import './Capabilities.css'

const CAPABILITIES = [
  {
    title: 'UI Design',
    body: 'Visually appealing, modern interface design for web, mobile, and dashboards, covering everything from component-based layouts to admin panels.',
  },
  {
    title: 'UX Design',
    body: 'As specialists in UI/UX design services in Thanjavur, we build seamless, intuitive user journeys through user flow creation, wireframing, prototyping, and information architecture.',
  },
  {
    title: 'Product Design',
    body: 'End-to-end design for digital products, from research and strategy through to scalable design systems and brand identity.',
  },
  {
    title: 'Website & App Redesign',
    body: 'We improve existing products through usability audits, modern UI upgrades, and conversion optimization for websites and apps that are underperforming.',
  },
  {
    title: 'Design Systems & Branding',
    body: 'Consistent, scalable design language, including style guides, component libraries, and Figma tokens, that keeps your product cohesive at every touchpoint.',
  },
]

function Capabilities() {
  return (
    <section className="uiux-capabilities">
      <div className="uiux-capabilities__inner">
        <h2 className="uiux-capabilities__heading">What We Offer</h2>

        <div className="uiux-capabilities__rows">
          {CAPABILITIES.map(({ title, body }) => (
            <div className="uiux-capability-row" key={title}>
              <h3 className="uiux-capability-row__title">{title}</h3>
              <p className="uiux-capability-row__body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Capabilities
