import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  MapPin, 
  Package, 
  Heart, 
  LogOut, 
  ShieldCheck, 
  Sparkles, 
  Edit3, 
  Check, 
  ArrowRight,
  Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFavorites } from '../context/FavoritesContext';
import { useToast } from '../context/ToastContext';

const Profile = () => {
  const { user, logout } = useAuth();
  const { favoritesCount } = useFavorites();
  const { addToast } = useToast();
  const navigate = useNavigate();

  // Local editable address state
  const [isEditingAddress, setIsEditingAddress] = useState(false);
  const [address, setAddress] = useState({
    street: '42 Artisans Avenue, Creative Colony',
    city: 'Chennai',
    state: 'Tamil Nadu',
    pincode: '600001',
    phone: '+91 9344183833'
  });

  if (!user) {
    return (
      <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
        <div className="empty-state" style={{ maxWidth: '480px', margin: '0 auto', background: '#FFFFFF', padding: '3rem 2rem', borderRadius: '20px', boxShadow: 'var(--shadow-md)' }}>
          <div className="empty-state-icon" style={{ background: 'var(--royal-violet-light)', color: 'var(--royal-violet)' }}>
            <User size={36} />
          </div>
          <h2 className="font-editorial" style={{ fontSize: '2rem', color: 'var(--midnight-plum)', marginBottom: '0.75rem' }}>
            Account Sign-In
          </h2>
          <p style={{ color: 'var(--muted-slate)', marginBottom: '1.75rem', lineHeight: 1.6 }}>
            Please sign in to view your collector profile, manage delivery addresses, and track your handcrafted art orders.
          </p>
          <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center' }}>
            <Link to="/login" className="btn btn-primary">
              <span>Sign In</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/register" className="btn btn-secondary">
              <span>Create Account</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveAddress = (e) => {
    e.preventDefault();
    setIsEditingAddress(false);
    addToast('Default delivery address updated successfully!', 'success');
  };

  const handleLogout = () => {
    logout();
    addToast('Successfully signed out of your account.', 'info');
    navigate('/');
  };

  return (
    <div className="profile-page container" style={{ padding: '3rem 1.5rem 5rem 1.5rem', maxWidth: '1000px' }}>
      {/* Header Profile Badge */}
      <div 
        style={{ 
          background: 'linear-gradient(135deg, var(--midnight-plum) 0%, #3C1E62 100%)', 
          color: '#FFFBF5', 
          borderRadius: '24px', 
          padding: '2.5rem', 
          marginBottom: '2.5rem',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <img 
            src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}`}
            alt={user.name} 
            style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid var(--champagne-gold)', background: '#FFFFFF' }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="font-editorial" style={{ fontSize: '1.8rem', fontWeight: 800 }}>{user.name}</span>
              <span style={{ background: 'rgba(215, 183, 120, 0.25)', color: 'var(--champagne-gold)', padding: '0.2rem 0.6rem', borderRadius: '20px', fontSize: '0.72rem', fontWeight: 700 }}>
                {user.role || 'Art Collector'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#E4DCED', fontSize: '0.9rem' }}>
              <Mail size={14} />
              <span>{user.email}</span>
            </div>
          </div>
        </div>

        <button 
          type="button" 
          onClick={handleLogout}
          className="btn btn-secondary"
          style={{ background: 'rgba(255, 255, 255, 0.12)', color: '#FFFBF5', borderColor: 'rgba(255, 255, 255, 0.3)' }}
        >
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Grid of Profile Features */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {/* Orders Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '18px', padding: '1.8rem', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--royal-violet-light)', display: 'grid', placeItems: 'center', color: 'var(--royal-violet)' }}>
              <Package size={22} />
            </div>
            <Link to="/orders" style={{ fontSize: '0.85rem', color: 'var(--royal-violet)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <h3 className="font-editorial" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--midnight-plum)', marginBottom: '0.35rem' }}>
            My Orders
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted-slate)', lineHeight: 1.5, margin: 0 }}>
            Track order status, view packing confirmation, and access delivery history.
          </p>
        </div>

        {/* Favorites Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '18px', padding: '1.8rem', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(255, 107, 154, 0.12)', display: 'grid', placeItems: 'center', color: '#FF6B9A' }}>
              <Heart size={22} />
            </div>
            <Link to="/favorites" style={{ fontSize: '0.85rem', color: '#FF6B9A', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
              View Wishlist <ArrowRight size={14} />
            </Link>
          </div>
          <h3 className="font-editorial" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--midnight-plum)', marginBottom: '0.35rem' }}>
            Wishlist & Favorites
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted-slate)', lineHeight: 1.5, margin: 0 }}>
            {favoritesCount} saved creation{favoritesCount === 1 ? '' : 's'} waiting in your collection.
          </p>
        </div>

        {/* Studio Perks Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '18px', padding: '1.8rem', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'var(--champagne-gold-light)', display: 'grid', placeItems: 'center', color: 'var(--champagne-gold-hover)' }}>
              <Sparkles size={22} />
            </div>
            <span style={{ fontSize: '0.78rem', background: 'var(--royal-violet-light)', color: 'var(--royal-violet)', padding: '0.2rem 0.5rem', borderRadius: '6px', fontWeight: 700 }}>Active</span>
          </div>
          <h3 className="font-editorial" style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--midnight-plum)', marginBottom: '0.35rem' }}>
            VIP Collector Coupons
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--muted-slate)', lineHeight: 1.5, margin: 0 }}>
            Use code <strong>ARTIVA10</strong> for 10% off or <strong>CREATIVE50</strong> for ₹50 off.
          </p>
        </div>
      </div>

      {/* Saved Delivery Address Section */}
      <div style={{ background: '#FFFFFF', border: '1px solid var(--border-color)', borderRadius: '20px', padding: '2rem', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.2rem', paddingBottom: '0.8rem', borderBottom: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={20} color="var(--royal-violet)" />
            <h3 className="font-editorial" style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--midnight-plum)', margin: 0 }}>
              Primary Delivery Address
            </h3>
          </div>
          {!isEditingAddress && (
            <button 
              type="button" 
              onClick={() => setIsEditingAddress(true)}
              className="btn btn-secondary btn-sm"
            >
              <Edit3 size={14} />
              <span>Edit Address</span>
            </button>
          )}
        </div>

        {isEditingAddress ? (
          <form onSubmit={handleSaveAddress} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--charcoal)' }}>Street Address</label>
              <input 
                type="text" 
                value={address.street} 
                onChange={(e) => setAddress({ ...address, street: e.target.value })} 
                required 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--charcoal)' }}>City</label>
              <input 
                type="text" 
                value={address.city} 
                onChange={(e) => setAddress({ ...address, city: e.target.value })} 
                required 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--charcoal)' }}>State</label>
              <input 
                type="text" 
                value={address.state} 
                onChange={(e) => setAddress({ ...address, state: e.target.value })} 
                required 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--charcoal)' }}>PIN Code (6 Digits)</label>
              <input 
                type="text" 
                pattern="[0-9]{6}" 
                value={address.pincode} 
                onChange={(e) => setAddress({ ...address, pincode: e.target.value })} 
                required 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 700, marginBottom: '0.35rem', color: 'var(--charcoal)' }}>Contact Phone</label>
              <input 
                type="tel" 
                value={address.phone} 
                onChange={(e) => setAddress({ ...address, phone: e.target.value })} 
                required 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)' }}
              />
            </div>
            <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '0.8rem', marginTop: '0.5rem' }}>
              <button type="submit" className="btn btn-primary">
                <Check size={16} />
                <span>Save Address</span>
              </button>
              <button type="button" onClick={() => setIsEditingAddress(false)} className="btn btn-secondary">
                <span>Cancel</span>
              </button>
            </div>
          </form>
        ) : (
          <div style={{ color: 'var(--charcoal)', lineHeight: 1.7, fontSize: '0.95rem' }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{address.street}</p>
            <p style={{ margin: 0 }}>{address.city}, {address.state} — {address.pincode}</p>
            <p style={{ margin: '0.35rem 0 0 0', color: 'var(--muted-slate)', fontSize: '0.88rem' }}>Phone: {address.phone}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
