import Seo from '../../components/seo/Seo'
import Hero from './Hero'
import FutureOfAdministration from './FutureOfAdministration'
import Trusted from './Trusted'
import OurImpact from './OurImpact'
import WhyInstitutionsPrefer from './WhyInstitutionsPrefer'
import KeyStatistics from './KeyStatistics'
import WhyChoose from './WhyChoose'
import WhatWeOffer from './WhatWeOffer'
import OnePlatform from './OnePlatform'
import SchoolMateModules from './SchoolMateModules'
import EveryUser from './EveryUser'
import SmartFeatures from './SmartFeatures'
import Testimonials from './Testimonials'
import StandOut from './StandOut'
import AdvancedOperations from './AdvancedOperations'
import FAQs from './FAQs'

function Home() {
  return (
    <>
      <Seo
        title="Best Smart School Management Software | ARA SchoolMate"
        description="ARA SchoolMate is a smart schooling software and student school management system with attendance, ERP, communication, and smartschool management system tools."
        keywords="schooling software, student management system software, school management system, smartschool management system, student attendance management system, education management system software, online attendance system for students & teachers, online student attendance management software system, best campus management software, eschool software, student online attendance management software system, student database management system software, student information management software, student monitoring software, education administration software, class attendance management system"
        path="/"
        ogTitle="Best Smart School Management System | ARA SchoolMate"
        twitterTitle="Best Smart School Management System | ARA SchoolMate"
      />
      <Hero />
      <FutureOfAdministration />
      <Trusted />
      <OurImpact />
      <WhyInstitutionsPrefer />
      <KeyStatistics />
      <WhyChoose />
      <WhatWeOffer />
      <OnePlatform />
      <SchoolMateModules />
      <EveryUser />
      <SmartFeatures />
      <Testimonials />
      <StandOut />
      <AdvancedOperations />
      <FAQs />
    </>
  )
}

export default Home
