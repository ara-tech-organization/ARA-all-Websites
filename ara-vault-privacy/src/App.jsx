import Header from './components/Header'
import Hero from './components/Hero'
import TableOfContents from './components/TableOfContents'
import PolicySection from './components/PolicySection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { sections, meta } from './content/policyData'

export default function App() {
  const contentSections = sections.filter((s) => !s.isContact)
  const contactSection = sections.find((s) => s.isContact)

  return (
    <div className="min-h-screen bg-mist-50 font-sans">
      <Header />
      <Hero lastUpdated={meta.lastUpdated} />

      <main className="mx-auto max-w-content px-6 pb-16 pt-8 md:pb-20 md:pt-10">
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[240px_1fr] md:gap-10">
          <aside className="hidden md:block">
            <TableOfContents sections={sections} />
          </aside>

          <div className="rounded-2xl border border-mist-200 bg-white px-6 pt-8 shadow-card md:px-10 md:pt-10">
            {contentSections.map((section) => (
              <PolicySection key={section.id} section={section} />
            ))}
            {contactSection && <ContactSection section={contactSection} />}
          </div>
        </div>
      </main>

      <Footer meta={meta} />
    </div>
  )
}
