import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg-decoration"></div>
        <div className="hero-glow hero-glow-1"></div>
        <div className="hero-glow hero-glow-2"></div>
        <div className="container hero-container">
          <div className="hero-content">
            <span className="badge badge-coral">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
              </svg>
              Now booking for Q4 2026
            </span>
            <h1 className="hero-title">
              Your moment. <br />
              <span className="gradient-text">Delivered instantly.</span>
            </h1>
            <p className="hero-subtitle">
              Premium event content — reels, photography, videography — ready while your event is still happening. Plus organised business systems that keep your team moving. One trusted partner for memorable moments and everyday momentum.
            </p>
            <div className="hero-ctas">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Book a Creator
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
              <Link to="/business-solutions" className="btn btn-outline btn-lg">
                Explore Business Tools
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">5<span style={{ color: 'var(--coral-500)' }}>min</span></div>
                <div className="stat-label">Reel delivery</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-number">24<span style={{ color: 'var(--violet-500)' }}>h</span></div>
                <div className="stat-label">Full highlights</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-number">Live<span style={{ color: 'var(--blue-500)' }}></span></div>
                <div className="stat-label">Photo Gallery</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-main">
              <div className="event-preview-card">
                <div className="preview-header">
                  <div className="preview-event">
                    <span className="preview-dot"></span>
                    <span>Live — Sarah & James' Wedding</span>
                  </div>
                  <span className="preview-status live">● LIVE</span>
                </div>
                <div className="preview-image-wrap">
                  <img
                    src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=ultra-luxury%20wedding%20reception%2C%20couple%27s%20first%20dance%20under%20a%20canopy%20of%20twinkling%20fairy%20lights%20and%20crystal%20chandeliers%2C%20golden%20hour%20warmth%2C%20cinematic%20depth%20of%20field%2C%20high-fashion%20editorial%20photography&image_size=landscape_4_3"
                    alt="Live event preview"
                    className="preview-image"
                  />
                  <div className="preview-play-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </div>
                  <div className="preview-duration">0:47</div>
                </div>
                <div className="preview-footer">
                  <div className="preview-stats">
                    <span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      2.4k views
                    </span>
                    <span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                      318
                    </span>
                  </div>
                  <span className="preview-tag">WEDDING · CEREMONY</span>
                </div>
              </div>

              <div className="gallery-preview-card">
                <div className="gallery-header">
                  <span className="gallery-title">Live Photo Gallery</span>
                  <span className="gallery-count">47 / 128 uploaded</span>
                </div>
                <div className="gallery-grid">
                  <img src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=editorial%20bridal%20party%20portrait%2C%20bridesmaids%20laughing%20candidly%20in%20elegant%20champagne%20satin%20dresses%2C%20soft%20natural%20window%20light%2C%20luxurious%20modern%20estate%20setting&image_size=square" alt="Gallery 1" />
                  <img src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=macro%20photography%20of%20luxury%20diamond%20wedding%20bands%20resting%20on%20a%20delicate%20white%20peony%20and%20orchid%20bouquet%2C%20soft%20morning%20sunlight%2C%20exquisite%20details%2C%20high-end%20editorial&image_size=square" alt="Gallery 2" />
                  <img src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=candid%20black%20and%20white%20close-up%20of%20a%20groom%27s%20emotional%20expression%20during%20wedding%20vows%2C%20cinematic%20lighting%2C%20raw%20human%20emotion%2C%20shallow%20depth%20of%20field&image_size=square" alt="Gallery 3" />
                  <img src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=spectacular%20wedding%20couple%20exit%20with%20guests%20throwing%20biodegradable%20gold%20confetti%2C%20joyful%20expressions%2C%20outdoor%20historic%20villa%20backdrop%2C%20bright%20cinematic%20lighting%2C%20dynamic%20capture&image_size=square" alt="Gallery 4" />
                </div>
                <div className="gallery-progress">
                  <div className="gallery-progress-fill"></div>
                </div>
              </div>

              <div className="delivery-card">
                <div className="delivery-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <div>
                  <div className="delivery-title">Reel #3 delivered</div>
                  <div className="delivery-time">Just now · 2 min render</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">What We Offer</div>
            <h2 className="section-title">Two offerings.<br /><span style={{ color: 'var(--navy-700)' }}>One trusted partner.</span></h2>
            <p className="subtitle mx-auto mt-6">
              Whether you're capturing a once-in-a-lifetime moment or streamlining how your team works, AccurateInstant brings premium quality and urgent speed to everything we do.
            </p>
          </div>

          <div className="grid grid-2 gap-8 services-grid">
            <Link to="/creative-services" className="service-card creative-card">
              <div className="service-card-inner">
                <div className="service-card-bg"></div>
                <div className="service-card-content">
                  <span className="badge badge-light mb-6">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect>
                      <line x1="7" y1="2" x2="7" y2="22"></line>
                      <line x1="17" y1="2" x2="17" y2="22"></line>
                      <line x1="2" y1="12" x2="22" y2="12"></line>
                      <line x1="2" y1="7" x2="7" y2="7"></line>
                      <line x1="2" y1="17" x2="7" y2="17"></line>
                      <line x1="17" y1="17" x2="22" y2="17"></line>
                      <line x1="17" y1="7" x2="22" y2="7"></line>
                    </svg>
                    Creative Services
                  </span>
                  <h3 className="service-card-title">Instant event content, beautifully made.</h3>
                  <p className="service-card-text">
                    Photography, videography, social media reels and event highlights for weddings, birthdays, business events, launches, restaurants, creator shoots and personal occasions.
                  </p>
                  <div className="service-card-features">
                    <span>⚡ Reels in minutes</span>
                    <span>📸 Same-day gallery</span>
                    <span>🎬 Professional creators</span>
                  </div>
                  <div className="service-card-cta">
                    <span>Explore Creative Services</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </div>
                <div className="service-card-visual">
                  <img
                    src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=high-end%20celebration%20party%20group%20shot%2C%20guests%20cheering%20with%20sparkling%20champagne%2C%20warm%20ambient%20lighting%2C%20luxury%20modern%20event%20design%2C%20candid%20laughter%2C%20high-fashion%20editorial&image_size=portrait_4_3"
                    alt="Creative Services"
                    className="service-card-img"
                  />
                  <div className="service-card-badge-top">
                    <span className="pulse-dot"></span>
                    On-location available
                  </div>
                </div>
              </div>
            </Link>

            <Link to="/business-solutions" className="service-card business-card">
              <div className="service-card-inner">
                <div className="service-card-bg"></div>
                <div className="service-card-content">
                  <span className="badge badge-violet mb-6">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="3" y1="9" x2="21" y2="9"></line>
                      <line x1="9" y1="21" x2="9" y2="9"></line>
                    </svg>
                    Business Solutions
                  </span>
                  <h3 className="service-card-title">Clearer systems for teams that want to keep moving.</h3>
                  <p className="service-card-text">
                    Organised operations, customer communication, management tools, and streamlined workflows — designed to give you visibility, clarity, and time back.
                  </p>
                  <div className="service-card-features">
                    <span>📊 Live dashboards</span>
                    <span>💬 Smart comms</span>
                    <span>🔗 CRM-ready</span>
                  </div>
                  <div className="service-card-cta">
                    <span>Explore Business Tools</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </div>
                </div>
                <div className="service-card-visual">
                  <div className="dashboard-preview">
                    <div className="dash-tabs">
                      <span className="dash-tab active">Overview</span>
                      <span className="dash-tab">Tasks</span>
                      <span className="dash-tab">Team</span>
                    </div>
                    <div className="dash-metrics">
                      <div className="dash-metric">
                        <span className="dash-metric-label">Today</span>
                        <span className="dash-metric-value">142</span>
                      </div>
                      <div className="dash-metric">
                        <span className="dash-metric-label">Completed</span>
                        <span className="dash-metric-value" style={{ color: '#10b981' }}>96%</span>
                      </div>
                      <div className="dash-metric">
                        <span className="dash-metric-label">SLA</span>
                        <span className="dash-metric-value" style={{ color: '#8b5cf6' }}>2m</span>
                      </div>
                    </div>
                    <div className="dash-chart">
                      <div className="dash-bar" style={{ height: '40%' }}></div>
                      <div className="dash-bar" style={{ height: '65%' }}></div>
                      <div className="dash-bar" style={{ height: '55%' }}></div>
                      <div className="dash-bar" style={{ height: '85%' }}></div>
                      <div className="dash-bar" style={{ height: '72%' }}></div>
                      <div className="dash-bar" style={{ height: '92%' }}></div>
                      <div className="dash-bar" style={{ height: '78%' }}></div>
                    </div>
                    <div className="dash-list">
                      <div className="dash-list-item">
                        <span className="dash-list-dot green"></span>
                        <span>Invoice #8842 sent</span>
                        <span className="dash-list-time">2m</span>
                      </div>
                      <div className="dash-list-item">
                        <span className="dash-list-dot blue"></span>
                        <span>Client meeting confirmed</span>
                        <span className="dash-list-time">8m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section delivery-section">
        <div className="delivery-bg"></div>
        <div className="container">
          <div className="delivery-layout">
            <div className="delivery-left">
              <div className="eyebrow eyebrow-light">Speed You Can Feel</div>
              <h2 className="section-title" style={{ color: 'var(--white)' }}>
                Your reel is ready <br /><span style={{ color: 'var(--coral-300)' }}>while the event is still happening.</span>
              </h2>
              <p className="subtitle subtitle-light mt-6">
                Photography and video worth sharing before the day is over. We've engineered every part of our workflow so that speed doesn't come at the cost of craft.
              </p>

              <div className="timeline mt-12">
                <div className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-time">T + 5 min</div>
                    <h4>First Reel Delivered</h4>
                    <p>A share-ready 15–30s social cut hits your inbox moments after the key moment.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-time">T + 2 hours</div>
                    <h4>Live Gallery Access</h4>
                    <p>Curated photos drop into a password-protected gallery you can share with guests.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-time">T + Same Day</div>
                    <h4>Event Highlights Film</h4>
                    <p>A polished 2–3 min highlights edit, with licensed music and sound design.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-marker">
                    <div className="timeline-dot"></div>
                  </div>
                  <div className="timeline-content">
                    <div className="timeline-time">T + 48 hours</div>
                    <h4>Full Package Delivered</h4>
                    <p>All edited photos, full video coverage, reels, and raw backup files — organised.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="delivery-right">
              <div className="delivery-visual-stack">
                <div className="phone-preview">
                  <div className="phone-notch"></div>
                  <div className="phone-screen">
                    <div className="reel-preview">
                      <img
                        src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20wedding%20portrait%2C%20cinematic%20vertical%20shot%2C%20bride%20and%20groom%20embracing%20at%20sunset%2C%20dramatic%20backlighting%2C%20warm%20golden%20glow%2C%20premium%20editorial%20aesthetic&image_size=portrait_4_3"
                        alt="Reel preview"
                        className="reel-img"
                      />
                      <div className="reel-overlay">
                        <div className="reel-meta">
                          <span className="reel-user">@accurateinstant</span>
                          <span className="reel-location">Ravenswood Estate</span>
                        </div>
                        <div className="reel-actions">
                          <div className="reel-action">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                            <span>12.4k</span>
                          </div>
                          <div className="reel-action">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                            </svg>
                            <span>892</span>
                          </div>
                          <div className="reel-action">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                              <polyline points="16 6 12 2 8 6"></polyline>
                              <line x1="12" y1="2" x2="12" y2="15"></line>
                            </svg>
                            <span>Share</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="delivered-toast">
                  <div className="toast-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <div className="toast-title">Delivered · Sarah & James Wedding</div>
                    <div className="toast-sub">Reel_03_FirstDance.mp4 · 38MB</div>
                  </div>
                  <span className="toast-time">now</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section occasions-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">Every Occasion</div>
            <h2 className="section-title">Built for the moments<br /><span style={{ color: 'var(--violet-700)' }}>that matter most.</span></h2>
            <p className="subtitle mx-auto mt-6">
              From intimate celebrations to large-scale brand activations, our creators are trained, insured, and ready to capture the energy of your event.
            </p>
          </div>

          <div className="occasions-grid">
            {[
              {
                title: 'Weddings',
                desc: 'Ceremony to celebration, every emotional beat.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=outdoor%20wedding%20ceremony%20arch%20flowers%20sunset%20romantic%20elegant&image_size=square_hd',
                tag: 'Most Booked'
              },
              {
                title: 'Brand Launches',
                desc: 'Buzz-worthy content as the night unfolds.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=glamorous%20brand%20launch%20event%20neon%20lighting%20cocktails%20crowd%20professional&image_size=square_hd',
                tag: 'Commercial'
              },
              {
                title: 'Corporate Events',
                desc: 'Conferences, galas, and internal moments.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=corporate%20conference%20keynote%20speaker%20stage%20professional%20business%20event&image_size=square_hd',
                tag: 'B2B'
              },
              {
                title: 'Creator Shoots',
                desc: 'Content days for influencers & founders.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=content%20creator%20photoshoot%20studio%20aesthetic%20influencer%20lifestyle&image_size=square_hd',
                tag: 'Content'
              },
              {
                title: 'Restaurants',
                desc: 'Menu drops, ambiance reels, chef features.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=elegant%20restaurant%20interior%20candlelight%20dining%20chef%20plating%20fine%20dining&image_size=square_hd',
                tag: 'Hospitality'
              },
              {
                title: 'Personal Celebrations',
                desc: 'Birthdays, anniversaries, milestones.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=birthday%20celebration%20cake%20candles%20friends%20party%20warm%20joyful%20moment&image_size=square_hd',
                tag: 'Private'
              }
            ].map((item, i) => (
              <div key={i} className="occasion-card">
                <div className="occasion-img-wrap">
                  <img src={item.img} alt={item.title} className="occasion-img" />
                  <div className="occasion-img-overlay"></div>
                  <span className="occasion-tag">{item.tag}</span>
                </div>
                <div className="occasion-content">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <Link to="/creative-services" className="occasion-link">
                    Learn more
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <div className="why-layout">
            <div className="why-left">
              <div className="eyebrow">The AccurateInstant Difference</div>
              <h2 className="section-title">Fast, but never rushed.<br />Professional, but still human.</h2>
              <p className="subtitle mt-6">
                We built AccurateInstant because we kept seeing the same problem: incredible moments, lost in long turnaround times. We've combined technology, training, and taste — to deliver premium quality on a timeline that used to be impossible.
              </p>

              <div className="why-points mt-12">
                {[
                  {
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                    ),
                    title: 'Obsessive Timelines',
                    desc: 'Every minute is accounted for. We track, we alert, we deliver.'
                  },
                  {
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                      </svg>
                    ),
                    title: 'Vetted Creators Only',
                    desc: 'Less than 8% of applicants make it onto our roster.'
                  },
                  {
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      </svg>
                    ),
                    title: 'Fully Insured & Backup',
                    desc: 'Dual coverage on every shoot, redundant backups, insurance included.'
                  },
                  {
                    icon: (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                      </svg>
                    ),
                    title: 'A Real Team Behind You',
                    desc: 'Your event manager is one call or message away — always.'
                  }
                ].map((pt, i) => (
                  <div key={i} className="why-point">
                    <div className="why-point-icon">{pt.icon}</div>
                    <div>
                      <h4>{pt.title}</h4>
                      <p>{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="why-right">
              <div className="brand-principles-card">
                <div className="brand-principles-head">
                  <div className="eyebrow" style={{ color: 'var(--coral-400)' }}>Brand Principles</div>
                  <h3>How we show up.</h3>
                </div>
                <div className="principles-list">
                  <div className="principle-item">
                    <span className="principle-num">01</span>
                    <div>
                      <h5>Precise, useful, immediately responsive</h5>
                      <p>No fluff. No delays. Action every time.</p>
                    </div>
                  </div>
                  <div className="principle-item">
                    <span className="principle-num">02</span>
                    <div>
                      <h5>Premium, but approachable</h5>
                      <p>Luxury craft without the attitude.</p>
                    </div>
                  </div>
                  <div className="principle-item">
                    <span className="principle-num">03</span>
                    <div>
                      <h5>Creative, but reliable</h5>
                      <p>Inspired work, on-schedule and on-brief.</p>
                    </div>
                  </div>
                  <div className="principle-item">
                    <span className="principle-num">04</span>
                    <div>
                      <h5>Modern, but not cold</h5>
                      <p>Sophisticated systems with human warmth.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="quote-mark">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z"></path>
                  </svg>
                </div>
                <p className="testimonial-text">
                  "We had our first reel before the ceremony ended. Every guest was sharing it before dinner. Honestly, it felt like magic."
                </p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">SJ</div>
                  <div>
                    <strong>Sarah & James</strong>
                    <span>Married Sept 2026 · Ravenswood Estate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-final-section">
        <div className="cta-bg-shape cta-shape-1"></div>
        <div className="cta-bg-shape cta-shape-2"></div>
        <div className="container">
          <div className="cta-final-card">
            <div className="cta-final-left">
              <div className="eyebrow eyebrow-light">Ready When You Are</div>
              <h2>Your important moment or business need is handled — quickly, professionally, beautifully.</h2>
              <p>Book event content or request a business solutions demo today. A real team member responds within 2 hours.</p>
              <div className="cta-final-buttons">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Book Now
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
                <Link to="/contact" className="btn btn-ghost btn-lg">
                  Talk to an Expert
                </Link>
              </div>
            </div>
            <div className="cta-final-right">
              <div className="availability-card">
                <div className="availability-head">
                  <span className="availability-title">Next 14 days</span>
                  <span className="availability-badge">4 slots left</span>
                </div>
                <div className="availability-calendar">
                  <div className="cal-day available">
                    <span>Sun</span><strong>20</strong>
                  </div>
                  <div className="cal-day available">
                    <span>Mon</span><strong>21</strong>
                  </div>
                  <div className="cal-day booked">
                    <span>Tue</span><strong>22</strong>
                  </div>
                  <div className="cal-day limited">
                    <span>Wed</span><strong>23</strong>
                  </div>
                  <div className="cal-day available">
                    <span>Thu</span><strong>24</strong>
                  </div>
                  <div className="cal-day today">
                    <span>Fri</span><strong>25</strong>
                  </div>
                  <div className="cal-day booked">
                    <span>Sat</span><strong>26</strong>
                  </div>
                </div>
                <Link to="/contact" className="availability-check">
                  Check full availability
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
