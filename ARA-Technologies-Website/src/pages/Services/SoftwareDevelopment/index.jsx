import Header from '../../../components/Header'
import Footer from '../../../components/Footer'
import FloatingContactActions from '../../../components/FloatingContactActions'
import CTA from '../../../components/CTA'
import Hero from './Hero'
import Advantage from './Advantage'
import Capabilities from './Capabilities'
import Technologies from './Technologies'
import Process from './Process'
import WhyChoose from './WhyChoose'
import Industries from './Industries'
import FAQ from './FAQ'

function SoftwareDevelopment() {
  return (
    <>
      <Header />
      <Hero />
      <Advantage />
      <Capabilities />
      <Technologies />
      <Process />
      <WhyChoose />
      <Industries />
      <FAQ />
      <CTA
        heading="Ready to Build Your Software?"
        subheading="Let's turn your idea into a powerful, intelligent system. Talk to our Thanjavur-based team today."
        primaryLabel="Let's Talk"
        primaryHref="/contact"
        secondaryLabel="Start Your Project"
        secondaryHref="https://wa.me/918110015152"
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default SoftwareDevelopment
