import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { cinematicNavigate } from '../utils/cinematicScroll';
import { LiquidNavbar, NimbusIcons } from '@/components/ui/liquid-glass-navbar';

export default function Navbar({ onOpenSearch }) {
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const inlineInputRef = useRef(null);

  const { bagCount, setIsDrawerOpen } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 35);
    };
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Global keyboard shortcut: Cmd+K / Ctrl+K opens instant search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (onOpenSearch) onOpenSearch();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onOpenSearch]);

  const liquidItems = useMemo(
    () => [
      { label: 'Home', icon: NimbusIcons.home, fx: 'glow', path: '/' },
      { label: 'Shop All', icon: NimbusIcons.hanger, fx: 'spin', path: '/collections' },
      { label: 'T-Shirts', icon: NimbusIcons.shirt, fx: 'wave', path: '/collections?category=T-Shirts' },
      { label: 'Hoodies', icon: NimbusIcons.hoodie, fx: 'pop', path: '/collections?category=Hoodies' },
      { label: 'New Drops', icon: NimbusIcons.spark, fx: 'plane', path: '/collections/new-arrivals' },
    ],
    []
  );

  const activeIndex = useMemo(() => {
    const fullPath = location.pathname + location.search;
    const exactIdx = liquidItems.findIndex((item) => item.path === fullPath);
    if (exactIdx !== -1) return exactIdx;
    if (location.pathname.startsWith('/collections/new-arrivals')) return 4;
    if (location.pathname.startsWith('/collections') || location.pathname.startsWith('/product')) return 1;
    return 0;
  }, [location.pathname, location.search, liquidItems]);

  const handleNavClick = (e, path) => {
    if (e && e.preventDefault) e.preventDefault();
    if (location.pathname + location.search === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    cinematicNavigate(navigate, path);
  };

  const handleOpenSearchInline = () => {
    setSearchExpanded(true);
    setTimeout(() => inlineInputRef.current?.focus(), 60);
  };

  const handleCloseSearchInline = () => {
    setSearchExpanded(false);
    setSearchQuery('');
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (onOpenSearch) {
      onOpenSearch(searchQuery);
    }
    handleCloseSearchInline();
  };

  // ─────────────────────────────────────────────────────────────────────────────
  // MOBILE VIEW: Top Bar scrolls away naturally; ONLY the navbar pill comes down!
  // ─────────────────────────────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <>
        {/* Mobile Static Top Header: Sits under HeadlineBar and scrolls away naturally */}
        <div className="velox-mobile-static-top-bar">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label="VELOX Home"
            className="velox-nav-logo-pill"
          >
            <span>VELOX</span>
            <span className="velox-nav-logo-dot" />
          </a>

          <div className="velox-nav-col-right">
            <a
              href="/login"
              onClick={(e) => handleNavClick(e, '/login')}
              className="velox-nav-signin-btn"
              aria-label="Member Login"
            >
              <User size={13} />
              <span className="velox-nav-login-text">Login</span>
            </a>

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="velox-nav-bag-btn"
              aria-label={`Shopping Bag with ${bagCount} items`}
            >
              <ShoppingBag size={13} />
              <span className="velox-nav-bag-count">{bagCount}</span>
            </button>
          </div>
        </div>

        {/* Mobile Floating Navbar Pill: ONLY this comes down when scrolling! */}
        <div className={`velox-mobile-floating-dock ${scrolled ? 'is-docked' : ''}`}>
          <div className="velox-unified-center-navbar">
            <LiquidNavbar
              tone="light"
              compact
              active={activeIndex}
              sound={false}
              items={liquidItems}
              onChange={(idx) => {
                const target = liquidItems[idx];
                if (target) handleNavClick(null, target.path);
              }}
            />

            <div className="velox-nav-divider" />

            <div className={`velox-nav-search-morph-box ${searchExpanded ? 'is-expanded' : ''}`}>
              {!searchExpanded ? (
                <button
                  type="button"
                  onClick={handleOpenSearchInline}
                  className="velox-nav-search-trigger-btn"
                  aria-label="Search clothing"
                  title="Search clothing"
                >
                  <Search size={14} className="velox-nav-search-icon" />
                </button>
              ) : (
                <form onSubmit={handleSearchSubmit} className="velox-nav-search-expanded-form">
                  <Search size={13} className="velox-nav-search-icon text-neutral-600" />
                  <input
                    ref={inlineInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') handleCloseSearchInline();
                    }}
                    placeholder="Search..."
                    className="velox-nav-inline-input"
                  />
                  <button
                    type="button"
                    onClick={handleCloseSearchInline}
                    className="velox-nav-search-close-x"
                    aria-label="Close search"
                  >
                    <X size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </>
    );
  }

  // ─────────────────────────────────────────────────────────────────────────────
  // DESKTOP VIEW: Dead-centered 3-column luxury glass header
  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <header className={`velox-floating-nav-container ${scrolled ? 'scrolled' : ''}`}>
      <div className="velox-nav-grid-wrapper">
        {/* Col 1: Frosted Glass VELOX Brand Logo Pill */}
        <div className="velox-nav-col-left">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            aria-label="VELOX Home"
            className="velox-nav-logo-pill"
          >
            <span>VELOX</span>
            <span className="velox-nav-logo-dot" />
          </a>
        </div>

        {/* Col 2: Dead-Centered Unified Navbar with Animated Search */}
        <div className="velox-nav-col-center">
          <div className="velox-unified-center-navbar">
            <LiquidNavbar
              tone="light"
              active={activeIndex}
              sound={false}
              items={liquidItems}
              onChange={(idx) => {
                const target = liquidItems[idx];
                if (target) handleNavClick(null, target.path);
              }}
            />

            <div className="velox-nav-divider" />

            {/* Animated Search: Starts as an icon, animates and expands into search bar on click */}
            <div className={`velox-nav-search-morph-box ${searchExpanded ? 'is-expanded' : ''}`}>
              {!searchExpanded ? (
                <button
                  type="button"
                  onClick={handleOpenSearchInline}
                  className="velox-nav-search-trigger-btn"
                  aria-label="Search clothing"
                  title="Search collection (⌘K)"
                >
                  <Search size={14} className="velox-nav-search-icon" />
                </button>
              ) : (
                <form onSubmit={handleSearchSubmit} className="velox-nav-search-expanded-form">
                  <Search size={13} className="velox-nav-search-icon text-neutral-600" />
                  <input
                    ref={inlineInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') handleCloseSearchInline();
                    }}
                    placeholder="Search clothes..."
                    className="velox-nav-inline-input"
                  />
                  <button
                    type="button"
                    onClick={handleCloseSearchInline}
                    className="velox-nav-search-close-x"
                    aria-label="Close search"
                  >
                    <X size={12} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Col 3: Member Login + Shopping Bag (NO BLACK COLOR ON BAG!) */}
        <div className="velox-nav-col-right">
          <a
            href="/login"
            onClick={(e) => handleNavClick(e, '/login')}
            className="velox-nav-signin-btn"
            aria-label="Member Login"
          >
            <User size={13} />
            <span className="velox-nav-login-text">Login</span>
          </a>

          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="velox-nav-bag-btn"
            aria-label={`Shopping Bag with ${bagCount} items`}
          >
            <ShoppingBag size={13} />
            <span className="velox-nav-bag-label">Bag</span>
            <span className="velox-nav-bag-count">{bagCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
