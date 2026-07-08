import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { categories } from '../data/products';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const { cartCount } = useCart();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileOpen(false);
    setCatOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navClass = `navbar ${scrolled || !isHome ? 'navbar-solid' : 'navbar-transparent'}`;

  return (
    <>
      <nav className={navClass} id="main-navbar">
        <div className="navbar-inner container">
          <Link to="/" className="navbar-brand">
            <span className="brand-name">Devi's</span>
            <span className="brand-sub">Chikankari</span>
          </Link>

          <div className="navbar-links">
            <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
            <Link to="/shop" className={`nav-link ${location.pathname === '/shop' ? 'active' : ''}`}>Shop</Link>
            <div
              className="nav-link nav-dropdown"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <span>Categories <ChevronDown size={14} /></span>
              {catOpen && (
                <div className="dropdown-menu">
                  {categories.map(cat => (
                    <Link key={cat.id} to={`/shop/${cat.id}`} className="dropdown-item">
                      <img src={cat.image} alt={cat.name} className="dropdown-img" />
                      <div>
                        <span className="dropdown-title">{cat.name}</span>
                        <span className="dropdown-desc">{cat.description}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/about" className={`nav-link ${location.pathname === '/about' ? 'active' : ''}`}>About</Link>
            <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>Contact</Link>
          </div>

          <div className="navbar-actions">
            <Link to="/cart" className="nav-icon-btn cart-btn" id="cart-icon" aria-label="Shopping cart">
              <ShoppingBag size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
            <button
              className="nav-icon-btn mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-menu-inner">
          <Link to="/" className="mobile-link">Home</Link>
          <Link to="/shop" className="mobile-link">Shop All</Link>
          <div className="mobile-divider" />
          <p className="mobile-label">Categories</p>
          {categories.map(cat => (
            <Link key={cat.id} to={`/shop/${cat.id}`} className="mobile-link mobile-cat-link">
              {cat.name}
            </Link>
          ))}
          <div className="mobile-divider" />
          <Link to="/about" className="mobile-link">About</Link>
          <Link to="/contact" className="mobile-link">Contact</Link>
          <Link to="/cart" className="mobile-link">
            Cart {cartCount > 0 && `(${cartCount})`}
          </Link>
        </div>
      </div>

      {mobileOpen && <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />}
    </>
  );
}
