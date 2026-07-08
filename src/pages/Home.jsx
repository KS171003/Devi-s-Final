import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Truck, Shield, RotateCcw } from 'lucide-react';
import { categories } from '../data/products';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import ScrollReveal from '../components/ScrollReveal';
import './Home.css';

export default function Home() {
  const { products } = useProducts();
  const featured = products.filter(p => p.badge === 'Bestseller' || p.badge === 'Trending').slice(0, 4);
  const newArrivals = products.filter(p => p.badge === 'New Arrival' || p.badge === 'Premium').slice(0, 4);

  return (
    <main className="home-page">
      {/* ===== HERO ===== */}
      <section className="hero" id="hero">
        <div className="hero-bg">
          <img src="/images/hero-banner.png" alt="Devi's Chikankari Collection" />
          <div className="hero-overlay" />
        </div>
        <div className="hero-content container">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>New Collection 2026</span>
          </div>
          <h1 className="hero-title">
            The Art of<br />
            <span className="hero-title-accent">Chikankari</span>
          </h1>
          <p className="hero-subtitle">
            Handcrafted elegance from the heart of Lucknow.
            Each thread tells a story of timeless tradition.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Collection <ArrowRight size={18} />
            </Link>
            <Link to="/about" className="btn btn-outline btn-lg hero-outline-btn">
              Our Story
            </Link>
          </div>
        </div>
        <div className="hero-scroll-indicator">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="marquee-item">
              ✦ Handcrafted with Love &nbsp;&nbsp; ✦ Premium Chikankari &nbsp;&nbsp; ✦ Free Shipping Above ₹1999 &nbsp;&nbsp; ✦ 100% Authentic &nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>

      {/* ===== CATEGORIES ===== */}
      <section className="section" id="categories">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Discover our curated collections of authentic Lucknowi Chikankari
            </p>
          </ScrollReveal>
          <div className="categories-grid">
            {categories.map((cat, i) => (
              <ScrollReveal key={cat.id} delay={i * 100}>
                <CategoryCard category={cat} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="section section-alt" id="featured">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">Bestsellers</h2>
            <p className="section-subtitle">
              Our most loved pieces — crafted for elegance, designed for you
            </p>
          </ScrollReveal>
          <div className="product-grid">
            {featured.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 80}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
          <div className="section-cta">
            <Link to="/shop" className="btn btn-outline">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== BRAND STORY BANNER ===== */}
      <section className="story-section" id="story">
        <div className="container story-grid">
          <ScrollReveal className="story-image-wrap">
            <img src="/images/cat-semi-stitched.png" alt="Chikankari craftsmanship" className="story-image" />
          </ScrollReveal>
          <ScrollReveal delay={200} className="story-content">
            <span className="story-label">Our Heritage</span>
            <h2 className="story-title">Centuries of Craft, Woven Into Every Thread</h2>
            <p className="story-text">
              Chikankari is a 400-year-old embroidery art form from Lucknow, known for its
              delicate and intricate patterns. At Devi's Chikankari, we work directly with
              artisan families to bring you authentic, handcrafted pieces that honor this
              beautiful tradition.
            </p>
            <p className="story-text">
              Every kurta, every stitch is a testament to the skill and dedication of our
              master craftspeople. When you wear Devi's, you wear a piece of history.
            </p>
            <Link to="/about" className="btn btn-primary">
              Read Our Story <ArrowRight size={16} />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== NEW ARRIVALS ===== */}
      <section className="section" id="new-arrivals">
        <div className="container">
          <ScrollReveal>
            <h2 className="section-title">New Arrivals</h2>
            <p className="section-subtitle">
              Fresh from our artisans — the latest additions to our collection
            </p>
          </ScrollReveal>
          <div className="product-grid">
            {newArrivals.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 80}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TRUST STRIP ===== */}
      <section className="trust-strip">
        <div className="container trust-grid">
          <ScrollReveal className="trust-item">
            <Truck size={28} />
            <div>
              <h4>Free Shipping</h4>
              <p>On orders above ₹1999</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100} className="trust-item">
            <Shield size={28} />
            <div>
              <h4>Authentic Craft</h4>
              <p>100% genuine Chikankari</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="trust-item">
            <RotateCcw size={28} />
            <div>
              <h4>Easy Returns</h4>
              <p>7-day return policy</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={300} className="trust-item">
            <Sparkles size={28} />
            <div>
              <h4>Handcrafted</h4>
              <p>Made with love & care</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
