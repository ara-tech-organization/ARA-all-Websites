import Header from '../../components/Header'
import Footer from '../../components/Footer'
import FloatingContactActions from '../../components/FloatingContactActions'
import CTA from '../../components/CTA'
import Hero from './Hero'
import CurrentOpenings from './CurrentOpenings'
import FutureOpportunities from './FutureOpportunities'
import RoleAreas from './RoleAreas'
import OpenInvitation from './OpenInvitation'

function Careers() {
  return (
    <>
      <Header />
      <Hero />
      <CurrentOpenings />
      <FutureOpportunities />
      <RoleAreas />
      <OpenInvitation />
      <CTA
        heading="Your Next Opportunity Could Start Here."
        subheading="We're building products, solving problems, and creating smarter digital experiences. When the right opportunity comes along, we'd love to meet people who want to build it with us."
        primaryLabel="Explore ARA Discover Technologies"
        primaryHref="/"
        secondaryLabel={null}
      />
      <Footer />
      <FloatingContactActions />
    </>
  )
}

export default Careers
