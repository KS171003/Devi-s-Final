import ScrollReveal from '../components/ScrollReveal';
import { Truck, Package, RotateCcw, Clock, Shield } from 'lucide-react';
import './ShippingPolicy.css';

export default function ShippingPolicy() {
  return (
    <main className="policy-page shipping-page">
      <div className="container">
        <ScrollReveal>
          <header className="policy-header">
            <h1 className="policy-title">Shipping &amp; Returns</h1>
            <p className="policy-subtitle">
              Everything you need to know about delivery and returns
            </p>
          </header>
        </ScrollReveal>

        {/* Highlight Cards */}
        <ScrollReveal>
          <div className="shipping-highlights">
            <div className="shipping-card">
              <Truck size={28} />
              <h3>Free Shipping</h3>
              <p>On all orders above ₹1999</p>
            </div>
            <div className="shipping-card">
              <Clock size={28} />
              <h3>5–8 Business Days</h3>
              <p>Standard delivery across India</p>
            </div>
            <div className="shipping-card">
              <RotateCcw size={28} />
              <h3>7-Day Returns</h3>
              <p>Easy returns from date of delivery</p>
            </div>
            <div className="shipping-card">
              <Shield size={28} />
              <h3>Secure Packaging</h3>
              <p>Premium protective packaging</p>
            </div>
          </div>
        </ScrollReveal>

        <div className="policy-content">
          <ScrollReveal>
            <section className="policy-section">
              <h2>Shipping Information</h2>
              <p>
                Devi's Chikankari ships across India. All orders are carefully hand-packed and dispatched within 1–2 business days of order confirmation. You will receive a confirmation email with tracking details once your order is shipped.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Delivery Timeframes</h2>
              <p>
                Standard delivery typically takes 5–8 business days depending on your location. Metro cities may receive orders within 3–5 business days. Remote areas and North-Eastern states may take up to 10–12 business days. During festive seasons and sales, delivery times may be slightly extended.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Shipping Charges</h2>
              <div className="shipping-info-box">
                <div className="info-row">
                  <Package size={20} />
                  <div>
                    <strong>Orders above ₹1999</strong>
                    <span>FREE shipping</span>
                  </div>
                </div>
                <div className="info-row">
                  <Package size={20} />
                  <div>
                    <strong>Orders below ₹1999</strong>
                    <span>Flat ₹99 shipping fee</span>
                  </div>
                </div>
              </div>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Order Tracking</h2>
              <p>
                Once your order is dispatched, you will receive a shipping confirmation email with a tracking number and a link to track your package in real time. You can also track your order through your account on our website.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Returns Policy</h2>
              <p>
                We want you to be completely satisfied with your purchase. If you are not happy with your order, you may initiate a return within 7 days of delivery. The product must be in its original, unworn, unwashed condition with all tags and packaging intact.
              </p>
              <p>
                Custom-made, personalized, and sale items are not eligible for returns unless received in a damaged or defective condition.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Return Process</h2>
              <p>
                To initiate a return, email us at <a href="mailto:priyakapoor3274@gmail.com">priyakapoor3274@gmail.com</a> with your order number and reason for return. Our team will review your request and provide return instructions within 24–48 hours. Once approved, you can ship the item back to us using a courier of your choice.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Refunds</h2>
              <p>
                Upon receiving and inspecting the returned product, we will process your refund within 7–10 business days to the original payment method. Please note that return shipping costs are borne by the customer unless the product was received damaged or defective.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Exchange Policy</h2>
              <p>
                We offer exchanges for size-related issues within 7 days of delivery. To request an exchange, contact us with your order number and the desired size. Exchanges are subject to stock availability. If the requested size is unavailable, you may opt for a full refund.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Damaged Products</h2>
              <p>
                If you receive a damaged or defective product, please contact us within 48 hours of delivery with photographs of the damage. We will arrange for a free replacement or full refund at no additional cost to you.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal>
            <section className="policy-section">
              <h2>Contact</h2>
              <p>
                For any shipping or returns queries, please reach out to us:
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
