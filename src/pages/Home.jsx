import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Palette, 
  PackageCheck, 
  ShieldCheck, 
  Gift, 
  Star, 
  CheckCircle2, 
  Heart,
  Eye,
  Layers,
  Box,
  ChevronDown,
  UserCheck,
  Compass
} from 'lucide-react';
import { PRODUCTS, CATEGORIES, REVIEWS, formatPrice } from '../data/products';
import ProductCard from '../components/ProductCard';
import CategoryCard from '../components/CategoryCard';
import NewsletterForm from '../components/NewsletterForm';
import HeroArtScene from '../components/3d/HeroArtScene';
import ArtGallery3D from '../components/3d/ArtGallery3D';
import InteractiveDragon from '../components/3d/InteractiveDragon';
import { FAQ_DATA } from './FAQ';

// Featured Resident Artisans for Artist Spotlight
const FEATURED_ARTISTS = [
  {
    id: 'artist-1',
    name: 'Aanya Sharma',
    role: 'Master Sculptor & Polymer Artist',
    city: 'Jaipur & Chennai Studios',
    bio: 'Sculpting polymer clay miniatures since 2018. Renowned for capturing whimsical micro-expressions on tiny woodland creatures and anime chibi collectibles.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    specialties: ['Polymer Clay Miniatures', 'Chibi Characters', 'Charm Detailing'],
    artworksCount: 24,
    link: '/clay'
  },
  {
    id: 'artist-2',
    name: 'Devendra Rao',
    role: 'Contemporary Canvas & Palette Knife Painter',
    city: 'Mysuru Studio',
    bio: 'Specializing in impressionist landscapes and textured oils. His sunset vistas and moonlit waters blend classical realism with modern expressive stroke work.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    specialties: ['Textured Acrylics', 'Impressionist Sunsets', 'Palette Knife Oils'],
    artworksCount: 16,
    link: '/paintings'
  },
  {
    id: 'artist-3',
    name: 'Priya Iyer',
    role: 'Botanical & Architectural Illustrator',
    city: 'Bengaluru Studio',
    bio: 'Passionate about botanical ink studies, intricate pencil portraits, and whimsical hand-decorated designer pens made for creative dreamers.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    specialties: ['Botanical Ink Sketches', 'Graphite Portraits', 'Artisan Stationery'],
    artworksCount: 15,
    link: '/art'
  }
];

// Instagram-Inspired Visual Studio Moments
const INSTA_GALLERY = [
  {
    id: 'insta-1',
    title: 'Glaze application on tiny dragon charm',
    likes: '1.2k',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80',
    handle: '@artiva.studios'
  },
  {
    id: 'insta-2',
    title: 'Midnight Bloom canvas in morning light',
    likes: '2.8k',
    image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80',
    handle: '@artiva.canvases'
  },
  {
    id: 'insta-3',
    title: 'Hand-sculpted chibi cat desk buddies',
    likes: '3.4k',
    image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=600&auto=format&fit=crop&q=80',
    handle: '@artiva.clayart'
  },
  {
    id: 'insta-4',
    title: 'Archival boxing with protective bubble layers',
    likes: '950',
    image: 'https://images.unsplash.com/photo-1607344645866-009c320c5ab8?w=600&auto=format&fit=crop&q=80',
    handle: '@artiva.packing'
  },
  {
    id: 'insta-5',
    title: 'Intricate graphite botanical study',
    likes: '1.8k',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
    handle: '@artiva.drawings'
  },
  {
    id: 'insta-6',
    title: 'Handmade polymer keychains ready for delivery',
    likes: '2.1k',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&auto=format&fit=crop&q=80',
    handle: '@artiva.accessories'
  }
];

const Home = () => {
  const [heroMode, setHeroMode] = useState('collage'); // 'collage' | '3d'
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Curated subsets
  const bestsellers = PRODUCTS.filter(p => p.bestseller).slice(0, 8);
  const featuredArtworks = PRODUCTS.filter(p => p.category === 'Paintings' || p.category === 'Art & Drawings').slice(0, 6);
  const spotlightProduct = PRODUCTS.find(p => p.id === 'paint-1') || PRODUCTS[0];
  const supportingCurated = PRODUCTS.filter(p => ['paint-2', 'art-1', 'small-1'].includes(p.id));

  // Flattened initial FAQs for the home accordion
  const homeFaqs = FAQ_DATA.flatMap(g => g.questions).slice(0, 5);

  return (
    <div className="home-page" style={{ position: 'relative' }}>
      {/* ================= 0. INTERACTIVE MOUSE-FOLLOWING CHINESE IMPERIAL DRAGON ================= */}
      <InteractiveDragon />

      {/* ================= 1. REVOLUTIONARY HERO SECTION ================= */}
      <section className="hero-section hero-section-3d" aria-label="Hero Showcase">
        <div className="container hero-grid">
          {/* Left Side: Editorial Typography & Actions */}
          <div className="hero-content">
            <div className="hero-eyebrow-badge">
              <Sparkles size={14} className="text-gold" />
              <span>ARTIVA 3D · LUXURY HANDMADE GALLERY</span>
            </div>

            <h1 className="hero-heading font-editorial">
              Art Beyond <br />
              <span className="hero-gradient-text">Imagination.</span>
            </h1>

            <p className="hero-description">
              Explore extraordinary handmade creations, discover unique paintings, and bring creativity into your everyday life.
            </p>

            <div className="hero-buttons">
              <Link to="/shop" className="btn btn-primary btn-lg">
                <span>Explore Gallery</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/clay" className="btn btn-secondary btn-lg">
                <span>Discover Handmade Art</span>
              </Link>
            </div>

            {/* 3 Verified Trust Indicators Based on Actual Store Data */}
            <div className="hero-trust-strip">
              <div className="trust-indicator-item">
                <span className="trust-num">55+</span>
                <span className="trust-label">Unique Creations</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-indicator-item">
                <span className="trust-num">100%</span>
                <span className="trust-label">Original Artwork</span>
              </div>
              <div className="trust-divider"></div>
              <div className="trust-indicator-item">
                <span className="trust-num">Handmade</span>
                <span className="trust-label">Thoughtfully Crafted</span>
              </div>
            </div>
          </div>

          {/* Right Side: Editorial Art Showcase & 3D Studio Dual Experience */}
          <div className="hero-visual-container">
            {/* Mode Switcher Pill */}
            <div className="hero-view-switcher" role="tablist" aria-label="Hero visual view">
              <button
                type="button"
                className={`switcher-pill ${heroMode === 'collage' ? 'active' : ''}`}
                onClick={() => setHeroMode('collage')}
                aria-selected={heroMode === 'collage'}
              >
                <Layers size={14} />
                <span>Editorial Gallery</span>
              </button>
              <button
                type="button"
                className={`switcher-pill ${heroMode === '3d' ? 'active' : ''}`}
                onClick={() => setHeroMode('3d')}
                aria-selected={heroMode === '3d'}
              >
                <Box size={14} />
                <span>3D Interactive Studio</span>
              </button>
            </div>

            {heroMode === 'collage' ? (
              /* Layered Editorial Collage with Natural Depth */
              <div className="editorial-collage-wrap">
                {/* Main Central Masterpiece Frame */}
                <div className="collage-frame frame-main">
                  <img
                    src="https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=900&auto=format&fit=crop&q=80"
                    alt="Midnight Bloom - Featured Canvas Painting"
                    className="collage-img"
                  />
                  <div className="frame-overlay-tag">
                    <span className="tag-label">Featured Canvas</span>
                    <span className="tag-name">Midnight Bloom</span>
                  </div>
                </div>

                {/* Floating Miniature Clay Showcase */}
                <div className="collage-frame frame-floating-clay">
                  <img
                    src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&auto=format&fit=crop&q=80"
                    alt="Handcrafted Clay Companions"
                    className="collage-img"
                  />
                  <div className="clay-floating-badge">
                    <Sparkles size={12} color="var(--champagne-gold)" />
                    <span>Polymer Clay Miniatures</span>
                  </div>
                </div>

                {/* Floating Artisan Drawing Card */}
                <div className="collage-frame frame-floating-drawing">
                  <img
                    src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80"
                    alt="Original Pencil & Ink Sketch"
                    className="collage-img"
                  />
                  <div className="drawing-floating-badge">
                    <span>Botanical Sketches</span>
                  </div>
                </div>

                {/* Ambient Soft Gold Accent Glow */}
                <div className="collage-ambient-glow" aria-hidden="true"></div>
              </div>
            ) : (
              /* 3D WebGL Canvas Scene */
              <div className="hero-3d-canvas-wrap">
                <HeroArtScene />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= GALLERY TRANSITION RIBBON ================= */}
      <div className="gallery-ribbon-ticker" aria-hidden="true">
        <div className="gallery-ribbon-track">
          {[...Array(2)].map((_, loopIdx) => (
            <React.Fragment key={loopIdx}>
              <span className="ribbon-item">
                <span>Original Canvas Paintings</span>
                <span className="ribbon-dot">✦</span>
              </span>
              <span className="ribbon-item">
                <span>Handcrafted Clay Miniatures</span>
                <span className="ribbon-dot">✦</span>
              </span>
              <span className="ribbon-item">
                <span>Botanical Ink & Pencil Drawings</span>
                <span className="ribbon-dot">✦</span>
              </span>
              <span className="ribbon-item">
                <span>Chibi Anime Sculptures</span>
                <span className="ribbon-dot">✦</span>
              </span>
              <span className="ribbon-item">
                <span>Artisan Keychains</span>
                <span className="ribbon-dot">✦</span>
              </span>
              <span className="ribbon-item">
                <span>Designer Desk Stationery</span>
                <span className="ribbon-dot">✦</span>
              </span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ================= 2. TRUST AND SERVICE BENEFITS STRIP ================= */}
      <section className="benefits-section" aria-label="Why Choose ARTIVA">
        <div className="container benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon-box box-violet">
              <Palette size={22} />
            </div>
            <div className="benefit-info">
              <h4>Unique Handmade Creations</h4>
              <p>Every piece is individually hand-sculpted, sketched, or painted.</p>
            </div>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon-box box-blush">
              <PackageCheck size={22} />
            </div>
            <div className="benefit-info">
              <h4>Carefully Packed Products</h4>
              <p>Shock-absorbent cushioned layers protect every fragile detail.</p>
            </div>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon-box box-gold">
              <ShieldCheck size={22} />
            </div>
            <div className="benefit-info">
              <h4>Secure Checkout Experience</h4>
              <p>Transparent order confirmation and verified simulated checkout.</p>
            </div>
          </div>

          <div className="benefit-card">
            <div className="benefit-icon-box box-mint">
              <Gift size={22} />
            </div>
            <div className="benefit-info">
              <h4>Creative Gifts for Everyone</h4>
              <p>Whimsical desk buddies, keychains, and fine canvas art.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. FEATURED COLLECTIONS (ASYMMETRIC MOSAIC) ================= */}
      <section className="section-wrapper">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag">Find Your Kind of Art</span>
              <h2 className="section-title font-editorial">Curated Collections</h2>
              <p className="section-desc">
                From expressive drawings to miniature clay companions, discover something that feels uniquely yours.
              </p>
            </div>
            <Link to="/shop" className="btn btn-secondary">
              <span>View All 55+ Pieces</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="category-mosaic-grid">
            {CATEGORIES.map((cat, idx) => {
              let colClass = 'category-mosaic-item-standard';
              if (idx === 0 || idx === 1) {
                colClass = 'category-mosaic-item-featured';
              } else if (idx === 5 || idx === 6) {
                colClass = 'category-mosaic-item-wide';
              }
              return (
                <div key={cat.id} className={colClass}>
                  <CategoryCard category={cat} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4. FEATURED COLLECTIONS: ART THAT SPEAKS TO YOU ================= */}
      <section className="section-wrapper featured-spotlight-section">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag text-gold">Curator's Spotlight</span>
              <h2 className="section-title font-editorial">Art That Speaks to You</h2>
              <p className="section-desc">
                Hand-selected masterwork canvases and intricate handmade clay pieces that transform any space.
              </p>
            </div>
            <Link to="/paintings" className="btn btn-primary btn-sm">
              <span>Explore Canvas Hall</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="spotlight-showcase-grid">
            {/* Large Featured Artwork Editorial Presentation */}
            <div className="spotlight-main-card">
              <div className="spotlight-img-wrap">
                <img
                  src={spotlightProduct.image}
                  alt={spotlightProduct.name}
                  className="spotlight-img"
                />
                <span className="spotlight-curator-badge">Curator's Choice</span>
              </div>
              <div className="spotlight-content">
                <div className="spotlight-eyebrow">{spotlightProduct.category} · Original Acrylic</div>
                <h3 className="spotlight-title font-editorial">{spotlightProduct.name}</h3>
                <p className="spotlight-description">
                  {spotlightProduct.description}
                </p>
                <div className="spotlight-meta-row">
                  <div className="spotlight-rating">
                    <Star size={16} fill="var(--champagne-gold)" color="var(--champagne-gold)" />
                    <span>{spotlightProduct.rating}</span>
                    <span className="review-count">({spotlightProduct.reviewsCount} reviews)</span>
                  </div>
                  <div className="spotlight-price">{formatPrice(spotlightProduct.price)}</div>
                </div>
                <div className="spotlight-actions">
                  <Link to={`/product/${spotlightProduct.id}`} className="btn btn-primary">
                    <span>Discover the Collection</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Supporting Smaller Curated Cards */}
            <div className="spotlight-supporting-column">
              {supportingCurated.map((item) => (
                <Link to={`/product/${item.id}`} key={item.id} className="spotlight-small-card">
                  <img src={item.image} alt={item.name} className="small-card-thumb" />
                  <div className="small-card-details">
                    <span className="small-card-cat">{item.subcategory || item.category}</span>
                    <h4 className="small-card-name">{item.name}</h4>
                    <div className="small-card-price-row">
                      <span className="price-bold">{formatPrice(item.price)}</span>
                      {item.originalPrice && (
                        <span className="price-struck">{formatPrice(item.originalPrice)}</span>
                      )}
                    </div>
                  </div>
                  <div className="small-card-arrow">
                    <ArrowRight size={16} />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5. TRENDING ARTWORK / MOST-LOVED CREATIONS ================= */}
      <section className="section-wrapper bestsellers-section">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag" style={{ color: 'var(--royal-violet)' }}>Community Favorites</span>
              <h2 className="section-title font-editorial">Trending Artwork & Most-Loved</h2>
              <p className="section-desc">
                The most cherished paintings, drawings, and desk toppers across the ARTIVA community.
              </p>
            </div>
            <Link to="/shop" className="btn btn-secondary">
              <span>View All Trending</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="product-grid">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. ARTIST SPOTLIGHT ================= */}
      <section className="section-wrapper artist-spotlight-section" style={{ background: '#FFFFFF', padding: '4.5rem 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
            <span className="section-tag text-gold">The Creative Hands</span>
            <h2 className="section-title font-editorial">Artist Spotlight</h2>
            <p className="section-desc">
              Meet the independent artisans and painters whose patient hours bring every ARTIVA creation to life.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {FEATURED_ARTISTS.map((artist) => (
              <div 
                key={artist.id}
                style={{
                  background: 'var(--warm-ivory)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '20px',
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1.25rem' }}>
                  <img 
                    src={artist.image} 
                    alt={artist.name} 
                    style={{ width: '70px', height: '70px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--champagne-gold)' }}
                  />
                  <div>
                    <h3 className="font-editorial" style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--midnight-plum)', margin: 0 }}>
                      {artist.name}
                    </h3>
                    <p style={{ margin: '2px 0 0 0', fontSize: '0.82rem', color: 'var(--royal-violet)', fontWeight: 700 }}>
                      {artist.role}
                    </p>
                    <span style={{ fontSize: '0.75rem', color: 'var(--muted-slate)' }}>{artist.city}</span>
                  </div>
                </div>

                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', lineHeight: 1.6, flex: 1, marginBottom: '1.25rem' }}>
                  "{artist.bio}"
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
                  {artist.specialties.map((spec, i) => (
                    <span key={i} style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', padding: '0.25rem 0.65rem', borderRadius: '14px', fontSize: '0.74rem', color: 'var(--charcoal)', fontWeight: 600 }}>
                      {spec}
                    </span>
                  ))}
                </div>

                <Link to={artist.link} className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }}>
                  <span>View {artist.artworksCount}+ Works</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 7. BRAND STORYTELLING: MADE WITH IMAGINATION. COLLECTED WITH LOVE. ================= */}
      <section className="section-wrapper brand-story-section">
        <div className="container">
          <div className="brand-story-grid">
            {/* Visual Studio Photograph */}
            <div className="brand-story-visual">
              <div className="story-image-frame">
                <img
                  src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&auto=format&fit=crop&q=80"
                  alt="Inside the ARTIVA Artisan Studio"
                  className="story-image"
                />
              </div>
              <div className="story-floating-stat">
                <Sparkles size={16} color="var(--champagne-gold)" />
                <div>
                  <strong>Artisan Made</strong>
                  <span>Every detail touched by hand</span>
                </div>
              </div>
            </div>

            {/* Emotional Narrative Copy */}
            <div className="brand-story-text">
              <span className="section-tag text-gold">Our Creative Purpose</span>
              <h2 className="brand-story-title font-editorial">Made with Imagination. Collected with Love.</h2>
              <p className="brand-story-lead">
                ARTIVA 3D was founded on a simple belief: that genuine, handmade artwork possesses an emotional soul that mass-produced décor can never replicate.
              </p>
              <p className="brand-story-body">
                We bring together original drawings on fine textured cotton, rich canvas paintings, handmade polymer clay miniatures, personalized charms, and creative stationery. Each piece begins with pure imagination and hours of deliberate craftsmanship.
              </p>

              <div className="story-pillars">
                <div className="pillar-item">
                  <div className="pillar-dot"></div>
                  <div>
                    <h5>Original Craftsmanship</h5>
                    <p>Sketched, sculpted, and detailed by passionate independent artists.</p>
                  </div>
                </div>
                <div className="pillar-item">
                  <div className="pillar-dot"></div>
                  <div>
                    <h5>Thoughtfully Handmade</h5>
                    <p>Polymer clay baked with care, sealed with protective water-resistant glaze.</p>
                  </div>
                </div>
                <div className="pillar-item">
                  <div className="pillar-dot"></div>
                  <div>
                    <h5>Joyful Delivery</h5>
                    <p>Packaged in shock-resistant cushioned boxes ready for gift giving.</p>
                  </div>
                </div>
              </div>

              <div className="story-action">
                <Link to="/about" className="btn btn-primary">
                  <span>Discover Our Story</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 8. INTERACTIVE 3D ART EXPERIENCE ================= */}
      <section className="section-wrapper virtual-exhibition-section" aria-label="3D Virtual Art Exhibition">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag" style={{ color: 'var(--champagne-gold)' }}>Digital Promenade</span>
              <h2 className="section-title font-editorial" style={{ color: '#FFFFFF' }}>The Virtual Exhibition</h2>
              <p className="section-desc" style={{ color: '#C8C2D6' }}>
                Step into our interactive digital gallery. Explore curated creations in 3D perspective with spotlight illumination.
              </p>
            </div>
            <Link to="/art" className="btn btn-secondary" style={{ background: 'rgba(255,255,255,0.12)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}>
              <span>View Full Gallery</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Interactive 3D Promenade */}
          <ArtGallery3D products={featuredArtworks} />
        </div>
      </section>

      {/* ================= 9. INSTAGRAM-INSPIRED ART GALLERY ================= */}
      <section className="section-wrapper instagram-section" style={{ padding: '4rem 0' }}>
        <div className="container">
          <div className="section-header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '2.5rem' }}>
            <div className="section-title-wrap">
              <span className="section-tag" style={{ color: '#FF6B9A' }}>Studio Life & Highlights</span>
              <h2 className="section-title font-editorial">Art in the Wild</h2>
              <p className="section-desc">
                Follow our behind-the-scenes sculpting days, glazing experiments, and collector unwrappings.
              </p>
            </div>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#FF6B9A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <span>Follow @artiva.3d</span>
            </a>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.25rem' }}>
            {INSTA_GALLERY.map((post) => (
              <div 
                key={post.id}
                style={{
                  position: 'relative',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  aspectRatio: '1 / 1',
                  boxShadow: 'var(--shadow-sm)'
                }}
                className="insta-tile"
              >
                <img 
                  src={post.image} 
                  alt={post.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} 
                  loading="lazy"
                />
                <div 
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(33, 20, 47, 0.88) 0%, transparent 60%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '1rem',
                    color: '#FFFBF5',
                    opacity: 0.95
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--champagne-gold)', marginBottom: '0.2rem' }}>
                    <Heart size={13} fill="var(--champagne-gold)" />
                    <span>{post.likes}</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.78rem', fontWeight: 600, lineHeight: 1.3 }}>
                    {post.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 10. COLLECTOR REVIEWS ================= */}
      <section className="section-wrapper reviews-section" aria-label="Customer Reviews">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-tag text-gold">Collector Feedback</span>
              <h2 className="section-title font-editorial">What Collectors Say</h2>
              <p className="section-desc">
                Heartfelt experiences from art lovers and collectors across India.
              </p>
            </div>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((rev) => (
              <div key={rev.id} className="review-card">
                <div>
                  <div className="review-stars">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={15} fill="var(--champagne-gold)" color="var(--champagne-gold)" />
                    ))}
                  </div>
                  <h4 className="review-title font-editorial">"{rev.title}"</h4>
                  <p className="review-comment">"{rev.comment}"</p>
                </div>

                <div className="review-author">
                  <div className="author-info">
                    <h5>{rev.name}</h5>
                    <span>{rev.city} • Purchased {rev.productName}</span>
                  </div>
                  <div className="verified-badge">
                    <CheckCircle2 size={13} />
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 11. EXPANDABLE HOME FAQ SECTION ================= */}
      <section className="section-wrapper faq-home-section" style={{ background: 'var(--warm-ivory)', padding: '4.5rem 0', borderTop: '1px solid var(--border-color)' }}>
        <div className="container" style={{ maxWidth: '850px' }}>
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag" style={{ color: 'var(--royal-violet)' }}>Common Inquiries</span>
            <h2 className="section-title font-editorial">Frequently Asked Questions</h2>
            <p className="section-desc">
              Quick answers about shipping, packaging, durability, and coupon savings.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {homeFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid var(--border-color)',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1.2rem 1.4rem',
                      background: 'none',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      gap: '1rem'
                    }}
                    aria-expanded={isOpen}
                  >
                    <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--midnight-plum)' }}>
                      {faq.q}
                    </span>
                    <ChevronDown 
                      size={18} 
                      color="var(--royal-violet)" 
                      style={{ 
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        flexShrink: 0
                      }} 
                    />
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 1.4rem 1.25rem 1.4rem', color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.7, borderTop: '1px solid var(--border-light)' }}>
                      <p style={{ marginTop: '0.65rem', marginBottom: 0 }}>{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/faq" className="btn btn-secondary">
              <span>View All Questions & Answers</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 12. NEWSLETTER SUBSCRIPTION ================= */}
      <section className="container" style={{ margin: '4rem auto 5rem auto' }}>
        <NewsletterForm />
      </section>
    </div>
  );
};

export default Home;
