import { PhoneCall } from 'lucide-react'
import Container from './Container'
import Button from './Button'
import Reveal from './Reveal'

export default function CtaBanner({ title, description, primaryLabel = 'Book a Free Demo', primaryTo = '/contact', secondaryLabel = 'Talk to Us', secondaryTo = '/contact' }) {
  return (
    <section className="relative overflow-hidden bg-ink py-20 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(60% 60% at 15% 20%, rgba(23,184,102,0.35), transparent), radial-gradient(50% 50% at 85% 80%, rgba(104,66,255,0.3), transparent)',
        }}
        aria-hidden="true"
      />
      <Container className="relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/60">{description}</p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to={primaryTo} variant="brand" size="lg">
              {primaryLabel}
            </Button>
            <Button to={secondaryTo} variant="outline" size="lg" icon={false} className="!bg-transparent !border-white/20 !text-white hover:!bg-white/10">
              <PhoneCall className="size-4" aria-hidden="true" />
              {secondaryLabel}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
