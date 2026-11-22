import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Heart, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  ShieldCheck, 
  Star, 
  CheckCircle2, 
  Share2, 
  ArrowLeft,
  Package,
  Layers,
  Ruler,
  Sparkles,
  Camera,
  ZoomIn,
  MessageSquare,
  BookOpen,
  Info,
  Clock,
  RotateCcw
} from 'lucide-react';
import { PRODUCTS, formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';
import useRecentlyViewed from '../hooks/useRecentlyViewed';
import QuantitySelector from '../components/QuantitySelector';
import ProductCard from '../components/ProductCard';
import ProductViewer3D from '../components/3d/ProductViewer3D';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToast } = useToast();
  const { recentProducts, addRecentlyViewed } = useRecentlyViewed();

  const product = PRODUCTS.find(p => p.id === id || p.slug === id);

  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [viewMode, setViewMode] = useState('photos'); // 'photos' | '3d'
  const [activeTab, setActiveTab] = useState('story'); // 'story' | 'reviews' | 'specs'

  // Image Zoom State
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });
  const imgBoxRef = useRef(null);

  // Customer reviews local state
  const [reviewsList, setReviewsList] = useState([
    {
      id: 'rev-1',
      name: 'Aditi Sharma',
      city: 'Bengaluru',
      rating: 5,
      date: '2 weeks ago',
      title: 'Breathtaking quality & detail!',
      comment: 'The texture and vibrant colors are far more stunning in person than on screen. It arrived beautifully packaged in an archival gift box without a single scratch.'
    },
    {
      id: 'rev-2',
      name: 'Karan Mehra',
      city: 'Mumbai',
      rating: 5,
      date: '1 month ago',
      title: 'Authentic handmade masterpiece',
      comment: 'You can immediately tell hours of patient craftsmanship went into this piece. The finish is water-resistant and looks magnificent on my desk.'
    }
  ]);

  // Review Form state
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    title: '',
    comment: ''
  });
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedImage(product.image);
      setQuantity(1);
      window.scrollTo(0, 0);
      addRecentlyViewed(product.id);
    }
  }, [product, id, addRecentlyViewed]);

  // Image zoom handler
  const handleMouseMove = (e) => {
    if (!imgBoxRef.current) return;
    const { left, top, width, height } = imgBoxRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${selectedImage || product?.image})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '220%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) {
      addToast('Please provide your name and review comment.', 'error');
      return;
    }

    setIsSubmittingReview(true);
    setTimeout(() => {
      const created = {
        id: 'rev-' + Date.now(),
        name: newReview.name.trim(),
        city: 'Verified Collector',
        rating: Number(newReview.rating),
        date: 'Just now',
        title: newReview.title.trim() || 'Exceptional craftsmanship',
        comment: newReview.comment.trim()
      };
      setReviewsList([created, ...reviewsList]);
      setNewReview({ name: '', rating: 5, title: '', comment: '' });
      setIsSubmittingReview(false);
      addToast('Thank you! Your verified review has been published.', 'success');
    }, 400);
  };

  // Product not found state
  if (!product) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <div className="empty-state">
          <div className="empty-state-icon">
            <Package size={40} />
          </div>
          <h2>Product Not Found</h2>
          <p>The artwork or miniature creation you are looking for may have been moved or is no longer listed.</p>
          <Link to="/shop" className="btn btn-primary">
            <ArrowLeft size={16} />
            <span>Browse All Artworks</span>
          </Link>
        </div>
      </div>
    );
  }

  const favorited = isFavorite(product.id);
  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  // Related products
  const relatedProducts = PRODUCTS
    .filter(p => p.id !== product.id && (p.category === product.category || p.subcategory === product.subcategory))
    .slice(0, 4);

  // Filter recently viewed (excluding current)
  const displayedRecent = recentProducts.filter(p => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    addToast(`Added ${quantity} × "${product.name}" to your cart!`, 'success');
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      addToast('Product link copied to clipboard!', 'info');
    }
  };

  return (
    <div className="product-details-page container" style={{ padding: '2.5rem 1.5rem 5rem 1.5rem' }}>
      {/* Back button & Breadcrumbs */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: 'var(--muted-slate)', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', color: 'var(--royal-violet)', fontWeight: 600 }}>
          <ArrowLeft size={15} /> Back to Catalog
        </Link>
        <span>/</span>
        <Link to={product.category === 'Paintings' ? '/paintings' : product.category === 'Art & Drawings' ? '/art' : '/clay'} style={{ color: 'var(--muted-slate)' }}>
          {product.category}
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--midnight-plum)', fontWeight: 600 }}>{product.name}</span>
      </div>

      {/* Main Product Layout */}
      <div className="product-details-grid">
        {/* Left: Gallery & 3D Interactive View */}
        <div className="product-gallery">
          {/* Mode Switcher Pills */}
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === 'photos' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setViewMode('photos')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Camera size={14} />
              <span>Studio Photos</span>
            </button>
            <button
              type="button"
              className={`btn btn-sm ${viewMode === '3d' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setViewMode('3d')}
              style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}
            >
              <Sparkles size={14} />
              <span>Interactive 360° Inspection</span>
            </button>
          </div>

          {viewMode === '3d' ? (
            <ProductViewer3D product={product} />
          ) : (
            <>
              {/* Main Image Box with Zoom Magnifier */}
              <div 
                ref={imgBoxRef}
                className="gallery-main-img-box" 
                style={{ position: 'relative', overflow: 'hidden', cursor: 'crosshair' }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <img
                  src={selectedImage || product.image}
                  alt={product.name}
                  className="gallery-main-img"
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=800&auto=format&fit=crop&q=80';
                  }}
                />

                {/* Lens / Magnifier Overlay */}
                <div 
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    ...zoomStyle
                  }}
                  aria-hidden="true"
                />

                <span style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(33, 20, 47, 0.75)', color: '#FFFBF5', padding: '0.3rem 0.65rem', borderRadius: '20px', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '0.3rem', pointerEvents: 'none', backdropFilter: 'blur(4px)' }}>
                  <ZoomIn size={12} />
                  <span>Hover to Zoom</span>
                </span>
              </div>

              {/* Thumbnails Gallery */}
              {product.galleryImages && product.galleryImages.length > 0 && (
                <div className="gallery-thumbs" style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                  {product.galleryImages.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`gallery-thumb-btn ${selectedImage === img ? 'active' : ''}`}
                      onClick={() => setSelectedImage(img)}
                      aria-label={`View studio photo ${i + 1}`}
                      style={{
                        width: '74px',
                        height: '74px',
                        borderRadius: '10px',
                        overflow: 'hidden',
                        padding: 0,
                        border: selectedImage === img ? '2px solid var(--royal-violet)' : '1px solid var(--border-color)',
                        cursor: 'pointer',
                        flexShrink: 0
                      }}
                    >
                      <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Right: Info, Price, Actions */}
        <div className="product-info-panel">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FF6B9A', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {product.subcategory || product.category}
            </span>
            <button
              type="button"
              onClick={handleShare}
              style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--muted-slate)', fontSize: '0.8rem', padding: '0.3rem 0.65rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: '#FFFFFF', cursor: 'pointer' }}
              title="Share artwork"
            >
              <Share2 size={14} />
              <span>Share</span>
            </button>
          </div>

          <h1 className="font-editorial" style={{ fontSize: 'clamp(2rem, 4vw, 2.7rem)', fontWeight: 800, color: 'var(--midnight-plum)', lineHeight: 1.15, marginBottom: '0.85rem' }}>
            {product.name}
          </h1>

          {/* Ratings & Stock */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--champagne-gold)' }}>
              <Star size={16} fill="var(--champagne-gold)" />
              <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--midnight-plum)' }}>{product.rating || 4.9}</span>
            </div>
            <span style={{ color: 'var(--muted-slate)', fontSize: '0.85rem' }}>• {product.reviewsCount || 34} verified collector reviews</span>
            <span className={`badge ${product.stock > 3 ? 'badge-stock-in' : 'badge-stock-low'}`}>
              <CheckCircle2 size={13} />
              {product.stock > 0 ? `${product.stock} units available` : 'Out of stock'}
            </span>
          </div>

          {/* Price & Discounts */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '2.4rem', fontWeight: 800, color: 'var(--royal-violet)' }}>
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <>
                <span style={{ textDecoration: 'line-through', color: 'var(--text-muted)', fontSize: '1.2rem' }}>
                  {formatPrice(product.originalPrice)}
                </span>
                <span className="badge badge-discount" style={{ fontSize: '0.85rem' }}>
                  Save {discountPercent}%
                </span>
              </>
            )}
            <span style={{ fontSize: '0.8rem', color: 'var(--muted-slate)' }}>(Inclusive of all taxes)</span>
          </div>

          {/* Description */}
          <p style={{ fontSize: '1.02rem', color: 'var(--charcoal)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
            {product.description}
          </p>

          {/* Specifications Box */}
          <div className="product-spec-list" style={{ marginBottom: '1.8rem' }}>
            <div className="spec-item">
              <span className="spec-label">
                <Layers size={12} style={{ display: 'inline', marginRight: '4px' }} /> Medium / Material
              </span>
              <span className="spec-val">{product.material || 'Artisan polymer clay / Fine art paper'}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">
                <Ruler size={12} style={{ display: 'inline', marginRight: '4px' }} /> Dimensions
              </span>
              <span className="spec-val">{product.dimensions || 'Handcrafted bespoke size'}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Artisan Studio</span>
              <span className="spec-val">ARTIVA Studio, Tamil Nadu, India</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">Packaging Guarantee</span>
              <span className="spec-val">Multi-layer shock-absorbent archival box</span>
            </div>
          </div>

          {/* Quantity & Actions */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: 'var(--midnight-plum)', marginBottom: '0.5rem' }}>
              Select Quantity:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <QuantitySelector
                quantity={quantity}
                maxStock={product.stock || 20}
                onIncrease={() => setQuantity(q => Math.min(product.stock || 20, q + 1))}
                onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
              />
              <span style={{ fontSize: '0.82rem', color: 'var(--muted-slate)' }}>
                Max {product.stock || 20} per order
              </span>
            </div>
          </div>

          {/* Buttons: Add to Cart, Buy Now, Favorite */}
          <div style={{ display: 'flex', gap: '0.85rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={handleAddToCart}
              style={{ flex: 1, minWidth: '180px' }}
            >
              <ShoppingBag size={19} />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              className="btn btn-accent btn-lg"
              onClick={handleBuyNow}
              style={{ flex: 1, minWidth: '180px', background: 'var(--champagne-gold)', color: 'var(--midnight-plum)' }}
            >
              <span>Buy Now</span>
              <ArrowRight size={19} />
            </button>

            <button
              type="button"
              className={`btn btn-secondary ${favorited ? 'is-active' : ''}`}
              onClick={() => {
                toggleFavorite(product);
                addToast(favorited ? 'Removed from favorites' : 'Added to favorites!', 'info');
              }}
              style={{ width: '52px', height: '52px', padding: 0, borderRadius: '50%' }}
              aria-label="Save to favorites"
              title={favorited ? 'Favorited' : 'Save to favorites'}
            >
              <Heart size={20} fill={favorited ? '#EF4444' : 'none'} color={favorited ? '#EF4444' : 'currentColor'} />
            </button>
          </div>

          {/* Delivery & Assurance Guarantees */}
          <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.88rem' }}>
              <Truck size={20} color="var(--royal-violet)" style={{ flexShrink: 0 }} />
              <div>
                <strong>Estimated Delivery: </strong>
                <span>4-6 business days across India. Free delivery on orders above ₹999.</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.88rem' }}>
              <ShieldCheck size={20} color="#059669" style={{ flexShrink: 0 }} />
              <div>
                <strong>Craftsmanship Guarantee: </strong>
                <span>100% handmade authentic artisan item. Safely packed with bubble padding.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= TABS: ARTWORK STORY, REVIEWS, CARE & PROCESS ================= */}
      <section style={{ marginTop: '4.5rem', background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '24px', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
        {/* Tab Headers */}
        <div style={{ display: 'flex', gap: '1rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '0.5rem', marginBottom: '2rem', overflowX: 'auto' }}>
          <button
            type="button"
            onClick={() => setActiveTab('story')}
            style={{
              background: 'none',
              border: 'none',
              padding: '0.6rem 1rem',
              fontFamily: 'inherit',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
              color: activeTab === 'story' ? 'var(--royal-violet)' : 'var(--muted-slate)',
              borderBottom: activeTab === 'story' ? '3px solid var(--royal-violet)' : '3px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '-0.6rem'
            }}
          >
            <BookOpen size={16} />
            <span>Artwork Story & Creation Process</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            style={{
              background: 'none',
              border: 'none',
              padding: '0.6rem 1rem',
              fontFamily: 'inherit',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
              color: activeTab === 'reviews' ? 'var(--royal-violet)' : 'var(--muted-slate)',
              borderBottom: activeTab === 'reviews' ? '3px solid var(--royal-violet)' : '3px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '-0.6rem'
            }}
          >
            <MessageSquare size={16} />
            <span>Collector Reviews ({reviewsList.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            style={{
              background: 'none',
              border: 'none',
              padding: '0.6rem 1rem',
              fontFamily: 'inherit',
              fontSize: '1.05rem',
              fontWeight: 700,
              cursor: 'pointer',
              color: activeTab === 'specs' ? 'var(--royal-violet)' : 'var(--muted-slate)',
              borderBottom: activeTab === 'specs' ? '3px solid var(--royal-violet)' : '3px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '-0.6rem'
            }}
          >
            <Info size={16} />
            <span>Care & Display Guide</span>
          </button>
        </div>

        {/* Tab 1: Artwork Story */}
        {activeTab === 'story' && (
          <div style={{ color: 'var(--charcoal)', lineHeight: 1.8 }}>
            <h3 className="font-editorial" style={{ fontSize: '1.6rem', color: 'var(--midnight-plum)', marginBottom: '0.75rem' }}>
              The Inspiration Behind "{product.name}"
            </h3>
            <p>
              Every artwork and miniature in the ARTIVA collection begins as an intimate thought in our studio. For <em>{product.name}</em>, our resident artisans spent days selecting harmonious palettes, sculpting subtle micro-expressions, and applying multiple layers of translucent glaze to achieve realistic depth and emotional warmth.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div style={{ background: 'var(--warm-ivory)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--midnight-plum)', fontSize: '1.05rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Sparkles size={16} color="var(--royal-violet)" /> Hand-Sculpted & Blended
                </h4>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Hand-formed without mass-produced plastic molds. Every curve and brushstroke retains the authentic signature of the maker.
                </p>
              </div>

              <div style={{ background: 'var(--warm-ivory)', padding: '1.25rem', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
                <h4 style={{ color: 'var(--midnight-plum)', fontSize: '1.05rem', marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <ShieldCheck size={16} color="#059669" /> Sealed For Longevity
                </h4>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                  Coated with an archival UV-filtering sealant that repels moisture and preserves rich pigments for decades to come.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Reviews & Submission Form */}
        {activeTab === 'reviews' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
              {/* Existing Reviews List */}
              <div>
                <h3 className="font-editorial" style={{ fontSize: '1.4rem', color: 'var(--midnight-plum)', marginBottom: '1.2rem' }}>
                  Collector Experiences
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {reviewsList.map((rev) => (
                    <div key={rev.id} style={{ padding: '1.2rem', background: 'var(--warm-ivory)', borderRadius: '14px', border: '1px solid var(--border-color)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                        <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--champagne-gold)' }}>
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} size={14} fill="var(--champagne-gold)" />
                          ))}
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--muted-slate)' }}>{rev.date}</span>
                      </div>
                      <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1rem', color: 'var(--midnight-plum)' }}>{rev.title}</h4>
                      <p style={{ margin: '0 0 0.6rem 0', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{rev.comment}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: 'var(--muted-slate)' }}>
                        <strong>{rev.name}</strong> • <span>{rev.city}</span>
                        <span style={{ color: '#059669', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <CheckCircle2 size={12} /> Verified Collector
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit a Review Form */}
              <div style={{ background: 'var(--warm-ivory)', padding: '1.8rem', borderRadius: '18px', border: '1px solid var(--border-color)' }}>
                <h3 className="font-editorial" style={{ fontSize: '1.35rem', color: 'var(--midnight-plum)', marginBottom: '0.5rem' }}>
                  Write a Collector Review
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted-slate)', marginBottom: '1.2rem' }}>
                  Share your impressions of the craftsmanship and display presence with fellow art enthusiasts.
                </p>

                <form onSubmit={handleReviewSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem', color: 'var(--charcoal)' }}>
                      Your Rating:
                    </label>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                          aria-label={`${star} Stars`}
                        >
                          <Star 
                            size={22} 
                            fill={star <= newReview.rating ? 'var(--champagne-gold)' : 'none'} 
                            color={star <= newReview.rating ? 'var(--champagne-gold)' : 'var(--muted-slate)'} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem', color: 'var(--charcoal)' }}>Your Name</label>
                    <input 
                      type="text" 
                      value={newReview.name} 
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })} 
                      placeholder="e.g. Priya Sundaram"
                      required 
                      style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: '#FFFFFF' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem', color: 'var(--charcoal)' }}>Review Headline</label>
                    <input 
                      type="text" 
                      value={newReview.title} 
                      onChange={(e) => setNewReview({ ...newReview, title: e.target.value })} 
                      placeholder="e.g. Magnificent detail on my desk!"
                      style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: '#FFFFFF' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.3rem', color: 'var(--charcoal)' }}>Detailed Review</label>
                    <textarea 
                      rows={3} 
                      value={newReview.comment} 
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })} 
                      placeholder="Describe what you appreciate about the sculpture or canvas..."
                      required 
                      style={{ width: '100%', padding: '0.65rem 0.85rem', borderRadius: '8px', border: '1px solid var(--border-color)', background: '#FFFFFF', resize: 'vertical' }}
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={isSubmittingReview}
                    style={{ marginTop: '0.4rem' }}
                  >
                    <span>{isSubmittingReview ? 'Submitting...' : 'Post Verified Review'}</span>
                    <ArrowRight size={15} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Care & Specs */}
        {activeTab === 'specs' && (
          <div style={{ color: 'var(--charcoal)', lineHeight: 1.8 }}>
            <h3 className="font-editorial" style={{ fontSize: '1.5rem', color: 'var(--midnight-plum)', marginBottom: '0.8rem' }}>
              Care & Conservation Instructions
            </h3>
            <ul style={{ paddingLeft: '1.25rem', marginBottom: '1.5rem' }}>
              <li><strong>Dusting:</strong> Lightly dust with a soft cosmetic brush or microfiber cloth once a month.</li>
              <li><strong>Moisture:</strong> While sealed with protective glaze, avoid soaking or placing near high-steam bathrooms.</li>
              <li><strong>Lighting:</strong> Safe under standard interior display lighting; keep paintings away from all-day direct baking sun.</li>
              <li><strong>Clay Handling:</strong> Small clay figurines have delicate appendages; pick up by the main torso rather than ears or limbs.</li>
            </ul>
          </div>
        )}
      </section>

      {/* ================= RELATED PRODUCTS SECTION ================= */}
      {relatedProducts.length > 0 && (
        <div style={{ marginTop: '5rem', paddingTop: '3rem', borderTop: '1px solid var(--border-color)' }}>
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag" style={{ color: '#FF6B9A' }}>More Like This</span>
              <h2 className="section-title font-editorial">Related Handcrafted Treasures</h2>
            </div>
          </div>

          <div className="product-grid">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* ================= RECENTLY VIEWED PRODUCTS SHELF ================= */}
      {displayedRecent.length > 0 && (
        <div style={{ marginTop: '4rem', paddingTop: '2.5rem', borderTop: '1px solid var(--border-color)' }}>
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag" style={{ color: 'var(--champagne-gold)' }}>Browsing History</span>
              <h2 className="section-title font-editorial" style={{ fontSize: '1.8rem' }}>Recently Viewed by You</h2>
            </div>
          </div>

          <div className="product-grid">
            {displayedRecent.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
