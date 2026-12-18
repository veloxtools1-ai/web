import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  MessageSquare,
  ArrowDown,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { cinematicScrollTo, cinematicNavigate } from '../utils/cinematicScroll';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HERO_SLIDES = [
  {
    id: 'slide-01',
    code: 'Warm Hoodies',
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1920&q=90',
    spec: 'New Season · Soft & Thick Everyday Hoodies',
  },
  {
    id: 'slide-02',
    code: 'Everyday Tees',
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1920&q=90',
    spec: 'Breathable 100% Organic Cotton T-Shirts',
  },
  {
    id: 'slide-03',
    code: 'Streetwear Sets',
    imageUrl: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1920&q=90',
    spec: 'Pre-Washed Fabrics · Zero Shrinking or Fading',
  },
  {
    id: 'slide-04',
    code: 'New Arrivals',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=90',
    spec: 'Relaxed Everyday Fit · Fast Nationwide Delivery',
  },
];

export default function HeroCampaign({ featuredProduct }) {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const bgContainerRef = useRef(null);
  const contentRef = useRef(null);
  const bottomBarRef = useRef(null);
  const { activeWhatsapp } = useCart();

  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = HERO_SLIDES[activeSlide];

  // Controlled, smooth crossfade interval (2.6s cycle with 1.15s smooth cubic-bezier fade)
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.velox-hero-reveal',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: 'power3.out',
          delay: 0.1,
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.85,
        },
      });

      tl.to(
        bgContainerRef.current,
        {
          scale: 1.18,
          yPercent: 14,
          ease: 'none',
        },
        0
      );

      tl.to(
        contentRef.current,
        {
          y: -110,
          scale: 0.94,
          opacity: 0,
          ease: 'none',
        },
        0
      );

      if (bottomBarRef.current) {
        tl.to(
          bottomBarRef.current,
          {
            y: -60,
            opacity: 0,
            ease: 'none',
          },
          0
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="velox-hero-fullbleed"
      aria-label="VELOX Featured Collection"
    >
      {/* 01. Controlled Smooth Crossfading Full-Bleed Campaign Images */}
      <div ref={bgContainerRef} className="velox-hero-fullbleed-bg">
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeSlide;
          return (
            <img
              key={slide.id}
              src={slide.imageUrl}
              alt={slide.code}
              loading={idx === 0 ? 'eager' : 'lazy'}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 25%',
                opacity: isCurrent ? 1 : 0,
                transform: isCurrent ? 'scale(1)' : 'scale(1.06)',
                transition:
                  'opacity 1.15s cubic-bezier(0.22, 1, 0.36, 1), transform 2.8s cubic-bezier(0.22, 1, 0.36, 1)',
                willChange: 'opacity, transform',
              }}
            />
          );
        })}

        <div className="velox-hero-fullbleed-scrim" />
      </div>

      {/* 02. Clean Center Stage */}
      <div ref={contentRef} className="velox-hero-centered-content">
        <div className="velox-hero-mono-badge velox-hero-reveal">
          <span className="velox-hero-live-dot" />
          <span>{currentSlide.spec}</span>
        </div>

        <h1 className="velox-hero-epic-title velox-hero-reveal">
          EVERYDAY
          <br />
          <span className="velox-hero-outline-word">COMFORT</span>
        </h1>

        <p className="velox-hero-epic-sub velox-hero-reveal">
          Super-soft, thick cotton hoodies and t-shirts made to feel great and last for years.
          Easy ordering, fast delivery, and 7-day easy exchanges.
        </p>

        {/* Fast-Scroll & Navigation CTAs */}
        <div className="velox-hero-centered-ctas velox-hero-reveal">
          <button
            type="button"
            onClick={() => cinematicScrollTo('#velox-catalog-section', 85)}
            className="velox-btn velox-btn--white-pill"
          >
            Shop Clothes <ArrowDown size={15} />
          </button>

          <a
            href="/collections/new-arrivals"
            onClick={(e) => cinematicNavigate(navigate, '/collections/new-arrivals', e)}
            className="velox-btn velox-btn--glass-pill"
          >
            New Arrivals <ArrowRight size={15} />
          </a>

          <a
            href={`https://wa.me/${activeWhatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
              'Hi VELOX, I would like to place an order.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="velox-btn velox-btn--whatsapp-pill"
          >
            <MessageSquare size={15} /> Order on WhatsApp
          </a>
        </div>

        {/* Slide Switcher Pills */}
        <div className="velox-hero-reel-bar velox-hero-reveal">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`velox-hero-reel-btn ${activeSlide === idx ? 'is-active' : ''}`}
            >
              <span>{slide.code}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 03. Bottom Trust & Featured Pick Bar (Desktop) */}
      <div ref={bottomBarRef} className="velox-hero-bottom-hud">
        <div className="velox-hero-hud-item">
          <Layers size={14} />
          <span>Thick, Soft 100% Cotton &amp; Cozy Fleece</span>
        </div>

        {featuredProduct && (
          <a
            href={`/product/${featuredProduct.slug}`}
            onClick={(e) => cinematicNavigate(navigate, `/product/${featuredProduct.slug}`, e)}
            className="velox-hero-hud-spotlight"
          >
            <img
              src={featuredProduct.images?.[0]}
              alt={featuredProduct.title}
              className="velox-hero-hud-thumb"
            />
            <div>
              <span className="velox-hero-hud-label">Popular Pick</span>
              <strong className="velox-hero-hud-title">
                {featuredProduct.title} — {featuredProduct.currency || 'PKR'}{' '}
                {featuredProduct.price?.toLocaleString()}
              </strong>
            </div>
            <ArrowRight size={14} />
          </a>
        )}

        <div className="velox-hero-hud-item">
          <ShieldCheck size={14} />
          <span>Fast Nationwide Delivery &amp; 7-Day Easy Exchange</span>
        </div>
      </div>

      {/* 04. Clean Bottom Dissolve */}
      <div className="velox-hero-fadeout-bottom" />
    </section>
  );
}
