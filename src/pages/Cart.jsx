import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import './Cart.css';

export default function Cart() {
  const { cartItems, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const shipping = cartTotal >= 1999 ? 0 : 99;
  const total = cartTotal + shipping;

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <div className="container cart-empty">
          <div className="cart-empty-icon">
            <ShoppingBag size={64} strokeWidth={1} />
          </div>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/shop" className="btn btn-primary btn-lg">
            <ArrowLeft size={18} /> Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="container">
        <h1 className="cart-title">Shopping Cart</h1>
        <p className="cart-subtitle">{cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart</p>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={`${item.id}-${item.size}`} className="cart-item">
                <Link to={`/product/${item.id}`} className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                  {item.size && <p className="cart-item-size">Size: {item.size}</p>}
                  <p className="cart-item-price">{formatPrice(item.price)}</p>
                  <div className="cart-item-bottom">
                    <div className="cart-qty">
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="cart-qty-value">{item.quantity}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      className="cart-remove-btn"
                      onClick={() => removeFromCart(item.id, item.size)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="cart-item-total">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}

            <div className="cart-actions-bar">
              <Link to="/shop" className="btn btn-outline btn-sm">
                <ArrowLeft size={14} /> Continue Shopping
              </Link>
              <button className="btn btn-outline btn-sm" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <div className="cart-summary-card">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free-shipping">FREE</span> : formatPrice(shipping)}</span>
              </div>
              {shipping > 0 && (
                <p className="shipping-note">Free shipping on orders above ₹1,999</p>
              )}
              <div className="summary-divider" />
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <Link to="/checkout" className="btn btn-primary btn-lg btn-full">
                Proceed to Checkout <ArrowRight size={18} />
              </Link>
              <div className="summary-trust">
                <p>🔒 Secure checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
