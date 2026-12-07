import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FloatingContactActions from '../../components/FloatingContactActions'
import CTA from '../../components/CTA'
import Hero from './Hero'
import Advantage from './Advantage'
import Capabilities from './Capabilities'
import TextSplit from './TextSplit'
import Technologies from './Technologies'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Industries from './Industries'
import FAQ from './FAQ'

function MobileAppDevelopment() {
  return (
    <>
      <Header />
      <Hero />
      <Advantage />
      <Capabilities />
      <TextSplit
        heading="Powerful Android & iOS Apps, Built Around Your Business"
        body="Whether you need android app development, ios app development, or both through a single cross-platform build, our engineers specialize in shipping apps that perform beautifully on every device, are approved smoothly through app stores, and scale as your user base grows."
      />
      <TextSplit
        heading="Scalable Mobile Apps for Startups and Established Enterprises"
        body="Our app development for startups is built around speed and validation, helping you launch an MVP quickly and affordably, while our enterprise mobile app development is engineered for scale, security, and integration with existing business systems. Either way, you get the same dedicated mobile app development company behind you from first sprint to post-launch support."
      />
      <Technologies />
      <Process />
      <WhyChoose />
      <Industries />
      <FAQ />
      <CTA
        heading="Have an App Idea?"
        subheading="Turn Your Vision Into a High-Performance Mobile Experience. Start with a free consultation with our Thanjavur-based team."
        primaryLabel="Talk to Us"
        primaryHref="/contact"
        secondaryLabel="Start Your Project"
        secondaryHref="/contact"
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default MobileAppDevelopment
