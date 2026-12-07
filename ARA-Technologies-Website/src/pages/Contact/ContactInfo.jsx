import Breadcrumb from '../../components/Breadcrumb'
import './ContactInfo.css'

const CHANNELS = [
  {
    icon: 'phone-icon',
    label: 'Phone',
    value: '8110015152',
    href: 'tel:+918110015152',
  },
  {
    icon: 'whatsapp-icon',
    label: 'WhatsApp',
    value: '8110015152',
    href: 'https://wa.me/918110015152',
  },
  {
    icon: 'mail-icon',
    label: 'Email',
    value: 'aradiscovertechnologies@gmail.com',
    href: 'mailto:aradiscovertechnologies@gmail.com',
  },
]

function ContactInfo() {
  return (
    <div className="contact-info">
      <Breadcrumb current="Contact" />

      <h1 className="contact-info__title">Let&apos;s Build Your Idea</h1>

      <p className="contact-info__intro">
        Tell us about your project and we&apos;ll get back to you within 24 hours with a
        tailored strategy. Whether you need custom software, a mobile app, a website, or AI
        automation, our Thanjavur-based team is ready to help.
      </p>

      <div className="contact-info__channels">
        <div className="contact-info__rule" />
        <div className="contact-info__list">
          {CHANNELS.map(({ icon, label, value, href }) => (
            <div className="contact-channel" key={label}>
              <div className="contact-channel__tile">
                <svg role="presentation" aria-hidden="true">
                  <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                </svg>
              </div>
              <div className="contact-channel__value">
                <a className="contact-channel__label" href={href} target="_blank" rel="noreferrer">
                  {label}
                </a>
                <a className="contact-channel__main" href={href} target="_blank" rel="noreferrer">
                  {value}
                </a>
              </div>
            </div>
          ))}

          <div className="contact-channel">
            <div className="contact-channel__tile">
              <svg role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#location-icon`}></use>
              </svg>
            </div>
            <div className="contact-channel__value">
              <span className="contact-channel__label">Address</span>
              <span className="contact-channel__main">Thanjavur, Tamil Nadu, India</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactInfo
