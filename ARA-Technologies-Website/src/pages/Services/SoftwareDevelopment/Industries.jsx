import './Industries.css'

const INDUSTRIES = [
  { icon: 'shopping-bag-icon', label: 'E-Commerce' },
  { icon: 'heart-pulse-icon', label: 'Healthcare' },
  { icon: 'graduation-cap-icon', label: 'Education' },
  { icon: 'banknote-icon', label: 'Finance' },
  { icon: 'home-icon', label: 'Real Estate' },
  { icon: 'rocket-icon', label: 'Startups' },
  { icon: 'suitcase-icon', label: 'Enterprises' },
]

function Industries() {
  return (
    <section className="sd-industries">
      <div className="sd-industries__inner">
        <h2 className="sd-industries__heading">Industries We Serve</h2>

        <div className="sd-industries__grid">
          {INDUSTRIES.map(({ icon, label }) => (
            <div className="sd-industry-pill" key={label}>
              <svg className="sd-industry-pill__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
              </svg>
              <span className="sd-industry-pill__label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Industries
