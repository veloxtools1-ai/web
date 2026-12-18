import React, { useState, useMemo } from 'react';
import { ShoppingBag, MessageSquare, Sparkles, Check, Truck, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';

export default function SignatureBundle() {
  const { products, settings } = useStore();
  const { addToBag, setIsDrawerOpen } = useCart();

  // Find 1 Hoodie and 1 T-Shirt for the Signature Duo Bundle
  const hoodie = useMemo(() => {
    return (
      products.find(
        (p) =>
          p.category?.toLowerCase().includes('hoodie') ||
          p.title?.toLowerCase().includes('hoodie')
      ) || products[0]
    );
  }, [products]);

  const tee = useMemo(() => {
    return (
      products.find(
        (p) =>
          p.id !== hoodie?.id &&
          (p.category?.toLowerCase().includes('shirt') ||
            p.title?.toLowerCase().includes('tee') ||
            p.title?.toLowerCase().includes('shirt'))
      ) || products[1] || products[0]
    );
  }, [products, hoodie]);

  const [hoodieSize, setHoodieSize] = useState('L');
  const [teeSize, setTeeSize] = useState('M');
  const [isAdded, setIsAdded] = useState(false);

  if (!hoodie || !tee) return null;

  const originalTotal = (hoodie.price || 6500) + (tee.price || 3200);
  const bundlePrice = Math.round(originalTotal * 0.8);
  const savings = originalTotal - bundlePrice;

  const handleAddBundle = () => {
    // Add Hoodie
    addToBag(hoodie, {
      color: hoodie.colors?.[0]?.name || 'Standard',
      size: hoodieSize,
      quantity: 1,
      selectedImage: hoodie.images?.[0],
    });

    // Add Tee
    addToBag(tee, {
      color: tee.colors?.[0]?.name || 'Standard',
      size: teeSize,
      quantity: 1,
      selectedImage: tee.images?.[0],
    });

    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
      setIsDrawerOpen(true);
    }, 400);
  };

  const whatsappNumber = (settings?.whatsappNumber || '923001234567').replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    `Hi VELOX, I want to order the Signature Duo Bundle (Hoodie: ${hoodie.title} [Size ${hoodieSize}] + Tee: ${tee.title} [Size ${teeSize}]) for PKR ${bundlePrice.toLocaleString()} with free shipping.`
  )}`;

  return (
    <section className="velox-section" style={{ paddingTop: '3rem', paddingBottom: '3.5rem' }}>
      <div className="velox-container">
        <div
          style={{
            background: 'linear-gradient(145deg, #0C0C0E 0%, #17171A 100%)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '28px',
            padding: 'clamp(1.75rem, 4vw, 3.5rem)',
            color: '#FAFAF9',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.4)',
          }}
        >
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-20%',
              right: '-10%',
              width: '400px',
              height: '400px',
              background: 'radial-gradient(circle, rgba(255,255,255,0.06) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center',
            }}
          >
            {/* Left Column: Visual Product Pairing */}
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', background: 'rgba(255,255,255,0.1)', padding: '0.35rem 0.85rem', borderRadius: '9999px', marginBottom: '1.25rem' }}>
                <Sparkles size={14} color="#4ADE80" />
                <span style={{ fontSize: '0.72rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FAFAF9' }}>
                  EXCLUSIVE CONVERTING DUO · SAVE 20%
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "var(--font-display, 'Cormorant Garamond', Georgia, serif)",
                  fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                  fontWeight: 600,
                  lineHeight: 1.1,
                  marginBottom: '1rem',
                  letterSpacing: '-0.02em',
                }}
              >
                The Signature Everyday Duo
              </h2>

              <p style={{ color: 'rgba(255, 255, 255, 0.72)', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '480px', marginBottom: '1.75rem' }}>
                One heavyweight Fleece Hoodie and one 280 GSM Organic Cotton Tee paired together. The only two essentials you need for effortless, luxury everyday comfort.
              </p>

              {/* Price & Savings Callout */}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.75rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '2.2rem', fontWeight: 800, color: '#FFFFFF' }}>
                  PKR {bundlePrice.toLocaleString()}
                </span>
                <span style={{ fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.45)', textDecoration: 'line-through' }}>
                  PKR {originalTotal.toLocaleString()}
                </span>
                <span
                  style={{
                    background: '#16A34A',
                    color: '#FFFFFF',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  Save PKR {savings.toLocaleString()} (20% OFF)
                </span>
              </div>

              {/* Size Selectors: Tactile Interactive Pills */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem', maxWidth: '440px' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)', marginBottom: '0.45rem' }}>
                    <span>1. Hoodie Size</span>
                    <span style={{ color: '#4ADE80' }}>Selected: {hoodieSize}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {['S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setHoodieSize(s)}
                        style={{
                          minWidth: '2.8rem',
                          height: '2.2rem',
                          borderRadius: '8px',
                          border: hoodieSize === s ? '2px solid #FFFFFF' : '1px solid rgba(255,255,255,0.18)',
                          background: hoodieSize === s ? '#FFFFFF' : 'rgba(255,255,255,0.08)',
                          color: hoodieSize === s ? '#0A0A0A' : '#FAFAF9',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)', marginBottom: '0.45rem' }}>
                    <span>2. T-Shirt Size</span>
                    <span style={{ color: '#4ADE80' }}>Selected: {teeSize}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                    {['S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setTeeSize(s)}
                        style={{
                          minWidth: '2.8rem',
                          height: '2.2rem',
                          borderRadius: '8px',
                          border: teeSize === s ? '2px solid #FFFFFF' : '1px solid rgba(255,255,255,0.18)',
                          background: teeSize === s ? '#FFFFFF' : 'rgba(255,255,255,0.08)',
                          color: teeSize === s ? '#0A0A0A' : '#FAFAF9',
                          fontWeight: 700,
                          fontSize: '0.8rem',
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.75rem' }}>
                <button
                  type="button"
                  onClick={handleAddBundle}
                  className="velox-btn velox-btn--white-pill"
                  style={{
                    padding: '0.95rem 1.85rem',
                    background: '#FFFFFF',
                    color: '#0A0A0A',
                    borderRadius: '9999px',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <ShoppingBag size={17} />
                  <span>{isAdded ? 'Added Both Items!' : 'Add Bundle to Bag'}</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="velox-btn"
                  style={{
                    padding: '0.95rem 1.65rem',
                    background: 'rgba(255, 255, 255, 0.08)',
                    color: '#FFFFFF',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '9999px',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.65rem',
                    textDecoration: 'none',
                  }}
                >
                  <MessageSquare size={17} color="#4ADE80" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>

              {/* Trust Perks */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.78rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Truck size={15} color="#4ADE80" />
                  <span>Free Express Nationwide Delivery</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldCheck size={15} color="#4ADE80" />
                  <span>7-Day Free Size Exchange</span>
                </div>
              </div>
            </div>

            {/* Right Column: Moving Side-by-Side Garments */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 'clamp(0.5rem, 2.5vw, 1.25rem)',
                position: 'relative',
              }}
            >
              {/* Garment 1: Hoodie with moving animation */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  aspectRatio: '3/4',
                }}
              >
                <img
                  src={hoodie.images?.[0]}
                  alt={hoodie.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    animation: 'veloxCinematicGlide 7s ease-in-out infinite alternate',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(10,10,10,0.85), transparent)',
                    padding: '1.25rem 0.85rem 0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)', display: 'block' }}>
                    1x Heavyweight Fleece
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#FFFFFF' }}>
                    {hoodie.title}
                  </span>
                </div>
              </div>

              {/* Garment 2: Tee with moving animation */}
              <div
                style={{
                  position: 'relative',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  aspectRatio: '3/4',
                }}
              >
                <img
                  src={tee.images?.[0]}
                  alt={tee.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    animation: 'veloxCinematicGlide 8s ease-in-out infinite alternate-reverse',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(to top, rgba(10,10,10,0.85), transparent)',
                    padding: '1.25rem 0.85rem 0.75rem',
                  }}
                >
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)', display: 'block' }}>
                    1x 280 GSM Cotton
                  </span>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#FFFFFF' }}>
                    {tee.title}
                  </span>
                </div>
              </div>

              {/* Center Connection Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: '#0A0A0A',
                  color: '#FFFFFF',
                  width: '2.5rem',
                  height: '2.5rem',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
                  zIndex: 2,
                }}
              >
                +
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
