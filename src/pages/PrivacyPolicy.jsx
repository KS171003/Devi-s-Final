import ScrollReveal from '../components/ScrollReveal';
import './PrivacyPolicy.css';

export default function PrivacyPolicy() {
  return (
    <main className="policy-page">
      <div className="container">
        <ScrollReveal>
          <header className="policy-header">
            <h1 className="policy-title">Privacy Policy</h1>
            <p className="policy-subtitle">Last updated: July 2026</p>
          </header>
        </ScrollReveal>

        <div className="policy-content">
          <ScrollReveal>
            <section className="policy-section">
              <h2>Information We Collect</h2>
              <p>
                At Devi's Chikankari, we collect information that you provide directly to us when you create an account, place an order, subscribe to our newsletter, or contact us for support. This includes your name, email address, phone number, shipping address, billing address, and payment information.
              </p>
              <p>
                We also automatically collect certain information when you visit our website, including your IP address, browser type, operating system, referring URLs, and information about how you interact with our website.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>How We Use Your Information</h2>
              <p>
                Devi's Chikankari uses the information we collect to process and fulfill your orders, communicate with you about your purchases, send you promotional materials and updates (with your consent), improve our website and services, and comply with legal obligations.
              </p>
              <p>
                We may also use your information to personalize your shopping experience, recommend products based on your browsing and purchase history, and analyze trends to improve our offerings of authentic Lucknowi Chikankari products.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Information Sharing</h2>
              <p>
                Devi's Chikankari does not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website, processing payments, and delivering orders. These providers are contractually obligated to keep your information confidential.
              </p>
              <p>
                We may also disclose your information if required by law, in response to legal process, or to protect the rights, property, or safety of Devi's Chikankari, our customers, or others.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Data Security</h2>
              <p>
                We implement industry-standard security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. All payment transactions are processed through secure, encrypted channels. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Cookies</h2>
              <p>
                Devi's Chikankari uses cookies and similar tracking technologies to enhance your browsing experience, analyze website traffic, and personalize content. You can control cookie preferences through your browser settings. Disabling cookies may affect certain features of our website.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Your Rights</h2>
              <p>
                In compliance with the Information Technology Act, 2000 and the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, you have the right to access, correct, and delete your personal data held by Devi's Chikankari. You may also withdraw your consent for data processing at any time by contacting us.
              </p>
              <p>
                To exercise any of these rights, please reach out to us using the contact information provided below.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Contact Us</h2>
              <p>
                If you have any questions or concerns about this Privacy Policy or our data practices, please contact us at:
              </p>
              <p>
                <strong>Devi's Chikankari</strong><br />
                Email: <a href="mailto:priyakapoor3274@gmail.com">priyakapoor3274@gmail.com</a>
              </p>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </main>
  );
}
