import './OpenInvitation.css'

function OpenInvitation() {
  return (
    <section className="open-invitation">
      <div className="open-invitation__inner">
        <div className="open-invitation__copy">
          <h2 className="open-invitation__title">Don&apos;t See an Opening?</h2>
          <p className="open-invitation__body">
            If you&apos;re passionate about what we&apos;re building, we&apos;d still love to hear
            from you. Keep an eye on this page for future opportunities with ARA Discover
            Technologies.
          </p>
        </div>
        <div className="open-invitation__actions">
          <a className="open-invitation__btn" href={`${import.meta.env.BASE_URL}contact`}>
            Stay Connected
            <svg className="open-invitation__btn-icon" role="presentation" aria-hidden="true">
              <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default OpenInvitation
