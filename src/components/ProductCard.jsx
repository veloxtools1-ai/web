import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  MessageCircle,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { formatPrice, isProductAvailable, getAvailableSizes } from '../services/dataService';
import { useStore } from '../context/StoreContext';
import { useCart } from '../context/CartContext';
import { cinematicNavigate } from '../utils/cinematicScroll';

export default function ProductCard({ product, index = 0 }) {
  const navigate = useNavigate();
  const { settings } = useStore();
  const { addItem, generateSingleProductWhatsAppUrl } = useCart();

  const images = useMemo(() => {
    return Array.isArray(product?.images) && product.images.length > 0
      ? [...product.images]
      : ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000&q=85'];
  }, [product]);

  const colors = useMemo(() => {
    return Array.isArray(product?.colors) && product.colors.length > 0
      ? product.colors
      : [{ name: 'Black', hex: '#141413' }];
  }, [product]);

  const sizes = useMemo(() => {
    return Array.isArray(product?.sizes) && product.sizes.length > 0
      ? product.sizes
      : ['S', 'M', 'L', 'XL'];
  }, [product]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedColor, setSelectedColor] = useState(colors[0]?.name || 'Black');
  const [selectedSize, setSelectedSize] = useState(() => {
    const avail = getAvailableSizes(product, colors[0]?.name);
    const firstInStock = avail.find((s) => s.available);
    return firstInStock ? firstInStock.size : sizes[0] || 'M';
  });
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isAddedToCart, setIsAddedToCart] = useState(false);

  if (!product) return null;

  const available = isProductAvailable(product);
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const isNew = Boolean(
    product.isNew || (product.collections && product.collections.includes('new-arrivals'))
  );
  const isBestSeller = Boolean(
    product.isBestSeller || (product.collections && product.collections.includes('best-sellers'))
  );

  const sizeAvailability = getAvailableSizes(product, selectedColor);

  const friendlyFabricLabel = useMemo(() => {
    const cat = (product.category || '').toLowerCase();
    if (cat.includes('hoodie')) return 'Warm Soft Fleece';
    if (cat.includes('shirt') || cat.includes('tee')) return 'Thick Soft Cotton';
    return 'Premium Comfort Fit';
  }, [product.category]);

  // Show secondary angle automatically on desktop hover when user hasn't manually cycled
  const displayedImageIndex =
    isHovered && images.length > 1 && currentImageIndex === 0 ? 1 : currentImageIndex;

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleSelectColor = (e, colorObj) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedColor(colorObj.name);
    if (colorObj.images && colorObj.images[0]) {
      const idx = images.findIndex((img) => img === colorObj.images[0]);
      if (idx !== -1) setCurrentImageIndex(idx);
    }
  };

  const handleSelectSize = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    setSelectedSize(size);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!available || isAddingToCart || isAddedToCart) return;

    setIsAddingToCart(true);
    setTimeout(() => {
      addItem(product, selectedColor, selectedSize, 1);
      setIsAddingToCart(false);
      setIsAddedToCart(true);
      setTimeout(() => setIsAddedToCart(false), 1800);
    }, 340);
  };

  const handleDirectWhatsApp = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = generateSingleProductWhatsAppUrl(
      product,
      selectedColor,
      selectedSize,
      1,
      settings?.whatsappNumber || ''
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleOpenProduct = (e) => {
    cinematicNavigate(navigate, `/product/${product.slug}`, e);
  };

  return (
    <article
      className="velox-lux-card group"
      data-index={index}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 01. Framed Multi-Angle Media Stage with Smooth Crossfade & Light Sheen */}
      <div onClick={handleOpenProduct} className="velox-lux-media">
        {images.map((imgUrl, idx) => {
          const isCurrent = idx === displayedImageIndex;
          return (
            <img
              key={imgUrl + idx}
              src={imgUrl}
              alt={`${product.title} — View ${idx + 1}`}
              loading="lazy"
              className={`velox-lux-img ${isCurrent ? 'is-active' : ''}`}
              style={{
                position: idx === 0 ? 'relative' : 'absolute',
                inset: 0,
                opacity: isCurrent ? 1 : 0,
                transform: isCurrent
                  ? isHovered
                    ? 'scale(1.07)'
                    : 'scale(1.01)'
                  : 'scale(1.03)',
                animation: isCurrent
                  ? isHovered
                    ? 'veloxCinematicGlide 5.5s ease-in-out infinite alternate'
                    : 'veloxSubtleBreathe 8s ease-in-out infinite alternate'
                  : 'none',
                transition:
                  'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          );
        })}

        {/* Animated Diagonal Light Sweep on Hover */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(115deg, transparent 25%, rgba(255,255,255,0.28) 50%, transparent 75%)',
            transform: isHovered ? 'translateX(100%)' : 'translateX(-100%)',
            transition: 'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        <div className="velox-lux-media-scrim" />

        {/* Top-Left Trust & Status Badges */}
        <div className="velox-lux-badges">
          {!available ? (
            <span className="velox-lux-badge velox-lux-badge--dark">Sold Out</span>
          ) : (
            <>
              {hasDiscount && (
                <span className="velox-lux-badge velox-lux-badge--sale">
                  Save {discountPercent}%
                </span>
              )}
              {isBestSeller && (
                <span className="velox-lux-badge velox-lux-badge--dark">
                  ★ Best Seller
                </span>
              )}
              {isNew && !hasDiscount && !isBestSeller && (
                <span className="velox-lux-badge velox-lux-badge--light">
                  New Arrival
                </span>
              )}
            </>
          )}
        </div>

        {/* Top-Right Wishlist Button */}
        <div className="velox-lux-top-actions">
          <button
            type="button"
            aria-label={isWishlisted ? 'Remove from favorites' : 'Save to favorites'}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsWishlisted(!isWishlisted);
            }}
            className={`velox-lux-icon-btn ${isWishlisted ? 'is-active' : ''}`}
          >
            <Heart
              size={15}
              fill={isWishlisted ? '#E11D48' : 'none'}
              color={isWishlisted ? '#E11D48' : '#0A0A0A'}
            />
          </button>
        </div>

        {/* Prev / Next Carousel Arrows */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={prevImage}
              aria-label="Previous photo"
              className="velox-lux-arrow velox-lux-arrow--prev"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={nextImage}
              aria-label="Next photo"
              className="velox-lux-arrow velox-lux-arrow--next"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}

        {/* Bottom Progress Segments & Quick "View Details" Pill */}
        <div className="velox-lux-media-bottom">
          <div className="velox-lux-segments">
            {images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Photo ${idx + 1}`}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentImageIndex(idx);
                }}
                className={`velox-lux-segment ${idx === displayedImageIndex ? 'is-active' : ''}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleOpenProduct}
            className="velox-lux-inspect-pill"
          >
            <span>View Details</span>
            <ArrowUpRight size={12} />
          </button>
        </div>
      </div>

      {/* 02. Clean, Well-Spaced Card Body */}
      <div className="velox-lux-body">
        {/* Category & Friendly Quality Pill */}
        <div className="velox-lux-meta">
          <span className="velox-lux-category">{product.category || 'Clothing'}</span>
          <span className="velox-lux-gsm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Sparkles size={10} />
            {friendlyFabricLabel}
          </span>
        </div>

        {/* Product Title & Price Row */}
        <div className="velox-lux-header">
          <a
            href={`/product/${product.slug}`}
            onClick={handleOpenProduct}
            className="velox-lux-title-link"
          >
            <h3 className="velox-lux-title">{product.title}</h3>
          </a>

          <div className="velox-lux-price-wrap">
            <span className="velox-lux-price">
              {formatPrice(product.price, product.currency)}
            </span>
            {hasDiscount && (
              <span className="velox-lux-compare">
                {formatPrice(product.compareAtPrice, product.currency)}
              </span>
            )}
          </div>
        </div>

        {/* Interactive Color & Size Box */}
        <div className="velox-lux-variants">
          {/* Color Swatches */}
          <div className="velox-lux-variant-row">
            <span className="velox-lux-variant-label">
              Color: <strong>{selectedColor}</strong>
            </span>
            <div className="velox-lux-swatches">
              {colors.map((c) => {
                const isSelected = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={(e) => handleSelectColor(e, c)}
                    aria-label={`Choose color ${c.name}`}
                    title={c.name}
                    className={`velox-lux-swatch ${isSelected ? 'is-selected' : ''}`}
                    style={{ backgroundColor: c.hex || '#141413' }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Pills */}
          <div className="velox-lux-sizes">
            {sizeAvailability.map(({ size, available: sizeInStock }) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  disabled={!sizeInStock}
                  onClick={(e) => handleSelectSize(e, size)}
                  className={`velox-lux-size ${isSelected ? 'is-selected' : ''} ${
                    !sizeInStock ? 'is-disabled' : ''
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons Row */}
        <div className="velox-lux-actions">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!available || isAddingToCart}
            className={`velox-lux-bag-btn ${isAddedToCart ? 'is-added' : ''}`}
          >
            {isAddingToCart ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>Adding...</span>
              </>
            ) : isAddedToCart ? (
              <>
                <Check size={15} />
                <span>Added · Size {selectedSize}</span>
              </>
            ) : (
              <>
                <ShoppingBag size={15} />
                <span>Add to Bag · Size {selectedSize}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDirectWhatsApp}
            title={`Order on WhatsApp (${selectedColor}, Size ${selectedSize})`}
            aria-label="Order on WhatsApp"
            className="velox-lux-wa-btn"
          >
            <MessageCircle size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
