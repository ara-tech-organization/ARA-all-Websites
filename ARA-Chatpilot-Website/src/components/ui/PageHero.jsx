import Container from './Container'
import Eyebrow from './Eyebrow'
import Reveal from './Reveal'
import Backdrop from './Backdrop'
import SplitHeading from './SplitHeading'
import TickDivider from './TickDivider'

export default function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative isolate pb-16 pt-36 sm:pt-44">
      <Backdrop />
      <Container className="text-center">
        {eyebrow && (
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <SplitHeading as="h1" className="mx-auto mt-6 max-w-4xl text-ink">{title}</SplitHeading>
        {description && (
<<<<<<< HEAD
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft text-balance">
=======
          <Reveal delay={0.25}>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft text-balance">
>>>>>>> 093a10ef01d215d76242704db4d064943f73f7d1
              {description}
            </p>
          </Reveal>
        )}
        {children}
        <div className="mt-14"><TickDivider /></div>
      </Container>
    </section>
  )
}
