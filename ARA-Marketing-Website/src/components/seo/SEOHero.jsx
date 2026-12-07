import { useRef } from 'react'
import { Search, TrendingUp, BarChart2, ChevronRight, ArrowRight, ArrowUpRight, ArrowUp, Star, Shield, Zap } from 'lucide-react'
import seoHeroImg from '../../assets/SEO/Seo.webp'
import CursorSpotlight from '../common/CursorSpotlight'

const stats = [
  { num: '120+', label: 'Projects Done',   color: '#60a5fa' },
  { num: '95%',  label: 'Client Retention', color: '#60a5fa' },
  { num: '200%', label: 'Avg Traffic Growth', color: '#60a5fa' },
  { num: '#1',   label: 'Google Rankings', color: '#60a5fa' },
]

const badges = [
  { icon: Shield,    text: 'White-Hat SEO' },
  { icon: Zap,       text: 'AI-Powered'    },
  { icon: TrendingUp, text: 'Result-Driven' },
]

const keywords = [
  { kw: 'best seo companies in thanjavur', pos: 1, prev: 4, color: '#60a5fa' },
  { kw: 'top seo agencies in thanjavur',   pos: 2, prev: 7, color: '#60a5fa' },
  { kw: 'digital marketing seo services',  pos: 3, prev: 9, color: '#60a5fa' },
  { kw: 'local seo marketing services',    pos: 1, prev: 5, color: '#60a5fa' },
]

export default function SEOHero() {
  const heroRef = useRef(null)

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden pt-[80px]"
      style={{ background: 'linear-gradient(135deg,#0d2244 0%,#0a1a34 40%,#0d2244 100%)', minHeight: '100vh' }}
    >
      {/* Cursor-follow spotlight */}
      <CursorSpotlight
        targetRef={heroRef}
        size={560}
        blur={90}
        blendMode="multiply"
        opacity={0.2}
        background="conic-gradient(from 0deg at 50% 50%, #1e3a8a 0%, #2563eb 25%, #60a5fa 50%, #2563eb 75%, #1e3a8a 100%)"
      />

      {/* Background glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'var(--brand-gradient-glow-dark)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'var(--brand-gradient-glow-dark)' }} />

      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: 'var(--brand-gradient-dots)', backgroundSize: '32px 32px' }} />

      {/* Vertical accent lines */}
      <div className="absolute top-0 left-1/3 w-px h-full opacity-[0.06] pointer-events-none"
        style={{ background: 'var(--brand-gradient-line-vertical)' }} />
      <div className="absolute top-0 right-1/3 w-px h-full opacity-[0.06] pointer-events-none"
        style={{ background: 'var(--brand-gradient-line-vertical)' }} />

      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 py-6 lg:py-8">

        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[12px] text-white/40 mb-5">
          <a href="/" className="whitespace-nowrap hover:text-blue-400 transition-colors">Home</a>
          <ChevronRight size={12} className="text-white/20 flex-shrink-0" />
          <span className="whitespace-nowrap text-white/50">Digital Marketing</span>
          <ChevronRight size={12} className="text-white/20 flex-shrink-0" />
          <span className="whitespace-nowrap text-blue-400 font-medium">SEO Services</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-12 items-center">

          {/* â”€â”€ LEFT: Content â”€â”€ */}
          <div className="flex-1 min-w-0 text-center lg:text-left">

            {/* Label */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6
              border border-white/10 bg-white/5"
              style={{ backdropFilter: 'blur(8px)' }}>
              <Search size={11} className="text-blue-400" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-blue-400">
                Search Engine Optimization
              </span>
            </div>

            {/* Heading */}
            {/* Sized down from the old 56px cap: this headline is ~35% longer, and at
                the previous scale it ran to four lines on a laptop. */}
            <h1 className="text-[clamp(26px,3.4vw,46px)] font-black leading-[1.12] tracking-tight mb-6 text-white">
              Best Search Engine Optimization (SEO){' '}
              <span className="text-gradient-blue">
                Company in Thanjavur
              </span>
            </h1>

            <p className="text-[15px] text-white/70 leading-[1.85] mb-4 max-w-xl">
              ARA Discover Marketing is Thanjavur's leading SEO agency, delivering AI-driven strategies that push your business to the top of Google â€” and keep it there.
            </p>
            <p className="text-[14px] text-white/50 leading-[1.8] mb-8 max-w-xl">
              From technical SEO and high-quality backlinks to local search domination and content marketing â€” we build rankings that convert to revenue.
            </p>

            {/* Badge pills */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-8">
              {badges.map(({ icon: Icon, text }) => (
                <span key={text}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-semibold text-white/70"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <Icon size={12} className="text-blue-400" /> {text}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10">
              <a href="tel:+918110025254"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[14px] font-bold text-white
                  transition-all duration-300 hover:scale-[1.03] shadow-lg"
                style={{ background: 'var(--brand-gradient)', boxShadow: '0 8px 32px rgba(37,99,235,0.35)' }}>
                Get Free SEO Audit <ArrowRight size={15} />
              </a>
              <a href="/contact-us"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-[14px] font-semibold text-blue-400
                  transition-all duration-300 hover:text-white hover:bg-blue-600"
                style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                Explore Services <ArrowUpRight size={15} />
              </a>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map(({ num, label, color }) => (
                <div key={label}
                  className="rounded-2xl px-4 py-3 bg-white/5"
                  style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                  <p className="text-[22px] font-black leading-tight" style={{ color: '#60a5fa' }}>{num}</p>
                  <p className="text-[10px] text-white/50 font-medium mt-0.5 leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* â”€â”€ RIGHT: Image + Keyword card â”€â”€ */}
          <div className="lg:w-[420px] flex-shrink-0 flex flex-col gap-4">

            {/* Image */}
            <div className="relative rounded-3xl overflow-hidden"
              style={{ boxShadow: '0 32px 80px rgba(37,99,235,0.18)', border: '1px solid rgba(37,99,235,0.15)' }}>
              <img
                src={seoHeroImg}
                alt="SEO Services Thanjavur"
                className="w-full h-[280px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(160deg, rgba(37,99,235,0.35) 0%, rgba(10,26,52,0.55) 100%)' }} />

              {/* Live badge */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5
                bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-bold text-white">Live Rankings</span>
              </div>

              {/* Star rating */}
              <div className="absolute top-4 right-4 flex items-center gap-1 px-2.5 py-1.5
                bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <Star size={10} className="text-blue-400 fill-blue-400" />
                <span className="text-[11px] font-bold text-white">5.0 Rated</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-white text-[14px] font-bold leading-snug drop-shadow-lg">
                  Dominate Google Search in Thanjavur
                </p>
                <p className="text-blue-200 text-[12px] mt-1">AI-Powered SEO Strategies</p>
              </div>
            </div>

            {/* Keyword Rankings Card */}
            <div className="rounded-2xl p-4"
              style={{ background: '#0d2244', border: '1px solid rgba(96,165,250,0.2)' }}>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center bg-blue-600">
                    <BarChart2 size={13} className="text-white" />
                  </div>
                  <span className="text-[12px] font-bold text-white">Keyword Rankings</span>
                </div>
                <span className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 text-emerald-400
                  text-[9px] font-bold rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                {keywords.map(({ kw, pos, prev, color }) => (
                  <div key={kw}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl"
                    style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                    <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0
                      text-white text-[9px] font-black"
                      style={{ background: color }}>
                      #{pos}
                    </div>
                    <span className="flex-1 text-[10px] font-medium text-white/60 leading-snug line-clamp-1">{kw}</span>
                    <div className="flex items-center gap-0.5 text-emerald-400 text-[9px] font-bold flex-shrink-0">
                      <ArrowUp size={8} />+{prev - pos}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-white/40 font-semibold uppercase tracking-wider">Organic Traffic</p>
                  <p className="text-[20px] font-black text-blue-400 leading-tight">+200%</p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl"
                  style={{ background: 'rgba(37,99,235,0.15)', border: '1px solid rgba(37,99,235,0.25)' }}>
                  <TrendingUp size={11} className="text-blue-400" />
                  <span className="text-[10px] font-bold text-blue-400">Growing Fast</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
