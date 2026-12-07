import './RoleAreas.css'

const ROLES = [
  { tone: 'secondary', icon: 'code-icon', title: 'Software Development' },
  { tone: 'primary', icon: 'cpu-icon', title: 'AI & Automation' },
  { tone: 'tertiary', icon: 'pen-icon', title: 'UI/UX Design' },
  { tone: 'teal', icon: 'mobile-icon', title: 'Mobile App Development' },
  { tone: 'accent', icon: 'globe-icon', title: 'Web Development' },
  { tone: 'warm', icon: 'layers-icon', title: 'Product Development' },
]

function RoleAreas() {
  return (
    <section className="role-areas">
      <div className="role-areas__inner">
        <div className="role-areas__grid">
          {ROLES.map(({ tone, icon, title }, index) => (
            <div className={`role-card role-card--${tone}`} key={title}>
              <div className="role-card__head">
                <div className="role-card__icon">
                  <svg role="presentation" aria-hidden="true">
                    <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                  </svg>
                </div>
                <span className="role-card__index">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="role-card__title">{title}</h3>
              <span className="role-card__badge">Future Opportunity Area</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RoleAreas
