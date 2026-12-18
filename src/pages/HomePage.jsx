import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  SlidersHorizontal,
  ShieldCheck,
  Layers,
  Ruler,
  ArrowUpRight,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useStore } from '../context/StoreContext';
import HeroCampaign from '../components/HeroCampaign';
import CategoryGrid from '../components/CategoryGrid';
import ProductCard from '../components/ProductCard';
import SignatureBundle from '../components/SignatureBundle';
import ClothingRailHero, { RAIL_DEMO_ITEMS } from '@/components/ui/product-rail-gallery';
import { cinematicNavigate, cinematicScrollTo } from '../utils/cinematicScroll';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const navigate = useNavigate();
  const { products, collections, settings } = useStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [openFaq, setOpenFaq] = useState(0);

  const catalogRef = useRef(null);
  const lookbookTrackRef = useRef(null);
  const lookbookSectionRef = useRef(null);
  const craftRef = useRef(null);

  // Smooth Horizontal Lookbook Drag & Arrow Scrolling
  const isLookbookDragging = useRef(false);
  const dragStartX = useRef(0);
  const scrollStartLeft = useRef(0);

  const handleLookbookMouseDown = (e) => {
    if (!lookbookTrackRef.current) return;
    isLookbookDragging.current = true;
    dragStartX.current = e.pageX - lookbookTrackRef.current.offsetLeft;
    scrollStartLeft.current = lookbookTrackRef.current.scrollLeft;
  };

  const handleLookbookMouseMove = (e) => {
    if (!isLookbookDragging.current || !lookbookTrackRef.current) return;
    e.preventDefault();
    const x = e.pageX - lookbookTrackRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.6;
    lookbookTrackRef.current.scrollLeft = scrollStartLeft.current - walk;
  };

  const handleLookbookMouseUp = () => {
    isLookbookDragging.current = false;
  };

  const handleLookbookScroll = (dir) => {
    if (!lookbookTrackRef.current) return;
    const offset = dir === 'left' ? -360 : 360;
    lookbookTrackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const featuredProduct = products.find((p) => p.featured) || products[0];

  const categories = useMemo(() => {
    const set = new Set(['All']);
    products.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [products]);

  const displayedProducts = useMemo(() => {
    let list =
      activeCategory === 'All'
        ? [...products]
        : products.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') {
      list.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => (b.price || 0) - (a.price || 0));
    }
    return list;
  }, [products, activeCategory, sortBy]);

  // GSAP Camera Scroll Choreography
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Product Cards Glide-In on Scroll
      if (catalogRef.current) {
        const cards = catalogRef.current.querySelectorAll('.velox-lux-card');
        gsap.fromTo(
          cards,
          { y: 42, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.65,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: catalogRef.current,
              start: 'top 86%',
            },
          }
        );
      }

      // 2. Trust & FAQ Reveal
      if (craftRef.current) {
        const blocks = craftRef.current.querySelectorAll('.velox-craft-reveal');
        gsap.fromTo(
          blocks,
          { y: 36, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: craftRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [displayedProducts]);

  const faqs = [
    {
      question: 'How do I place an order on VELOX?',
      answer:
        'Simply choose your favorite color and size on any product card or product page, then tap "Add to Bag" or the WhatsApp button. Our team will confirm your order right away.',
    },
    {
      question: 'How does the fabric feel and does it shrink?',
      answer:
        'All of our hoodies and t-shirts are made from thick, super-soft 100% cotton and cozy fleece. Every piece is pre-washed before shipping so it never shrinks or loses its shape.',
    },
    {
      question: 'What if a size does not fit me?',
      answer:
        'We offer a hassle-free 7-day size exchange and return guarantee on all unworn items with original tags.',
    },
    {
      question: 'How long does delivery take?',
      answer:
        'Orders are shipped within 24 hours and delivered right to your doorstep in 2 to 4 working days anywhere in the country.',
    },
  ];

  return (
    <main style={{ backgroundColor: '#F6F5F2', color: '#0A0A0A' }}>
      {/* 01. Full-Screen Campaign Hero with Smooth Controlled Image Crossfade */}
      <HeroCampaign heroData={settings?.hero} featuredProduct={featuredProduct} />

      {/* 01B. Interactive Clothing Rail Gallery (Under Hero & Before Products, Mobile & Desktop Responsive) */}
      <div
        style={{
          backgroundColor: '#F6F5F2',
          borderBottom: '1px solid rgba(10, 10, 10, 0.08)',
          padding: '1.75rem 0 1.25rem',
        }}
      >
        <div className="velox-container">
          <ClothingRailHero
            items={RAIL_DEMO_ITEMS}
            hanger="none"
            eyebrow="INTERACTIVE HANGER RAIL · 10 POPULAR STYLES"
            heading="A clothing rail you can handle, right on the page."
            caption="Slide across the hangers with your finger or mouse, or tap any piece to see the front and back."
            autoplay={true}
            className="rounded-3xl border border-black/[0.06] bg-[#F6F5F2] py-3 sm:py-4"
            action={
              <button
                type="button"
                onClick={() => cinematicScrollTo('#velox-catalog-section', 85)}
                className="velox-primary-pill-cta"
              >
                <span>Browse All Clothes Below</span>
                <ArrowRight size={15} />
              </button>
            }
          />
        </div>
      </div>

      {/* 02. Interactive Product Catalog Section */}
      <section
        id="velox-catalog-section"
        ref={catalogRef}
        className="velox-catalog-section"
      >
        <div className="velox-container">
          {/* Header & Interactive Filter Bar */}
          <div className="velox-catalog-header">
            <div>
              <div className="velox-mono-kicker">CUSTOMER FAVORITES</div>
              <h2 className="velox-section-display-title">Most Loved Styles</h2>
              <p className="velox-section-subtext">
                Swipe through photos, pick your color and size, and order in seconds.
              </p>
            </div>

            {/* Category Filter Pills + Sort */}
            <div className="velox-catalog-controls">
              <div className="velox-category-pills-scroll">
                {categories.map((cat) => {
                  const count =
                    cat === 'All'
                      ? products.length
                      : products.filter((p) => p.category === cat).length;
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`velox-cat-pill ${active ? 'is-active' : ''}`}
                    >
                      <span>{cat}</span>
                      <span className="velox-cat-count">{count}</span>
                    </button>
                  );
                })}
              </div>

              {/* Sort Dropdown */}
              <div className="velox-sort-pill">
                <SlidersHorizontal size={13} />
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="featured">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Spacious Product Grid */}
          <div className="velox-catalog-grid">
            {displayedProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          {/* View All CTA */}
          <div style={{ marginTop: '3rem', textAlign: 'center' }}>
            <a
              href="/collections"
              onClick={(e) => cinematicNavigate(navigate, '/collections', e)}
              className="velox-primary-pill-cta"
            >
              <span>View Full Collection</span>
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* 03. Horizontal Style Lookbook Strip (Smoothly Scrollable on Desktop & Mobile) */}
      <section
        ref={lookbookSectionRef}
        className="velox-lookbook-strip-section"
        aria-label="Everyday Style Lookbook"
      >
        <div className="velox-container" style={{ marginBottom: '1.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <div className="velox-mono-kicker">STYLE INSPIRATION</div>
              <h2 className="velox-section-display-title" style={{ fontSize: 'clamp(1.75rem, 1.4rem + 1.5vw, 2.65rem)' }}>
                Worn Every Day
              </h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#71717A' }}>
                SWIPE OR CLICK ARROWS
              </span>
              <button
                type="button"
                onClick={() => handleLookbookScroll('left')}
                className="velox-lookbook-nav-arrow"
                aria-label="Scroll left"
                title="Previous look"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => handleLookbookScroll('right')}
                className="velox-lookbook-nav-arrow"
                aria-label="Scroll right"
                title="Next look"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={lookbookTrackRef}
          className="velox-lookbook-track"
          onMouseDown={handleLookbookMouseDown}
          onMouseMove={handleLookbookMouseMove}
          onMouseUp={handleLookbookMouseUp}
          onMouseLeave={handleLookbookMouseUp}
        >
          {products.slice(0, 8).map((item, idx) => (
            <a
              key={item.id}
              href={`/product/${item.slug}`}
              onClick={(e) => cinematicNavigate(navigate, `/product/${item.slug}`, e)}
              className="velox-lookbook-frame"
            >
              <img src={item.images?.[0]} alt={item.title} loading="lazy" />
              <div className="velox-lookbook-overlay">
                <span className="velox-lookbook-index">LOOK 0{idx + 1}</span>
                <div className="velox-lookbook-bottom">
                  <div>
                    <div className="velox-lookbook-title">{item.title}</div>
                    <div className="velox-lookbook-price">
                      {item.currency || 'PKR'} {item.price?.toLocaleString()}
                    </div>
                  </div>
                  <span className="velox-lookbook-circle">
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 04. Bento Collection Portals */}
      <CategoryGrid collections={collections} />

      {/* 04b. High-Converting Signature Duo Bundle Section */}
      <SignatureBundle />

      {/* 05. Quality Guarantee & Common Questions Section */}
      <section
        ref={craftRef}
        style={{
          padding: '4.5rem 0',
          backgroundColor: '#EFECE6',
          color: '#0A0A0A',
          borderTop: '1px solid rgba(10,10,10,0.08)',
        }}
      >
        <div className="velox-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Why Customers Trust VELOX */}
            <div className="lg:col-span-6 velox-craft-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div className="velox-mono-kicker">WHY CUSTOMERS LOVE VELOX</div>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.85rem, 1.5rem + 1.5vw, 2.85rem)',
                  fontWeight: 600,
                  lineHeight: 1.1,
                  color: '#0A0A0A',
                }}
              >
                Soft, Thick Clothes That Keep Their Shape.
              </h2>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#3F3F46' }}>
                We make clothes you will actually want to wear every day. Every hoodie and t-shirt is crafted from thick, breathable cotton that feels soft on your skin and looks brand new wash after wash.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5" style={{ paddingTop: '6px' }}>
                <div style={{ borderRadius: '16px', background: '#FFFFFF', padding: '20px', border: '1px solid rgba(10,10,10,0.08)' }}>
                  <Layers size={19} color="#0A0A0A" style={{ marginBottom: '10px' }} />
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#0A0A0A' }}>Thick &amp; Soft</div>
                  <div style={{ fontSize: '12px', color: '#52525B', marginTop: '4px', lineHeight: 1.5 }}>
                    Warm cozy fleece hoodies and breathable cotton t-shirts
                  </div>
                </div>

                <div style={{ borderRadius: '16px', background: '#FFFFFF', padding: '20px', border: '1px solid rgba(10,10,10,0.08)' }}>
                  <Ruler size={19} color="#0A0A0A" style={{ marginBottom: '10px' }} />
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#0A0A0A' }}>Great Fit</div>
                  <div style={{ fontSize: '12px', color: '#52525B', marginTop: '4px', lineHeight: 1.5 }}>
                    Relaxed, comfortable cuts that look great on everyone
                  </div>
                </div>

                <div style={{ borderRadius: '16px', background: '#FFFFFF', padding: '20px', border: '1px solid rgba(10,10,10,0.08)' }}>
                  <ShieldCheck size={19} color="#0A0A0A" style={{ marginBottom: '10px' }} />
                  <div style={{ fontSize: '18px', fontWeight: 800, color: '#0A0A0A' }}>No Shrinking</div>
                  <div style={{ fontSize: '12px', color: '#52525B', marginTop: '4px', lineHeight: 1.5 }}>
                    Pre-washed fabric for zero shrinking or color fading
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Common Questions Accordion */}
            <div className="lg:col-span-6 velox-craft-reveal">
              <div
                style={{
                  borderRadius: '20px',
                  background: '#FFFFFF',
                  padding: '28px',
                  border: '1px solid rgba(10,10,10,0.08)',
                  boxShadow: '0 14px 35px -15px rgba(10,10,10,0.05)',
                }}
              >
                <div className="velox-mono-kicker" style={{ marginBottom: '6px' }}>
                  COMMON QUESTIONS
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '24px',
                    fontWeight: 600,
                    color: '#0A0A0A',
                    marginBottom: '18px',
                  }}
                >
                  Ordering, Sizing &amp; Delivery
                </h3>

                <div>
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div
                        key={idx}
                        style={{
                          padding: '15px 0',
                          borderTop: idx === 0 ? 'none' : '1px solid rgba(10,10,10,0.08)',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          style={{
                            display: 'flex',
                            width: '100%',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: '16px',
                            textAlign: 'left',
                            fontSize: '15px',
                            fontWeight: 700,
                            color: '#0A0A0A',
                            cursor: 'pointer',
                          }}
                        >
                          <span>{faq.question}</span>
                          {isOpen ? (
                            <ChevronUp size={18} color="#0A0A0A" />
                          ) : (
                            <ChevronDown size={18} color="#71717A" />
                          )}
                        </button>
                        {isOpen && (
                          <p
                            style={{
                              marginTop: '10px',
                              fontSize: '14px',
                              lineHeight: 1.65,
                              color: '#52525B',
                            }}
                          >
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
