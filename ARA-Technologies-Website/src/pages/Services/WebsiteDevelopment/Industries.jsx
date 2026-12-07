import './Industries.css'

const INDUSTRIES = [
  { icon: 'shopping-bag-icon', label: 'E-Commerce' },
  { icon: 'graduation-cap-icon', label: 'Education' },
  { icon: 'heart-pulse-icon', label: 'Healthcare' },
  { icon: 'home-icon', label: 'Real Estate' },
  { icon: 'coins-icon', label: 'Finance' },
  { icon: 'rocket-icon', label: 'Startups' },
]

function Industries() {
  return (
    <section className="wd-industries">
      <div className="wd-industries__inner">
        <h2 className="wd-industries__heading">Industries We Serve</h2>

        <div className="wd-industries__chips">
          {INDUSTRIES.map(({ icon, label }) => (
            <div className="wd-industry-chip" key={label}>
              <svg className="wd-industry-chip__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
              </svg>
              <span className="wd-industry-chip__label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Industries
