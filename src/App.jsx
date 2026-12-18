import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { CartProvider } from './context/CartContext';
import HeadlineBar from './components/HeadlineBar';
import Navbar from './components/Navbar';
import InquiryDrawer from './components/InquiryDrawer';
import Footer from './components/Footer';
import { VeloxTestimonialsSection } from '@/components/ui/3d-testimonails';
import { Search, X } from 'lucide-react';
import { initSmoothScroll } from './utils/motion';
import './styles/velox-system.css';

// Direct synchronous page imports to eliminate route-switch flashes & suspense flickers
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import AdminPage from './pages/AdminPage';

function PageFallback() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'var(--font-display)',
        fontSize: '1.25rem',
        letterSpacing: '0.2em',
        textTransform: 'uppercase',
        color: 'var(--velox-stone)',
      }}
    >
      VELOX
    </div>
  );
}

// Auto-scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Global Quick Search Modal with Frosted Glass & Visible Website Blur
function SearchModal({ isOpen, onClose, initialQuery = '' }) {
  const [query, setQuery] = useState(initialQuery);
  const { products } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (initialQuery) setQuery(initialQuery);
  }, [initialQuery]);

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

  const matches = query.trim()
    ? products.filter(
        (p) =>
          p.title?.toLowerCase().includes(query.toLowerCase()) ||
          p.category?.toLowerCase().includes(query.toLowerCase()) ||
          p.description?.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelect = (slug) => {
    onClose();
    setQuery('');
    navigate(`/product/${slug}`);
  };

  const trendingTags = [
    { label: '🔥 Heavyweight Hoodies', q: 'Hoodie' },
    { label: '✦ 280 GSM T-Shirts', q: 'T-Shirt' },
    { label: '⚡ New Arrivals', q: 'Arrival' },
    { label: '★ Best Sellers', q: 'Best' },
    { label: '✦ Onyx Black', q: 'Black' },
  ];

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(10, 10, 10, 0.42)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '5rem 1.25rem 2rem',
        animation: 'veloxFadeIn 0.2s ease-out',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(30px)',
          WebkitBackdropFilter: 'blur(30px)',
          width: '100%',
          maxWidth: '42rem',
          borderRadius: '20px',
          boxShadow: '0 25px 70px -15px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(10, 10, 10, 0.08)',
          overflow: 'hidden',
          transition: 'all 0.3s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.15rem 1.4rem',
            borderBottom: '1px solid rgba(10, 10, 10, 0.08)',
            gap: '0.85rem',
          }}
        >
          <Search size={20} color="#0A0A0A" />
          <input
            type="text"
            autoFocus
            placeholder="Search hoodies, t-shirts, colors..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              fontSize: '1.05rem',
              fontWeight: 500,
              background: 'transparent',
              fontFamily: 'inherit',
              color: '#0A0A0A',
            }}
          />
          {query.trim() && (
            <button
              onClick={() => setQuery('')}
              style={{
                background: '#E4E4E7',
                border: 'none',
                borderRadius: '50%',
                width: '1.6rem',
                height: '1.6rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#52525B',
              }}
            >
              <X size={13} />
            </button>
          )}
          <button
            onClick={onClose}
            style={{
              background: '#0A0A0A',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9999px',
              padding: '0.35rem 0.75rem',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.04em',
              cursor: 'pointer',
            }}
          >
            ESC
          </button>
        </div>

        {/* Content Area */}
        <div style={{ maxHeight: '26rem', overflowY: 'auto', padding: '1rem 1.25rem' }}>
          {query.trim() ? (
            matches.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '2.5rem 1rem', color: '#71717A' }}>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#18181B', marginBottom: '0.35rem' }}>
                  No clothes found for "{query}"
                </p>
                <p style={{ fontSize: '0.82rem' }}>Try searching for "Hoodie", "T-Shirt", or "Black"</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#71717A', marginBottom: '0.25rem' }}>
                  Found {matches.length} matching {matches.length === 1 ? 'item' : 'items'}
                </span>
                {matches.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => handleSelect(p.slug)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.75rem',
                      borderRadius: '12px',
                      cursor: 'pointer',
                      background: 'rgba(244, 244, 245, 0.65)',
                      border: '1px solid rgba(10, 10, 10, 0.05)',
                      transition: 'all 0.18s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#FFFFFF';
                      e.currentTarget.style.transform = 'translateX(4px)';
                      e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.06)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(244, 244, 245, 0.65)';
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <img
                      src={p.images?.[0] || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80'}
                      alt=""
                      style={{ width: '3.2rem', height: '3.8rem', objectFit: 'cover', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.08)' }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0A0A0A', marginBottom: '0.15rem' }}>
                        {p.title}
                      </h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#52525B', textTransform: 'uppercase' }}>
                          {p.category}
                        </span>
                        <span style={{ fontSize: '0.68rem', color: '#16A34A', fontWeight: 700, background: 'rgba(22, 163, 74, 0.1)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                          In Stock
                        </span>
                      </div>
                    </div>
                    <span style={{ fontWeight: 800, fontSize: '0.98rem', color: '#0A0A0A' }}>
                      {p.currency || 'PKR'} {p.price?.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
            )
          ) : (
            /* Rich Non-Empty State with Clickable Suggestions & Trending Picks */
            <div>
              {/* Popular Search Suggestions */}
              <div style={{ marginBottom: '1.35rem' }}>
                <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#71717A', marginBottom: '0.65rem' }}>
                  Popular Searches
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {trendingTags.map((tag) => (
                    <button
                      key={tag.label}
                      type="button"
                      onClick={() => setQuery(tag.q)}
                      style={{
                        padding: '0.45rem 0.85rem',
                        borderRadius: '9999px',
                        background: '#F4F4F5',
                        border: '1px solid rgba(10, 10, 10, 0.08)',
                        color: '#0A0A0A',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#0A0A0A';
                        e.currentTarget.style.color = '#FFFFFF';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#F4F4F5';
                        e.currentTarget.style.color = '#0A0A0A';
                      }}
                    >
                      {tag.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Trending Items Preview */}
              <div>
                <span style={{ display: 'block', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#71717A', marginBottom: '0.65rem' }}>
                  Trending Fits
                </span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.65rem' }}>
                  {products.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleSelect(item.slug)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.65rem',
                        padding: '0.55rem',
                        borderRadius: '10px',
                        background: 'rgba(244, 244, 245, 0.65)',
                        border: '1px solid rgba(10, 10, 10, 0.06)',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#FFFFFF';
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 6px 18px rgba(0,0,0,0.06)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(244, 244, 245, 0.65)';
                        e.currentTarget.style.transform = 'none';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      <img
                        src={item.images?.[0] || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80'}
                        alt=""
                        style={{ width: '2.5rem', height: '3rem', objectFit: 'cover', borderRadius: '6px' }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#0A0A0A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#52525B' }}>
                          {item.currency || 'PKR'} {item.price?.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function MainLayout() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const isUtilityRoute =
    location.pathname.startsWith('/monadmin') || location.pathname.startsWith('/login');

  useEffect(() => {
    const cleanup = initSmoothScroll();
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      <HeadlineBar />
      <Navbar onOpenSearch={() => setIsSearchOpen(true)} />

      <div className="velox-main-content" style={{ flex: 1, position: 'relative', zIndex: 10, backgroundColor: 'var(--background)' }}>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/collections" element={<CollectionPage />} />
            <Route path="/collections/:slug" element={<CollectionPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/monadmin" element={<AdminPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </div>

      {!isUtilityRoute && <VeloxTestimonialsSection />}

      <InquiryDrawer />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <CartProvider>
        <BrowserRouter>
          <MainLayout />
        </BrowserRouter>
      </CartProvider>
    </StoreProvider>
  );
}
