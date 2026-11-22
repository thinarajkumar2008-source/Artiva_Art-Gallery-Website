import React from 'react';
import { X, Check, Star, ShoppingBag, ArrowRight } from 'lucide-react';
import { formatPrice } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const ProductCompareModal = ({ isOpen, onClose, products = [], onRemoveProduct }) => {
  const { addToCart } = useCart();
  const { addToast } = useToast();

  if (!isOpen || !products || products.length === 0) return null;

  return (
    <div 
      className="drawer-backdrop" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Product Comparison"
    >
      <div 
        className="modal-panel" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '1000px',
          width: '95%',
          maxHeight: '90vh',
          overflowY: 'auto',
          background: '#FFFFFF',
          borderRadius: '24px',
          padding: '2rem',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        {/* Modal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
          <div>
            <h2 className="font-editorial" style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--midnight-plum)', margin: 0 }}>
              Compare Handcrafted Artworks
            </h2>
            <p style={{ color: 'var(--muted-slate)', fontSize: '0.88rem', margin: '4px 0 0 0' }}>
              Compare specifications, medium, dimensions, and craftsmanship side-by-side.
            </p>
          </div>
          <button 
            type="button" 
            className="drawer-close-btn" 
            onClick={onClose}
            aria-label="Close comparison"
          >
            <X size={18} />
          </button>
        </div>

        {/* Comparison Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
            <thead>
              <tr>
                <th style={{ width: '180px', padding: '1rem', background: 'var(--warm-ivory)', borderBottom: '2px solid var(--border-color)' }}>Feature</th>
                {products.map((p) => (
                  <th key={p.id} style={{ padding: '1rem', borderBottom: '2px solid var(--border-color)', minWidth: '200px', verticalAlign: 'top' }}>
                    <div style={{ position: 'relative' }}>
                      {onRemoveProduct && (
                        <button
                          type="button"
                          onClick={() => onRemoveProduct(p.id)}
                          style={{
                            position: 'absolute',
                            top: '-8px',
                            right: '-8px',
                            background: '#FFFFFF',
                            border: '1px solid var(--border-color)',
                            borderRadius: '50%',
                            width: '24px',
                            height: '24px',
                            display: 'grid',
                            placeItems: 'center',
                            cursor: 'pointer'
                          }}
                          title="Remove from comparison"
                        >
                          <X size={12} />
                        </button>
                      )}
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '12px', marginBottom: '0.6rem' }} 
                      />
                      <span className="font-editorial" style={{ fontSize: '1.05rem', fontWeight: 700, display: 'block', color: 'var(--midnight-plum)' }}>
                        {p.name}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: 'var(--charcoal)', background: 'var(--warm-ivory)', borderBottom: '1px solid var(--border-color)' }}>Price</td>
                {products.map(p => (
                  <td key={p.id} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '1.15rem', fontWeight: 800, color: 'var(--royal-violet)' }}>
                    {formatPrice(p.price)}
                    {p.originalPrice && (
                      <span style={{ fontSize: '0.82rem', textDecoration: 'line-through', color: 'var(--text-muted)', marginLeft: '6px' }}>
                        {formatPrice(p.originalPrice)}
                      </span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: 'var(--charcoal)', background: 'var(--warm-ivory)', borderBottom: '1px solid var(--border-color)' }}>Category</td>
                {products.map(p => (
                  <td key={p.id} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }}>
                    {p.subcategory || p.category}
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: 'var(--charcoal)', background: 'var(--warm-ivory)', borderBottom: '1px solid var(--border-color)' }}>Rating</td>
                {products.map(p => (
                  <td key={p.id} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--champagne-gold)' }}>
                      <Star size={15} fill="var(--champagne-gold)" />
                      <strong style={{ color: 'var(--charcoal)' }}>{p.rating || 4.9}</strong>
                      <span style={{ color: 'var(--muted-slate)', fontSize: '0.8rem' }}>({p.reviewsCount || 28})</span>
                    </div>
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: 'var(--charcoal)', background: 'var(--warm-ivory)', borderBottom: '1px solid var(--border-color)' }}>Material</td>
                {products.map(p => (
                  <td key={p.id} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {p.material || 'Polymer clay / Fine cotton art paper'}
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: 'var(--charcoal)', background: 'var(--warm-ivory)', borderBottom: '1px solid var(--border-color)' }}>Dimensions</td>
                {products.map(p => (
                  <td key={p.id} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-color)', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {p.dimensions || 'Handcrafted custom dimensions'}
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ padding: '0.85rem 1rem', fontWeight: 700, color: 'var(--charcoal)', background: 'var(--warm-ivory)', borderBottom: '1px solid var(--border-color)' }}>Stock Status</td>
                {products.map(p => (
                  <td key={p.id} style={{ padding: '0.85rem 1rem', borderBottom: '1px solid var(--border-color)' }}>
                    <span className={`badge ${p.stock > 0 ? 'badge-stock-in' : 'badge-stock-low'}`}>
                      {p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}
                    </span>
                  </td>
                ))}
              </tr>

              <tr>
                <td style={{ padding: '1rem', background: 'var(--warm-ivory)' }}>Action</td>
                {products.map(p => (
                  <td key={p.id} style={{ padding: '1rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        addToCart(p, 1);
                        addToast(`Added "${p.name}" to cart!`, 'success');
                      }}
                      style={{ width: '100%', justifyContent: 'center' }}
                    >
                      <ShoppingBag size={15} />
                      <span>Add to Cart</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductCompareModal;
