import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import {
  MessageSquare,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Maximize2,
  X,
  CheckCircle2,
  Flame,
  Sparkles,
  Check,
} from 'lucide-react';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { products } = useStore();
  const { addToBag, setIsDrawerOpen, generateSingleProductInquiryUrl, activeWhatsapp } = useCart();

  const product = useMemo(() => {
    return products.find((p) => p.slug === slug) || products[0];
  }, [products, slug]);

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [bundleAdded, setBundleAdded] = useState(false);
  const [compSize, setCompSize] = useState('L');
  const [compColorIndex, setCompColorIndex] = useState(0);

  const colors = product?.colors && product.colors.length > 0 ? product.colors : null;
  const activeColor = colors ? colors[selectedColorIndex] : null;

  const complementaryProduct = useMemo(() => {
    if (!product) return null;
    const isHoodie =
      product.category?.toLowerCase().includes('hoodie') ||
      product.title?.toLowerCase().includes('hoodie');

    if (isHoodie) {
      return (
        products.find(
          (p) =>
            p.id !== product.id &&
            (p.category?.toLowerCase().includes('shirt') ||
              p.title?.toLowerCase().includes('tee') ||
              p.title?.toLowerCase().includes('shirt'))
        ) || products.find((p) => p.id !== product.id)
      );
    } else {
      return (
        products.find(
          (p) =>
            p.id !== product.id &&
            (p.category?.toLowerCase().includes('hoodie') ||
              p.title?.toLowerCase().includes('hoodie'))
        ) || products.find((p) => p.id !== product.id)
      );
    }
  }, [product, products]);

  const currentImages = useMemo(() => {
    const colorImgs = activeColor?.images || [];
    const baseImgs = product?.images || [];
    const merged = Array.from(new Set([...colorImgs, ...baseImgs]));
    if (merged.length > 0) return merged;
    return ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80'];
  }, [activeColor, product]);

  useEffect(() => {
    setSelectedImageIndex(0);
    const colorName = activeColor?.name || 'Default';
    const firstInStock = product?.variants?.find(
      (v) => (!colors || v.color === colorName) && v.stock > 0
    );
    if (firstInStock) {
      setSelectedSize(firstInStock.size);
    } else if (product?.sizes?.length > 0) {
      setSelectedSize(product.sizes[0]);
    }
  }, [product, selectedColorIndex]);

  if (!product) return null;

  const colorName = activeColor?.name || 'Standard';
  const currentVariant = product.variants?.find(
    (v) => (!colors || v.color === colorName) && v.size === selectedSize
  );

  const stock = currentVariant ? currentVariant.stock : 10;
  const isOutOfStock = stock <= 0;
  const isLowStock = stock > 0 && stock <= 3;
  const isSale = product.compareAtPrice && product.compareAtPrice > product.price;

  const handleWhatsAppOrder = (e) => {
    if (isOutOfStock) {
      e.preventDefault();
      alert('This size is currently out of stock. Please select another size or color.');
    }
  };

  const handleAddToBag = () => {
    if (isOutOfStock) return;
    addToBag(product, {
      color: colorName,
      size: selectedSize,
      quantity,
      selectedImage: currentImages[selectedImageIndex] || currentImages[0],
    });
  };

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  return (
    <main className="velox-pdp-page" style={{ paddingTop: '6rem', paddingBottom: '6rem' }}>
      <div className="velox-container">
        {/* Breadcrumb Navigation - Deep High Contrast */}
        <nav
          style={{
            fontSize: '0.8rem',
            color: '#1C1917',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '2rem',
            display: 'flex',
            gap: '0.5rem',
            fontWeight: 600,
          }}
          aria-label="Breadcrumb"
        >
          <Link to="/" style={{ color: '#57534E' }}>Home</Link>
          <span style={{ color: '#A8A29E' }}>/</span>
          <Link to="/collections" style={{ color: '#57534E' }}>Collections</Link>
          <span style={{ color: '#A8A29E' }}>/</span>
          <Link to={`/collections?category=${product.category}`} style={{ color: '#57534E' }}>
            {product.category}
          </Link>
          <span style={{ color: '#A8A29E' }}>/</span>
          <span style={{ color: '#0A0A0A', fontWeight: 700 }}>{product.title}</span>
        </nav>

        {/* Master 2-Column Buying Workbench */}
        <div className="velox-pdp-layout">
          {/* Left Column: Multi-Angle High-Resolution Gallery */}
          <div className="velox-pdp-gallery-col">
            <div className="velox-pdp-gallery-wrapper">
              {/* Thumbnail Strip */}
              {currentImages.length > 1 && (
                <div className="velox-pdp-thumbnails">
                  {currentImages.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`velox-pdp-thumb-item ${idx === selectedImageIndex ? 'active' : ''}`}
                      aria-label={`View angle ${idx + 1}`}
                    >
                      <img src={img} alt="" />
                    </button>
                  ))}
                </div>
              )}

              {/* Main Image Stage */}
              <div
                className="velox-pdp-stage"
                onClick={() => setIsZoomOpen(true)}
                title="Click to view full screen"
              >
                <img
                  src={currentImages[selectedImageIndex] || currentImages[0]}
                  alt={`${product.title} in ${colorName}`}
                  loading="eager"
                />
                <button
                  className="velox-pdp-zoom-btn"
                  aria-label="Enlarge image"
                >
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Clear, Non-Complex Buying Panel */}
          <div className="velox-pdp-buying-col">
            {/* Category & Collection Tag */}
            <span
              style={{
                display: 'inline-block',
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#52525B',
                marginBottom: '0.5rem',
              }}
            >
              VELOX · {product.category}
            </span>

            {/* Title */}
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 1.75rem + 1.5vw, 3rem)',
                fontWeight: 600,
                color: '#0A0A0A',
                lineHeight: 1.1,
                marginBottom: '0.75rem',
              }}
            >
              {product.title}
            </h1>

            {/* Price with High Contrast */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '1.75rem', fontWeight: 700, color: '#0A0A0A' }}>
                {product.currency || 'PKR'} {product.price?.toLocaleString()}
              </span>
              {isSale && (
                <span style={{ fontSize: '1.1rem', color: '#78716C', textDecoration: 'line-through' }}>
                  {product.currency || 'PKR'} {product.compareAtPrice?.toLocaleString()}
                </span>
              )}
              {isSale && (
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    background: '#0A0A0A',
                    color: '#FFF',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '2px',
                  }}
                >
                  Special Offer
                </span>
              )}
            </div>

            {/* Description */}
            <p style={{ color: '#292524', lineHeight: 1.65, fontSize: '0.95rem', marginBottom: '1.75rem' }}>
              {product.description}
            </p>

            <div style={{ borderTop: '1px solid rgba(10,10,10,0.1)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* 1. Color Selector */}
              {colors && colors.length > 0 && (
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0A0A0A', marginBottom: '0.75rem' }}>
                    <span>Selected Color: <strong>{activeColor?.name}</strong></span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColorIndex(idx)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.4rem 0.85rem',
                          borderRadius: '9999px',
                          border: idx === selectedColorIndex ? '2px solid #0A0A0A' : '1px solid rgba(10,10,10,0.15)',
                          background: idx === selectedColorIndex ? '#F5F0EB' : '#FFF',
                          cursor: 'pointer',
                        }}
                      >
                        <span
                          style={{
                            width: '1rem',
                            height: '1rem',
                            borderRadius: '50%',
                            backgroundColor: c.hex,
                            border: '1px solid rgba(0,0,0,0.15)',
                          }}
                        />
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0A0A0A' }}>
                          {c.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 2. Size Selector */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0A0A0A', marginBottom: '0.75rem' }}>
                  <span>Select Size</span>
                  <span style={{ fontSize: '0.75rem', color: isOutOfStock ? '#A63D40' : '#4A7C59', fontWeight: 700 }}>
                    {isOutOfStock ? 'Sold Out' : isLowStock ? `Low Stock (Only ${stock} left)` : '✓ In Stock — Ready to ship'}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap' }}>
                  {(product.sizes || ['S', 'M', 'L', 'XL', 'XXL']).map((size) => {
                    const variant = product.variants?.find(
                      (v) => (!colors || v.color === colorName) && v.size === size
                    );
                    const sizeStock = variant ? variant.stock : 10;
                    const disabled = sizeStock <= 0;
                    const isSelected = selectedSize === size;

                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSelectedSize(size)}
                        style={{
                          minWidth: '3.5rem',
                          height: '3.25rem',
                          padding: '0 0.875rem',
                          borderRadius: '4px',
                          border: isSelected ? '2px solid #0A0A0A' : '1px solid rgba(10,10,10,0.2)',
                          background: isSelected ? '#0A0A0A' : disabled ? '#E8E0D8' : '#FFFFFF',
                          color: isSelected ? '#FFFFFF' : disabled ? '#78716C' : '#0A0A0A',
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          cursor: disabled ? 'not-allowed' : 'pointer',
                          textDecoration: disabled ? 'line-through' : 'none',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. VISIBLE Sizing Guide Table (Directly on page!) */}
              <div
                style={{
                  background: 'var(--surface-secondary)',
                  border: '1px solid rgba(10,10,10,0.08)',
                  borderRadius: '8px',
                  padding: '1.25rem',
                  overflowX: 'auto',
                  WebkitOverflowScrolling: 'touch',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#0A0A0A' }}>
                    Garment Measurements (Inches)
                  </span>
                  <span style={{ fontSize: '0.7rem', color: '#57534E', fontWeight: 600 }}>Relaxed Drop Shoulder</span>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'center' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(10,10,10,0.15)', color: '#0A0A0A', fontWeight: 700 }}>
                      <th style={{ padding: '0.35rem 0', textAlign: 'left' }}>Size</th>
                      <th style={{ padding: '0.35rem 0' }}>Chest</th>
                      <th style={{ padding: '0.35rem 0' }}>Length</th>
                      <th style={{ padding: '0.35rem 0' }}>Shoulder</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(10,10,10,0.06)', color: '#292524' }}>
                      <td style={{ padding: '0.4rem 0', textAlign: 'left', fontWeight: 700 }}>S</td>
                      <td>40"</td>
                      <td>28"</td>
                      <td>20.5"</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(10,10,10,0.06)', color: '#292524' }}>
                      <td style={{ padding: '0.4rem 0', textAlign: 'left', fontWeight: 700 }}>M</td>
                      <td>42"</td>
                      <td>29"</td>
                      <td>21.5"</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(10,10,10,0.06)', color: '#292524' }}>
                      <td style={{ padding: '0.4rem 0', textAlign: 'left', fontWeight: 700 }}>L</td>
                      <td>44"</td>
                      <td>30"</td>
                      <td>22.5"</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(10,10,10,0.06)', color: '#292524' }}>
                      <td style={{ padding: '0.4rem 0', textAlign: 'left', fontWeight: 700 }}>XL</td>
                      <td>46"</td>
                      <td>31"</td>
                      <td>23.5"</td>
                    </tr>
                    <tr style={{ color: '#292524' }}>
                      <td style={{ padding: '0.4rem 0', textAlign: 'left', fontWeight: 700 }}>XXL</td>
                      <td>48"</td>
                      <td>32"</td>
                      <td>24.5"</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 4. VISIBLE Fabric & Quality Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: '#292524' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="#0A0A0A" />
                  <span><strong>Fabric:</strong> Soft, Breathable 100% Organic Cotton</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="#0A0A0A" />
                  <span><strong>Feel:</strong> Thick, Comfortable Everyday Weight</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="#0A0A0A" />
                  <span><strong>Wash Care:</strong> Pre-washed for zero shrinking or color fading</span>
                </div>
              </div>

              {/* 5. BIG WHATSAPP DIRECT PURCHASE ACTION */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', marginTop: '0.5rem' }}>
                <a
                  href={
                    isOutOfStock
                      ? '#'
                      : generateSingleProductInquiryUrl({
                          product,
                          color: colorName,
                          size: selectedSize,
                          quantity,
                        })
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppOrder}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.25rem',
                    padding: '1.15rem 1.5rem',
                    background: '#25D366',
                    color: '#FFFFFF',
                    borderRadius: '4px',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    boxShadow: '0 8px 25px rgba(37, 211, 102, 0.3)',
                    cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                    opacity: isOutOfStock ? 0.5 : 1,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '1rem' }}>
                    <MessageSquare size={20} /> ORDER DIRECTLY VIA WHATSAPP
                  </div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.04em', opacity: 0.95 }}>
                    Pre-filled with Size {selectedSize} • {colorName} • Direct Atelier Reply
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  disabled={isOutOfStock}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.65rem',
                    padding: '1rem',
                    background: '#0A0A0A',
                    color: '#FFFFFF',
                    borderRadius: '4px',
                    fontWeight: 700,
                    fontSize: '0.875rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    cursor: isOutOfStock ? 'not-allowed' : 'pointer',
                    opacity: isOutOfStock ? 0.5 : 1,
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  <ShoppingBag size={18} /> Add to Inquiry Bag
                </button>
              </div>

              {/* HIGH-CONVERTING COMPLETE THE LOOK BUNDLE OFFER (SHOPIFY STYLE) */}
              {complementaryProduct && (
                <div
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98), rgba(246, 245, 242, 0.98))',
                    border: '1px solid rgba(10, 10, 10, 0.12)',
                    borderRadius: '16px',
                    padding: '1.25rem',
                    boxShadow: '0 12px 30px -10px rgba(0, 0, 0, 0.08)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Sparkles size={16} color="#16A34A" />
                      <span style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0A0A0A' }}>
                        Bundle Offer · Save 20%
                      </span>
                    </div>
                    <span
                      style={{
                        background: '#16A34A',
                        color: '#FFF',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '9999px',
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                      }}
                    >
                      Save PKR {((product.price || 0) + (complementaryProduct.price || 0) - Math.round(((product.price || 0) + (complementaryProduct.price || 0)) * 0.8)).toLocaleString()}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.78rem', color: '#52525B', marginBottom: '0.85rem', lineHeight: 1.45 }}>
                    Pair this piece with the matching <strong>{complementaryProduct.title}</strong> for the complete signature everyday look.
                  </p>

                  {/* Pair Preview Visual */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative', width: '3.75rem', height: '4.75rem', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(10,10,10,0.1)', flexShrink: 0 }}>
                      <img src={currentImages[selectedImageIndex] || currentImages[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#71717A' }}>+</span>

                    <div style={{ position: 'relative', width: '3.75rem', height: '4.75rem', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(10,10,10,0.1)', flexShrink: 0 }}>
                      <img src={complementaryProduct.images?.[0]} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>

                    <div style={{ flex: 1, minWidth: '160px' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#0A0A0A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        + {complementaryProduct.title}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.2rem' }}>
                        <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#0A0A0A' }}>
                          PKR {Math.round(((product.price || 0) + (complementaryProduct.price || 0)) * 0.8).toLocaleString()}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: '#71717A', textDecoration: 'line-through' }}>
                          PKR {((product.price || 0) + (complementaryProduct.price || 0)).toLocaleString()}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.68rem', color: '#16A34A', fontWeight: 700, marginTop: '0.15rem' }}>
                        ✦ Includes Free Nationwide Shipping
                      </div>
                    </div>
                  </div>

                  {/* Complementary Item Size Picker */}
                  <div style={{ marginBottom: '1rem', background: 'rgba(244, 244, 245, 0.75)', padding: '0.65rem 0.85rem', borderRadius: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', color: '#0A0A0A', marginBottom: '0.4rem' }}>
                      <span>Size for {complementaryProduct.title}:</span>
                      <span style={{ color: '#52525B' }}>Selected: <strong>{compSize}</strong></span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {(complementaryProduct.sizes || ['S', 'M', 'L', 'XL', 'XXL']).map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setCompSize(s)}
                          style={{
                            minWidth: '2.4rem',
                            height: '2rem',
                            padding: '0 0.4rem',
                            borderRadius: '6px',
                            border: compSize === s ? '2px solid #0A0A0A' : '1px solid rgba(10,10,10,0.15)',
                            background: compSize === s ? '#0A0A0A' : '#FFF',
                            color: compSize === s ? '#FFF' : '#0A0A0A',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            cursor: 'pointer',
                          }}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons: Add Both to Bag & WhatsApp Order */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={() => {
                        if (!complementaryProduct) return;
                        addToBag(product, {
                          color: colorName,
                          size: selectedSize,
                          quantity: 1,
                          selectedImage: currentImages[selectedImageIndex] || currentImages[0],
                        });
                        addToBag(complementaryProduct, {
                          color: complementaryProduct.colors?.[compColorIndex]?.name || 'Standard',
                          size: compSize,
                          quantity: 1,
                          selectedImage: complementaryProduct.images?.[0],
                        });
                        setBundleAdded(true);
                        setTimeout(() => {
                          setBundleAdded(false);
                          setIsDrawerOpen(true);
                        }, 350);
                      }}
                      className="velox-btn velox-bundle-cta-btn"
                      style={{
                        width: '100%',
                        padding: '0.85rem',
                        background: '#0A0A0A',
                        color: '#FFFFFF',
                        borderRadius: '9999px',
                        fontWeight: 700,
                        fontSize: '0.78rem',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        cursor: 'pointer',
                        border: 'none',
                      }}
                    >
                      <ShoppingBag size={15} />
                      <span>{bundleAdded ? 'Added Both Items to Bag!' : 'Add Both to Bag (Save 20%)'}</span>
                    </button>

                    <a
                      href={`https://wa.me/${(activeWhatsapp || '923001234567').replace(/\D/g, '')}?text=${encodeURIComponent(
                        `Hi VELOX, I want to order the Bundle Offer: ${product.title} (Size ${selectedSize}) + ${complementaryProduct.title} (Size ${compSize}) for PKR ${Math.round(((product.price || 0) + (complementaryProduct.price || 0)) * 0.8).toLocaleString()} with free shipping.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.45rem',
                        padding: '0.65rem',
                        borderRadius: '9999px',
                        background: 'rgba(37, 211, 102, 0.12)',
                        color: '#15803D',
                        border: '1px solid rgba(37, 211, 102, 0.3)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                        letterSpacing: '0.04em',
                      }}
                    >
                      <MessageSquare size={14} />
                      <span>Order Bundle via WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

              {/* 6. Shipping & Assurance Badges */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(10,10,10,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.75rem', color: '#1C1917' }}>
                  <Truck size={18} color="#785A34" style={{ flexShrink: 0 }} />
                  <span>Complimentary Shipping on all domestic orders over PKR 8,000</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.75rem', color: '#1C1917' }}>
                  <ShieldCheck size={18} color="#785A34" style={{ flexShrink: 0 }} />
                  <span>100% Authentic VELOX Garment • 7-day hassle-free size exchange</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section style={{ marginTop: '6rem', paddingTop: '4rem', borderTop: '1px solid rgba(10,10,10,0.1)' }}>
            <div className="velox-section-header">
              <span className="velox-section-tag">Complete The Wardrobe</span>
              <h2 className="velox-section-title">Related Garments</h2>
            </div>
            <div className="velox-catalog-grid">
              {relatedProducts.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Zoom Modal */}
      {isZoomOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(10, 10, 10, 0.95)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
          }}
          onClick={() => setIsZoomOpen(false)}
        >
          <button
            onClick={() => setIsZoomOpen(false)}
            style={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              color: '#FFF',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
            aria-label="Close Fullscreen View"
          >
            <X size={28} />
          </button>
          <img
            src={currentImages[selectedImageIndex] || currentImages[0]}
            alt={product.title}
            style={{ maxHeight: '90vh', maxWidth: '90vw', objectFit: 'contain', borderRadius: '4px' }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
