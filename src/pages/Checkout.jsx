import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../data/products';
import { ArrowLeft, CheckCircle, Truck, MessageCircle, Package, Shield } from 'lucide-react';
import './Checkout.css';

const WHATSAPP_NUMBER = '916280844153';

function buildWhatsAppMessage(formData, cartItems, cartTotal, shipping, total) {
  let msg = `🛍️ *New Order — Devi's Chikankari*\n\n`;
  msg += `*Customer Details:*\n`;
  msg += `Name: ${formData.firstName} ${formData.lastName}\n`;
  msg += `Email: ${formData.email}\n`;
  msg += `Phone: ${formData.phone}\n\n`;
  msg += `*Shipping Address:*\n`;
  msg += `${formData.address}\n`;
  msg += `${formData.city}, ${formData.state} - ${formData.zip}\n\n`;
  msg += `*Order Items:*\n`;
  cartItems.forEach((item, i) => {
    msg += `${i + 1}. ${item.name}`;
    if (item.size) msg += ` (Size: ${item.size})`;
    msg += ` × ${item.quantity} — ${formatPrice(item.price * item.quantity)}\n`;
  });
  msg += `\n*Subtotal:* ${formatPrice(cartTotal)}\n`;
  msg += `*Shipping:* ${shipping === 0 ? 'FREE' : formatPrice(shipping)}\n`;
  msg += `*Total:* ${formatPrice(total)}\n\n`;
  msg += `*Payment:* ${formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI / Online (to be shared)'}\n`;
  return encodeURIComponent(msg);
}

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState(1); // 1: Shipping, 2: Review & Pay, 3: Confirmation
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    paymentMethod: 'cod',
  });

  const [errors, setErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState('');

  const shipping = cartTotal >= 1999 ? 0 : 99;
  const total = cartTotal + shipping;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateShipping = () => {
    const newErrors = {};
    const required = ['email', 'firstName', 'lastName', 'address', 'city', 'state', 'zip', 'phone'];
    required.forEach(field => {
      if (!formData[field]) {
        newErrors[field] = 'This field is required';
      }
    });
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (formData.phone && formData.phone.length < 10) {
      newErrors.phone = 'Invalid phone number';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    if (validateShipping()) {
      setStep(2);
    }
  };

  const handlePlaceOrder = () => {
    const ordNum = `DC-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderNumber(ordNum);
    
    // Build WhatsApp message and open WhatsApp
    const message = buildWhatsAppMessage(formData, cartItems, cartTotal, shipping, total);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    clearCart();
    setStep(3);
  };

  if (cartItems.length === 0 && step !== 3) {
    return (
      <main className="checkout-page">
        <div className="container checkout-empty">
          <h2>No items to checkout</h2>
          <Link to="/shop" className="btn btn-primary" style={{ marginTop: '20px' }}>
            Go to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="container">
        {/* Checkout Steps Indicator */}
        <div className="checkout-steps">
          <div className={`step-item ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
            <span className="step-num">1</span>
            <span className="step-label">Shipping</span>
          </div>
          <div className="step-line" />
          <div className={`step-item ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
            <span className="step-num">2</span>
            <span className="step-label">Review</span>
          </div>
          <div className="step-line" />
          <div className={`step-item ${step === 3 ? 'active' : ''} ${step === 3 ? 'completed' : ''}`}>
            <span className="step-num">3</span>
            <span className="step-label">Confirmation</span>
          </div>
        </div>

        {step !== 3 ? (
          <div className="checkout-layout">
            {/* Left Column: Form */}
            <div className="checkout-form-container">
              {step === 1 && (
                <form onSubmit={handleShippingSubmit} className="checkout-form-step">
                  <h2 className="checkout-section-title">Shipping Details</h2>
                  
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className={`form-input ${errors.email ? 'input-error' : ''}`}
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                    />
                    {errors.email && <span className="error-text">{errors.email}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="firstName">First Name</label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        className={`form-input ${errors.firstName ? 'input-error' : ''}`}
                        value={formData.firstName}
                        onChange={handleInputChange}
                      />
                      {errors.firstName && <span className="error-text">{errors.firstName}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="lastName">Last Name</label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        className={`form-input ${errors.lastName ? 'input-error' : ''}`}
                        value={formData.lastName}
                        onChange={handleInputChange}
                      />
                      {errors.lastName && <span className="error-text">{errors.lastName}</span>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="address">Address</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      className={`form-input ${errors.address ? 'input-error' : ''}`}
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Street address, P.O. box, company name, c/o"
                    />
                    {errors.address && <span className="error-text">{errors.address}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="city">City</label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        className={`form-input ${errors.city ? 'input-error' : ''}`}
                        value={formData.city}
                        onChange={handleInputChange}
                      />
                      {errors.city && <span className="error-text">{errors.city}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="state">State</label>
                      <input
                        type="text"
                        id="state"
                        name="state"
                        className={`form-input ${errors.state ? 'input-error' : ''}`}
                        value={formData.state}
                        onChange={handleInputChange}
                        placeholder="e.g. Uttar Pradesh"
                      />
                      {errors.state && <span className="error-text">{errors.state}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="zip">ZIP / Postal Code</label>
                      <input
                        type="text"
                        id="zip"
                        name="zip"
                        className={`form-input ${errors.zip ? 'input-error' : ''}`}
                        value={formData.zip}
                        onChange={handleInputChange}
                      />
                      {errors.zip && <span className="error-text">{errors.zip}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className={`form-input ${errors.phone ? 'input-error' : ''}`}
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. 9876543210"
                      />
                      {errors.phone && <span className="error-text">{errors.phone}</span>}
                    </div>
                  </div>

                  <div className="checkout-actions">
                    <Link to="/cart" className="btn btn-outline">
                      <ArrowLeft size={16} /> Return to Cart
                    </Link>
                    <button type="submit" className="btn btn-primary" id="btn-to-review">
                      Review Order
                    </button>
                  </div>
                </form>
              )}

              {step === 2 && (
                <div className="checkout-form-step">
                  <h2 className="checkout-section-title">Review & Place Order</h2>

                  {/* Shipping Summary */}
                  <div className="review-section">
                    <div className="review-section-header">
                      <h3><Truck size={18} /> Shipping To</h3>
                      <button className="review-edit-btn" onClick={() => setStep(1)}>Edit</button>
                    </div>
                    <div className="review-detail-card">
                      <p><strong>{formData.firstName} {formData.lastName}</strong></p>
                      <p>{formData.address}</p>
                      <p>{formData.city}, {formData.state} - {formData.zip}</p>
                      <p>{formData.phone} · {formData.email}</p>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div className="review-section">
                    <h3><Package size={18} /> Payment Method</h3>
                    <div className="payment-methods">
                      <label className={`payment-method-card ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={formData.paymentMethod === 'cod'}
                          onChange={handleInputChange}
                        />
                        <div className="payment-method-content">
                          <span className="payment-method-radio"></span>
                          <div>
                            <strong>Cash on Delivery</strong>
                            <p>Pay when your order arrives</p>
                          </div>
                        </div>
                      </label>
                      <label className={`payment-method-card ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="upi"
                          checked={formData.paymentMethod === 'upi'}
                          onChange={handleInputChange}
                        />
                        <div className="payment-method-content">
                          <span className="payment-method-radio"></span>
                          <div>
                            <strong>UPI / Online Transfer</strong>
                            <p>Payment details will be shared on WhatsApp</p>
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Trust Indicators */}
                  <div className="checkout-trust-strip">
                    <div className="checkout-trust-item">
                      <Shield size={15} />
                      <span>100% Authentic</span>
                    </div>
                    <div className="checkout-trust-item">
                      <Truck size={15} />
                      <span>Free Shipping ≥ ₹1999</span>
                    </div>
                  </div>

                  <div className="checkout-actions">
                    <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                      <ArrowLeft size={16} /> Back
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary checkout-whatsapp-btn"
                      onClick={handlePlaceOrder}
                      id="btn-place-order"
                    >
                      <MessageCircle size={18} />
                      Place Order via WhatsApp — {formatPrice(total)}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Order Summary */}
            <div className="checkout-summary-sidebar">
              <div className="checkout-summary-card">
                <h3>Order Summary</h3>
                <div className="checkout-items-list">
                  {cartItems.map(item => (
                    <div key={`${item.id}-${item.size}`} className="checkout-summary-item">
                      <div className="summary-item-img-wrap">
                        <img src={item.image} alt={item.name} />
                        <span className="summary-item-qty">{item.quantity}</span>
                      </div>
                      <div className="summary-item-details">
                        <h4>{item.name}</h4>
                        {item.size && <p>Size: {item.size}</p>}
                      </div>
                      <div className="summary-item-price">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="summary-divider" />

                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="free-shipping">FREE</span> : formatPrice(shipping)}</span>
                </div>

                <div className="summary-divider" />

                <div className="summary-row summary-total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Step 3: Confirmation */
          <div className="checkout-confirmation">
            <CheckCircle size={64} className="conf-icon" />
            <h1 className="conf-title">Thank You For Your Order!</h1>
            <p className="conf-subtitle">Your order details have been sent via WhatsApp. We'll confirm your order shortly and keep you updated on delivery.</p>
            <div className="conf-details-card">
              <h3>Order Details</h3>
              <p><strong>Order Number:</strong> {orderNumber}</p>
              <p><strong>Shipping Address:</strong> {formData.firstName} {formData.lastName}, {formData.address}, {formData.city}, {formData.state} - {formData.zip}</p>
              <p><strong>Payment:</strong> {formData.paymentMethod === 'cod' ? 'Cash on Delivery' : 'UPI / Online Transfer'}</p>
              <p><strong>Estimated Delivery:</strong> 5-7 business days</p>
            </div>
            <Link to="/shop" className="btn btn-primary btn-lg" id="btn-continue-shopping">
              Continue Shopping
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
