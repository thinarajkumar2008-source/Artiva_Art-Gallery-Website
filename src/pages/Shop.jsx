import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { 
  Search, 
  Sparkles, 
  SlidersHorizontal, 
  ArrowUpDown, 
  X, 
  Gift, 
  Star, 
  Layers, 
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductGrid from '../components/ProductGrid';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import ProductCompareModal from '../components/ProductCompareModal';
import useRecentlyViewed from '../hooks/useRecentlyViewed';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchFromUrl = searchParams.get('search') || '';
  const categoryFromUrl = searchParams.get('category') || '';

  const [searchQuery, setSearchQuery] = useState(searchFromUrl);
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
  const [selectedPriceRange, setSelectedPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('newest');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [giftOnly, setGiftOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Product comparison state
  const [compareItems, setCompareItems] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const { recentProducts } = useRecentlyViewed();

  // Sync state if URL query parameters change
  useEffect(() => {
    if (searchFromUrl !== searchQuery) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchFromUrl]);

  useEffect(() => {
    if (categoryFromUrl !== selectedCategory) {
      setSelectedCategory(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  // Handle Search Input Submit
  const handleSearchChange = (val) => {
    setSearchQuery(val);
    const newParams = new URLSearchParams(searchParams);
    if (val.trim()) {
      newParams.set('search', val.trim());
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    const newParams = new URLSearchParams(searchParams);
    if (cat) {
      newParams.set('category', cat);
    } else {
      newParams.delete('category');
    }
    setSearchParams(newParams);
  };

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedPriceRange({ min: '', max: '' });
    setSortBy('newest');
    setInStockOnly(false);
    setGiftOnly(false);
    setMinRating(0);
    setSearchParams({});
  };

  const handleToggleCompare = (product) => {
    setCompareItems((prev) => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      } else {
        if (prev.length >= 4) {
          alert('You can compare a maximum of 4 artworks simultaneously.');
          return prev;
        }
        return [...prev, product];
      }
    });
  };

  const handleRemoveCompare = (id) => {
    setCompareItems((prev) => prev.filter(p => p.id !== id));
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)))
      );
    }

    // Category filter
    if (selectedCategory) {
      result = result.filter(p =>
        p.category.toLowerCase() === selectedCategory.toLowerCase() ||
        p.subcategory.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Gift Collection filter (miniatures, keychains, small clay art, bestsellers)
    if (giftOnly) {
      result = result.filter(p => 
        p.bestseller || 
        p.subcategory === 'Keychains' || 
        p.subcategory === 'Small Clay Art' || 
        p.subcategory === 'Pen & Pencil Designer' ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes('gift') || t.toLowerCase().includes('charm')))
      );
    }

    // Rating filter
    if (minRating > 0) {
      result = result.filter(p => (p.rating || 4.8) >= minRating);
    }

    // Price range filter
    if (selectedPriceRange.min !== '') {
      result = result.filter(p => p.price >= Number(selectedPriceRange.min));
    }
    if (selectedPriceRange.max !== '') {
      result = result.filter(p => p.price <= Number(selectedPriceRange.max));
    }

    // Stock availability
    if (inStockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'popularity':
        result.sort((a, b) => (b.reviewsCount || 0) - (a.reviewsCount || 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedPriceRange, inStockOnly, giftOnly, minRating, sortBy]);

  return (
    <div className="shop-page container" style={{ padding: '2.5rem 1.5rem 5rem 1.5rem' }}>
      {/* Page Title & Breadcrumb Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <span className="section-tag text-gold" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
          <Sparkles size={14} /> Complete Artisan Catalog
        </span>
        <h1 className="font-editorial" style={{ fontSize: 'clamp(2.2rem, 4vw, 3rem)', fontWeight: 800, color: 'var(--midnight-plum)', marginTop: '0.25rem', lineHeight: 1.15 }}>
          Explore All Art & Handmade Creations
        </h1>
        <p style={{ color: 'var(--muted-slate)', fontSize: '1.05rem', marginTop: '0.4rem', maxWidth: '720px', lineHeight: 1.6 }}>
          Discover {PRODUCTS.length} original pieces ranging from fine graphite drawings and acrylic canvases to miniature clay friends, lucky charms, and designer desk pens.
        </p>

        {/* Quick Filter Shelf */}
        <div style={{ display: 'flex', gap: '0.6rem', marginTop: '1.25rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            className={`btn btn-sm ${giftOnly ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setGiftOnly(!giftOnly)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Gift size={14} />
            <span>Handmade Gift Collection</span>
          </button>

          <button
            type="button"
            className={`btn btn-sm ${minRating === 4.9 ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMinRating(minRating === 4.9 ? 0 : 4.9)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
          >
            <Star size={14} fill={minRating === 4.9 ? 'currentColor' : 'none'} />
            <span>Top Rated (4.9★+)</span>
          </button>

          {compareItems.length > 0 && (
            <button
              type="button"
              className="btn btn-sm btn-accent"
              onClick={() => setIsCompareOpen(true)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginLeft: 'auto', background: 'var(--champagne-gold)', color: 'var(--midnight-plum)' }}
            >
              <Layers size={14} />
              <span>Compare Selected ({compareItems.length}/4)</span>
            </button>
          )}
        </div>
      </div>

      {/* Top Controls: Search Bar & Sorting */}
      <div className="shop-top-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, maxWidth: '480px' }}>
          <div className="search-input-wrapper" style={{ flex: 1 }}>
            <Search className="search-icon-left" size={17} />
            <input
              type="text"
              placeholder="Search by title, style, or tag..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              aria-label="Filter products"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {/* Right side: Count & Sort Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span className="shop-count-text">
            Showing <strong>{filteredProducts.length}</strong> of {PRODUCTS.length} items
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ArrowUpDown size={15} color="var(--muted-slate)" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              style={{
                padding: '0.55rem 0.95rem',
                borderRadius: '999px',
                border: '1.5px solid var(--border-color)',
                background: '#FFFFFF',
                fontWeight: 600,
                fontSize: '0.88rem',
                color: 'var(--charcoal)',
                cursor: 'pointer'
              }}
            >
              <option value="newest">Sort by: Newest Additions</option>
              <option value="popularity">Sort by: Customer Popularity</option>
              <option value="rating">Sort by: Highest Rating</option>
              <option value="price-low">Sort by: Price: Low to High</option>
              <option value="price-high">Sort by: Price: High to Low</option>
              <option value="name">Sort by: Name (A to Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Active Filter Chips */}
      {(selectedCategory || selectedPriceRange.min !== '' || searchQuery || inStockOnly || giftOnly || minRating > 0) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--muted-slate)' }}>Active Filters:</span>
          {selectedCategory && (
            <span className="badge badge-category" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              Category: {selectedCategory}
              <button type="button" onClick={() => handleCategorySelect('')} style={{ color: 'inherit' }}>
                <X size={12} />
              </button>
            </span>
          )}
          {giftOnly && (
            <span className="badge badge-category" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', background: 'var(--soft-blush)' }}>
              Gift Collection
              <button type="button" onClick={() => setGiftOnly(false)} style={{ color: 'inherit' }}>
                <X size={12} />
              </button>
            </span>
          )}
          {minRating > 0 && (
            <span className="badge badge-category" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              Rating: {minRating}★+
              <button type="button" onClick={() => setMinRating(0)} style={{ color: 'inherit' }}>
                <X size={12} />
              </button>
            </span>
          )}
          {selectedPriceRange.min !== '' && (
            <span className="badge badge-category" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              {selectedPriceRange.label}
              <button type="button" onClick={() => setSelectedPriceRange({ min: '', max: '' })} style={{ color: 'inherit' }}>
                <X size={12} />
              </button>
            </span>
          )}
          {searchQuery && (
            <span className="badge badge-category" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              Query: "{searchQuery}"
              <button type="button" onClick={() => handleSearchChange('')} style={{ color: 'inherit' }}>
                <X size={12} />
              </button>
            </span>
          )}
          {inStockOnly && (
            <span className="badge badge-stock-in" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              In Stock Only
              <button type="button" onClick={() => setInStockOnly(false)} style={{ color: 'inherit' }}>
                <X size={12} />
              </button>
            </span>
          )}
          <button
            type="button"
            onClick={handleClearAllFilters}
            style={{ fontSize: '0.8rem', color: '#EF4444', fontWeight: 700, marginLeft: '0.5rem', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Grid with Filter Sidebar */}
      <div className="shop-layout">
        <FilterSidebar
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
          selectedPriceRange={selectedPriceRange}
          onSelectPriceRange={setSelectedPriceRange}
          inStockOnly={inStockOnly}
          onToggleInStock={setInStockOnly}
          onClearAll={handleClearAllFilters}
        />

        <main>
          <ProductGrid
            products={filteredProducts}
            emptyMessage="No creations matched your filter combination. Try adjusting or resetting your search."
            onClearFilters={handleClearAllFilters}
          />
        </main>
      </div>

      {/* Recently Viewed Shelf */}
      {recentProducts.length > 0 && (
        <section style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid var(--border-color)' }}>
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag" style={{ color: 'var(--champagne-gold)' }}>Your Journey</span>
              <h2 className="section-title font-editorial" style={{ fontSize: '1.8rem' }}>Recently Viewed Artworks</h2>
            </div>
          </div>
          <div className="product-grid">
            {recentProducts.slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Product Comparison Modal */}
      {isCompareOpen && (
        <ProductCompareModal
          isOpen={isCompareOpen}
          onClose={() => setIsCompareOpen(false)}
          products={compareItems}
          onRemoveProduct={handleRemoveCompare}
        />
      )}
    </div>
  );
};

export default Shop;
