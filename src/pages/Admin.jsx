import { useState, useRef, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import { formatPrice } from '../data/products';
import { Trash2, Plus, Upload, Image as ImageIcon, CheckCircle, Package, Lock, LogOut, Eye, EyeOff, ShieldCheck, AlertCircle } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import './Admin.css';

// Admin password — in production this would be server-side auth
const ADMIN_PASSWORD = 'devi2024';
const AUTH_KEY = 'devi_admin_auth';

function AdminLogin({ onAuth }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!password.trim()) {
      setError('Please enter the admin password');
      triggerShake();
      return;
    }

    setIsLoading(true);

    // Simulate a brief auth check delay for UX
    setTimeout(() => {
      if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem(AUTH_KEY, 'true');
        onAuth();
      } else {
        setError('Incorrect password. Access denied.');
        setPassword('');
        setIsLoading(false);
        triggerShake();
        inputRef.current?.focus();
      }
    }, 600);
  };

  const triggerShake = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  return (
    <main className="admin-login-page">
      {/* Decorative background elements */}
      <div className="admin-login-bg">
        <div className="login-bg-orb login-bg-orb-1"></div>
        <div className="login-bg-orb login-bg-orb-2"></div>
        <div className="login-bg-orb login-bg-orb-3"></div>
        <div className="login-bg-pattern"></div>
      </div>

      <div className="admin-login-container">
        <div className={`admin-login-card ${isShaking ? 'shake' : ''}`}>
          {/* Lock icon with glow */}
          <div className="login-icon-wrap">
            <div className="login-icon-glow"></div>
            <div className="login-icon-circle">
              <ShieldCheck size={32} strokeWidth={1.5} />
            </div>
          </div>

          <h1 className="login-title">Admin Access</h1>
          <p className="login-subtitle">
            Enter your credentials to access the dashboard
          </p>

          <form onSubmit={handleSubmit} className="login-form" id="admin-login-form">
            <div className="login-input-group">
              <label className="login-label" htmlFor="admin-password">
                <Lock size={14} />
                Password
              </label>
              <div className="login-input-wrap">
                <input
                  ref={inputRef}
                  type={showPassword ? 'text' : 'password'}
                  id="admin-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  className={`login-input ${error ? 'login-input-error' : ''}`}
                  placeholder="Enter admin password"
                  autoComplete="current-password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="login-eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="login-error" role="alert">
                <AlertCircle size={15} />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={isLoading}
              id="btn-admin-login"
            >
              {isLoading ? (
                <span className="login-spinner"></span>
              ) : (
                <>
                  <Lock size={16} />
                  Unlock Dashboard
                </>
              )}
            </button>
          </form>

          <p className="login-footer-text">
            Authorized personnel only
          </p>
        </div>
      </div>
    </main>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  });

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onAuth={() => setIsAuthenticated(true)} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}

function AdminDashboard({ onLogout }) {
  const { products, addProduct, deleteProduct } = useProducts();
  const [activeTab, setActiveTab] = useState('list'); // 'list' | 'add'
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    price: '',
    originalPrice: '',
    category: 'semi-stitched',
    description: '',
    badge: '',
    sizes: ['M', 'L', 'XL'],
    colors: 'White',
  });

  const [formErrors, setFormErrors] = useState({});
  const [successMsg, setSuccessMsg] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSizeChange = (size) => {
    setFormData(prev => {
      const sizes = prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size];
      return { ...prev, sizes };
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        if (formErrors.image) {
          setFormErrors(prev => ({ ...prev, ...{ image: '' } }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current.click();
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Product name is required';
    if (!formData.price || parseFloat(formData.price) <= 0) errors.price = 'Valid price is required';
    if (!formData.description.trim()) errors.description = 'Description is required';
    if (!imagePreview) errors.image = 'Product image is required';
    if (formData.sizes.length === 0) errors.sizes = 'Select at least one size';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newProduct = {
      name: formData.name,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : parseFloat(formData.price),
      category: formData.category,
      description: formData.description,
      badge: formData.badge || null,
      sizes: formData.sizes,
      colors: formData.colors.split(',').map(c => c.trim()).filter(Boolean),
      image: imagePreview,
    };

    addProduct(newProduct);
    
    // Reset Form
    setFormData({
      name: '',
      price: '',
      originalPrice: '',
      category: 'semi-stitched',
      description: '',
      badge: '',
      sizes: ['M', 'L', 'XL'],
      colors: 'White',
    });
    setImagePreview(null);
    setSuccessMsg('Product added successfully!');
    setTimeout(() => {
      setSuccessMsg('');
      setActiveTab('list');
    }, 1500);
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete "${name}"?`)) {
      deleteProduct(id);
    }
  };

  return (
    <main className="admin-page">
      <div className="container">
        <ScrollReveal>
          <div className="admin-header">
            <div>
              <h1 className="admin-title">Admin Dashboard</h1>
              <p className="admin-subtitle">Manage catalog, add items, and track products</p>
            </div>
            <div className="admin-header-actions">
              <div className="admin-tabs">
                <button 
                  className={`admin-tab-btn ${activeTab === 'list' ? 'active' : ''}`}
                  onClick={() => setActiveTab('list')}
                  id="tab-product-list"
                >
                  <Package size={16} /> Products List
                </button>
                <button 
                  className={`admin-tab-btn ${activeTab === 'add' ? 'active' : ''}`}
                  onClick={() => setActiveTab('add')}
                  id="tab-add-product"
                >
                  <Plus size={16} /> Add Product
                </button>
              </div>
              <button 
                className="admin-logout-btn"
                onClick={onLogout}
                id="btn-admin-logout"
                title="Sign out"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </ScrollReveal>

        {successMsg && (
          <div className="admin-success-alert">
            <CheckCircle size={20} />
            <span>{successMsg}</span>
          </div>
        )}

        {activeTab === 'list' ? (
          <div className="admin-content-section">
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Badge</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(product => (
                    <tr key={product.id}>
                      <td>
                        <div className="admin-prod-cell">
                          <img src={product.image} alt={product.name} className="admin-prod-img" />
                          <div>
                            <span className="admin-prod-name">{product.name}</span>
                            <span className="admin-prod-id">ID: {product.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="admin-capitalize">{product.category.replace('-', ' ')}</td>
                      <td>
                        <div className="admin-price-cell">
                          <span className="current-price">{formatPrice(product.price)}</span>
                          {product.originalPrice > product.price && (
                            <span className="original-price">{formatPrice(product.originalPrice)}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        {product.badge ? (
                          <span className="admin-badge-pill">{product.badge}</span>
                        ) : (
                          <span className="admin-badge-none">-</span>
                        )}
                      </td>
                      <td>
                        <button
                          className="admin-delete-btn"
                          onClick={() => handleDelete(product.id, product.name)}
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* ADD PRODUCT FORM */
          <div className="admin-content-section">
            <form onSubmit={handleSubmit} className="admin-form-card">
              <div className="admin-form-grid">
                {/* Left side: Upload & Basic Info */}
                <div className="admin-form-left">
                  <div className="form-group">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2)' }}>
                      <label className="form-label" style={{ margin: 0 }}>Product Image</label>
                      <button 
                        type="button" 
                        className="btn btn-outline btn-sm"
                        style={{ padding: '2px 8px', fontSize: '11px', height: 'auto' }}
                        onClick={() => setImagePreview('/images/cat-stitched.png')}
                        id="btn-use-sample-image"
                      >
                        Use Sample Image
                      </button>
                    </div>
                    <div 
                      className={`image-upload-box ${formErrors.image ? 'upload-error' : ''}`}
                      onClick={triggerFileSelect}
                    >
                      {imagePreview ? (
                        <div className="preview-wrap">
                          <img src={imagePreview} alt="Preview" className="upload-preview-img" />
                          <div className="change-img-overlay">
                            <Upload size={20} />
                            <span>Change Image</span>
                          </div>
                        </div>
                      ) : (
                        <div className="upload-placeholder">
                          <ImageIcon size={40} className="placeholder-icon" />
                          <p>Click to upload product picture</p>
                          <span>Supports PNG, JPG, WEBP</span>
                        </div>
                      )}
                      <input 
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden-file-input"
                      />
                    </div>
                    {formErrors.image && <span className="error-text">{formErrors.image}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="prod-name">Product Name</label>
                    <input
                      type="text"
                      id="prod-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`form-input ${formErrors.name ? 'input-error' : ''}`}
                      placeholder="e.g. Elegant White Kurta"
                    />
                    {formErrors.name && <span className="error-text">{formErrors.name}</span>}
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label" htmlFor="prod-price">Selling Price (₹)</label>
                      <input
                        type="number"
                        id="prod-price"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        className={`form-input ${formErrors.price ? 'input-error' : ''}`}
                        placeholder="e.g. 2499"
                      />
                      {formErrors.price && <span className="error-text">{formErrors.price}</span>}
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="prod-orig-price">Original Price (₹)</label>
                      <input
                        type="number"
                        id="prod-orig-price"
                        name="originalPrice"
                        value={formData.originalPrice}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="e.g. 3999"
                      />
                    </div>
                  </div>
                </div>

                {/* Right side: Categories, Description, Options */}
                <div className="admin-form-right">
                  <div className="form-group">
                    <label className="form-label" htmlFor="prod-cat">Category</label>
                    <select
                      id="prod-cat"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="semi-stitched">Semi Stitched</option>
                      <option value="stitched">Stitched</option>
                      <option value="cord-set">Cord Set</option>
                      <option value="mens-kurta">Men's Kurta</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="prod-badge">Badge (Optional)</label>
                    <input
                      type="text"
                      id="prod-badge"
                      name="badge"
                      value={formData.badge}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="e.g. Bestseller, Trending"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Available Sizes</label>
                    <div className="sizes-checklist">
                      {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                        <button
                          type="button"
                          key={size}
                          className={`size-checkbox ${formData.sizes.includes(size) ? 'selected' : ''}`}
                          onClick={() => handleSizeChange(size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                    {formErrors.sizes && <span className="error-text">{formErrors.sizes}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="prod-colors">Colors (Comma separated)</label>
                    <input
                      type="text"
                      id="prod-colors"
                      name="colors"
                      value={formData.colors}
                      onChange={handleInputChange}
                      className="form-input"
                      placeholder="e.g. White, Cream, Pastel Blue"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="prod-desc">Product Description</label>
                    <textarea
                      id="prod-desc"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className={`form-input form-textarea ${formErrors.description ? 'input-error' : ''}`}
                      placeholder="Write detailing, fabric details, embroidery pattern description..."
                    />
                    {formErrors.description && <span className="error-text">{formErrors.description}</span>}
                  </div>
                </div>
              </div>

              <div className="admin-form-actions">
                <button 
                  type="button" 
                  className="btn btn-outline"
                  onClick={() => setActiveTab('list')}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" id="btn-save-product">
                  Save Product & Add to Shop
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
