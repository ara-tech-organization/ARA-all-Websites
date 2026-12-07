import Seo from '../../components/seo/Seo'
import Hero from './Hero'
import WhyChoose from './WhyChoose'
import SmartFeatures from './SmartFeatures'
import AppForEveryUser from './AppForEveryUser'
import OneApp from './OneApp'
import WhySchoolsPrefer from './WhySchoolsPrefer'
import Faq from './Faq'
import TransformCta from './TransformCta'

function MobileApp() {
  return (
    <>
      <Seo
        title="Best Smart School Management App | ARA SchoolMate"
        description="ARA SchoolMate is the best smart school management app and schooling app for attendance, communication, homework, fees, and school operations."
        keywords="schooling app, student management system app, schoolmanagement app, smartschool management app, student attendance management app, education management app, online attendance system for students & teachers, online student attendance management app, best campus management app, eschool app, student online attendance management app, student database management app, student information management app, student monitoring app, education administration app, class attendance management app"
        path="/mobile-app"
      />
      <Hero />
      <WhyChoose />
      <SmartFeatures />
      <AppForEveryUser />
      <OneApp />
      <WhySchoolsPrefer />
      <Faq />
      <TransformCta />
    </>
  )
}

export default MobileApp
