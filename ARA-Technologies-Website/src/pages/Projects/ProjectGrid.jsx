import { useMemo, useRef, useState } from 'react'
import imgGrohairThanjavur from '../../assets/projects/grohair-thanjavur.jpeg'
import imgGrohairKanchipuram from '../../assets/projects/grohair-kanchipuram.jpeg'
import imgGrohairKaraikudi from '../../assets/projects/grohair-karaikudi.jpeg'
import imgGrohairChidambaram from '../../assets/projects/grohair-chidambaram.jpeg'
import imgGrohairDindugal from '../../assets/projects/grohair-dindugal.jpeg'
import imgGrohairPotheri from '../../assets/projects/grohair-potheri.jpeg'
import imgGrohairDharmapuri from '../../assets/projects/grohair-dharmapuri.jpeg'
import imgGrohairKallakurichi from '../../assets/projects/grohair-kallakurichi.jpeg'
import imgGrohairCumbum from '../../assets/projects/grohair-cumbum.jpeg'
import imgGrohairVillupuram from '../../assets/projects/grohair-villupuram.jpeg'
import imgGrohairContonment from '../../assets/projects/grohair-contonment.jpeg'
import imgGloskinVillupuram from '../../assets/projects/gloskin-villupuram.jpeg'
import imgGrohairThrissur from '../../assets/projects/grohair-thrissur.jpeg'
import imgGrohairKottivakkam from '../../assets/projects/grohair-kottivakkam.jpeg'
import imgGrohairKovilambakkam from '../../assets/projects/grohair-kovilambakkam.jpeg'
import imgGrohairVellore from '../../assets/projects/grohair-vellore.jpeg'
import imgGrohairCuddalore from '../../assets/projects/grohair-cuddalore.jpeg'
import imgGrohairRksalai from '../../assets/projects/grohair-rksalai.jpeg'
import imgEdumedCoimbatore from '../../assets/projects/edumed-coimbatore.jpeg'
import imgEdumedChennai from '../../assets/projects/edumed-chennai.jpeg'
import imgNaturals from '../../assets/projects/naturals.jpeg'
import imgMsms from '../../assets/projects/msms.jpeg'
import imgJaswanthiniClinic from '../../assets/projects/jaswanthini-clinic.jpeg'
import imgAdhiMindWellness from '../../assets/projects/adhi-mind-wellness.jpeg'
import imgPortfolioGp10 from '../../assets/projects/portfolio-gp10.jpeg'
import imgEnvisol from '../../assets/projects/envisol.jpeg'
import imgIntelvidhyalaya from '../../assets/projects/intelvidhyalaya.jpeg'
import imgTimelineStudios from '../../assets/projects/timeline-studios.jpeg'
import imgLittleElla from '../../assets/projects/little-ella.jpeg'
import imgAraSchoolmate from '../../assets/projects/ara-schoolmate.jpeg'
import imgAraDiscoveries from '../../assets/projects/ara-discoveries.jpeg'
import imgAraDiscoverTechnologies from '../../assets/projects/ara-discover-technologies.jpeg'
import imgAraDiscoverMarketing from '../../assets/projects/ara-discover-marketing.jpeg'
import './ProjectGrid.css'

const CATEGORIES = [
  'All',
  'Software Development',
  'Mobile App Development',
  'Website Development',
  'AI & Automation',
  'UI/UX Design',
  'Product Development',
]

const PROJECTS = [
  { title: 'GroHair Thanjavur', url: 'https://adgrohairgloskinthanjavur.com/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairThanjavur },
  { title: 'Grohair Kanchipuram', url: 'https://adgrohairgloskinkanchipuram.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairKanchipuram },
  { title: 'Grohair Karaikudi', url: 'https://adgrohairkaraikudi.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairKaraikudi },
  { title: 'GroHair Chidambaram', url: 'https://adgrohairgloskinchidambaram.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairChidambaram },
  { title: 'GroHair Dindugal', url: 'https://adgrohairgloskindindigul.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairDindugal },
  { title: 'GroHair Potheri', url: 'https://adgrohairpotheri.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairPotheri },
  { title: 'GroHair Dharmapuri', url: 'https://adgrohairgloskindharmapuri.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairDharmapuri },
  { title: 'GroHair Kallakurichi', url: 'https://adgrohairgloskinkallakurichi.com/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairKallakurichi },
  { title: 'GroHair Cumbum', url: 'https://adgrohairgloskincumbum.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairCumbum },
  { title: 'GroHair Villupuram', url: 'https://adgrohairviluppuram.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairVillupuram },
  { title: 'GroHair Contonment', url: 'https://adgrohaircantonment.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairContonment },
  { title: 'GloSkin Villupuram', url: 'https://adgloskinviluppuram.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGloskinVillupuram },
  { title: 'Grohair Thrissur', url: 'https://adgrohairthrissur.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairThrissur },
  { title: 'Grohair Kottivakkam', url: 'https://adgrohairkottivakkam.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairKottivakkam },
  { title: 'Grohair Kovilambakkam', url: 'https://adgrohairkovilambakkam.com/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairKovilambakkam },
  { title: 'Grohair Vellore', url: 'https://adgrohairgloskinvellore.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairVellore },
  { title: 'Grohair Cuddalore', url: 'https://adgrocuddalore.com/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairCuddalore },
  { title: 'Grohair RKSalai', url: 'https://adgrohairrksalai.in/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgGrohairRksalai },
  { title: 'Edumed Coimbatore', url: 'https://dredumedcoimbatore.com/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgEdumedCoimbatore },
  { title: 'Edumed Anna Nagar-Chennai', url: 'https://dredumedchennai.com/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgEdumedChennai },
  { title: 'Naturals', url: 'http://naturalsthanjavur.com/', sector: 'Beauty & Salon', category: 'Website Development', image: imgNaturals },
  { title: 'MSMS', url: 'https://msmstj.in/', sector: 'Education', category: 'Website Development', image: imgMsms },
  { title: 'Dr.Jaswanthini Clinic', url: 'https://drjaswanthini.com/', sector: 'Aesthetic Clinic', category: 'Website Development', image: imgJaswanthiniClinic },
  { title: 'Adhi Mind Wellness Center', url: 'https://adhimindwellnesscentre.com/', sector: 'Wellness Center', category: 'Website Development', image: imgAdhiMindWellness },
  { title: 'Portfolio — GP10', url: 'https://gp10.co/', sector: 'Portfolio', category: 'Website Development', image: imgPortfolioGp10 },
  { title: 'Envisol', url: 'https://envisolbioplast.com/', sector: 'Eco-friendly', category: 'Website Development', image: imgEnvisol },
  { title: 'Intelvidhyalaya', url: 'https://intelvidyalaya.in/', sector: 'Education', category: 'Website Development', image: imgIntelvidhyalaya },
  { title: 'Timeline Studios', url: 'https://timelinestudios.in/', sector: 'Photography', category: 'Website Development', image: imgTimelineStudios },
  { title: 'Little Ella', url: 'https://littleella.school/', sector: 'Education', category: 'Website Development', image: imgLittleElla },
  { title: 'ARA SchoolMate', url: 'http://araschoolmate.com/', sector: 'Ara Software', category: 'Product Development', image: imgAraSchoolmate },
  { title: 'ARA Discoveries', url: 'http://aradiscoveries.com/', sector: 'Ara Discoveries', category: 'Website Development', image: imgAraDiscoveries },
  { title: 'ARA Discover Technologies', url: 'http://discovertechnologies.co/', sector: 'Ara Discover Technologies', category: 'Website Development', image: imgAraDiscoverTechnologies },
  { title: 'ARA Discover Marketing', url: 'http://discovermarketing.co/', sector: 'Ara Discover Marketing', category: 'Website Development', image: imgAraDiscoverMarketing },
]

function ProjectGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const sectionRef = useRef(null)

  const countsByCategory = useMemo(() => {
    const counts = { All: PROJECTS.length }
    for (const category of CATEGORIES) {
      if (category === 'All') continue
      counts[category] = PROJECTS.filter((project) => project.category === category).length
    }
    return counts
  }, [])

  // Only show tabs that actually have projects — an empty tab with a "0" badge
  // is dead weight in the filter bar.
  const visibleCategories = useMemo(
    () => CATEGORIES.filter((category) => category === 'All' || countsByCategory[category] > 0),
    [countsByCategory],
  )

  const filteredProjects = useMemo(
    () =>
      activeCategory === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === activeCategory),
    [activeCategory],
  )

  const handleSelectCategory = (category) => {
    setActiveCategory(category)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="project-grid-section reveal-exempt" ref={sectionRef}>
      <div className="project-grid-section__inner">
        <div className="project-filters" role="tablist" aria-label="Filter projects by category">
          {visibleCategories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`project-filter${activeCategory === category ? ' is-active' : ''}`}
              onClick={() => handleSelectCategory(category)}
            >
              {category}
              <span className="project-filter__count">{countsByCategory[category]}</span>
            </button>
          ))}
        </div>

        {filteredProjects.length > 0 ? (
          <ul className="project-grid" role="list">
            {filteredProjects.map((project) => (
              <li key={project.title}>
                <a
                  className="project-card"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="project-card__media">
                    <img src={project.image} alt="" loading="lazy" />
                  </div>
                  <div className="project-card__content">
                    <p className="project-card__title">{project.title}</p>
                    <p className="project-card__sector">{project.sector}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="project-grid__empty">No projects in this category yet.</p>
        )}
      </div>
    </section>
  )
}

export default ProjectGrid
