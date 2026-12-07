import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FloatingContactActions from '../../components/FloatingContactActions'
import CTA from '../../components/CTA'
import Hero from './Hero'
import Advantage from './Advantage'
import Capabilities from './Capabilities'
import TextSplit from './TextSplit'
import Tools from './Tools'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Industries from './Industries'
import FAQ from './FAQ'

function UiUxDesign() {
  return (
    <>
      <Header />
      <Hero />
      <Advantage />
      <Capabilities />
      <TextSplit
        heading="Mobile App & Website UI/UX Design"
        body="Whether you need mobile app UI design in Thanjavur for a new app launch or website UI/UX design in Thanjavur for an existing platform, We create platform-specific experiences based on real user behavior, preferences, and expectations."
      />
      <Tools />
      <Process />
      <WhyChoose />
      <Industries />
      <FAQ />
      <CTA
        heading="Ready to Design Your Product?"
        subheading="Let's create something your users will love, book a free consultation with our Thanjavur-based design team."
        primaryLabel="Talk to Us"
        primaryHref="/contact"
        secondaryLabel="Book Now"
        secondaryHref="/contact"
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default UiUxDesign
