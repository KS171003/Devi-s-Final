import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight, Minus, Plus, Truck, Shield, RotateCcw, Star } from 'lucide-react';
import { formatPrice, getDiscount } from '../data/products';
import { useCart } from '../context/CartContext';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import ScrollReveal from '../components/ScrollReveal';
import './ProductDetail.css';

export default function ProductDetail() {
  const { productId } = useParams();
  const { products } = useProducts();
  const product = products.find(p => p.id === parseInt(productId));
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <main className="product-detail-page">
        <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
          <h2>Product not found</h2>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const discount = getDiscount(product.originalPrice, product.price);
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, selectedSize || product.sizes[0], quantity);
  };

  return (
    <main className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb pd-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <Link to="/shop">Shop</Link>
          <ChevronRight size={14} />
          <Link to={`/shop/${product.category}`}>
            {product.category.replace('-', ' ')}
          </Link>
          <ChevronRight size={14} />
          <span>{product.name}</span>
        </div>

        {/* Product Main */}
        <div className="pd-main">
          {/* Image */}
          <div className="pd-gallery">
            <div className="pd-image-main">
              <img src={product.image} alt={product.name} />
              {product.badge && (
                <span className="product-badge pd-badge">{product.badge}</span>
              )}
              {discount > 0 && (
                <span className="product-discount pd-discount">-{discount}%</span>
              )}
            </div>
          </div>

          {/* Info */}
          <div className="pd-info">
            <p className="pd-category">
              {product.category.replace('-', ' ')}
            </p>
            <h1 className="pd-name">{product.name}</h1>

            <div className="pd-rating">
              <div className="pd-stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={i < Math.floor(product.rating) ? '#C9A94E' : 'none'}
                    color={i < Math.floor(product.rating) ? '#C9A94E' : '#ddd'}
                  />
                ))}
              </div>
              <span className="pd-rating-text">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            <div className="pd-price">
              <span className="pd-current-price">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="pd-original-price">{formatPrice(product.originalPrice)}</span>
                  <span className="pd-save">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="pd-description">{product.description}</p>

            {/* Size Selector */}
            <div className="pd-option">
              <label className="pd-option-label">
                Size {selectedSize && <span className="pd-selected">— {selectedSize}</span>}
              </label>
              <div className="pd-sizes">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`pd-size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Options */}
            {product.colors && product.colors.length > 0 && (
              <div className="pd-option">
                <label className="pd-option-label">Available Colors</label>
                <div className="pd-colors-text">
                  {product.colors.join(' · ')}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="pd-option">
              <label className="pd-option-label">Quantity</label>
              <div className="pd-quantity">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus size={16} />
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="pd-actions">
              <button className="btn btn-primary btn-lg pd-add-to-cart" onClick={handleAddToCart}>
                <ShoppingBag size={18} />
                Add to Cart — {formatPrice(product.price * quantity)}
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pd-trust">
              <div className="pd-trust-item">
                <Truck size={16} />
                <span>Free shipping above ₹1999</span>
              </div>
              <div className="pd-trust-item">
                <RotateCcw size={16} />
                <span>7-day easy returns</span>
              </div>
              <div className="pd-trust-item">
                <Shield size={16} />
                <span>100% authentic Chikankari</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="section pd-related">
            <ScrollReveal>
              <h2 className="section-title">You May Also Like</h2>
              <p className="section-subtitle">More from our {product.category.replace('-', ' ')} collection</p>
            </ScrollReveal>
            <div className="product-grid">
              {relatedProducts.map((p, i) => (
                <ScrollReveal key={p.id} delay={i * 80}>
                  <ProductCard product={p} />
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
