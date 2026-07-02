import { useState } from 'react';
import './ContactPage.css';

/**
 * ContactPage — contact form with FAQ and contact info
 */
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contacts = [
    { icon: '📧', title: 'Email Us', value: 'support@shopverse.com', sub: 'We reply within 24 hours' },
    { icon: '📞', title: 'Call Us', value: '+1 (555) 123-4567', sub: 'Mon–Fri, 9am–6pm EST' },
    { icon: '📍', title: 'Visit Us', value: '123 Commerce St, SF, CA', sub: 'By appointment only' },
  ];

  const faqs = [
    { q: 'What is the return policy?', a: 'We offer 30-day hassle-free returns on all items.' },
    { q: 'How long does shipping take?', a: 'Standard shipping: 3–5 days. Express: 1–2 days.' },
    { q: 'Do you ship internationally?', a: 'Yes! We ship to 50+ countries worldwide.' },
    { q: 'Is my payment information secure?', a: 'Absolutely. We use industry-standard SSL encryption.' },
  ];

  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="contact-page page-enter">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero__glow" />
        <div className="container">
          <span className="section-badge">💬 Get In Touch</span>
          <h1 className="contact-hero__title">
            We'd love to <span className="gradient-text">hear from you</span>
          </h1>
          <p className="contact-hero__sub">
            Have a question, feedback, or just want to say hi? Fill out the form
            below and we'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="contact-info section">
        <div className="container">
          <div className="contact-cards stagger-children">
            {contacts.map((c) => (
              <div key={c.title} className="contact-card glass-card hover-lift animate-fadeInUp">
                <span className="contact-card__icon">{c.icon}</span>
                <h3 className="contact-card__title">{c.title}</h3>
                <p className="contact-card__value">{c.value}</p>
                <p className="contact-card__sub">{c.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + FAQ */}
      <section className="contact-main section">
        <div className="container contact-main__grid">
          {/* Form */}
          <div className="contact-form-wrap">
            <h2 className="contact-form-title">Send a Message</h2>

            {submitted ? (
              <div className="contact-success animate-bounceIn">
                <span className="contact-success__icon">✅</span>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button
                  className="btn btn--primary"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label htmlFor="name" className="contact-form__label">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="contact-form__input"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="contact-form__field">
                    <label htmlFor="email" className="contact-form__label">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="contact-form__input"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="contact-form__field">
                  <label htmlFor="subject" className="contact-form__label">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="contact-form__input"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={handleChange}
                  />
                </div>
                <div className="contact-form__field">
                  <label htmlFor="message" className="contact-form__label">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    className="contact-form__textarea"
                    placeholder="Tell us more..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn--primary btn--lg btn--full"
                  disabled={loading}
                >
                  {loading ? (
                    <><span className="btn__spinner" /> Sending...</>
                  ) : (
                    '📨 Send Message'
                  )}
                </button>
              </form>
            )}
          </div>

          {/* FAQ */}
          <div className="contact-faq">
            <h2 className="contact-faq__title">Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  className={`faq-item glass-card ${openFaq === i ? 'faq-item--open' : ''}`}
                >
                  <button
                    className="faq-item__question"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span>{faq.q}</span>
                    <span className="faq-item__arrow">{openFaq === i ? '▲' : '▼'}</span>
                  </button>
                  {openFaq === i && (
                    <div className="faq-item__answer animate-fadeInDown">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
