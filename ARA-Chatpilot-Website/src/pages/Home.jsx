import { motion } from 'framer-motion'
import { Bot, Send, Users, BarChart3, Link2, BookOpen, MessagesSquare, Megaphone, LineChart, ShoppingCart, Headset, Target, Store, CircleCheck, Scale } from 'lucide-react'
import Seo from '../components/seo/Seo'
import Backdrop from '../components/ui/Backdrop'
import SplitHeading from '../components/ui/SplitHeading'
import GlassFlow from '../components/ui/GlassFlow'
import GatherIntro from '../components/ui/GatherIntro'
import BentoCard from '../components/ui/BentoCard'
import TickDivider from '../components/ui/TickDivider'
import UseCaseTabs from '../components/ui/UseCaseTabs'
import StackCards from '../components/ui/StackCards'
import Rings from '../components/ui/Rings'
import LineTimeline from '../components/ui/LineTimeline'
import PricingPlans from '../components/ui/PricingPlans'
import FaqSection from '../components/ui/FaqSection'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import BookButton from '../components/ui/BookButton'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import CtaBanner from '../components/ui/CtaBanner'
import { faqSchema, softwareApplicationSchema } from '../lib/schema'

const DIFFERENTIATORS = [
  {
    icon: Bot, visual: 'chat',
    tone: 'accent',
    title: 'An AI WhatsApp Chatbot That Actually Knows Your Business',
    body: 'Train your WhatsApp AI assistant with your own FAQs, products, and services, and let it deliver 24/7 WhatsApp chatbot support with AI automated replies that sound like your business, not a generic bot. When a conversation needs a human touch, handover to your team is built in.',
  },
  {
    icon: Send, visual: 'broadcast',
    tone: 'brand',
    title: 'WhatsApp Bulk Messaging That Reaches Thousands',
    body: 'Launch a WhatsApp campaign software workflow in minutes: select your audience, choose an approved WhatsApp template message, and send WhatsApp campaigns to customers at scale, then track delivery, opens, and replies as they happen.',
  },
  {
    icon: Users, visual: 'segments',
    tone: 'accent',
    title: 'A WhatsApp CRM Built for Real Customer Management',
    body: 'Every contact who messages your business lands in a centralized WhatsApp contact management software system, complete with chat history, engagement status, and WhatsApp customer segmentation so you can group audiences as Hot, Engaged, New, or Lost and message each group appropriately.',
  },
  {
    icon: BarChart3, visual: 'chart',
    tone: 'brand',
    title: "Know Exactly What's Working",
    body: 'A built-in WhatsApp analytics tool tracks delivery rate, read rate, and reply rate for every campaign, giving you real WhatsApp delivery and read tracking instead of guessing whether your messages actually landed.',
  },
]

const STEPS = [
  { icon: Link2, visual: 'connect', title: 'Connect', body: 'Link your WhatsApp Business API number to ARA ChatPilot.' },
  { icon: BookOpen, visual: 'docs', title: 'Train', body: 'Add your FAQs, products, and business details to your AI Knowledge Base.' },
  { icon: MessagesSquare, visual: 'chat', title: 'Engage', body: 'Let AI handle automated replies while your team manages complex conversations.' },
  { icon: Megaphone, visual: 'broadcast', title: 'Campaign', body: 'Send bulk messages using approved WhatsApp templates to targeted segments.' },
  { icon: LineChart, visual: 'chart', title: 'Measure', body: 'Track delivery, read, and reply rates in real time from your dashboard.' },
]

const USE_CASES = [
  { icon: ShoppingCart, visual: 'template', label: 'E-Commerce' },
  { icon: Headset, visual: 'inbox', label: 'Customer Support' },
  { icon: Target, visual: 'segments', label: 'Lead Generation' },
  { icon: Store, visual: 'bars', label: 'Small Business' },
]

const STATS = [
  { stat: '24/7', label: 'AI availability on every conversation' },
  { stat: '1', label: 'unified dashboard for the whole team' },
  { stat: 'Real-time', label: 'delivery & reply tracking' },
  { stat: 'Zero', label: 'spreadsheets needed to run campaigns' },
]

const FAQ_ITEMS = [
  {
    question: 'What is WhatsApp Business API and do I need it for ARA ChatPilot?',
    answer:
      "WhatsApp Business API is Meta's official channel for businesses to send and receive messages at scale. ARA ChatPilot is built on top of this API, giving you automation, campaigns, and analytics that the standard WhatsApp Business app doesn't offer.",
  },
  {
    question: 'How do I automate WhatsApp customer replies?',
    answer:
      "Set up your AI Knowledge Base with your business FAQs and information, and ARA ChatPilot's AI assistant will automatically respond to common customer questions, with the option to hand over to a human agent when needed.",
  },
  {
    question: 'How do I send bulk WhatsApp messages to customers?',
    answer:
      'Create a campaign, select an approved WhatsApp template, choose your target audience or segment, and send, with delivery and read tracking available in real time.',
  },
  {
    question: 'How do I create WhatsApp message templates?',
    answer:
      'Templates can be created and submitted for approval directly within the platform, covering promotional, transactional, and customer communication use cases.',
  },
  {
    question: 'How can I track WhatsApp campaign performance?',
    answer:
      "Your dashboard shows delivery rate, read rate, reply rate, and total messages sent for every campaign, so you always know what's working.",
  },
  {
    question: 'Is ARA ChatPilot suitable for small businesses?',
    answer:
      'Yes, it scales from a single support inbox for a small business to full campaign management for larger teams handling thousands of contacts.',
  },
]

export default function Home() {
  return (
    <>
      <Seo path="/" schemas={[softwareApplicationSchema(), faqSchema(FAQ_ITEMS)]} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden pt-32 sm:pt-36">
        <Backdrop />
        <Container size="7xl" className="text-center">
          <Reveal>
            <Eyebrow>WhatsApp Business API + AI</Eyebrow>
          </Reveal>
          <SplitHeading as="h1" className="mx-auto mt-5 max-w-5xl text-ink">
            ARA ChatPilot — Your WhatsApp Business API Platform, Powered by AI
          </SplitHeading>
          <Reveal delay={0.3}>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-ink-soft text-balance sm:text-lg">
              Turn your WhatsApp number into a full customer engagement channel. ARA ChatPilot
              combines an AI chatbot, bulk campaigns, contact management, and real-time analytics
              into one centralized WhatsApp dashboard, built by ARA Technologies for businesses
              that want to support, sell, and grow through WhatsApp without hiring an army to
              manage it.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <BookButton size="lg">
                Book a Free Demo
              </BookButton>
              <Button to="/features" variant="outline" size="lg">
                Explore Features
              </Button>
            </div>
          </Reveal>
        </Container>
        <div className="mt-12">
          <GlassFlow>
            <Reveal delay={0.35} className="relative mx-auto w-full max-w-md px-6">
              <PhoneMock />
            </Reveal>
          </GlassFlow>
        </div>
      </section>

      {/* Differentiators */}
      <section className="relative isolate pb-28">
        <Backdrop />
        <GatherIntro
          eyebrow="Why ARA ChatPilot"
          title="What Makes ARA ChatPilot Different"
          icons={DIFFERENTIATORS.map((item) => item.icon)}
        />
        <Container size="7xl" className="relative grid gap-4 lg:grid-cols-12">
          {DIFFERENTIATORS.map((item, i) => (
            <BentoCard
              key={item.title}
              {...item}
              tone={['sky', 'fog', 'blush', 'gold'][i]}
              className={i === 0 || i === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}
            />
          ))}
        </Container>
      </section>

      <TickDivider />

      {/* Built for the way businesses use WhatsApp */}
      <section className="relative isolate py-28">
        <Backdrop flip />
        <Container size="7xl" className="text-center">
          <Reveal>
            <Eyebrow>Every Workflow</Eyebrow>
          </Reveal>
          <SplitHeading className="mx-auto mt-5 max-w-3xl text-ink">
            Built for the Way Businesses Actually Use WhatsApp
          </SplitHeading>
          <Reveal delay={0.15}>
            <p className="mx-auto mb-10 mt-6 max-w-3xl text-base leading-relaxed text-ink-soft">
              Whether you're running WhatsApp automation for e-commerce to recover abandoned carts,
              a WhatsApp tool for customer support teams handling high message volume, or WhatsApp
              software for lead generation to qualify new enquiries automatically, ARA ChatPilot
              adapts to your workflow. It also works well as straightforward WhatsApp marketing for
              small business owners who need AI to handle repetitive questions without expanding the
              team.
            </p>
          </Reveal>
          <UseCaseTabs items={USE_CASES} />
          <Reveal className="mt-10">
            <Button to="/use-cases" variant="outline">
              See Who It's For
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Steps */}
      <section className="pb-28 pt-12">
        <Container>
          <div className="text-center">
            <Reveal>
              <Eyebrow>Getting Started</Eyebrow>
            </Reveal>
            <SplitHeading className="mx-auto mt-5 max-w-2xl text-ink">From Setup to Results in Five Steps</SplitHeading>
          </div>
<<<<<<< HEAD

          <StaggerGroup className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-[46px] hidden h-px bg-line lg:block"
            />
            {STEPS.map((step, index) => {
              const tone = index % 2 === 0 ? 'brand' : 'accent'
              return (
                <StaggerItem key={step.title}>
                  <div className="relative z-10 h-full rounded-2xl bg-white p-6 shadow-soft">
                    <div className="relative inline-flex">
                      <IconTile icon={step.icon} tone={tone} />
                      <span
                        className={`absolute -bottom-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full text-[10px] font-semibold text-white ring-4 ring-white ${
                          tone === 'brand' ? 'bg-brand-600' : 'bg-accent-600'
                        }`}
                      >
                        {index + 1}
                      </span>
                    </div>
                    <h3 className="mt-4 font-semibold text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </StaggerGroup>

          <Reveal delay={0.2} className="mt-10 text-center">
=======
          <StackCards items={STEPS} labels={STEPS.map((step) => step.title)} />
          <Reveal className="mt-14 text-center">
>>>>>>> 093a10ef01d215d76242704db4d064943f73f7d1
            <Button to="/how-it-works" variant="outline">
              See the Full Walkthrough
            </Button>
          </Reveal>
        </Container>
      </section>

      {/* Local trust */}
      <section className="relative overflow-hidden bg-night py-28">
        <Rings className="absolute -right-24 top-1/2 hidden w-[58%] -translate-y-1/2 lg:block" />
        <Container size="7xl" className="relative">
          <div className="lg:w-1/2">
            <Reveal>
              <Eyebrow tone="dark">Local Roots, Built to Scale</Eyebrow>
            </Reveal>
            <SplitHeading className="mt-5 text-white">Trusted in Thanjavur, Built for Businesses Everywhere</SplitHeading>
            <Reveal delay={0.1}>
              <p className="mb-14 mt-6 max-w-xl text-base leading-relaxed text-white/75">
                ARA ChatPilot is developed by ARA Technologies, a Thanjavur-based technology company
                building AI-driven products for real business problems. If you're searching for
                WhatsApp marketing software in Thanjavur, a WhatsApp automation tool in Tamil Nadu, or
                an AI WhatsApp platform in Thanjavur backed by local support, ARA ChatPilot is
                designed, tested, and supported right here, while serving as dependable WhatsApp
                marketing software India businesses can rely on nationwide.
              </p>
            </Reveal>
            <LineTimeline
              items={STATS}
              keyOf={(item) => item.label}
              render={(item) => (
                <>
                  <p className="text-3xl font-medium tracking-[-0.03em] text-white">{item.stat}</p>
                  <p className="mt-1.5 text-white/75">{item.label}</p>
                </>
              )}
            />
          </div>
        </Container>
      </section>

      {/* Comparison */}
      <section className="relative isolate overflow-hidden px-4 py-28">
        <div data-visual aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[440px] w-[min(1100px,92vw)] -translate-x-1/2 -translate-y-1/2">
          <div className="blob absolute inset-0 rounded-[6rem] border-[46px] border-gold/70" />
          <div className="blob absolute inset-14 rounded-[5rem] border-[30px] border-sand [animation-delay:-5s]" />
          <div className="blob absolute inset-28 rounded-[4rem] border-[24px] border-blush/70 [animation-delay:-9s]" />
        </div>
        <Container size="4xl" className="text-center">
          <Reveal>
            <Eyebrow>Comparison</Eyebrow>
          </Reveal>
          <SplitHeading className="mt-5 text-ink">How ARA ChatPilot Compares</SplitHeading>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
              Comparing options like an alternative to WATI, an alternative to AiSensy, or an
              alternative to Interakt? ARA ChatPilot combines AI automation, campaign management, and
              analytics in one WhatsApp Business API platform without forcing you to stitch together
              multiple tools. Reach out for WhatsApp Business API pricing built around your message
              volume and contact list, not a rigid one-size-fits-all plan.
            </p>
          </Reveal>
          <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {['WATI', 'AiSensy', 'Interakt'].map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white/80 px-4 py-2 text-sm text-ink"
              >
                <Scale className="size-4 text-brand-700" aria-hidden="true" />
                Alternative to {name}
              </span>
            ))}
          </Reveal>
          <Reveal delay={0.25} className="mt-9">
            <BookButton message="Hi, I'd like custom pricing for ARA ChatPilot.">Get Custom Pricing</BookButton>
          </Reveal>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative isolate py-28">
        <Backdrop />
        <Container size="7xl" className="text-center">
          <Reveal>
            <Eyebrow>Pricing</Eyebrow>
          </Reveal>
          <SplitHeading className="mx-auto mb-10 mt-5 max-w-3xl text-ink">Plans for Every Stage of Your Business</SplitHeading>
          <PricingPlans />
        </Container>
      </section>

      <FaqSection items={FAQ_ITEMS} />

      <CtaBanner
        title="Ready to Put WhatsApp to Work for Your Business?"
        description="Stop manually replying to the same questions and manually tracking who opened your last promotion. See how ARA ChatPilot turns WhatsApp into a real engagement channel."
        secondaryLabel="Chat With Us"
      />
    </>
  )
}

function PhoneMock() {
  return (
    <div className="relative">
      <motion.div
        className="relative mx-auto w-full max-w-[300px] rounded-[2.25rem] border border-line bg-white p-3 shadow-lift"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="rounded-[1.6rem] bg-gradient-to-b from-[#2b3a5e] to-night px-4 pb-4 pt-5">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/20">
              <Bot className="size-4.5 text-white" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">ARA ChatPilot AI</p>
              <p className="text-xs text-white/70">Online now</p>
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="ml-auto max-w-[75%] rounded-2xl rounded-tr-sm bg-white/15 px-3.5 py-2.5 text-xs text-white">
              Hi, is the order for #4521 still on the way?
            </div>
            <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-xs text-ink shadow-soft">
              Yes! Order #4521 shipped this morning and should reach you by Thursday. Want the
              tracking link?
            </div>
            <div className="ml-auto max-w-[55%] rounded-2xl rounded-tr-sm bg-white/15 px-3.5 py-2.5 text-xs text-white">
              Yes please
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-mist px-3.5 py-2.5">
          <span className="text-[0.7rem] font-medium text-ink-soft">Delivered · Read · Replied</span>
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-brand-100 text-brand-700">
            <CircleCheck className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </motion.div>

      <motion.div
        className="absolute -left-6 top-10 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-lift sm:block"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <p className="text-[0.65rem] font-medium text-ink-soft">Reply rate</p>
        <p className="text-lg font-semibold text-brand-600">92%</p>
      </motion.div>

      <motion.div
        className="absolute -right-4 bottom-6 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-lift sm:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
      >
        <p className="text-[0.65rem] font-medium text-ink-soft">Active campaigns</p>
        <p className="text-lg font-semibold text-brand-700">6 running</p>
      </motion.div>
    </div>
  )
}
