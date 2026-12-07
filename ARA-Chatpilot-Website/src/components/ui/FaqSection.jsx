import Backdrop from './Backdrop'
import Container from './Container'
import Eyebrow from './Eyebrow'
import Faq from './Faq'
import Reveal from './Reveal'
import SplitHeading from './SplitHeading'

export default function FaqSection({ items, children }) {
  return (
    <section className="relative isolate py-28">
      <Backdrop flip />
      <Container size="7xl">
        <div className="text-center">
          <Reveal><Eyebrow>FAQ</Eyebrow></Reveal>
          <SplitHeading className="mx-auto mt-5 max-w-lg text-ink">Frequently Asked Questions</SplitHeading>
        </div>
        <div className="mt-14"><Faq items={items} /></div>
        {children}
      </Container>
    </section>
  )
}
