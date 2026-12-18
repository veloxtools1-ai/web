import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cinematicNavigate } from '../utils/cinematicScroll';

gsap.registerPlugin(ScrollTrigger);

export default function CategoryGrid({ collections = [] }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current,
          { scale: 0.96, y: 45, opacity: 0.4 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 90%',
              end: 'top 35%',
              scrub: 0.75,
            },
          }
        );
      }

      const imgs = sectionRef.current.querySelectorAll('.velox-bento-img');
      imgs.forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.14, yPercent: -6 },
          {
            scale: 1.03,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [collections]);

  if (!collections || collections.length === 0) return null;

  const displayCols = collections.slice(0, 4);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: '4.5rem 0',
        backgroundColor: '#F6F5F2',
        color: '#0A0A0A',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(10,10,10,0.08)',
      }}
      aria-label="Shop by Category"
    >
      <div className="velox-container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.25rem',
            marginBottom: '2.25rem',
          }}
        >
          <div>
            <div className="velox-mono-kicker">BROWSE CATEGORIES</div>
            <h2 className="velox-section-display-title">Shop by Collection</h2>
          </div>

          <a
            href="/collections"
            onClick={(e) => cinematicNavigate(navigate, '/collections', e)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#0A0A0A',
              background: '#FFFFFF',
              padding: '10px 18px',
              borderRadius: '9999px',
              border: '1px solid rgba(10,10,10,0.12)',
              boxShadow: '0 4px 12px rgba(10,10,10,0.05)',
              textDecoration: 'none',
            }}
          >
            <span>See All Collections</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Asymmetric Bento Grid */}
        <div ref={gridRef} className="velox-bento-grid-layout">
          {displayCols.map((col, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <a
                key={col.id}
                href={`/collections/${col.slug}`}
                onClick={(e) => cinematicNavigate(navigate, `/collections/${col.slug}`, e)}
                className={`velox-bento-card ${isWide ? 'velox-bento-card--wide' : ''}`}
              >
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="velox-bento-img"
                />

                <div className="velox-bento-scrim" />

                {/* Top Corner Badge & Circle */}
                <div className="velox-bento-top">
                  <span className="velox-bento-tag">Featured Collection</span>
                  <span className="velox-bento-arrow">
                    <ArrowUpRight size={17} />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="velox-bento-bottom">
                  <h3 className="velox-bento-title">{col.title}</h3>
                  {col.description && (
                    <p className="velox-bento-desc">{col.description}</p>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
