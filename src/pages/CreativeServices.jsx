import { useState } from 'react'
import { Link } from 'react-router-dom'
import './CreativeServices.css'

const CreativeServices = () => {
  const [activeTab, setActiveTab] = useState(0)

  const serviceTabs = [
    { label: 'Instant Reels', icon: '⚡' },
    { label: 'Videography', icon: '🎬' },
    { label: 'Photography', icon: '📸' },
    { label: 'Full Coverage', icon: '✨' }
  ]

  const serviceTabContent = [
    {
      title: 'Instant Reels — Ready While Your Event Is Still Happening.',
      desc: 'Vertical social cuts engineered for engagement. We capture, edit, color-grade, and deliver share-ready reels in minutes — not days. Perfect for Instagram, TikTok, LinkedIn, and Stories.',
      features: [
        '3–10 reels per event, depending on package',
        'Delivered via in-app gallery and direct download',
        'Custom music licensing + trending audio matching',
        'Branded overlays, logo, and lower thirds on request',
        'Real-time approvals for content-sensitive events'
      ],
      img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vertical%20reel%20style%20shot%20couple%20kissing%20wedding%20reception%20celebration%20confetti%20vibrant&image_size=portrait_4_3'
    },
    {
      title: 'Event Videography — Cinematic Storytelling, Same-Day Highlights.',
      desc: 'Professional multi-camera coverage from pre-event prep through final goodbyes. We capture the emotion, the details, and the energy you actually want to remember.',
      features: [
        '2–4 camera operators for full coverage',
        'Cinematic B-roll, drone on request',
        'Same-day 2–3 min highlights film',
        'Full ceremony / speech edit delivered in 48h',
        '4K delivery + color-graded master files'
      ],
      img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=cinematic%20wedding%20ceremony%20wide%20shot%20church%20aisle%20natural%20window%20light%20emotional%20cinematography&image_size=landscape_4_3'
    },
    {
      title: 'Photography — Share-Worthy Images Before the Day Is Over.',
      desc: 'Documentary, portrait, and detail photography — edited in real time and dropped into a live gallery your guests can browse and download during the event.',
      features: [
        '2–6 photographers scaled to your event size',
        'Culling + basic edit performed on-site',
        'Live gallery access 2 hours after start',
        'Full curated gallery within 5 business days',
        'Personal usage license, print-ready files'
      ],
      img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=wedding%20portrait%20bride%20and%20groom%20dramatic%20sunset%20silhouette%20professional%20photography%20golden%20hour&image_size=landscape_4_3'
    },
    {
      title: 'Full Coverage — The AccurateInstant Complete Experience.',
      desc: 'Everything we offer, coordinated, planned, and delivered as one seamless package. A dedicated event manager ensures every piece lands exactly when it should.',
      features: [
        'Dedicated creative director + event manager',
        'All reels, photography, and videography tiers',
        'On-site editing station + live gallery',
        'Print station available on request',
        'Custom USB / presentation box for keepsakes'
      ],
      img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=grand%20wedding%20reception%20ballroom%20wide%20shot%20elegant%20decor%20chandeliers%20guests%20dancing%20celebratory&image_size=landscape_4_3'
    }
  ]

  const packages = [
    {
      name: 'Capture',
      price: '$1,800',
      period: 'per event',
      badge: 'Best for birthdays',
      desc: 'Essential coverage for intimate celebrations.',
      features: [
        '1 photographer (4 hours)',
        '3 instant reels',
        'Live gallery access',
        '100+ edited photos',
        'Same-day highlights reel'
      ],
      cta: 'Book Capture'
    },
    {
      name: 'Signature',
      price: '$4,200',
      period: 'per event',
      badge: 'Most Popular',
      desc: 'Our most requested full coverage.',
      featured: true,
      features: [
        '2 photographers + 1 videographer (8 hours)',
        '8 instant reels',
        'Same-day highlights film',
        '400+ edited photos',
        'Ceremony / speeches edit',
        'Personal event manager'
      ],
      cta: 'Book Signature'
    },
    {
      name: 'Prestige',
      price: '$8,800',
      period: 'per event',
      badge: 'For weddings & launches',
      desc: 'Full creative team with on-site studio.',
      features: [
        'Full creative team (10+ hours)',
        'Unlimited reels + stories cuts',
        'On-site editing station',
        '1,000+ curated photos',
        'Drone coverage included',
        'Creative director on-location'
      ],
      cta: 'Book Prestige'
    }
  ]

  return (
    <div className="creative-page">
      <header className="page-header page-header-navy">
        <div className="page-header-bg"></div>
        <div className="container">
          <div className="page-header-inner">
            <span className="badge badge-light mb-6">
              Creative Services
            </span>
            <h1 className="hero-title">
              Moments captured. <br />
              <span style={{ color: 'var(--coral-300)' }}>Memories delivered — fast.</span>
            </h1>
            <p className="subtitle subtitle-light mt-6 max-w-2xl">
              Reels delivered within minutes. Same-day event highlights. Live photo-gallery access. Professional creators available for on-location shoots — anywhere your moment takes us.
            </p>
            <div className="hero-ctas mt-10">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Request Availability
              </Link>
              <Link to="/contact" className="btn btn-ghost btn-lg">
                Talk to an Expert
              </Link>
            </div>

            <div className="cs-stats mt-16">
              <div className="cs-stat">
                <div className="cs-stat-icon">⚡</div>
                <h4>5 min</h4>
                <p>Reel delivery from capture</p>
              </div>
              <div className="cs-stat">
                <div className="cs-stat-icon">📸</div>
                <h4>2 hrs</h4>
                <p>Live gallery online</p>
              </div>
              <div className="cs-stat">
                <div className="cs-stat-icon">🎬</div>
                <h4>End of Day</h4>
                <p>Highlights film delivered</p>
              </div>
              <div className="cs-stat">
                <div className="cs-stat-icon">🎥</div>
                <h4>48 hrs</h4>
                <p>Full video edit package</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section services-tabs-section">
        <div className="container">
          <div className="tabs-nav">
            {serviceTabs.map((tab, i) => (
              <button
                key={i}
                className={`tab-btn ${activeTab === i ? 'active' : ''}`}
                onClick={() => setActiveTab(i)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="tab-content">
            <div className="tab-inner">
              <div className="tab-info">
                <h2 className="section-title">{serviceTabContent[activeTab].title}</h2>
                <p className="subtitle mt-6">{serviceTabContent[activeTab].desc}</p>
                <ul className="feature-list mt-8">
                  {serviceTabContent[activeTab].features.map((f, i) => (
                    <li key={i}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn btn-secondary mt-10">
                  Get a Custom Quote
                </Link>
              </div>
              <div className="tab-visual">
                <div className="tab-visual-frame">
                  <img src={serviceTabContent[activeTab].img} alt={serviceTabs[activeTab].label} />
                  <div className="tab-visual-frame-accent"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section occasion-types-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">Event Types</div>
            <h2 className="section-title">
              Built for every kind of <span style={{ color: 'var(--violet-700)' }}>gathering.</span>
            </h2>
            <p className="subtitle mx-auto mt-6">
              We adapt our coverage, team size, and delivery cadence to the rhythm of your day.
            </p>
          </div>

          <div className="occasion-types-grid">
            {[
              {
                title: 'Weddings & Engagements',
                desc: 'The complete experience — from ceremony to dance floor, delivered the same night.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=wedding%20ceremony%20outdoor%20arch%20roses%20sunset%20romantic%20elegant%20joyful&image_size=square_hd',
                tags: ['Full day available', 'Two shooters standard', 'Reels live']
              },
              {
                title: 'Brand Launches',
                desc: 'Press-ready images + shareable reels before the last guest leaves.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20brand%20launch%20event%20fashion%20runway%20crowd%20paparazzi%20flash%20glamorous&image_size=square_hd',
                tags: ['Commercial license', 'Press package', 'Reels in 10 min']
              },
              {
                title: 'Corporate Events & Galas',
                desc: 'Professional keynote, speaker, and networking coverage with B2B deliverables.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=corporate%20gala%20dinner%20awards%20ceremony%20stage%20elegant%20business%20attendees&image_size=square_hd',
                tags: ['LinkedIn-ready cuts', 'Speaker reels', 'Gallery next day']
              },
              {
                title: 'Creator & Founder Shoots',
                desc: 'Full or half-day content days engineered to produce months of social.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=content%20creator%20fashion%20photoshoot%20studio%20lighting%20aesthetic%20multiple%20outfits&image_size=square_hd',
                tags: ['4+ concepts', '100+ edited images', 'Reel pack']
              },
              {
                title: 'Restaurants & Hospitality',
                desc: 'Ambiance reels, menu drops, chef features — timed to service.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=restaurant%20chef%20plating%20fine%20dining%20kitchen%20warm%20lighting%20ambiance%20professional&image_size=square_hd',
                tags: ['Service-hour shooting', 'Reel x4 pack', 'Monthly retainers']
              },
              {
                title: 'Personal Celebrations',
                desc: 'Birthdays, anniversaries, graduations, and milestone moments.',
                img: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=30th%20birthday%20party%20friends%20celebrating%20cake%20champagne%20warm%20candid%20moment&image_size=square_hd',
                tags: ['Small-team friendly', 'Reels during event', '48h gallery']
              }
            ].map((o, i) => (
              <div key={i} className="occasion-type-card">
                <div className="occasion-type-img-wrap">
                  <img src={o.img} alt={o.title} className="occasion-type-img" />
                </div>
                <div className="occasion-type-content">
                  <h3>{o.title}</h3>
                  <p>{o.desc}</p>
                  <div className="occasion-type-tags">
                    {o.tags.map((t, j) => (
                      <span key={j} className="mini-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section packages-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">Simple Packages</div>
            <h2 className="section-title">
              Transparent pricing, <br />
              <span style={{ color: 'var(--coral-500)' }}>extraordinary delivery.</span>
            </h2>
            <p className="subtitle mx-auto mt-6">
              All packages include editing, delivery, and a personal point of contact. Custom tiers always available.
            </p>
          </div>

          <div className="packages-grid">
            {packages.map((pkg, i) => (
              <div key={i} className={`package-card ${pkg.featured ? 'featured' : ''}`}>
                {pkg.featured && (
                  <div className="package-ribbon">Most Popular</div>
                )}
                <div className="package-head">
                  <span className="badge badge-cream">{pkg.badge}</span>
                  <h3>{pkg.name}</h3>
                  <p className="package-desc">{pkg.desc}</p>
                  <div className="package-price">
                    <span className="price">{pkg.price}</span>
                    <span className="period">{pkg.period}</span>
                  </div>
                </div>
                <ul className="package-features">
                  {pkg.features.map((f, j) => (
                    <li key={j}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`package-cta btn ${pkg.featured ? 'btn-primary' : 'btn-outline'} w-full`}>
                  {pkg.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="package-note text-center mt-10">
            <p>Packages shown are typical starting rates. Exact pricing is tailored to date, duration, team size, and location. <Link to="/contact" style={{ color: 'var(--coral-500)', fontWeight: 600 }}>Get a precise quote →</Link></p>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="process-bg"></div>
        <div className="container">
          <div className="process-layout">
            <div className="process-left">
              <div className="eyebrow eyebrow-light">The Process</div>
              <h2 className="section-title" style={{ color: 'var(--white)' }}>
                From booking to delivery in <span style={{ color: 'var(--coral-300)' }}>four smooth moves.</span>
              </h2>
              <p className="subtitle subtitle-light mt-6">
                Everything organised, everything tracked, nothing left to chance. You get visibility and control at every step.
              </p>

              <div className="process-steps mt-12">
                {[
                  { n: '01', title: 'Enquire & Match', desc: 'Tell us about your event. Within 2 hours, we confirm availability and pair you with the right creative team.' },
                  { n: '02', title: 'Plan & Align', desc: 'We lock in your shot list, vibe references, key moments, and delivery timeline. No guesswork.' },
                  { n: '03', title: 'Shoot & Stream', desc: 'Our team captures on-location. Reels and gallery photos start flowing during the event.' },
                  { n: '04', title: 'Deliver & Support', desc: 'Your package lands on schedule, with a real human available if you need tweaks or extras.' }
                ].map((s, i) => (
                  <div key={i} className="process-step">
                    <span className="process-num">{s.n}</span>
                    <div>
                      <h4>{s.title}</h4>
                      <p>{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="process-right">
              <div className="booking-ui-card">
                <div className="booking-ui-head">
                  <span>Event Manager</span>
                  <span className="online-dot"></span>
                  <span className="online-text">Online now</span>
                </div>
                <div className="booking-ui-timeline">
                  <div className="bui-step done">
                    <div className="bui-dot">✓</div>
                    <div>
                      <strong>Booking confirmed</strong>
                      <span>Sept 20 · 3:42pm</span>
                    </div>
                  </div>
                  <div className="bui-step done">
                    <div className="bui-dot">✓</div>
                    <div>
                      <strong>Team assigned — Priya & Marcus</strong>
                      <span>Sept 21 · 9:10am</span>
                    </div>
                  </div>
                  <div className="bui-step active">
                    <div className="bui-dot">●</div>
                    <div>
                      <strong>Creative brief in progress</strong>
                      <span>Due today</span>
                    </div>
                  </div>
                  <div className="bui-step">
                    <div className="bui-dot"></div>
                    <div>
                      <strong>Event day — Oct 12</strong>
                      <span>10:00 – 22:00</span>
                    </div>
                  </div>
                </div>
                <div className="booking-ui-actions">
                  <button className="bui-btn primary">Message Team</button>
                  <button className="bui-btn">Brief Preview</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section cs-cta">
        <div className="container">
          <div className="cta-inner card">
            <div className="cta-info">
              <h2>Have a date in mind?</h2>
              <p>Check availability and get a precise quote — a real human responds within 2 hours on business days.</p>
            </div>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Check Availability
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                Custom Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CreativeServices
