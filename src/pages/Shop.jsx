import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { SlidersHorizontal, ChevronRight } from 'lucide-react';
import { categories } from '../data/products';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import ScrollReveal from '../components/ScrollReveal';
import './Shop.css';

export default function Shop() {
  const { categoryId } = useParams();
  const { products } = useProducts();
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const currentCategory = categoryId
    ? categories.find(c => c.id === categoryId)
    : null;

  const filteredProducts = useMemo(() => {
    let result = categoryId
      ? products.filter(p => p.category === categoryId)
      : [...products];

    // Price filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter(p => p.price >= min && (max ? p.price <= max : true));
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    return result;
  }, [categoryId, sortBy, priceRange, products]);

  return (
    <main className="shop-page">
      {/* Hero Banner */}
      <section className="shop-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/shop">Shop</Link>
            {currentCategory && (
              <>
                <ChevronRight size={14} />
                <span>{currentCategory.name}</span>
              </>
            )}
          </div>
          <h1 className="shop-hero-title">
            {currentCategory ? currentCategory.name : 'Shop All'}
          </h1>
          <p className="shop-hero-subtitle">
            {currentCategory
              ? currentCategory.description
              : 'Explore our complete collection of handcrafted Chikankari'}
          </p>
        </div>
      </section>

      {/* Category Pills */}
      <div className="container">
        <div className="category-pills">
          <Link
            to="/shop"
            className={`pill ${!categoryId ? 'active' : ''}`}
          >
            All
          </Link>
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/shop/${cat.id}`}
              className={`pill ${categoryId === cat.id ? 'active' : ''}`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Toolbar */}
      <div className="container">
        <div className="shop-toolbar">
          <p className="results-count">{filteredProducts.length} products</p>
          <div className="toolbar-actions">
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal size={16} />
              Filters
            </button>
            <select
              className="sort-select"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="default">Sort by</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="filters-bar">
            <div className="filter-group">
              <label className="filter-label">Price Range</label>
              <div className="filter-options">
                {[
                  { value: 'all', label: 'All' },
                  { value: '0-2000', label: 'Under ₹2,000' },
                  { value: '2000-3500', label: '₹2,000 - ₹3,500' },
                  { value: '3500-5000', label: '₹3,500 - ₹5,000' },
                  { value: '5000-99999', label: 'Above ₹5,000' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    className={`filter-chip ${priceRange === opt.value ? 'active' : ''}`}
                    onClick={() => setPriceRange(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Grid */}
      <section className="container shop-products-section">
        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 50}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No products found</h3>
            <p>Try adjusting your filters or browse all products.</p>
            <Link to="/shop" className="btn btn-primary">View All Products</Link>
          </div>
        )}
      </section>
    </main>
  );
}
