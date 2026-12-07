import './FloatingContactActions.css'

function FloatingContactActions() {
  return (
    <div className="floating-contact">
      <a
        className="floating-contact__btn floating-contact__btn--whatsapp"
        href="https://wa.me/918110015152"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg role="presentation" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#chat-icon`}></use>
        </svg>
      </a>
      <a
        className="floating-contact__btn floating-contact__btn--call"
        href="tel:+918110015152"
        aria-label="Call us"
      >
        <svg role="presentation" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#call-icon`}></use>
        </svg>
      </a>
    </div>
  )
}

export default FloatingContactActions
