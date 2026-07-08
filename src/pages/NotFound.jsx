import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import { Home, ShoppingBag } from 'lucide-react';
import './NotFound.css';

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="container">
        <ScrollReveal className="not-found-content">
          <span className="not-found-code">404</span>
          <h1 className="not-found-title">Page Not Found</h1>
          <p className="not-found-subtitle">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="not-found-actions">
            <Link to="/" className="btn btn-primary">
              <Home size={18} />
              Back to Home
            </Link>
            <Link to="/shop" className="btn btn-outline">
              <ShoppingBag size={18} />
              Browse Shop
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </main>
  );
}
