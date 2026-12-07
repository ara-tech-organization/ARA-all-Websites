import {
  Bot,
  BookOpen,
  Inbox,
  Users,
  Filter,
  Megaphone,
  FileText,
  BarChart3,
  Activity,
  LayoutDashboard,
  TrendingUp,
  Zap,
  Settings,
  ShoppingCart,
  Headset,
  Target,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/seo/Seo'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Eyebrow from '../components/ui/Eyebrow'
import Reveal from '../components/ui/Reveal'
import PageHero from '../components/ui/PageHero'
import { StaggerGroup, StaggerItem } from '../components/ui/Stagger'
import IconTile from '../components/ui/IconTile'
import Faq from '../components/ui/Faq'
import CtaBanner from '../components/ui/CtaBanner'
import { faqSchema, softwareApplicationSchema } from '../lib/schema'

const FEATURES = [
  {
    icon: Bot,
    tone: 'accent',
    title: 'AI Chatbot — Your 24/7 WhatsApp Assistant',
    body: "Train your assistant with your business information once, and it handles customer questions automatically around the clock, whether that's answering an FAQ at midnight or explaining a product's price on a Sunday.",
  },
  {
    icon: BookOpen,
    tone: 'brand',
    title: 'Knowledge Base — Train Your AI With Your Business Details',
    body: 'An AI chatbot is only as good as what it knows. The Knowledge Base is where you add your FAQs, product and service details, and general business information, giving your AI customer support WhatsApp assistant everything it needs to respond accurately instead of guessing.',
  },
  {
    icon: Inbox,
    tone: 'accent',
    title: 'WhatsApp Conversations — One Inbox for Every Chat',
    body: "Instead of scrolling through WhatsApp Web trying to find a customer's last message, ARA ChatPilot gives you a proper WhatsApp conversation management tool. See all conversations, active chats, and full chat history in one organized view, with AI-assisted replies suggested where helpful.",
    detail:
      'What you get: A single inbox for every customer conversation, conversation tracking by status, and visibility into which chats need your attention right now.',
  },
  {
    icon: Users,
    tone: 'brand',
    title: 'Contact Management — Your Customers, Organized',
    body: 'Every customer who messages your WhatsApp number becomes a contact in a proper WhatsApp contact management software system, complete with a profile, activity history, and engagement status. Your dashboard tracks Total Contacts, New Contacts, Hot Contacts, Engaged Contacts, and Lost Contacts, so you always know where your audience stands.',
  },
  {
    icon: Filter,
    tone: 'accent',
    title: 'Contact Segmentation — Message the Right Audience',
    body: 'Not every customer should get the same message. With WhatsApp customer segmentation, group contacts by behavior, engagement level, or characteristics, then build campaigns targeted at each group instead of blasting your entire list with a one-size-fits-all message.',
  },
  {
    icon: Megaphone,
    tone: 'brand',
    title: 'WhatsApp Campaigns — Reach Thousands With One Click',
    body: "This is one of ARA ChatPilot's strongest selling points. Create a WhatsApp campaign software workflow using approved WhatsApp templates, select your target audience, and send WhatsApp bulk messaging to reach your customers at scale, whether that's a promotional message, an update, or a broadcast to a specific segment.",
    detail:
      'What you get: Campaign creation and scheduling, bulk messaging to targeted segments, and full campaign tracking covering delivery, reads, and replies.',
  },
  {
    icon: FileText,
    tone: 'accent',
    title: 'WhatsApp Message Templates',
    body: "Every campaign needs a WhatsApp template message that's approved and ready to send. Manage promotional, transactional, and customer communication templates directly inside the platform, keeping your messaging consistent and compliant.",
  },
  {
    icon: BarChart3,
    tone: 'brand',
    title: 'Campaign Analytics — Know What Happens After You Hit Send',
    body: 'A dedicated WhatsApp analytics tool tracks Delivery Rate (how many messages reached customers), Read Rate (how many were opened), Reply Rate (how many customers responded), and total Messages Sent, giving you real WhatsApp delivery and read tracking instead of a black box.',
  },
  {
    icon: Activity,
    tone: 'accent',
    title: 'Customer Engagement Analytics',
    body: "Beyond individual campaigns, ARA ChatPilot gives you a broader view of your audience: Total Contacts, New Contacts, Engaged Contacts, Hot Contacts, Lost Contacts, and an overall engagement percentage, helping you spot potential leads and understand who's actually interacting with your business.",
  },
  {
    icon: LayoutDashboard,
    tone: 'brand',
    title: 'Dashboard & Business Analytics',
    body: 'Log in and get an instant overview from a centralized WhatsApp dashboard: total contacts, active chats, delivery rate, read rate, reply rate, campaign count, and customer statistics, all in one screen instead of scattered across separate reports.',
  },
  {
    icon: TrendingUp,
    tone: 'accent',
    title: 'Real-Time Statistics',
    body: 'Track daily activity, new and engaged contacts, and campaign performance over a selected time period, so you can spot engagement trends as they happen rather than reviewing them after the fact.',
  },
  {
    icon: Zap,
    tone: 'brand',
    title: 'Quick Access Workspace',
    body: 'Jump straight into Conversations, Campaigns, Templates, or your Knowledge Base from one streamlined workspace, built so your team spends less time navigating and more time engaging customers.',
  },
  {
    icon: Settings,
    tone: 'accent',
    title: 'Billing & Settings',
    body: 'Manage your subscription, billing details, and usage directly from the platform, and configure your WhatsApp connection, AI behavior, account preferences, and campaign settings all in one place, without needing a developer on hand.',
  },
]

const USE_CASES = [
  { icon: ShoppingCart, label: 'E-Commerce' },
  { icon: Headset, label: 'Customer Support' },
  { icon: Target, label: 'Lead Generation' },
]

const FAQ_ITEMS = [
  {
    question: 'Does ARA ChatPilot include an AI chatbot for WhatsApp?',
    answer:
      'Yes, with a Knowledge Base you train using your own FAQs and business information, so the AI assistant provides accurate, automated replies around the clock.',
  },
  {
    question: 'Can I send bulk WhatsApp messages to my entire customer list?',
    answer:
      'Yes, using approved WhatsApp templates, you can send bulk campaigns to your full contact list or specific segments, with full delivery and read tracking.',
  },
  {
    question: 'How does WhatsApp customer segmentation work?',
    answer:
      'Contacts can be grouped by engagement level, behavior, or other characteristics, letting you send more targeted, relevant campaigns instead of one generic message to everyone.',
  },
  {
    question: 'What analytics does ARA ChatPilot provide for campaigns?',
    answer:
      'Delivery rate, read rate, reply rate, and total messages sent are tracked for every campaign, giving you a clear picture of performance.',
  },
  {
    question: 'Can my team take over a conversation from the AI chatbot?',
    answer:
      "Yes, human handover is built in, so your team can step into any conversation the AI assistant can't fully resolve.",
  },
]

export default function Features() {
  return (
    <>
      <Seo
        title="Features"
        description="Everything ARA ChatPilot can do for your WhatsApp business — AI chatbot, campaigns, contact management, and analytics."
        path="/features"
        breadcrumbLabel="Features"
        schemas={[softwareApplicationSchema(), faqSchema(FAQ_ITEMS)]}
      />

      <PageHero
        eyebrow="Features"
        title="Everything ARA ChatPilot Can Do for Your WhatsApp Business"
        description={
          <>
            At the core of{' '}
            <Link to="/" className="text-brand-700 underline underline-offset-2">
              ARA ChatPilot
            </Link>{' '}
            is an AI WhatsApp assistant that manages customer conversations automatically, handling
            repetitive questions so your team can focus on the conversations that actually need a
            human.
          </>
        }
      />

      <section className="pb-24">
        <Container>
          <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <StaggerItem key={feature.title}>
                <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-shadow duration-300 hover:shadow-lift">
                  <IconTile icon={feature.icon} tone={feature.tone} />
                  <h2 className="mt-5 text-lg font-semibold text-ink">{feature.title}</h2>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-ink-soft">{feature.body}</p>
                  {feature.detail && (
                    <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft/80">
                      {feature.detail}
                    </p>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </section>

      <section className="bg-mist py-24">
        <Container className="text-center">
          <Reveal>
            <Eyebrow tone="accent">Every Use Case</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Built for Every Kind of WhatsApp Use Case
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-soft">
              Whether you need WhatsApp automation for e-commerce to handle order updates and
              abandoned cart follow-ups, a WhatsApp tool for customer support teams managing high
              ticket volume, or WhatsApp software for lead generation to qualify enquiries
              automatically, every feature above works together as one connected WhatsApp business
              tool rather than a set of disconnected add-ons.
            </p>
          </Reveal>
          <StaggerGroup className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {USE_CASES.map((useCase) => (
              <StaggerItem key={useCase.label}>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-soft">
                  <useCase.icon className="size-4 text-brand-600" aria-hidden="true" />
                  {useCase.label}
                </span>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.2} className="mt-9">
            <Button to="/use-cases" variant="outline">
              See Who It's For
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="py-24">
        <Container size="3xl">
          <div className="text-center">
            <Reveal>
              <Eyebrow>FAQ</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </Reveal>
          </div>
          <div className="mt-12">
            <Faq items={FAQ_ITEMS} />
          </div>
        </Container>
      </section>

      <CtaBanner
        title="See Every Feature in Action"
        description="The best way to understand how these pieces fit together is to see them running on your own WhatsApp number."
        secondaryLabel="Chat With Us"
      />
    </>
  )
}
