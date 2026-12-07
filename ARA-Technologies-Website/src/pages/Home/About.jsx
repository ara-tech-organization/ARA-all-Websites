import './About.css'

function About() {
  return (
    <section className="about">
      <div className="about__inner">
        <div className="about__row">
          <div className="about__heading-col">
            <h2 className="about__heading">
              Thanjavur&apos;s Trusted Partner for Software, Apps &amp; AI Automation
            </h2>
          </div>

          <div className="about__content-col">
            <p className="about__text">
              ARA Discover Technologies is a next-generation IT company in Thanjavur built on one
              simple belief. Technology should make businesses faster, smarter, and more
              efficient, not more complicated. As a full-service digital agency in Thanjavur, we
              bring together engineers, designers, and problem-solvers who use AI internally at
              every stage of development, from planning to testing, so we deliver working
              products faster and at a lower cost than traditional development agencies. Over the
              past 5+ years, we&apos;ve delivered 150+ projects for 50+ clients across e-commerce,
              healthcare, education, real estate, and finance, maintaining a 99% client
              satisfaction rate along the way. We&apos;re proud to be based right here in
              Thanjavur, bringing enterprise-grade technology expertise to local businesses while
              also serving clients across Tamil Nadu and beyond.
            </p>

            <a className="about__cta" href={`${import.meta.env.BASE_URL}about`}>
              Learn more
              <svg className="about__cta-icon" role="presentation" aria-hidden="true">
                <use href={`${import.meta.env.BASE_URL}icons.svg#arrow-right-icon`}></use>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
