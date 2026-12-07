import './FutureOpportunities.css'

function FutureOpportunities() {
  return (
    <section className="future-opportunities">
      <div className="future-opportunities__bg" aria-hidden="true">
        <div className="future-opportunities__mesh future-opportunities__mesh--red" />
        <div className="future-opportunities__mesh future-opportunities__mesh--blue" />
        <div className="future-opportunities__mesh future-opportunities__mesh--purple" />
      </div>

      <div className="future-opportunities__inner">
        <p className="future-opportunities__eyebrow">Future Opportunities</p>
        <h2 className="future-opportunities__title">Something Great Could Be Next.</h2>
        <p className="future-opportunities__body">
          As we continue building software, AI-powered solutions, digital products, and
          innovative experiences, new roles may become available across our growing team.
        </p>
      </div>
    </section>
  )
}

export default FutureOpportunities
