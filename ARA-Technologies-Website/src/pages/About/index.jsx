import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FloatingContactActions from '../../components/FloatingContactActions'
import Hero from './Hero'
import WhoWeAre from './WhoWeAre'
import VisionMission from './VisionMission'
import Philosophy from './Philosophy'
import CTA from '../../components/CTA'

function About() {
  return (
    <>
      <Header />
      <Hero />
      <WhoWeAre />
      <VisionMission />
      <Philosophy />
      <CTA
        heading="Let's Build Something Smart Together"
        subheading="Whether you need custom software, a mobile app, a high-performing website, or AI automation for your business, our team is ready to listen, plan, and deliver."
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default About
