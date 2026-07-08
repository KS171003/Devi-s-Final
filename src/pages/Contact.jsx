import { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const WHATSAPP_NUMBER = '916280844153';

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      // Build WhatsApp message
      let msg = `📩 *Contact Form — Devi's Chikankari*\n\n`;
      msg += `*Name:* ${formData.name}\n`;
      msg += `*Email:* ${formData.email}\n`;
      if (formData.subject) msg += `*Subject:* ${formData.subject}\n`;
      msg += `\n*Message:*\n${formData.message}`;
      
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
      window.open(whatsappUrl, '_blank');
      
      setFormSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <ScrollReveal>
            <h1 className="contact-hero-title">Contact Us</h1>
            <p className="contact-hero-subtitle">
              Have queries about sizing, custom embroidery, or bulk orders? We'd love to help!
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="section">
        <div className="container contact-grid">
          {/* Info Column */}
          <ScrollReveal className="contact-info-col">
            <h2>Get In Touch</h2>
            <p className="contact-intro-text">
              Reach out to us directly or fill in the form and our support team will get back to you within 24 hours.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="contact-icon-wrap">
                  <Mail size={20} />
                </div>
                <div>
                  <h3>Email</h3>
                  <a href="mailto:priyakapoor3274@gmail.com">priyakapoor3274@gmail.com</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrap">
                  <Phone size={20} />
                </div>
                <div>
                  <h3>Phone / WhatsApp</h3>
                  <a href="tel:+916280844153">+91 6280844153</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-wrap">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3>Location</h3>
                  <p>Punjab, India</p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Form Column */}
          <ScrollReveal className="contact-form-col" delay={200}>
            {formSubmitted ? (
              <div className="form-success-state">
                <div className="success-icon-wrap">✓</div>
                <h2>Message Sent!</h2>
                <p>Thank you for contacting us. We will get back to you shortly.</p>
                <button className="btn btn-primary" onClick={() => setFormSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form-card">
                <div className="form-group">
                  <label className="form-label" htmlFor="contact-name">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-email">Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-subject">Subject</label>
                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="How can we help?"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-input form-textarea"
                    placeholder="Write your message here..."
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-full contact-submit-btn">
                  Send Message <Send size={16} />
                </button>
              </form>
            )}
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
