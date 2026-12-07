import { Link } from 'react-router-dom'
import logo from '../assets/Footer.png'
import './Footer.css'

const SERVICES = [
  { label: 'Software Development', to: '/services/software-development' },
  { label: 'Mobile App Development', to: '/services/mobile-app-development' },
  { label: 'Website Development', to: '/services/website-development' },
  { label: 'AI & Automation', to: '/services/ai-automation' },
  { label: 'UI/UX Design', to: '/services/ui-ux-design' },
  { label: 'Product Development', to: '/services/product-development' },
]

const PRODUCTS = [
  { label: 'ARA SchoolMate', href: '/products#ara-schoolmate' },
  { label: 'ARA Social Forge', href: '/products#ara-social-forge' },
  { label: 'ARA ChatPilot', href: '/products#ara-chatpilot' },
  { label: 'Jewellery E-Commerce Platform', href: '/products#jewellery-ecommerce-platform' },
  { label: 'ARA Humansync', href: '/products#ara-humansync' },
]

const COMPANY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

const SOCIAL_LINKS = [
  { label: 'Facebook', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top-bar" aria-hidden="true" />

      <div className="site-footer__columns">
        <div className="footer-col footer-col--brand">
          <img className="footer-col__logo" src={logo} width="221" height="132" alt="ARA Technologies" />
          <div className="footer-col__address">
            <svg className="footer-col__icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#location-icon`}></use>
            </svg>
            <span>Thanjavur, Tamil Nadu, India</span>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__title">Services</h3>
          <ul className="footer-col__list">
            {SERVICES.map(({ label, to }) => (
              <li key={label}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__title">Products</h3>
          <ul className="footer-col__list">
            {PRODUCTS.map(({ label, href }) => (
              <li key={label}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-col__title">Company</h3>
          <ul className="footer-col__list">
            {COMPANY_LINKS.map(({ label, to, href }) => (
              <li key={label}>
                {to ? <Link to={to}>{label}</Link> : <a href={href}>{label}</a>}
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col footer-col--contact">
          <h3 className="footer-col__title">Contact</h3>
          <div className="footer-contact">
            <div className="footer-contact__row">
              <svg className="footer-col__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#phone-icon`}></use>
              </svg>
              <div>
                <div className="footer-contact__label">Phone</div>
                <a className="footer-contact__value" href="tel:+918110015152">
                  8110015152
                </a>
              </div>
            </div>
            <div className="footer-contact__row">
              <svg className="footer-col__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#whatsapp-icon`}></use>
              </svg>
              <div>
                <div className="footer-contact__label">WhatsApp</div>
                <a className="footer-contact__value" href="https://wa.me/918110015152">
                  8110015152
                </a>
              </div>
            </div>
            <div className="footer-contact__row">
              <svg className="footer-col__icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#mail-icon`}></use>
              </svg>
              <div>
                <div className="footer-contact__label">Email</div>
                <a className="footer-contact__value" href="mailto:aradiscovertechnologies@gmail.com">
                  aradiscovertechnologies@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="site-footer__divider" />

      <div className="site-footer__bottom">
        <p className="site-footer__copyright">
          © 2026 ARA Discover Technologies · A unit of ARA Discoveries Pvt. Ltd.
        </p>
        <div className="site-footer__social">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

export default Footer
