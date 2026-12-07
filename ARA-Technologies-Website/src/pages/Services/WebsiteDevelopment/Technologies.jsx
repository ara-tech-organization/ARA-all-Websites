import './Technologies.css'

const STACK = [
  {
    category: 'Frontend',
    items: [
      { icon: 'react-icon', label: 'React' },
      { icon: 'nextjs-icon', label: 'Next.js' },
      { icon: 'typescript-icon', label: 'TypeScript' },
      { icon: 'tailwind-icon', label: 'Tailwind CSS' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { icon: 'nodejs-icon', label: 'Node.js' },
      { icon: 'python-icon', label: 'Python' },
    ],
  },
  {
    category: 'CMS & E-Commerce',
    items: [
      { icon: 'layout-icon', label: 'WordPress' },
      { icon: 'layout-icon', label: 'Headless CMS' },
      { icon: 'shopping-bag-icon', label: 'Shopify' },
    ],
  },
  {
    category: 'Cloud & Hosting',
    items: [
      { icon: 'cloud-icon', label: 'AWS' },
      { icon: 'cloud-icon', label: 'Vercel' },
      { icon: 'cloud-icon', label: 'Netlify' },
    ],
  },
  {
    category: 'AI Tools',
    items: [
      { icon: 'brain-icon', label: 'OpenAI' },
      { icon: 'brain-icon', label: 'LangChain' },
    ],
  },
  {
    category: 'Analytics & SEO',
    items: [
      { icon: 'activity-icon', label: 'GA4' },
      { icon: 'activity-icon', label: 'Search Console' },
      { icon: 'file-text-icon', label: 'Schema Markup' },
    ],
  },
]

function Technologies() {
  return (
    <section className="wd-tech">
      <div className="wd-tech__glow wd-tech__glow--blue" aria-hidden="true" />
      <div className="wd-tech__glow wd-tech__glow--teal" aria-hidden="true" />

      <div className="wd-tech__inner">
        <h2 className="wd-tech__heading">Technologies We Use</h2>

        <div className="wd-tech__grid">
          {STACK.map(({ category, items }) => (
            <div className="wd-tech-column" key={category}>
              <h3 className="wd-tech-column__title">{category}</h3>
              <div className="wd-tech-column__tags">
                {items.map(({ icon, label }, index) => (
                  <div className="wd-tech-tag" key={`${category}-${label}-${index}`}>
                    <svg className="wd-tech-tag__icon" role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                    </svg>
                    <span className="wd-tech-tag__label">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Technologies
