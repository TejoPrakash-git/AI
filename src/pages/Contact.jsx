import { useState } from 'react'
import './Contact.css'

const Contact = () => {
  const [activeForm, setActiveForm] = useState('event')

  const handleSubmit = (e, type) => {
    e.preventDefault()
    alert(`Thanks! We've received your ${type === 'event' ? 'event booking enquiry' : 'business demo request'}. Our team will respond within 2 hours on business days.`)
  }

  return (
    <div className="contact-page">
      <header className="page-header page-header-navy contact-header">
        <div className="contact-header-bg"></div>
        <div className="container">
          <div className="contact-header-inner">
            <span className="badge badge-light mb-6">Contact & Booking</span>
            <h1 className="hero-title">
              Tell us what you need.<br />
              <span style={{ color: 'var(--coral-300)' }}>We respond in 2 hours.</span>
            </h1>
            <p className="subtitle subtitle-light mt-6 max-w-2xl">
              Book a creator, request availability, or book a business solutions demo. A real AccurateInstant team member reads and replies to every message.
            </p>
          </div>
        </div>
      </header>

      <section className="section contact-main-section">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-form-col">
              <div className="form-switcher">
                <button
                  className={`switch-btn ${activeForm === 'event' ? 'active' : ''}`}
                  onClick={() => setActiveForm('event')}
                >
                  <span className="switch-icon">📸</span>
                  <span>Book Event Services</span>
                </button>
                <button
                  className={`switch-btn ${activeForm === 'business' ? 'active' : ''}`}
                  onClick={() => setActiveForm('business')}
                >
                  <span className="switch-icon">💼</span>
                  <span>Business Demo / Enquiry</span>
                </button>
              </div>

              {activeForm === 'event' ? (
                <div className="form-card">
                  <div className="form-card-head">
                    <h2>Request availability & a quote</h2>
                    <p>Tell us about your event. We'll confirm availability and send a precise quote within 2 business hours.</p>
                  </div>
                  <form onSubmit={(e) => handleSubmit(e, 'event')} className="contact-form">
                    <div className="form-row grid-2">
                      <div className="form-group">
                        <label>First name *</label>
                        <input type="text" required placeholder="Your first name" />
                      </div>
                      <div className="form-group">
                        <label>Last name *</label>
                        <input type="text" required placeholder="Your last name" />
                      </div>
                    </div>
                    <div className="form-row grid-2">
                      <div className="form-group">
                        <label>Email *</label>
                        <input type="email" required placeholder="you@email.com" />
                      </div>
                      <div className="form-group">
                        <label>Phone *</label>
                        <input type="tel" required placeholder="+1 (555) 000-0000" />
                      </div>
                    </div>
                    <div className="form-row grid-2">
                      <div className="form-group">
                        <label>Event type *</label>
                        <select required>
                          <option value="">Select an option</option>
                          <option>Wedding / Engagement</option>
                          <option>Brand Launch</option>
                          <option>Corporate Event / Gala</option>
                          <option>Creator / Founder Shoot</option>
                          <option>Restaurant / Hospitality</option>
                          <option>Personal Celebration</option>
                          <option>Not sure — talk to me</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Event date *</label>
                        <input type="date" required />
                      </div>
                    </div>
                    <div className="form-row grid-2">
                      <div className="form-group">
                        <label>Location (City / Venue) *</label>
                        <input type="text" required placeholder="New York, NY or Venue Name" />
                      </div>
                      <div className="form-group">
                        <label>Guest count approx.</label>
                        <input type="text" placeholder="e.g. 150 guests" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Services you're interested in *</label>
                      <div className="checkbox-group">
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Instant Reels</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Videography</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Photography</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Full Coverage Package</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Not sure — help me choose</span>
                        </label>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Tell us about your event</label>
                      <textarea
                        rows="4"
                        placeholder="A little about the vibe, must-have moments, concerns, or references you love — anything that helps us plan."
                      ></textarea>
                    </div>
                    <div className="form-group checkbox-consent">
                      <label className="checkbox-item">
                        <input type="checkbox" required />
                        <span>I understand that AccurateInstant will reply via email and/or phone. *</span>
                      </label>
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg w-full">
                      Request Availability & Quote
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                    <p className="form-footer-note">
                      💬 Prefer a quick chat? <a href="tel:+1234567890">Call +1 (234) 567-890</a> — same 2-hour response window on business days.
                    </p>
                  </form>
                </div>
              ) : (
                <div className="form-card">
                  <div className="form-card-head">
                    <h2>Request a live demo or consultation</h2>
                    <p>Tell us about your team and your pain points. We'll tailor a 30-minute demo to your workflows.</p>
                  </div>
                  <form onSubmit={(e) => handleSubmit(e, 'business')} className="contact-form">
                    <div className="form-row grid-2">
                      <div className="form-group">
                        <label>Full name *</label>
                        <input type="text" required placeholder="Your name" />
                      </div>
                      <div className="form-group">
                        <label>Work email *</label>
                        <input type="email" required placeholder="you@company.com" />
                      </div>
                    </div>
                    <div className="form-row grid-2">
                      <div className="form-group">
                        <label>Company *</label>
                        <input type="text" required placeholder="Your company name" />
                      </div>
                      <div className="form-group">
                        <label>Role *</label>
                        <input type="text" required placeholder="e.g. Operations Director" />
                      </div>
                    </div>
                    <div className="form-row grid-2">
                      <div className="form-group">
                        <label>Team size *</label>
                        <select required>
                          <option value="">Select</option>
                          <option>1–10</option>
                          <option>11–40</option>
                          <option>41–100</option>
                          <option>101–500</option>
                          <option>500+</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Industry</label>
                        <select>
                          <option>Select (optional)</option>
                          <option>Hospitality / Restaurants</option>
                          <option>Events / Experiential</option>
                          <option>Agency / Creative Studio</option>
                          <option>Retail / E-commerce</option>
                          <option>Professional Services</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>What are you most interested in? *</label>
                      <div className="checkbox-group">
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Operations & Workflows</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Customer Communication</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Management & Reporting</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>CRM & Integrations</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Full operating system</span>
                        </label>
                        <label className="checkbox-item">
                          <input type="checkbox" /> <span>Not sure yet</span>
                        </label>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>What's the biggest operational pain point right now?</label>
                      <textarea
                        rows="4"
                        placeholder="e.g. 'We have client messages in 4 different places and things fall through the cracks.'"
                      ></textarea>
                    </div>
                    <div className="form-group">
                      <label>Best time for a demo?</label>
                      <div className="radio-group">
                        <label className="radio-item">
                          <input type="radio" name="time" /> <span>Morning (9am – 12pm ET)</span>
                        </label>
                        <label className="radio-item">
                          <input type="radio" name="time" /> <span>Afternoon (12pm – 5pm ET)</span>
                        </label>
                        <label className="radio-item">
                          <input type="radio" name="time" /> <span>Flexible — any time works</span>
                        </label>
                      </div>
                    </div>
                    <div className="form-group checkbox-consent">
                      <label className="checkbox-item">
                        <input type="checkbox" required />
                        <span>I agree to be contacted by the AccurateInstant solutions team. *</span>
                      </label>
                    </div>
                    <button type="submit" className="btn btn-secondary btn-lg w-full">
                      Request Demo / Consultation
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                    <p className="form-footer-note">
                      ⚡ Short on time? Reply "Brochure" in email to <a href="mailto:solutions@accurateinstant.com">solutions@accurateinstant.com</a> and we'll send our one-pager immediately.
                    </p>
                  </form>
                </div>
              )}
            </div>

            <div className="contact-info-col">
              <div className="info-card">
                <div className="info-head">
                  <span className="badge badge-coral mb-4">Direct Channels</span>
                  <h3>Ways to reach us</h3>
                  <p>We keep channels small — and staffed by humans. No phone trees, no generic replies.</p>
                </div>

                <div className="info-items">
                  <a href="mailto:hello@accurateinstant.com" className="info-item">
                    <div className="info-icon" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.12))', color: 'var(--blue-600)' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                    </div>
                    <div>
                      <strong>Email</strong>
                      <span>hello@accurateinstant.com</span>
                      <small>Replies within 2 business hours</small>
                    </div>
                  </a>

                  <a href="tel:+1234567890" className="info-item">
                    <div className="info-icon" style={{ background: 'linear-gradient(135deg, rgba(16,185,129,0.15), rgba(59,130,246,0.1))', color: '#059669' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                      </svg>
                    </div>
                    <div>
                      <strong>Phone</strong>
                      <span>+1 (234) 567-890</span>
                      <small>Mon–Fri · 9am–7pm ET</small>
                    </div>
                  </a>

                  <div className="info-item">
                    <div className="info-icon" style={{ background: 'linear-gradient(135deg, rgba(255,114,94,0.15), rgba(139,92,246,0.1))', color: 'var(--coral-500)' }}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                    </div>
                    <div>
                      <strong>Studio & HQ</strong>
                      <span>184 Wythe Ave, Brooklyn NY 11249</span>
                      <small>By appointment only</small>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hours-card">
                <div className="hours-head">
                  <span className="hours-dot"></span>
                  <strong>Response times</strong>
                </div>
                <ul className="hours-list">
                  <li>
                    <span>Monday – Friday</span>
                    <strong>Within 2 hours · 9am–7pm ET</strong>
                  </li>
                  <li>
                    <span>Saturday</span>
                    <strong>Within 4 hours · 10am–4pm ET</strong>
                  </li>
                  <li>
                    <span>Sunday</span>
                    <strong>Next business day</strong>
                  </li>
                  <li className="hours-urgent">
                    <span>Urgent / Active event</span>
                    <strong>24/7 hotline access for booked clients</strong>
                  </li>
                </ul>
              </div>

              <div className="trust-card">
                <div className="trust-row">
                  <div className="trust-item">
                    <strong>$2M</strong>
                    <span>Liability insured</span>
                  </div>
                  <div className="trust-divider"></div>
                  <div className="trust-item">
                    <strong>SOC2</strong>
                    <span>Type II in progress</span>
                  </div>
                  <div className="trust-divider"></div>
                  <div className="trust-item">
                    <strong>4.9/5</strong>
                    <span>Client rating (340+ reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">Frequently Asked</div>
            <h2 className="section-title">
              Quick answers before <br />
              <span style={{ color: 'var(--violet-700)' }}>you reach out.</span>
            </h2>
          </div>

          <div className="faq-grid">
            {[
              {
                q: 'How far in advance should I book event services?',
                a: 'For weddings and holiday weekends, we recommend 3–9 months out. For smaller celebrations and corporate events, 4–8 weeks is usually enough. Last-minute bookings (under 14 days) are often possible — just ask; we keep a small "rapid-response" roster.'
              },
              {
                q: 'Do you travel for events?',
                a: 'Yes. Our core teams are based in NYC, LA, Chicago, and London, and we travel globally. Travel and accommodation costs are included transparently in your quote — no surprise fees.'
              },
              {
                q: 'Can you work with our existing CRM or PMS?',
                a: 'Almost certainly. AccurateInstant integrates natively with HubSpot, Salesforce, Pipedrive, QuickBooks, Stripe, Slack, Google Workspace, and 60+ more via Zapier/Make. Custom API work is available on Growth and Enterprise tiers.'
              },
              {
                q: 'How does pricing work for business solutions?',
                a: 'Simple monthly subscriptions based on module set and user count, with a one-time 2-week onboarding and implementation fee. No long-term lock-in on Starter and Growth plans. Enterprise is custom with 12-month terms available.'
              },
              {
                q: 'Who owns the content / data?',
                a: 'You do, 100%. All event photos, videos, and reels — you receive a full commercial/personal usage license. All business data stays yours; we never sell or train on customer data. Export tools are included on every plan.'
              },
              {
                q: 'Do you offer refunds if an event is postponed?',
                a: "We have a flexible reschedule-first policy: deposits are fully transferable to a new date within 18 months. Full refund terms are written into every contract - ask us to send the standard terms and you'll see them upfront."
              }
            ].map((f, i) => (
              <details key={i} className="faq-item">
                <summary>
                  <span className="faq-q">{f.q}</span>
                  <span className="faq-toggle">+</span>
                </summary>
                <div className="faq-a">
                  <p>{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
