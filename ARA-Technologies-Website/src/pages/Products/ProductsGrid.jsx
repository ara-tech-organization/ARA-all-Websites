import './ProductsGrid.css'

const PRODUCTS = [
  {
    id: 'ara-schoolmate',
    tone: 'secondary',
    icon: 'graduation-cap-icon',
    title: 'ARA SchoolMate',
    description:
      'A complete Schooling ERP software that simplifies school management and parent communication from one platform.',
    bullets: [
      'Student & staff management',
      'Attendance tracking',
      'Fee & academic updates',
      'Parent communication tools',
    ],
    cta: 'Explore SchoolMate',
  },
  {
    id: 'ara-social-forge',
    tone: 'primary',
    icon: 'share-icon',
    title: 'ARA Social Forge',
    description:
      'A social media control room that lets you run the Facebook and Instagram accounts of all your clients from one place without logging into each account separately.',
    bullets: [
      'One Platform to Manage Every Client',
      'No repeated logins across platforms',
      'Streamlined social media operations for agencies',
      'Built for teams managing multiple brands',
    ],
    cta: 'Explore Social Forge',
  },
  {
    id: 'ara-chatpilot',
    tone: 'accent',
    icon: 'chat-icon',
    title: 'ARA ChatPilot',
    description:
      'An intelligent WhatsApp communication platform that helps businesses manage conversations, automate AI-powered replies, and run WhatsApp campaigns from a single dashboard.',
    bullets: [
      'AI-powered automated replies',
      'WhatsApp campaign management',
      'Contact organization & engagement tracking',
      'Turns WhatsApp into a channel for support, marketing & lead engagement',
    ],
    cta: 'Explore ChatPilot',
  },
  {
    id: 'jewellery-ecommerce-platform',
    tone: 'warm',
    icon: 'gem-icon',
    title: 'Jewellery E-Commerce Platform',
    description:
      'A complete e-commerce and management platform built specifically for jewellery businesses, showrooms, gold retailers, diamond stores, and multi-category jewellery brands.',
    bullets: [
      'Online storefront to showcase collections',
      'Product, inventory & order management',
      'Appointment tracking & offer management',
      'Powerful admin dashboard for complete business control',
    ],
    cta: 'Explore the Jewellery Platform',
  },
  {
    id: 'ara-humansync',
    tone: 'secondary',
    icon: 'users-icon',
    title: 'ARA Humansync',
    description:
      'A smart HRM (Human Resource Management) platform that simplifies employee management, attendance, payroll, and performance tracking all from one system.',
    bullets: [
      'Employee records & onboarding management',
      'Attendance & leave tracking',
      'Payroll processing & salary management',
      'Performance tracking & reviews',
    ],
    cta: 'Explore Humansync',
  },
]

function ProductsGrid() {
  return (
    <section className="products-grid">
      <div className="products-grid__inner">
        <div className="products-grid__grid">
          {PRODUCTS.map(({ id, tone, icon, title, description, bullets, cta }) => (
            <div className={`product-card product-card--${tone}`} id={id} key={title}>
              <div className="product-card__accent" aria-hidden="true" />
              <div className="product-card__content">
                <div className="product-card__head">
                  <div className="product-card__icon">
                    <svg role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                    </svg>
                  </div>
                  <h3 className="product-card__title">{title}</h3>
                </div>
                <p className="product-card__desc">{description}</p>
                <div className="product-card__divider" />
                <ul className="product-card__bullets">
                  {bullets.map((bullet) => (
                    <li className="product-card__bullet" key={bullet}>
                      <svg className="product-card__check" role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#check-icon`}></use>
                      </svg>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <a className="product-card__link" href={`${import.meta.env.BASE_URL}contact`}>
                {cta}
                <svg className="product-card__link-icon" role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
                </svg>
              </a>
            </div>
          ))}

          <div className="enquiry-card">
            <h3 className="enquiry-card__title">Interested in Our Products?</h3>
            <p className="enquiry-card__body">
              Get in touch to learn more or discuss how our products can work for your business.
            </p>
            <div className="enquiry-card__actions">
              <a className="enquiry-card__btn enquiry-card__btn--primary" href={`${import.meta.env.BASE_URL}contact`}>
                Get in Touch
                <svg className="enquiry-card__btn-icon" role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
                </svg>
              </a>
              <a className="enquiry-card__btn enquiry-card__btn--outline" href="/services">
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductsGrid
