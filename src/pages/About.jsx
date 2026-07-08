import ScrollReveal from '../components/ScrollReveal';
import { Sparkles, Heart, Award } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <main className="about-page">
      {/* Hero */}
      <section className="about-hero">
        <div className="container">
          <ScrollReveal>
            <h1 className="about-hero-title">About Devi's Chikankari</h1>
            <p className="about-hero-subtitle">
              Reviving the ancient heritage of hand-embroidered Lucknowi wear for the modern wardrobe.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container about-story-grid">
          <ScrollReveal className="about-story-img-wrap">
            <img src="/images/cat-stitched.png" alt="Lucknowi Handcraft" className="about-story-img" />
          </ScrollReveal>
          <ScrollReveal delay={200} className="about-story-content">
            <h2>The Legacy of Lucknow</h2>
            <p>
               Lucknowi Chikankari is a traditional embroidery style from Lucknow, India. Literally translated, the word means embroidery (Chikan). It is one of Lucknow's most ancient and well-known art forms, believed to have been introduced by Noor Jehan, the wife of Mughal Emperor Jahangir.
            </p>
            <p>
              At Devi's Chikankari, we are on a mission to preserve and popularize this exquisite handicraft. Every item in our store is hand-embroidered by local artisans who have inherited this craft through generations.
            </p>
            <p>
              We combine traditional artistry with contemporary cuts and modern sizing, ensuring that you receive a piece that is both rich in culture and perfectly suited for your modern lifestyle.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values */}
      <section className="section about-values-section">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">What drives us to bring you the best handcrafted ethnic fashion</p>
          </ScrollReveal>

          <div className="values-grid">
            <ScrollReveal className="value-card" delay={100}>
              <Sparkles size={32} />
              <h3>100% Authentic</h3>
              <p>We guarantee completely hand-embroidered products. No machine-made replicas.</p>
            </ScrollReveal>
            <ScrollReveal className="value-card" delay={200}>
              <Heart size={32} />
              <h3>Empowering Artisans</h3>
              <p>We work directly with local weavers and artisans, supporting fair wages and livelihood.</p>
            </ScrollReveal>
            <ScrollReveal className="value-card" delay={300}>
              <Award size={32} />
              <h3>Uncompromised Quality</h3>
              <p>We select only premium cotton, georgette, and modal fabrics that feel luxurious and last.</p>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
