import './AboutPage.css';

/**
 * AboutPage — company info, team, mission and stats
 */
const AboutPage = () => {
  const teamMembers = [
    { name: 'Alex Chen', role: 'CEO & Co-Founder', emoji: '👨‍💼', desc: 'Visionary leader with 10+ years in e-commerce.' },
    { name: 'Sarah Kim', role: 'CTO', emoji: '👩‍💻', desc: 'Full-stack engineer and architecture guru.' },
    { name: 'Marcus Lee', role: 'Head of Design', emoji: '🎨', desc: 'Award-winning designer who brings brands to life.' },
    { name: 'Priya Patel', role: 'Head of Operations', emoji: '⚙️', desc: 'Operations maestro ensuring seamless delivery.' },
  ];

  const stats = [
    { value: '10K+', label: 'Happy Customers' },
    { value: '500+', label: 'Products' },
    { value: '50+', label: 'Brands' },
    { value: '4.9★', label: 'Avg. Rating' },
  ];

  const values = [
    { icon: '🎯', title: 'Quality First', desc: 'Every product is curated for excellence and value.' },
    { icon: '🤝', title: 'Customer Trust', desc: 'We build long-term relationships, not just transactions.' },
    { icon: '🌍', title: 'Sustainability', desc: 'Committed to eco-friendly packaging and operations.' },
    { icon: '🚀', title: 'Innovation', desc: 'Always improving your shopping experience with technology.' },
  ];

  return (
    <div className="about-page page-enter">
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero__glow" />
        <div className="container about-hero__content">
          <span className="about-hero__badge">✨ Our Story</span>
          <h1 className="about-hero__title">
            We're on a mission to make <br />
            <span className="gradient-text">great shopping accessible</span>
          </h1>
          <p className="about-hero__sub">
            ShopVerse was founded in 2021 with a simple belief: everyone deserves
            access to quality products at fair prices, with a delightful shopping
            experience.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="about-stats section">
        <div className="container">
          <div className="about-stats__grid">
            {stats.map((stat) => (
              <div key={stat.label} className="about-stat glass-card animate-fadeInUp">
                <span className="about-stat__value gradient-text">{stat.value}</span>
                <span className="about-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="about-mission section">
        <div className="container about-mission__content">
          <div className="about-mission__text animate-fadeInUp">
            <span className="section-badge">🎯 Our Mission</span>
            <h2>Building the future of retail, one order at a time</h2>
            <p>
              At ShopVerse, we believe shopping should be a joy, not a chore. We've
              built a platform that combines cutting-edge technology with a
              human-centered approach to deliver the best possible shopping
              experience.
            </p>
            <p>
              From handpicked product collections to transparent pricing and
              seamless delivery — every detail is crafted with care. We partner with
              top brands and independent sellers to bring you a curated selection
              that you won't find anywhere else.
            </p>
          </div>
          <div className="about-mission__visual animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            <div className="about-mission__card glass-card">
              <div className="about-mission__emoji">🚀</div>
              <h3>Our Vision</h3>
              <p>To become the world's most customer-centric marketplace.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="about-values section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">💎 Our Values</span>
            <h2>What we stand for</h2>
          </div>
          <div className="about-values__grid stagger-children">
            {values.map((value) => (
              <div key={value.title} className="about-value glass-card hover-lift animate-fadeInUp">
                <span className="about-value__icon">{value.icon}</span>
                <h3 className="about-value__title">{value.title}</h3>
                <p className="about-value__desc">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="about-team section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">👥 The Team</span>
            <h2>Meet the people behind ShopVerse</h2>
          </div>
          <div className="about-team__grid stagger-children">
            {teamMembers.map((member) => (
              <div key={member.name} className="team-card glass-card hover-lift animate-fadeInUp">
                <div className="team-card__avatar">{member.emoji}</div>
                <h3 className="team-card__name">{member.name}</h3>
                <span className="team-card__role">{member.role}</span>
                <p className="team-card__desc">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
