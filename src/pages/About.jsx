import { Link } from 'react-router-dom'
import './About.css'

const About = () => {
  const values = [
    {
      icon: '⚡',
      title: 'Speed with craft',
      desc: 'Fast, but never rushed. Every deliverable — whether it lands in 5 minutes or 5 days — meets the same high bar.'
    },
    {
      icon: '🤝',
      title: 'Professional, but human',
      desc: 'Processes without the paperwork. People who pick up the phone. Calm under pressure, warm with clients.'
    },
    {
      icon: '🎯',
      title: 'Precision, always',
      desc: 'The right shot at the right moment. The right answer to the right customer. Precise, useful, immediately responsive.'
    },
    {
      icon: '🛡️',
      title: 'Reliability you can bet on',
      desc: 'Creative, but reliable. We show up when we say we will, with backups for our backups. Your trust is the product.'
    },
    {
      icon: '✨',
      title: 'Premium, but approachable',
      desc: 'Luxury craft without the attitude. Clear pricing, honest communication, a team you actually enjoy working with.'
    },
    {
      icon: '🧭',
      title: 'Modern, but not cold',
      desc: 'Sophisticated systems and tasteful design — with warmth, good taste, and a real human on the other side.'
    }
  ]

  const team = [
    {
      name: 'Ava Chen',
      role: 'Founder & Creative Director',
      bio: 'Extensive track record leading creative teams at agencies and in-house studios. Believes the best work is fast AND beautiful.',
      avatar: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20corporate%20portrait%20asian%20woman%20creative%20director%2C%20confident%20elegant%20smile%2C%20editorial%20studio%20lighting%2C%20high-end%20fashion%20headshot&image_size=square'
    },
    {
      name: 'Marcus Bennett',
      role: 'Head of Production',
      bio: 'Former wedding photographer turned ops obsessive. Builds our delivery pipelines so nothing ever slips.',
      avatar: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20business%20portrait%20black%20man%20head%20of%20production%2C%20warm%20professional%20smile%2C%20editorial%20studio%20lighting%2C%20crisp%20details&image_size=square'
    },
    {
      name: 'Priya Raman',
      role: 'Lead Solutions Architect',
      bio: 'Engineer-turned-consultant who has rebuilt ops stacks for 40+ teams. Hates unnecessary meetings.',
      avatar: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20business%20portrait%20south%20asian%20woman%20solutions%20architect%2C%20intelligent%20composed%2C%20editorial%20studio%20lighting&image_size=square'
    },
    {
      name: 'Jordan Silva',
      role: 'Client Experience Lead',
      bio: 'Your first point of contact and the person who makes sure every question gets answered within 2 hours.',
      avatar: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20business%20portrait%20latino%20nonbinary%20client%20experience%20lead%2C%20warm%20welcoming%20smile%2C%20editorial%20studio%20lighting&image_size=square'
    }
  ]

  return (
    <div className="about-page">
      <header className="page-header page-header-cream about-header">
        <div className="about-header-bg"></div>
        <div className="container">
          <div className="about-header-layout">
            <div className="about-header-info">
              <span className="badge badge-violet mb-6">About AccurateInstant</span>
              <h1 className="hero-title" style={{ color: 'var(--navy-900)' }}>
                One trusted partner for <br />
                <span className="gradient-text">memorable moments and everyday momentum.</span>
              </h1>
              <p className="subtitle mt-6">
                We started AccurateInstant because we kept seeing the same problem repeated across the events and businesses we worked with: incredible work, let down by slow delivery and messy systems. We built the company we wished existed — one that treats urgency and craft as equals.
              </p>

              <div className="about-meta mt-10">
                <div className="about-meta-item">
                  <strong>Global</strong>
                  <span>Service Coverage</span>
                </div>
                <div className="about-meta-divider"></div>
                <div className="about-meta-item">
                  <strong>24/7</strong>
                  <span>Operations Support</span>
                </div>
                <div className="about-meta-divider"></div>
                <div className="about-meta-item">
                  <strong>99.9%</strong>
                  <span>SLA & Delivery Success</span>
                </div>
              </div>
            </div>

            <div className="about-header-visual">
              <div className="about-visual-stack">
                <img
                  src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=premium%20creative%20agency%20collaborating%20in%20a%20sunlit%20modern%20loft%20office%2C%20sophisticated%20architectural%20details%2C%20candid%20professional%20teamwork%2C%20cinematic%20composition&image_size=landscape_4_3"
                  alt="Team collaboration"
                  className="about-main-img"
                />
                <div className="about-team-small">
                  <img
                    src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=professional%20female%20photographer%20camera%20onsite%20event%20concentrated%20candid&image_size=square"
                    alt="Photographer working"
                  />
                  <img
                    src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=two%20business%20colleagues%20discussing%20dashboard%20laptop%20smiling%20office&image_size=square"
                    alt="Team discussion"
                  />
                  <img
                    src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=videographer%20filming%20wedding%20ceremony%20professional%20onsite&image_size=square"
                    alt="Videographer working"
                  />
                  <img
                    src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=creative%20team%20reviewing%20footage%20monitor%20studio%20laughing&image_size=square"
                    alt="Reviewing content"
                  />
                </div>
                <div className="about-stamp">
                  <div className="stamp-inner">
                    <span>ALWAYS</span>
                    <strong>ON</strong>
                    <span>SYSTEMS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section story-section">
        <div className="container">
          <div className="story-layout">
            <div className="story-quote-col">
              <div className="big-quote">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9.983 3v7.391c0 5.704-3.731 9.57-8.983 10.609l-.995-2.151c2.432-.917 3.995-3.638 3.995-5.849h-4v-10h9.983zm14.017 0v7.391c0 5.704-3.748 9.571-9 10.609l-.996-2.151c2.433-.917 3.996-3.638 3.996-5.849h-3.983v-10h9.983z"></path>
                </svg>
              </div>
              <blockquote className="story-quote">
                "We built AccurateInstant for the couple who wants to share their first kiss before the cake is cut — and the restaurant group that needs to know every guest is greeted by name."
              </blockquote>
              <div className="story-quote-author">
                <div className="quote-avatar">AC</div>
                <div>
                  <strong>Ava Chen</strong>
                  <span>Founder, AccurateInstant</span>
                </div>
              </div>
            </div>

            <div className="story-content">
              <div className="eyebrow">Our Story</div>
              <h2 className="section-title">From a frustration to a movement.</h2>
              <div className="story-body">
                <p>
                  Our founder Ava was running a creative studio, shooting weddings and brand work. Clients loved the imagery — but hated waiting weeks to see it. "Why can't I have the good stuff tonight?" they'd ask.
                </p>
                <p>
                  Around the same time, Marcus — now our Head of Production — was watching a close friend's restaurant struggle with three different booking systems, a shared Gmail inbox, and zero way to know who was supposed to do what on a Friday night service.
                </p>
                <p>
                  They started asking a simple question: <strong>what if one team could handle both the "once-in-a-lifetime" moments and the "every-single-day" operations with the same level of speed, taste, and reliability?</strong>
                </p>
                <p>
                  AccurateInstant was the answer. We've grown into a dedicated team covering creative services and business operations across the US and EU — but the founding promise is exactly the same: <em>your important moment or business need, handled quickly, professionally, beautifully.</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="values-bg"></div>
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow eyebrow-light">Our Values</div>
            <h2 className="section-title" style={{ color: 'var(--white)' }}>
              The six principles that guide <br />
              <span style={{ color: 'var(--coral-300)' }}>every decision we make.</span>
            </h2>
            <p className="subtitle subtitle-light mx-auto mt-6">
              Every hire, every feature, every package — we run it through these six.
            </p>
          </div>

          <div className="values-grid">
            {values.map((v, i) => (
              <div key={i} className="value-card">
                <div className="value-icon">{v.icon}</div>
                <div className="value-num">0{i + 1}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section approach-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">How We Work</div>
            <h2 className="section-title">
              A real process. <span style={{ color: 'var(--violet-700)' }}>A real team.</span>
            </h2>
          </div>

          <div className="approach-layout">
            <div className="approach-col approach-left">
              <div className="approach-card">
                <div className="approach-num">01</div>
                <div className="approach-icon">🎧</div>
                <h3>We listen first.</h3>
                <p>Every engagement starts with a real conversation. Not a sales pitch. We want to understand what you actually need, what's been frustrating, and what good would look like.</p>
              </div>
              <div className="approach-card">
                <div className="approach-num">03</div>
                <div className="approach-icon">📡</div>
                <h3>You stay in the loop.</h3>
                <p>No black boxes. You get a dedicated point of contact, clear timelines, and updates when things change — not just when things go wrong.</p>
              </div>
            </div>
            <div className="approach-col approach-center">
              <img
                src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=creative%20team%20huddle%20onsite%20event%20looking%20at%20camera%20review%20professional%20collaborative%20warm%20lighting&image_size=portrait_4_3"
                alt="Our process"
                className="approach-image"
              />
            </div>
            <div className="approach-col approach-right">
              <div className="approach-card">
                <div className="approach-num">02</div>
                <div className="approach-icon">🧭</div>
                <h3>We plan, openly.</h3>
                <p>You receive a clear plan, shot list or workflow map, with roles, timelines, and deliverables all written out. Nothing vague. Nothing hidden.</p>
              </div>
              <div className="approach-card">
                <div className="approach-num">04</div>
                <div className="approach-icon">📦</div>
                <h3>We deliver, then follow up.</h3>
                <p>Work lands on schedule, organised exactly the way we said. Then we check in a week later — to make sure what we built is actually working for you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section team-section">
        <div className="container">
          <div className="section-head text-center mb-16">
            <div className="eyebrow">The Team</div>
            <h2 className="section-title">
              Meet the humans behind <br />
              <span style={{ color: 'var(--coral-500)' }}>AccurateInstant.</span>
            </h2>
            <p className="subtitle mx-auto mt-6">
              A small, senior team of creators, operators, and consultants. The person you talk to in sales is the person who knows your project.
            </p>
          </div>

          <div className="team-grid">
            {team.map((m, i) => (
              <div key={i} className="team-card">
                <div className="team-img-wrap">
                  <img src={m.avatar} alt={m.name} className="team-img" />
                  <div className="team-img-overlay"></div>
                </div>
                <div className="team-info">
                  <h3>{m.name}</h3>
                  <span className="team-role">{m.role}</span>
                  <p>{m.bio}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="team-note text-center mt-12">
            <p>
              Plus a global network of creators, editors, workflow consultants, and implementation specialists — every one of them vetted, trained, and insured.
            </p>
          </div>
        </div>
      </section>

      <section className="section cta-section about-cta">
        <div className="container">
          <div className="cta-inner card about-cta-inner">
            <div className="cta-info">
              <h2>Want to work with us — or come work for us?</h2>
              <p>Whether you've got an event to book, a team to streamline, or you're a creator who loves speed and craft — we'd love to talk.</p>
            </div>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Book or Enquire
              </Link>
              <a href="mailto:careers@accurateinstant.com" className="btn btn-outline btn-lg">
                Careers →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
