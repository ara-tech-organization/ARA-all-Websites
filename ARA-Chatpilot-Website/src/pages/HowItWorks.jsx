import { Link2, BookOpen, MessagesSquare, Users, Megaphone, LineChart, TrendingUp, CalendarDays, Wrench } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/seo/Seo'
import StackCards from '../components/ui/StackCards'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/ui/PageHero'
import IconTile from '../components/ui/IconTile'
import FaqSection from '../components/ui/FaqSection'
import CtaBanner from '../components/ui/CtaBanner'
import { faqSchema, howToSchema } from '../lib/schema'

const STEPS = [
  {
    icon: Link2, visual: 'connect',
    title: 'Connect Your WhatsApp Business API Number',
    body: "Link your business's WhatsApp number to ARA ChatPilot through the WhatsApp Business API, the official channel Meta provides for businesses to message customers at scale. Our team guides you through verification and setup, so you don't need any prior technical experience to get connected.",
  },
  {
    icon: BookOpen, visual: 'docs',
    title: 'Train Your AI Assistant With Your Knowledge Base',
    body: 'Before your AI WhatsApp chatbot can answer customer questions, it needs to know your business. Add your FAQs, product and service details, pricing information, and any other details customers commonly ask about. The more complete your Knowledge Base, the more accurate and useful your AI customer support WhatsApp assistant becomes.',
    callout:
      'Good habit to build early: Update your Knowledge Base whenever your products, services, or policies change, so your AI assistant never gives customers outdated information.',
  },
  {
    icon: MessagesSquare, visual: 'chat',
    title: 'Let AI Handle Conversations, With Human Backup',
    body: 'Once trained, your AI assistant automatically replies to incoming messages, delivering 24/7 WhatsApp chatbot coverage even outside business hours. For questions that need a personal touch, human handover lets your team step into any conversation directly, so nothing complicated gets left to automation alone.',
  },
  {
    icon: Users, visual: 'segments',
    title: 'Organize Your Contacts',
    body: 'As customers message your business, they\'re automatically added to your centralized contact database, tracked as New, Engaged, Hot, or Lost based on their activity. Use WhatsApp customer segmentation to group contacts by behavior or interest, setting up your audience for more targeted campaigns later.',
  },
  {
    icon: Megaphone, visual: 'broadcast',
    title: 'Create and Send WhatsApp Campaigns',
    body: "When you're ready to run a promotion or announcement, build a campaign using an approved WhatsApp template message, select your target audience or segment, and send. Whether it's a single broadcast or ongoing WhatsApp bulk messaging, campaigns can reach your entire list or a specific group in a few clicks.",
  },
  {
    icon: LineChart, visual: 'chart',
    title: 'Track Delivery, Reads, and Replies',
    body: 'After a campaign goes out, your dashboard shows delivery rate, read rate, reply rate, and total messages sent, so you know exactly how each campaign performed instead of wondering whether it worked.',
  },
  {
    icon: TrendingUp, visual: 'bars',
    title: 'Review Engagement and Grow',
    body: 'Check your customer engagement analytics regularly to see total contacts, new contacts, engaged and hot contacts, and your overall engagement percentage. Use these insights to refine your segments, adjust your campaign messaging, and identify which customers are ready for a follow-up.',
  },
]

const FAQ_ITEMS = [
  {
    question: 'How do I automate WhatsApp customer replies?',
    answer:
      'Add your business FAQs and information to the Knowledge Base, and your AI assistant will automatically respond to matching customer questions, escalating to a human agent when needed.',
  },
  {
    question: 'How do I send bulk WhatsApp messages to customers?',
    answer:
      'Create a campaign, choose an approved WhatsApp template, select your audience or segment, and send, with delivery and read tracking available immediately afterward.',
  },
  {
    question: 'How do I create WhatsApp message templates?',
    answer:
      'Templates can be created and submitted for approval directly within ARA ChatPilot, covering promotional, transactional, and general communication needs.',
  },
  {
    question: 'How can I track WhatsApp campaign performance?',
    answer: 'Your dashboard displays delivery rate, read rate, reply rate, and total messages sent for every campaign you run.',
  },
  {
    question: 'How do I build a WhatsApp chatbot for my business?',
    answer:
      "Simply fill in your Knowledge Base with your business details and FAQs, ARA ChatPilot's AI handles the technical setup of turning that information into automated responses.",
  },
  {
    question: 'Do I need technical or API experience to use ARA ChatPilot?',
    answer:
      'No, our team assists with the WhatsApp Business API connection, and the day-to-day platform is designed for non-technical business users.',
  },
]

export default function HowItWorks() {
  return (
    <>
      <Seo
        title="How It Works"
        description="How ARA ChatPilot works, step by step — connect your WhatsApp Business API number, train your AI, and start running campaigns."
        path="/how-it-works"
        breadcrumbLabel="How It Works"
        schemas={[
          howToSchema(
            'How ARA ChatPilot Works',
            STEPS.map((s) => ({ title: s.title, body: s.body }))
          ),
          faqSchema(FAQ_ITEMS),
        ]}
      />

      <PageHero
        eyebrow="How It Works"
        title="How ARA ChatPilot Works, Step by Step"
        description={
          <>
            Explore all{' '}
            <Link to="/features" className="text-brand-700 underline underline-offset-2">
              features
            </Link>{' '}
            of the{' '}
            <Link to="/" className="text-brand-700 underline underline-offset-2">
              ARA ChatPilot WhatsApp Business API platform
            </Link>
            , then follow the walkthrough below to see how it comes together on your own number.
          </>
        }
      />

      <section className="pb-24">
<<<<<<< HEAD
        <Container size="3xl">
          <div>
            {STEPS.map((step, index) => {
              const isLast = index === STEPS.length - 1
              const tone = index % 2 === 0 ? 'brand' : 'accent'
              return (
                <Reveal key={step.title} delay={index * 0.05}>
                  <div className={`flex gap-6 ${isLast ? '' : 'pb-10'}`}>
                    <div className="flex flex-col items-center">
                      <div className="relative shrink-0">
                        <IconTile icon={step.icon} tone={tone} size="lg" />
                        <span
                          className={`absolute -bottom-1.5 -right-1.5 flex size-6 items-center justify-center rounded-full text-[11px] font-semibold text-white ring-4 ring-paper ${
                            tone === 'brand' ? 'bg-brand-600' : 'bg-accent-600'
                          }`}
                        >
                          {index + 1}
                        </span>
                      </div>
                      {!isLast && <span className="mt-3 w-px flex-1 bg-line" />}
                    </div>
                    <div className={isLast ? 'pt-1' : 'pb-2 pt-1'}>
                      <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
                        Step {index + 1}
                      </p>
                      <h2 className="mt-1.5 text-lg font-semibold text-ink">{step.title}</h2>
                      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{step.body}</p>
                      {step.callout && (
                        <p className="mt-4 rounded-xl border-l-4 border-brand-400 bg-brand-50 px-4 py-3 text-sm leading-relaxed text-brand-800">
                          {step.callout}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      <section className="bg-mist py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-lift">
              <IconTile icon={CalendarDays} tone="accent" size="lg" />
              <h2 className="mt-5 text-2xl font-semibold text-ink">A Typical Week With ARA ChatPilot</h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                Monday, review new contacts and engagement from the past week and update any segments
                that need adjusting. Midweek, launch a campaign to a targeted segment using an approved
                template, then monitor delivery and read rates as responses come in. Throughout the
                week, let your AI assistant handle routine questions automatically, stepping in
                personally only when a conversation needs it. At the end of the week, check your
                dashboard for a quick read on overall performance.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-2xl border border-line bg-white p-8 shadow-soft transition-shadow duration-300 hover:shadow-lift">
              <IconTile icon={Wrench} tone="brand" size="lg" />
              <h2 className="mt-5 text-2xl font-semibold text-ink">Built to Work Without a Technical Team</h2>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                Every step above is designed to be managed by a business owner or support team, not a
                developer. Template creation, campaign setup, AI training, and analytics are all handled
                through straightforward dashboard screens, no coding or API knowledge required on your
                end.
              </p>
            </div>
=======
        <Container>
          <StackCards items={STEPS} heading="h2" showStep labels={STEPS.map((_, i) => `Step ${i + 1}`)} />
        </Container>
      </section>

      <section className="py-24">
        <Container size="7xl" className="grid gap-4 lg:grid-cols-2">
          <Reveal className="rounded-3xl bg-gradient-to-br from-sky to-[#e6edf9] p-8 sm:p-12">
            <IconTile icon={CalendarDays} tone="accent" size="lg" />
            <h2 className="mt-8 text-3xl font-medium tracking-[-0.035em] text-ink">A Typical Week With ARA ChatPilot</h2>
            <p className="mt-4 leading-relaxed text-ink/75">
              Monday, review new contacts and engagement from the past week and update any segments
              that need adjusting. Midweek, launch a campaign to a targeted segment using an approved
              template, then monitor delivery and read rates as responses come in. Throughout the
              week, let your AI assistant handle routine questions automatically, stepping in
              personally only when a conversation needs it. At the end of the week, check your
              dashboard for a quick read on overall performance.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl bg-gradient-to-br from-[#ffe9ad] to-gold p-8 sm:p-12">
            <IconTile icon={Wrench} tone="brand" size="lg" />
            <h2 className="mt-8 text-3xl font-medium tracking-[-0.035em] text-ink">Built to Work Without a Technical Team</h2>
            <p className="mt-4 leading-relaxed text-ink/75">
              Every step above is designed to be managed by a business owner or support team, not a
              developer. Template creation, campaign setup, AI training, and analytics are all handled
              through straightforward dashboard screens, no coding or API knowledge required on your
              end.
            </p>
>>>>>>> 093a10ef01d215d76242704db4d064943f73f7d1
          </Reveal>
        </Container>
      </section>

      <FaqSection items={FAQ_ITEMS}>
        <div className="mt-10 text-center">
          <Button to="/features" variant="outline">
            Explore All Features
          </Button>
        </div>
      </FaqSection>

      <CtaBanner
        title="See This Workflow on Your Own WhatsApp Number"
        description="Reading about it is one thing, watching your AI assistant and campaigns work live is another."
        secondaryLabel="Chat With Us"
      />
    </>
  )
}
