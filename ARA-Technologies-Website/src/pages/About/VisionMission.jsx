import './VisionMission.css'

function VisionMission() {
  return (
    <section className="vision-mission">
      <div className="vision-mission__glow vision-mission__glow--left" aria-hidden="true" />
      <div className="vision-mission__glow vision-mission__glow--right" aria-hidden="true" />

      <div className="vision-mission__inner">
        <div className="vision-mission__split">
          <div className="vision-card">
            <div className="vision-card__rule" aria-hidden="true" />
            <h3 className="vision-card__title">Our Vision</h3>
            <p className="vision-card__body">
              To become a global leader in AI-driven digital transformation, starting right here
              in Thanjavur and expanding our impact across Tamil Nadu, India, and beyond.
            </p>
          </div>

          <div className="vision-card">
            <div className="vision-card__rule" aria-hidden="true" />
            <h3 className="vision-card__title">Our Mission</h3>
            <p className="vision-card__body">
              To empower businesses with intelligent software, automated systems, and scalable
              digital platforms that grow as ambitiously as they do.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VisionMission
