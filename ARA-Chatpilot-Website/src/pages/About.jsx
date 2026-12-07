import {
  Search,
  PenTool,
  Code2,
  Rocket,
  LifeBuoy,
  HeartHandshake,
  Building2,
  MapPin,
  Compass,
  Lightbulb,
  ArrowRight,
  MessageCircle,
  Sparkles,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import { StaggerGroup, StaggerItem } from '../components/ui/Stagger'
import IconTile from '../components/ui/IconTile'
import CtaBanner from '../components/ui/CtaBanner'
import { organizationSchema } from '../lib/schema'

const BADGES = [
  { icon: Building2, label: 'ARA Technologies' },
  { icon: MapPin, label: 'Thanjavur, Tamil Nadu' },
  { icon: MessageCircle, label: 'WhatsApp Business API' },
]

const PROCESS = [
  {
    icon: Search,
    title: 'Discover',
    body: 'We studied how businesses actually use WhatsApp today, from customer support to promotions to lead follow-up.',
  },
  {
    icon: PenTool,
    title: 'Design',
    body: 'We built the platform around a simple principle: automation should reduce manual work without removing the human touch when it matters.',
  },
  {
    icon: Code2,
    title: 'Develop',
    body: 'We used AI-assisted engineering to build a stable, reliable WhatsApp Business API integration from the ground up.',
  },
  {
    icon: Rocket,
    title: 'Deploy',
    body: 'We rolled out core conversation and AI chatbot features first, then added campaigns, segmentation, and analytics as real usage confirmed what businesses needed most.',
  },
  {
    icon: LifeBuoy,
    title: 'Support & Scale',
    body: 'We continue refining ARA ChatPilot based on how businesses actually engage their customers, not assumptions about how they should.',
  },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        description="The story behind ARA ChatPilot — built by ARA Technologies in Thanjavur to bring real automation and measurable results to WhatsApp."
        path="/about"
        breadcrumbLabel="About"
        schemas={[organizationSchema()]}
      />

      <section className="relative overflow-hidden pb-20 pt-36 sm:pt-44">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[480px] bg-gradient-to-b from-accent-50 via-mist to-transparent"
          aria-hidden="true"
        />
        <motion.div
          className="pointer-events-none absolute left-[10%] top-28 hidden text-accent-200 sm:block"
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          aria-hidden="true"
        >
          <MessageCircle className="size-14" strokeWidth={1.2} />
        </motion.div>
        <motion.div
          className="pointer-events-none absolute right-[10%] top-44 hidden text-brand-200 sm:block"
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          aria-hidden="true"
        >
          <Sparkles className="size-11" strokeWidth={1.2} />
        </motion.div>

        <Container className="text-center">
          <Reveal>
            <Eyebrow tone="accent">About</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl">
              The Story Behind ARA ChatPilot
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft text-balance">
              Why ARA Technologies built a dedicated WhatsApp Business API platform, and how it came
              together.
            </p>
          </Reveal>
          <StaggerGroup className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {BADGES.map((badge) => (
              <StaggerItem key={badge.label}>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-soft shadow-soft">
                  <badge.icon className="size-4 text-brand-600" aria-hidden="true" />
                  {badge.label}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="pb-24">
        <Container size="6xl">
          <div className="relative grid gap-6 lg:grid-cols-2">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white shadow-soft lg:flex"
              aria-hidden="true"
            >
              <ArrowRight className="size-5 text-brand-600" />
            </div>

            <Reveal className="h-full rounded-2xl border border-line bg-white p-8">
              <IconTile icon={Compass} tone="accent" size="lg" />
              <h2 className="mt-5 text-2xl font-semibold text-ink">Where It Started</h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                ARA Technologies partners with businesses across multiple sectors, building custom
                software and AI automation. Across client conversations, one recurring theme emerged:
                WhatsApp. Customers message businesses directly at all hours expecting prompt
                replies, yet most organizations still handle this manually from a single device with
                no automation, campaign capability, or performance tracking.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                This gap inspired{' '}
                <Link to="/" className="text-brand-700 underline underline-offset-2">
                  ARA ChatPilot
                </Link>{' '}
                — a WhatsApp Business API solution designed to bring structure, automation, and
                measurable engagement results to a channel businesses depend on but often lack proper
                tools to manage.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="h-full rounded-2xl border border-line bg-white p-8">
              <IconTile icon={Lightbulb} tone="brand" size="lg" />
              <h2 className="mt-5 text-2xl font-semibold text-ink">Why We Built It Ourselves</h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                The team, already experienced in AI product development, recognized an opportunity.
                Rather than generic chat solutions, ARA ChatPilot delivers genuine AI automation
                trained on each business's unique knowledge, marketing tools built for real-world
                use, and analytics showing delivery, reads, and replies — not just message counts.
              </p>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                The approach reflects how the founders would build it for themselves: WhatsApp
                automation that reduces manual effort while preserving meaningful human interaction
                when customers need it.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-mist py-24">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Reveal>
              <Eyebrow>Our Process</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                How We Approached the Build
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-base text-ink-soft">
                We followed the same disciplined process we use across every ARA Technologies project.
              </p>
            </Reveal>
          </div>

          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((step, index) => (
              <StaggerItem key={step.title}>
                <div className="h-full rounded-2xl bg-white p-6 shadow-soft">
                  <IconTile icon={step.icon} tone={index % 2 === 0 ? 'brand' : 'accent'} />
                  <h3 className="mt-4 font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-24">
        <Container size="3xl">
          <Reveal>
            <HeartHandshake className="size-10 text-accent-600" strokeWidth={1.6} aria-hidden="true" />
            <h2 className="mt-5 text-2xl font-semibold text-ink">What We Believe</h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">
              We believe WhatsApp automation should feel helpful to customers, not robotic. That's why
              human handover is built into every AI conversation, why templates and campaigns are
              designed to respect approved WhatsApp guidelines rather than push the limits of them, and
              why analytics focus on real engagement, delivery, reads, and replies, rather than vanity
              metrics.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="grid gap-6 sm:grid-cols-2">
          <Reveal className="rounded-2xl border border-line bg-white p-8">
            <IconTile icon={Building2} tone="brand" />
            <h2 className="mt-5 text-xl font-semibold text-ink">Backed by ARA Technologies</h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
              ARA ChatPilot is built and maintained by ARA Technologies, a full-service technology
              company in Thanjavur with experience across custom software, mobile apps, websites, and
              AI automation. That means ongoing support, active development, and a team that
              understands both the technical and business sides of what it takes to run WhatsApp as a
              real customer engagement channel.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-2xl border border-line bg-white p-8">
            <IconTile icon={MapPin} tone="accent" />
            <h2 className="mt-5 text-xl font-semibold text-ink">Built in Thanjavur, Used Beyond It</h2>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">
              We're proud to build ARA ChatPilot right here in Thanjavur, applying the same engineering
              standards we bring to client projects into a product used by businesses across Tamil
              Nadu and beyond who are ready to treat WhatsApp as more than just a messaging app.
            </p>
          </Reveal>
        </Container>
      </section>

      <CtaBanner
        title="Let's Put WhatsApp to Work for Your Business"
        description="If you're still managing customer conversations manually or sending promotions one contact at a time, we built this for you."
        secondaryLabel="Chat With Us"
      />
    </>
  )
}
