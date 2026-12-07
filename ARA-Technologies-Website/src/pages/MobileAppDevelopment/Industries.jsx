import './Industries.css'

const INDUSTRIES = [
  { icon: 'heart-pulse-icon', label: 'HealthTech' },
  { icon: 'banknote-icon', label: 'FinTech' },
  { icon: 'graduation-cap-icon', label: 'EdTech' },
  { icon: 'shopping-bag-icon', label: 'Retail' },
  { icon: 'truck-icon', label: 'Logistics' },
  { icon: 'home-icon', label: 'Real Estate' },
]

function Industries() {
  return (
    <section className="mobile-industries">
      <div className="mobile-industries__inner">
        <h2 className="mobile-industries__heading">Industries We Build For</h2>

        <div className="mobile-industries__chips">
          {INDUSTRIES.map(({ icon, label }) => (
            <div className="industry-chip" key={label}>
              <svg className="industry-chip__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
              </svg>
              <span className="industry-chip__label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Industries
