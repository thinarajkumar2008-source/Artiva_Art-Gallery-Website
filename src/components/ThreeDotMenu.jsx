import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  X,
  Home,
  Palette,
  Image as ImageIcon,
  Sparkles,
  Smile,
  Zap,
  KeyRound,
  PenTool,
  Grid,
  Heart,
  Package,
  Info,
  Mail,
  HelpCircle,
  User,
  LogIn,
  UserPlus,
  ChevronRight,
  Compass
} from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';

// 4 Organized Navigation Sections as requested
const MENU_SECTIONS = [
  {
    title: 'DISCOVER',
    items: [
      { label: 'Home', path: '/', icon: Home },
      { label: 'Shop', path: '/shop', icon: Grid },
      { label: 'Art Gallery', path: '/art', icon: Palette },
      { label: 'Paintings', path: '/paintings', icon: ImageIcon },
      { label: 'Clay Art', path: '/clay', icon: Sparkles }
    ]
  },
  {
    title: 'COLLECTIONS',
    items: [
      { label: 'Small Clay Art', path: '/clay/small', icon: Smile },
      { label: 'Anime Clay Art', path: '/clay/anime', icon: Zap },
      { label: 'Cartoon Clay Art', path: '/clay/cartoon', icon: Smile },
      { label: 'Keychains', path: '/clay/keychain', icon: KeyRound },
      { label: 'Designer Pens & Pencils', path: '/clay/pen-pencil', icon: PenTool }
    ]
  },
  {
    title: 'MY ACCOUNT',
    items: [
      { label: 'Login', path: '/login', icon: LogIn },
      { label: 'Register', path: '/register', icon: UserPlus },
      { label: 'Favorites', path: '/favorites', icon: Heart, badge: true },
      { label: 'Orders', path: '/orders', icon: Package },
      { label: 'Profile', path: '/profile', icon: User }
    ]
  },
  {
    title: 'INFORMATION',
    items: [
      { label: 'About Us', path: '/about', icon: Info },
      { label: 'Contact', path: '/contact', icon: Mail },
      { label: 'FAQ', path: '/faq', icon: HelpCircle }
    ]
  }
];

const ThreeDotMenu = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { favoritesCount } = useFavorites();
  const { user } = useAuth();

  // Close drawer when route changes
  useEffect(() => {
    if (isOpen) {
      onClose();
    }
  }, [location.pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      className="drawer-backdrop" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu Drawer"
    >
      <div 
        className="drawer-panel" 
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '360px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: '#FFFFFF'
        }}
      >
        {/* Drawer Header */}
        <div className="drawer-header" style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)' }}>
          <div className="drawer-title" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img 
              src="/logo.png" 
              alt="ARTIVA 3D" 
              style={{ width: '36px', height: '36px', objectFit: 'cover', borderRadius: '10px', border: '1px solid var(--border-gold)' }}
            />
            <div>
              <span className="font-editorial" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--midnight-plum)', display: 'block', lineHeight: 1.1 }}>
                ARTIVA 3D
              </span>
              <span style={{ fontSize: '0.72rem', color: 'var(--muted-slate)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                Art Beyond Imagination
              </span>
            </div>
          </div>
          <button 
            type="button" 
            className="drawer-close-btn" 
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* User quick status banner if logged in */}
        {user && (
          <div style={{ padding: '0.75rem 1.5rem', background: 'var(--soft-blush)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
            <span style={{ color: 'var(--midnight-plum)', fontWeight: 600 }}>Welcome, {user.name || 'Art Collector'}</span>
            <NavLink to="/profile" onClick={onClose} style={{ color: 'var(--royal-violet)', fontWeight: 700, fontSize: '0.78rem' }}>View Profile</NavLink>
          </div>
        )}

        {/* Navigation Sections List */}
        <div className="drawer-content" style={{ flex: 1, overflowY: 'auto', padding: '1rem 1.25rem' }}>
          {MENU_SECTIONS.map((section) => (
            <div key={section.title} style={{ marginBottom: '1.4rem' }}>
              <div 
                style={{ 
                  fontSize: '0.72rem', 
                  fontWeight: 800, 
                  letterSpacing: '0.12em', 
                  color: 'var(--royal-violet)', 
                  textTransform: 'uppercase', 
                  marginBottom: '0.5rem', 
                  paddingLeft: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <span>{section.title}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isFav = item.badge;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) => `drawer-nav-item ${isActive ? 'active' : ''}`}
                      onClick={onClose}
                    >
                      <Icon className="nav-item-icon" size={17} />
                      <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>{item.label}</span>
                      {isFav && favoritesCount > 0 && (
                        <span className="badge-pill" style={{ marginLeft: 'auto', marginRight: '0.5rem' }}>
                          {favoritesCount}
                        </span>
                      )}
                      <ChevronRight size={14} style={{ marginLeft: isFav && favoritesCount > 0 ? 0 : 'auto', opacity: 0.5 }} />
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Drawer Footer Info */}
        <div style={{ padding: '1rem 1.25rem', background: 'var(--warm-ivory)', borderTop: '1px solid var(--border-color)', fontSize: '0.78rem', color: 'var(--muted-slate)' }}>
          <p className="font-editorial" style={{ fontWeight: 700, color: 'var(--midnight-plum)', fontSize: '0.9rem', marginBottom: '2px' }}>
            ARTIVA 3D
          </p>
          <p style={{ margin: 0 }}>Discover Art. Collect Creativity. Share Happiness.</p>
        </div>
      </div>
    </div>
  );
};

export default ThreeDotMenu;
