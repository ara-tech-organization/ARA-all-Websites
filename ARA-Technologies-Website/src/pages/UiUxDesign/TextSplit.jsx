import './TextSplit.css'

function TextSplit({ heading, body }) {
  return (
    <section className="uiux-text-split">
      <div className="uiux-text-split__inner">
        <h2 className="uiux-text-split__heading">{heading}</h2>
        <p className="uiux-text-split__body">{body}</p>
      </div>
    </section>
  )
}

export default TextSplit
