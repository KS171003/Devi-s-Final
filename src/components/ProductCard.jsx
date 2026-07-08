import { Link } from 'react-router-dom';
import { formatPrice, getDiscount } from '../data/products';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const discount = getDiscount(product.originalPrice, product.price);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.sizes?.[0] || null);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card" id={`product-${product.id}`}>
      <div className="product-card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}
        {discount > 0 && (
          <span className="product-discount">-{discount}%</span>
        )}
        <div className="product-card-actions">
          <button className="product-action-btn" onClick={handleAddToCart} aria-label="Add to cart">
            <ShoppingBag size={18} />
          </button>
          <Link to={`/product/${product.id}`} className="product-action-btn" aria-label="Quick view">
            <Eye size={18} />
          </Link>
        </div>
      </div>
      <div className="product-card-info">
        <p className="product-card-category">{product.category.replace('-', ' ')}</p>
        <h3 className="product-card-name">{product.name}</h3>
        <div className="product-card-rating">
          <div className="stars">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>★</span>
            ))}
          </div>
          <span className="review-count">({product.reviews})</span>
        </div>
        <div className="product-card-price">
          <span className="current-price">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="original-price">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
