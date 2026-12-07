import Container from './Container'
import Eyebrow from './Eyebrow'
import Reveal from './Reveal'

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-40">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-gradient-to-b from-brand-50 via-mist to-transparent"
        aria-hidden="true"
      />
      <Container className="text-center">
        {eyebrow && (
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
        )}
        <Reveal delay={0.1}>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">
            {title}
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft text-balance">
              {description}
            </p>
          </Reveal>
        )}
      </Container>
    </section>
  )
}
