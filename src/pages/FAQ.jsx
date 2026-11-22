import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  HelpCircle, 
  ChevronDown, 
  Package, 
  Truck, 
  ShieldCheck, 
  Sparkles, 
  Tag, 
  ArrowRight,
  MessageCircle
} from 'lucide-react';

export const FAQ_DATA = [
  {
    category: 'Art & Craftsmanship',
    icon: Sparkles,
    questions: [
      {
        q: 'What makes ARTIVA handmade creations and paintings unique?',
        a: 'Every item in our collection is an authentic original, crafted by hand in our studio. Paintings are created using premium artist-grade acrylic and oil on textured canvas. Clay sculptures are sculpted individually with polymer clay, baked with precision, hand-painted, and coated with a protective water-resistant glaze.'
      },
      {
        q: 'Can polymer clay miniatures withstand water and sunlight?',
        a: 'Yes. Our polymer clay pieces are cured at controlled temperatures and finished with dual layers of protective UV-resistant matte or gloss glaze. While they are moisture-resistant and durable for desk display or bag charms, we recommend keeping them away from prolonged submersion in water or direct heat sources.'
      },
      {
        q: 'Do you accept custom artwork commissions or personalized clay charms?',
        a: 'Yes! We frequently take custom orders for personalized anime chibi figures, custom pet figurines, name-embossed keychains, and tailored canvas dimensions. Please reach out through our Contact page with your concept.'
      }
    ]
  },
  {
    category: 'Packaging & Shipping',
    icon: Package,
    questions: [
      {
        q: 'How are delicate clay pieces and framed artworks packaged?',
        a: 'We take packaging very seriously. Every fragile sculpture is wrapped in moisture-proof tissue, nestled inside custom shock-absorbent multi-layer air cushioning, and housed within rigid corrugated gift-ready presentation boxes. Paintings feature corner edge guards and archival protective film.'
      },
      {
        q: 'What are your delivery timelines and shipping charges across India?',
        a: 'We ship across all pin codes in India. Standard delivery typically takes 4–6 business days. Express metro delivery arrives in 2–3 business days. Delivery is completely FREE for all orders above ₹999; for smaller orders, a flat nominal delivery fee of ₹49 applies.'
      }
    ]
  },
  {
    category: 'Orders, Discounts & Technology',
    icon: Tag,
    questions: [
      {
        q: 'What coupon codes can I use at checkout?',
        a: 'You can apply "ARTIVA10" for a 10% discount on any order with no minimum spend, or "CREATIVE50" for an instant ₹50 off on orders of ₹499 or more.'
      },
      {
        q: 'How do the 3D Virtual Gallery and Imperial Dragon features work?',
        a: 'ARTIVA features real-time WebGL and Three.js 3D experiences. You can interact with paintings in our 3D Virtual Promenade, rotate products 360 degrees on product pages, and enjoy our celestial Imperial Dragon which gracefully swims behind your cursor on the homepage. All 3D components feature smooth fallbacks for touch devices and respect reduced-motion settings.'
      },
      {
        q: 'What happens if my artwork arrives damaged?',
        a: 'In the rare event of transit damage, simply contact us via WhatsApp (+91 9344183833) or email within 48 hours of delivery with photos of the package. We will immediately dispatch a free replacement or issue a full refund.'
      }
    ]
  }
];

const FAQ = () => {
  const [openItems, setOpenItems] = useState({ '0-0': true, '1-0': true, '2-0': true });

  const toggleItem = (catIdx, qIdx) => {
    const key = `${catIdx}-${qIdx}`;
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="faq-page">
      {/* Editorial Header */}
      <section className="page-header-banner" style={{ background: 'linear-gradient(135deg, var(--midnight-plum) 0%, #351754 100%)', color: '#FFFBF5', padding: '4.5rem 1.5rem', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(215, 183, 120, 0.2)', color: 'var(--champagne-gold)', padding: '0.35rem 0.9rem', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.08em', marginBottom: '1rem' }}>
            <HelpCircle size={14} />
            <span>HELP & GUIDANCE</span>
          </div>
          <h1 className="font-editorial" style={{ fontSize: 'clamp(2.4rem, 5vw, 3.5rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.15 }}>
            Frequently Asked Questions
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#E2DAEB', maxWidth: '650px', margin: '0 auto', lineHeight: 1.6 }}>
            Everything you need to know about our handmade craftsmanship, packaging, shipping, 3D experiences, and customer guarantees.
          </p>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="container" style={{ maxWidth: '900px', margin: '3.5rem auto 5rem auto', padding: '0 1.5rem' }}>
        {FAQ_DATA.map((group, catIdx) => {
          const Icon = group.icon;
          return (
            <div key={group.category} style={{ marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.2rem', paddingBottom: '0.6rem', borderBottom: '2px solid var(--border-color)' }}>
                <Icon size={20} color="var(--royal-violet)" />
                <h2 className="font-editorial" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--midnight-plum)', margin: 0 }}>
                  {group.category}
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {group.questions.map((item, qIdx) => {
                  const isOpen = !!openItems[`${catIdx}-${qIdx}`];
                  return (
                    <div 
                      key={qIdx}
                      style={{
                        background: '#FFFFFF',
                        border: '1px solid var(--border-color)',
                        borderRadius: '14px',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-sm)',
                        transition: 'all 0.25s ease'
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => toggleItem(catIdx, qIdx)}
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
                        <span style={{ fontSize: '1.02rem', fontWeight: 600, color: 'var(--midnight-plum)' }}>
                          {item.q}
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
                        <div style={{ padding: '0 1.4rem 1.3rem 1.4rem', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.7, borderTop: '1px solid var(--border-light)' }}>
                          <p style={{ marginTop: '0.75rem', marginBottom: 0 }}>{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Direct Help Callout */}
        <div style={{ marginTop: '3.5rem', background: 'var(--soft-blush)', border: '1px solid rgba(255, 107, 154, 0.3)', borderRadius: '18px', padding: '2rem', textAlign: 'center' }}>
          <h3 className="font-editorial" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--midnight-plum)', marginBottom: '0.5rem' }}>
            Still have questions? We're here to help.
          </h3>
          <p style={{ color: 'var(--muted-slate)', marginBottom: '1.5rem' }}>
            Speak directly with our studio artists or support team via phone or email.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary">
              <MessageCircle size={16} />
              <span>Contact Us</span>
            </Link>
            <a href="tel:9344183833" className="btn btn-secondary">
              <span>Call +91 9344183833</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
