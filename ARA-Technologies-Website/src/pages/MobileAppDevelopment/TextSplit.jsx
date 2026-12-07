import './TextSplit.css'

function TextSplit({ heading, body }) {
  return (
    <section className="text-split">
      <div className="text-split__inner">
        <h2 className="text-split__heading">{heading}</h2>
        <p className="text-split__body">{body}</p>
      </div>
    </section>
  )
}

export default TextSplit
