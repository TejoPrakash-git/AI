import { Link } from 'react-router-dom'
import './BusinessSolutions.css'

const BusinessSolutions = () => {
  const modules = [
    {
      icon: '📋',
      title: 'Operations & Workflows',
      desc: 'Streamlined systems that map to how your team actually works. No more digging through three tools to answer one question.',
      bullets: [
        'Standard operating procedure library',
        'Task orchestration & auto-assignment',
        'Approval chains and exception routing',
        'KPI dashboards with real-time status'
      ],
      color: 'navy'
    },
    {
      icon: '💬',
      title: 'Customer Communication',
      desc: 'Centralised inbox, templated responses, and automated follow-ups — so every customer feels like your only customer.',
      bullets: [
        'Unified SMS, email, chat, DM in one view',
        'Smart reply suggestions',
        'Automated sequences + reminders',
        'Response-time SLAs with alerts'
      ],
      color: 'violet'
    },
    {
      icon: '📊',
      title: 'Management & Reporting',
      desc: 'Dashboards leadership actually uses. Clear status, honest numbers, fast decisions.',
      bullets: [
        'Live overview dashboards',
        'Weekly digest emails',
        'Custom report builder',
        'Role-based access & permissions'
      ],
      color: 'coral'
    },
    {
      icon: '🔗',
      title: 'CRM & Integrations',
      desc: 'Plug into the tools you already pay for. AccurateInstant sits where your data lives — no rip-and-replace required.',
      bullets: [
        'Connects to HubSpot, Salesforce, Pipedrive',
        'Zapier + Make webhooks out of the box',
        'Custom API endpoints on any plan',
        'Two-way sync with your source of truth'
      ],
      color: 'blue'
    },
    {
      icon: '🍽️',
      title: 'Restaurant & Hospitality',
      desc: 'Reservation flows, staff handover, guest preferences, and shift reporting — designed for service-hour realities.',
      bullets: [
        'Guest preference memory',
        'Staff briefing & handover docs',
        'Shift summary + revenue snapshots',
        'Kitchen / front-of-house dashboards'
      ],
      color: 'cream'
    },
    {
      icon: '👥',
      title: 'Team & Internal Ops',
      desc: 'Onboarding, people ops, internal comms, and knowledge — so new hires are productive by week one.',
      bullets: [
        '90-day onboarding playbooks',
        'Company wiki with ownership',
        'Cross-team announcements',
        '1:1 templates + feedback loops'
      ],
      color: 'green'
    }
  ]

  const tiers = [
    {
      name: 'Starter',
      price: '$249',
      period: '/ month',
      desc: 'For small teams setting up clear systems for the first time.',
      features: [
        'Up to 10 users',
        'Core workflow builder',
        'Unified communication inbox',
        'Standard dashboards',
        'Email support, 24h response'
      ],
      cta: 'Start with Starter'
    },
    {
      name: 'Growth',
      price: '$649',
      period: '/ month',
      desc: 'For scaling teams that need integrations and stronger reporting.',
      featured: true,
      features: [
        'Up to 40 users',
        'Everything in Starter',
        'Full CRM integrations',
        'Custom report builder',
        'Role-based permissions',
        'Dedicated CSM',
        'Priority support, 4h response'
      ],
      cta: 'Start with Growth'
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored',
      desc: 'For established businesses that need custom build-out and SLA-backed support.',
      features: [
        'Unlimited users',
        'Everything in Growth',
        'Custom workflow engineering',
        'SSO + advanced security',
        '24/7 support hotline',
        'On-site kickoff + training',
        'Quarterly strategy reviews'
      ],
      cta: 'Talk to Sales'
    }
  ]

  return (
    <div className="business-page">
      <header className="page-header page-header-violet bs-header">
        <div className="bs-header-bg"></div>
        <div className="container">
          <div className="bs-header-layout">
            <div className="bs-header-info">
              <span className="badge badge-light mb-6">
                Business Solutions
              </span>
              <h1 className="hero-title">
                Clearer systems for <br />
                <span style={{ color: 'var(--coral-300)' }}>teams that want to keep moving.</span>
              </h1>
              <p className="subtitle subtitle-light mt-6">
                Organised operations, customer communication, management tools, and streamlined workflows — designed to give you visibility, clarity, and time back.
              </p>
              <div className="hero-ctas mt-10">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Request a Demo
                </Link>
                <Link to="/contact" className="btn btn-ghost btn-lg">
                  Talk to Solutions
                </Link>
              </div>

              <div className="bs-pill-row mt-12">
                <span className="bs-pill">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  2-week onboarding included
                </span>
                <span className="bs-pill">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  No long lock-in contracts
                </span>
                <span className="bs-pill">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  Integrates with 80+ tools
                </span>
              </div>
            </div>

            <div className="bs-header-visual">
              <div className="dashboard-ui">
                <div className="dash-ui-window">
                  <div className="dash-ui-titlebar">
                    <div className="dash-ui-dots">
                      <span style={{ background: '#ff5f57' }}></span>
                      <span style={{ background: '#febc2e' }}></span>
                      <span style={{ background: '#28c840' }}></span>
                    </div>
                    <div className="dash-ui-title">AccurateInstant · Operations</div>
                    <div className="dash-ui-spacer"></div>
                  </div>
                  <div className="dash-ui-body">
                    <div className="dash-ui-sidebar">
                      <div className="dash-ui-logo">AI</div>
                      <div className="dash-ui-nav">
                        <div className="dash-ui-nav-item active">Overview</div>
                        <div className="dash-ui-nav-item">Workflows</div>
                        <div className="dash-ui-nav-item">Inbox</div>
                        <div className="dash-ui-nav-item">Clients</div>
                        <div className="dash-ui-nav-item">Team</div>
                        <div className="dash-ui-nav-item">Reports</div>
                      </div>
                    </div>
                    <div className="dash-ui-main">
                      <div className="dash-ui-header-row">
                        <div>
                          <div className="dash-ui-hi">Good afternoon, Maya 👋</div>
                          <div className="dash-ui-sub">Here's what's happening across your business today.</div>
                        </div>
                        <div className="dash-ui-quick-btns">
                          <button className="dbtn light">Export</button>
                          <button className="dbtn primary">+ New Workflow</button>
                        </div>
                      </div>
                      <div className="dash-ui-metrics">
                        <div className="dui-card">
                          <span className="dui-label">New Inquiries</span>
                          <span className="dui-value up">128</span>
                          <span className="dui-delta green">+14.2%</span>
                        </div>
                        <div className="dui-card">
                          <span className="dui-label">Response Time</span>
                          <span className="dui-value">2.4m</span>
                          <span className="dui-delta green">-38s</span>
                        </div>
                        <div className="dui-card">
                          <span className="dui-label">Tasks Completed</span>
                          <span className="dui-value up">96%</span>
                          <span className="dui-delta green">+3.1%</span>
                        </div>
                        <div className="dui-card">
                          <span className="dui-label">CSAT</span>
                          <span className="dui-value up">4.8</span>
                          <span className="dui-delta green">+0.2</span>
                        </div>
                      </div>
                      <div className="dash-ui-bottom">
                        <div className="dui-chart-card">
                          <div className="dui-card-head">
                            <strong>Weekly Volume</strong>
                            <select><option>Last 7 days</option></select>
                          </div>
                          <div className="dui-chart-bars">
                            <div className="dui-bar"><div style={{ height: '38%' }}></div><span>Mon</span></div>
                            <div className="dui-bar"><div style={{ height: '62%' }}></div><span>Tue</span></div>
                            <div className="dui-bar"><div style={{ height: '55%' }}></div><span>Wed</span></div>
                            <div className="dui-bar"><div style={{ height: '84%' }}></div><span>Thu</span></div>
                            <div className="dui-bar"><div style={{ height: '72%' }}></div><span>Fri</span></div>
                            <div className="dui-bar"><div style={{ height: '40%' }}></div><span>Sat</span></div>
                            <div className="dui-bar"><div style={{ height: '22%' }}></div><span>Sun</span></div>
                          </div>
                        </div>
                        <div className="dui-activity-card">
                          <div className="dui-card-head"><strong>Live Activity</strong></div>
                          <div className="dui-feed">
                            <div className="dui-feed-item">
                              <span className="dot green"></span>
                              <span className="fi-title">Invoice #8842 paid</span>
                              <span className="fi-time">2m</span>
                            </div>
                            <div className="dui-feed-item">
                              <span className="dot blue"></span>
                              <span className="fi-title">New wedding lead — Oct 12</span>
                              <span className="fi-time">6m</span>
                            </div>
                            <div className="dui-feed-item">
                              <span className="dot violet"></span>
                              <span className="fi-title">Priya assigned to shoot</span>
                              <span className="fi-time">14m</span>
                            </div>
                            <div className="dui-feed-item">
                              <span className="dot coral"></span>
                              <span className="fi-title">Client message, awaiting reply</span>
                              <span className="fi-time">22m</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="dui-floating-card">
                  <div className="fc-icon">✉️</div>
                  <div>
                    <strong>Unified Inbox</strong>
                    <span>4 customer threads · SLA 2.1 min avg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section modules-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">Platform Modules</div>
            <h2 className="section-title">
              Everything you need, <br />
              <span style={{ color: 'var(--violet-700)' }}>nothing you don't.</span>
            </h2>
            <p className="subtitle mx-auto mt-6">
              Pick the modules that fit your business, or start with a full operating system. Everything connects — so your team has one source of truth.
            </p>
          </div>

          <div className="modules-grid">
            {modules.map((m, i) => (
              <div key={i} className={`module-card module-${m.color}`}>
                <div className="module-icon">{m.icon}</div>
                <h3>{m.title}</h3>
                <p className="module-desc">{m.desc}</p>
                <ul className="module-bullets">
                  {m.bullets.map((b, j) => (
                    <li key={j}>
                      <span className="bullet-check"></span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section integration-section">
        <div className="container">
          <div className="integration-layout">
            <div className="integration-visual">
              <div className="integration-core">
                <div className="core-ring"></div>
                <div className="core-center">
                  <div className="core-logo">AI</div>
                  <span>AccurateInstant</span>
                  <small>Core Platform</small>
                </div>

                <div className="satellite s-1">
                  <div className="sat-icon hubspot">HS</div>
                  <span>HubSpot</span>
                </div>
                <div className="satellite s-2">
                  <div className="sat-icon slack">S</div>
                  <span>Slack</span>
                </div>
                <div className="satellite s-3">
                  <div className="sat-icon gs">G</div>
                  <span>Google Suite</span>
                </div>
                <div className="satellite s-4">
                  <div className="sat-icon stripe">St</div>
                  <span>Stripe</span>
                </div>
                <div className="satellite s-5">
                  <div className="sat-icon qb">QB</div>
                  <span>QuickBooks</span>
                </div>
                <div className="satellite s-6">
                  <div className="sat-icon zap">Z</div>
                  <span>Zapier</span>
                </div>
                <div className="satellite s-7">
                  <div className="sat-icon sf">SF</div>
                  <span>Salesforce</span>
                </div>
                <div className="satellite s-8">
                  <div className="sat-icon zoom">Zm</div>
                  <span>Zoom</span>
                </div>
              </div>
            </div>
            <div className="integration-info">
              <div className="eyebrow">Integrations</div>
              <h2 className="section-title">
                Plugs into the tools <br /><span style={{ color: 'var(--coral-500)' }}>you already use.</span>
              </h2>
              <p className="subtitle mt-6">
                We don't force you to rebuild your stack. AccurateInstant sits in the middle of the tools you already pay for — syncing data, triggering actions, and making the whole system sing.
              </p>

              <div className="integration-points mt-10">
                {[
                  { label: 'CRM & Sales', value: 'HubSpot, Pipedrive, Salesforce + 12 more' },
                  { label: 'Finance & Billing', value: 'Stripe, QuickBooks, Xero, FreshBooks' },
                  { label: 'Comms & Team', value: 'Slack, Google Workspace, Office 365, Zoom' },
                  { label: 'Automation', value: 'Zapier, Make, custom REST + webhooks' }
                ].map((pt, i) => (
                  <div key={i} className="int-point">
                    <span className="int-label">{pt.label}</span>
                    <span className="int-value">{pt.value}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="btn btn-secondary mt-10">
                Request a Technical Walkthrough
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section outcomes-section">
        <div className="outcomes-bg"></div>
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow eyebrow-light">Real Outcomes</div>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>
              Businesses that switch <br />
              <span style={{ color: 'var(--coral-300)' }}>feel the difference in 30 days.</span>
            </h2>
          </div>

          <div className="outcomes-grid">
            {[
              { num: '62%', label: 'Reduction in manual follow-ups', icon: '⏱️' },
              { num: '3.2×', label: 'Faster response time to clients', icon: '💬' },
              { num: '8h+', label: 'Saved per manager per week', icon: '📈' },
              { num: '28%', label: 'Increase in qualified leads handled', icon: '🎯' }
            ].map((o, i) => (
              <div key={i} className="outcome-card">
                <div className="outcome-icon">{o.icon}</div>
                <div className="outcome-num">{o.num}</div>
                <div className="outcome-label">{o.label}</div>
              </div>
            ))}
          </div>

          <div className="testimonial-row mt-16">
            <div className="testimonial-wide">
              <div className="quote-mark" style={{ color: 'var(--coral-400)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z"></path>
                </svg>
              </div>
              <p className="t-wide-text">
                "Before AccurateInstant, we were running the business on spreadsheets, WhatsApp, and a prayer. Within a month the whole team had one dashboard, one inbox, and I stopped receiving panicked 10pm messages. Honestly, it has changed how we operate."
              </p>
              <div className="t-wide-author">
                <div className="t-avatar">RN</div>
                <div>
                  <strong>Riya N.</strong>
                  <span>Operations Director · 14-location restaurant group</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section pricing-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">Simple Pricing</div>
            <h2 className="section-title">
              Plans that scale with <span style={{ color: 'var(--violet-700)' }}>your ambition.</span>
            </h2>
            <p className="subtitle mx-auto mt-6">
              Every plan includes onboarding, initial workflow setup, and access to our implementation team.
            </p>
          </div>

          <div className="pricing-grid">
            {tiers.map((t, i) => (
              <div key={i} className={`pricing-card ${t.featured ? 'featured' : ''}`}>
                {t.featured && (
                  <div className="pricing-ribbon">Most Popular</div>
                )}
                <div className="pricing-head">
                  <h3>{t.name}</h3>
                  <p>{t.desc}</p>
                  <div className="pricing-price">
                    <span className="p-price">{t.price}</span>
                    <span className="p-period">{t.period}</span>
                  </div>
                </div>
                <ul className="pricing-features">
                  {t.features.map((f, j) => (
                    <li key={j}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`pricing-cta btn ${t.featured ? 'btn-primary' : 'btn-outline'} w-full`}>
                  {t.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section bs-cta">
        <div className="container">
          <div className="cta-inner card bs-cta-inner">
            <div className="cta-info">
              <h2>Ready to see it with your own data?</h2>
              <p>Book a 30-minute live demo. We'll walk through your workflows and show exactly how AccurateInstant fits.</p>
            </div>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Book a Live Demo
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                Download Brochure
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default BusinessSolutions
