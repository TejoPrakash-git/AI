import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navigation.css'

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/creative-services', label: 'Creative Services' },
    { to: '/business-solutions', label: 'Business Solutions' },
    { to: '/about', label: 'About' },
  ]

  return (
    <header className={`nav-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo" onClick={() => setMobileMenuOpen(false)}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="url(#logo-grad)"/>
            <path d="M9 22V10h3.2c1.8 0 3 1.1 3 2.7 0 1-.4 1.8-1.2 2.2.9.3 1.4 1.1 1.4 2.3 0 1.8-1.2 2.8-3.1 2.8H9zm2.8-4.7h.4c.9 0 1.5-.3 1.5-1.1 0-.7-.6-1.1-1.5-1.1H11.8v2.2zm.1 4.8h.5c.9 0 1.7-.4 1.7-1.3 0-.8-.6-1.2-1.6-1.2h-.6v2.5zM19.8 19.5c0-1.8 1.2-2.8 3.1-2.8.8 0 1.5.2 2 .5V15c-.5-.3-1.4-.5-2.4-.5-2.5 0-4 1.3-4 3.3v4.7h2.5V22h1.6c.5 0 .8.2 1 .5l1.7 2h3l-2-3.1c1-.9 1.4-2 1.4-3.6 0-3-2-4.7-5-4.7-2.6 0-4.2 1.2-4.2 3.2v.1z" fill="white"/>
            <defs>
              <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#0f1f3a"/>
                <stop offset="1" stopColor="#7c3aed"/>
              </linearGradient>
            </defs>
          </svg>
          <span className="nav-logo-text">Accurate<span style={{ color: 'var(--coral-500)' }}>Instant</span></span>
        </Link>

        <nav className="nav-links">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta">
          <Link to="/contact" className="btn btn-primary nav-cta-btn">
            Book Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>

        <button
          className={`mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="container">
          <nav className="mobile-nav-links">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="mobile-cta">
            <Link to="/contact" className="btn btn-primary w-full">
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navigation
