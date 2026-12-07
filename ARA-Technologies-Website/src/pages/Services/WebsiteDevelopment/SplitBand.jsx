import './SplitBand.css'

function SplitBand({ heading, body }) {
  return (
    <section className="wd-split">
      <div className="wd-split__inner">
        <h2 className="wd-split__heading">{heading}</h2>
        <p className="wd-split__body">{body}</p>
      </div>
    </section>
  )
}

export default SplitBand
