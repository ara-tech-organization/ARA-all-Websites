import './TextSplit.css'

function TextSplit({ heading, body }) {
  return (
    <section className="ai-text-split">
      <div className="ai-text-split__inner">
        <h2 className="ai-text-split__heading">{heading}</h2>
        <p className="ai-text-split__body">{body}</p>
      </div>
    </section>
  )
}

export default TextSplit
