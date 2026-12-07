import './Industries.css'

const INDUSTRIES = [
  { icon: 'shopping-bag-icon', label: 'E-Commerce' },
  { icon: 'graduation-cap-icon', label: 'Education' },
  { icon: 'heart-pulse-icon', label: 'Healthcare' },
  { icon: 'home-icon', label: 'Real Estate' },
  { icon: 'coins-icon', label: 'Finance' },
  { icon: 'rocket-icon', label: 'Startups & Enterprises' },
  { icon: 'factory-icon', label: 'Manufacturing' },
  { icon: 'suitcase-icon', label: 'Hospitality & Travel' },
  { icon: 'truck-icon', label: 'Logistics & Supply Chain' },
  { icon: 'camera-icon', label: 'Media & Entertainment' },
]

function Industries() {
  return (
    <section className="industries">
      <div className="industries__inner">
        <h2 className="industries__heading">Trusted Across Every Sector</h2>

        <div className="industries__grid">
          {INDUSTRIES.map(({ icon, label }) => (
            <div className="industry-pill" key={label}>
              <svg className="industry-pill__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
              </svg>
              <span className="industry-pill__label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Industries
