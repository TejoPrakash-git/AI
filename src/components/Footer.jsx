import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="container footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <svg width="36" height="36" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="url(#f-logo-grad)"/>
                <path d="M9 22V10h3.2c1.8 0 3 1.1 3 2.7 0 1-.4 1.8-1.2 2.2.9.3 1.4 1.1 1.4 2.3 0 1.8-1.2 2.8-3.1 2.8H9zm2.8-4.7h.4c.9 0 1.5-.3 1.5-1.1 0-.7-.6-1.1-1.5-1.1H11.8v2.2zm.1 4.8h.5c.9 0 1.7-.4 1.7-1.3 0-.8-.6-1.2-1.6-1.2h-.6v2.5zM19.8 19.5c0-1.8 1.2-2.8 3.1-2.8.8 0 1.5.2 2 .5V15c-.5-.3-1.4-.5-2.4-.5-2.5 0-4 1.3-4 3.3v4.7h2.5V22h1.6c.5 0 .8.2 1 .5l1.7 2h3l-2-3.1c1-.9 1.4-2 1.4-3.6 0-3-2-4.7-5-4.7-2.6 0-4.2 1.2-4.2 3.2v.1z" fill="white"/>
                <defs>
                  <linearGradient id="f-logo-grad" x1="0" y1="0" x2="32" y2="32">
                    <stop stopColor="#0f1f3a"/>
                    <stop offset="1" stopColor="#7c3aed"/>
                  </linearGradient>
                </defs>
              </svg>
              <span>Accurate<span style={{ color: 'var(--coral-400)' }}>Instant</span></span>
            </Link>
            <p className="footer-tagline">
              Your important moment or business need — handled quickly, professionally, and beautifully.
            </p>
            <div className="footer-contact-chips">
              <a href="mailto:hello@accurateinstant.com" className="contact-chip">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
                hello@accurateinstant.com
              </a>
              <a href="tel:+1234567890" className="contact-chip">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                +1 (234) 567-890
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Creative Services</h4>
            <ul>
              <li><Link to="/creative-services">Instant Reels</Link></li>
              <li><Link to="/creative-services">Event Videography</Link></li>
              <li><Link to="/creative-services">Photography</Link></li>
              <li><Link to="/creative-services">Weddings</Link></li>
              <li><Link to="/creative-services">Brand Launches</Link></li>
              <li><Link to="/creative-services">Creator Shoots</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Business Solutions</h4>
            <ul>
              <li><Link to="/business-solutions">Ops & Workflows</Link></li>
              <li><Link to="/business-solutions">Customer Communication</Link></li>
              <li><Link to="/business-solutions">Management Tools</Link></li>
              <li><Link to="/business-solutions">Team Dashboards</Link></li>
              <li><Link to="/business-solutions">CRM Integrations</Link></li>
              <li><Link to="/business-solutions">Restaurant Systems</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/about">Our Approach</Link></li>
              <li><Link to="/contact">Book / Enquire</Link></li>
              <li><Link to="/contact">Request a Demo</Link></li>
              <li><Link to="/contact">Talk to an Expert</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {currentYear} AccurateInstant. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
