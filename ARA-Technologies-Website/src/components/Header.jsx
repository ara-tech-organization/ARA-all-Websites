import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/Logo.png'
import './Header.css'

const SERVICES_MENU = [
  {
    label: 'Software Development',
    category: 'Enterprise',
    icon: 'code-icon',
    to: '/services/software-development',
  },
  {
    label: 'Mobile App Development',
    category: 'iOS & Android',
    icon: 'mobile-icon',
    to: '/services/mobile-app-development',
  },
  {
    label: 'Website Development',
    category: 'Website',
    icon: 'globe-icon',
    to: '/services/website-development',
  },
  {
    label: 'AI & Automation',
    category: 'Core USP',
    icon: 'cpu-icon',
    to: '/services/ai-automation',
  },
  {
    label: 'UI/UX Design',
    category: 'Premium',
    icon: 'pen-icon',
    to: '/services/ui-ux-design',
  },
  {
    label: 'Product Development',
    category: 'Startup',
    icon: 'layers-icon',
    to: '/services/product-development',
  },
]

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', hasChevron: true, children: SERVICES_MENU },
  { label: 'Products', to: '/products' },
  { label: 'Projects', to: '/projects' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
]

function Header() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [drawerServicesOpen, setDrawerServicesOpen] = useState(false)
  const servicesTriggerRef = useRef(null)
  const servicesMenuRef = useRef(null)
  const servicesCloseTimeoutRef = useRef(null)

  const clearServicesCloseTimeout = () => {
    if (servicesCloseTimeoutRef.current) {
      clearTimeout(servicesCloseTimeoutRef.current)
      servicesCloseTimeoutRef.current = null
    }
  }

  const openServicesMenu = () => {
    clearServicesCloseTimeout()
    setServicesOpen(true)
  }

  const scheduleServicesMenuClose = () => {
    clearServicesCloseTimeout()
    servicesCloseTimeoutRef.current = setTimeout(() => setServicesOpen(false), 350)
  }

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
    setDrawerServicesOpen(false)
    clearServicesCloseTimeout()
  }, [pathname])

  useEffect(() => clearServicesCloseTimeout, [])

  useEffect(() => {
    if (!servicesOpen) return undefined

    function handleClickOutside(event) {
      const inTrigger = servicesTriggerRef.current?.contains(event.target)
      const inMenu = servicesMenuRef.current?.contains(event.target)
      if (!inTrigger && !inMenu) {
        setServicesOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') setServicesOpen(false)
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [servicesOpen])

  return (
    <header className="site-header">
      <Link className="site-header__logo" to="/">
        <img src={logo} width="118" height="68" alt="ARA Technologies" />
      </Link>

      <nav className="site-header__nav" aria-label="Primary">
        <ul>
          {NAV_ITEMS.map(({ label, to, href, hasChevron, children }) => {
            const active = to ? pathname === to : false

            if (children) {
              return (
                <li
                  key={label}
                  className={`site-header__nav-item${active ? ' is-active' : ''}`}
                  ref={servicesTriggerRef}
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleServicesMenuClose}
                >
                  <Link to={to} aria-current={active ? 'page' : undefined}>
                    {label}
                  </Link>
                  <button
                    type="button"
                    className="site-header__nav-toggle"
                    aria-label={`${servicesOpen ? 'Close' : 'Open'} ${label} menu`}
                    aria-expanded={servicesOpen}
                    onClick={() => {
                      clearServicesCloseTimeout()
                      setServicesOpen((open) => !open)
                    }}
                  >
                    <svg className="chevron" role="presentation" aria-hidden="true">
                      <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-down-icon`}></use>
                    </svg>
                  </button>

                  <div
                    className={`site-header__mega-menu${servicesOpen ? ' is-open' : ''}`}
                    ref={servicesMenuRef}
                    onMouseEnter={openServicesMenu}
                    onMouseLeave={scheduleServicesMenuClose}
                  >
                    <div className="site-header__mega-menu-grid">
                      {children.map(({ label: childLabel, category, icon, to: childTo, href: childHref }) => {
                        const inner = (
                          <>
                            <span className="mega-menu-item__icon">
                              <svg role="presentation" aria-hidden="true">
                                <use href={`${import.meta.env.BASE_URL}icons.svg#${icon}`}></use>
                              </svg>
                            </span>
                            <span className="mega-menu-item__text">
                              <span className="mega-menu-item__title">{childLabel}</span>
                              <span className="mega-menu-item__category">{category}</span>
                            </span>
                          </>
                        )
                        return childTo ? (
                          <Link className="mega-menu-item" to={childTo} key={childLabel}>
                            {inner}
                          </Link>
                        ) : (
                          <a className="mega-menu-item" href={childHref} key={childLabel}>
                            {inner}
                          </a>
                        )
                      })}
                    </div>
                  </div>
                </li>
              )
            }

            return (
              <li key={label} className={active ? 'is-active' : undefined}>
                {to ? (
                  <Link to={to} aria-current={active ? 'page' : undefined}>
                    {label}
                  </Link>
                ) : (
                  <a href={href}>
                    {label}
                    {hasChevron && (
                      <svg className="chevron" role="presentation" aria-hidden="true">
                        <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-down-icon`}></use>
                      </svg>
                    )}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </nav>

      <a className="site-header__cta" href={`${import.meta.env.BASE_URL}contact`}>
        Talk to Our Team
      </a>

      <button
        type="button"
        className="site-header__menu-btn"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <svg role="presentation" aria-hidden="true">
          <use href={`${import.meta.env.BASE_URL}icons.svg#${menuOpen ? 'close-icon' : 'menu-icon'}`}></use>
        </svg>
      </button>

      <div id="mobile-nav" className={`site-header__drawer${menuOpen ? ' is-open' : ''}`}>
        <ul>
          {NAV_ITEMS.map(({ label, to, href, children }) => {
            const active = to ? pathname === to : false

            if (children) {
              return (
                <li key={label} className={`site-header__drawer-item${active ? ' is-active' : ''}`}>
                  <div className="site-header__drawer-row">
                    <Link to={to} aria-current={active ? 'page' : undefined}>
                      {label}
                    </Link>
                    <button
                      type="button"
                      className="site-header__drawer-toggle"
                      aria-label={`${drawerServicesOpen ? 'Collapse' : 'Expand'} ${label} submenu`}
                      aria-expanded={drawerServicesOpen}
                      onClick={() => setDrawerServicesOpen((open) => !open)}
                    >
                      <svg
                        className={`chevron${drawerServicesOpen ? ' is-open' : ''}`}
                        role="presentation"
                        aria-hidden="true"
                      >
                        <use href={`${import.meta.env.BASE_URL}icons.svg#chevron-down-icon`}></use>
                      </svg>
                    </button>
                  </div>
                  {drawerServicesOpen && (
                    <ul className="site-header__drawer-sublist">
                      {children.map(({ label: childLabel, to: childTo, href: childHref }) =>
                        childTo ? (
                          <li key={childLabel}>
                            <Link to={childTo}>{childLabel}</Link>
                          </li>
                        ) : (
                          <li key={childLabel}>
                            <a href={childHref}>{childLabel}</a>
                          </li>
                        ),
                      )}
                    </ul>
                  )}
                </li>
              )
            }

            return (
              <li key={label} className={active ? 'is-active' : undefined}>
                {to ? (
                  <Link to={to} aria-current={active ? 'page' : undefined}>
                    {label}
                  </Link>
                ) : (
                  <a href={href}>{label}</a>
                )}
              </li>
            )
          })}
        </ul>
        <a className="site-header__drawer-cta" href={`${import.meta.env.BASE_URL}contact`}>
          Talk to Our Team
        </a>
      </div>
    </header>
  )
}

export default Header
