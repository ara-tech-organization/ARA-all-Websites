import Seo from '../../components/seo/Seo'
import AboutHero from './AboutHero'
import AboutIntro from './AboutIntro'
import WhatWeCombine from './WhatWeCombine'
import HelpsSchools from './HelpsSchools'
import OurMission from './OurMission'
import MissionPoints from './MissionPoints'
import OurVision from './OurVision'
import VisionPrinciples from './VisionPrinciples'
import ClosingStatement from './ClosingStatement'

function About() {
  return (
    <>
      <Seo
        title="About Us | ARA SchoolMate"
        description="ARA SchoolMate developed by Ara Discoveries is a smart schooling software and smartschool management system for modern school administration."
        keywords="schooling software, student management system software, school management system, smartschool management system, student attendance management system, education management system software, online attendance system for students & teachers, online student attendance management software system, best campus management software, eschool software, student online attendance management software system, student database management system software, student information management software, student monitoring software, education administration software, class attendance management system"
        path="/about"
      />
      <AboutHero />
      <AboutIntro />
      <WhatWeCombine />
      <HelpsSchools />
      <OurMission />
      <MissionPoints />
      <OurVision />
      <VisionPrinciples />
      <ClosingStatement />
    </>
  )
}

export default About
