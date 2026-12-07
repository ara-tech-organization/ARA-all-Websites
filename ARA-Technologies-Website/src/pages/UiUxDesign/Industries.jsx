import './Industries.css'

const INDUSTRIES = [
  { icon: 'shopping-bag-icon', label: 'E-Commerce' },
  { icon: 'cloud-icon', label: 'SaaS Platforms' },
  { icon: 'heart-pulse-icon', label: 'Healthcare' },
  { icon: 'graduation-cap-icon', label: 'Education' },
  { icon: 'banknote-icon', label: 'Finance' },
  { icon: 'sprout-icon', label: 'Startups' },
]

function Industries() {
  return (
    <section className="uiux-industries">
      <div className="uiux-industries__inner">
        <h2 className="uiux-industries__heading">Industries We Serve</h2>

        <div className="uiux-industries__chips">
          {INDUSTRIES.map(({ icon, label }) => (
            <div className="uiux-industry-chip" key={label}>
              <svg className="uiux-industry-chip__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
              </svg>
              <span className="uiux-industry-chip__label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Industries
