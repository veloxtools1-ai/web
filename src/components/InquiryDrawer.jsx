import React from 'react';
import { X, Trash2, Plus, Minus, ArrowRight, MessageSquare } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function InquiryDrawer() {
  const {
    bag,
    isDrawerOpen,
    setIsDrawerOpen,
    removeFromBag,
    updateQuantity,
    bagTotal,
    bagCount,
    generateBagInquiryUrl,
    activeWhatsapp,
  } = useCart();

  const freeShippingThreshold = 8000;
  const progressPercent = Math.min(100, Math.round((bagTotal / freeShippingThreshold) * 100));
  const diffToFree = freeShippingThreshold - bagTotal;

  return (
    <>
      {/* Dimmed backdrop */}
      <div
        className={`velox-drawer-overlay ${isDrawerOpen ? 'open' : ''}`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden={!isDrawerOpen}
      />

      {/* Slide-out Drawer */}
      <aside
        className={`velox-drawer ${isDrawerOpen ? 'open' : ''}`}
        aria-label="Your Inquiry Bag"
        aria-hidden={!isDrawerOpen}
      >
        <div className="velox-drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h2 className="velox-drawer-title">Inquiry Bag</h2>
            <span style={{ fontSize: '0.875rem', color: 'var(--velox-stone)', fontWeight: 500 }}>
              ({bagCount} {bagCount === 1 ? 'item' : 'items'})
            </span>
          </div>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="velox-icon-btn"
            aria-label="Close Bag Drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Milestone */}
        <div
          style={{
            padding: '0.875rem 2rem',
            background: 'var(--surface-secondary)',
            borderBottom: '1px solid rgba(0,0,0,0.06)',
            fontSize: '0.75rem',
          }}
        >
          {bagTotal >= freeShippingThreshold ? (
            <span style={{ color: 'var(--velox-success)', fontWeight: 600 }}>
              ✓ You have unlocked Complimentary Express Shipping!
            </span>
          ) : (
            <span>
              Add <strong>PKR {diffToFree.toLocaleString()}</strong> more to qualify for complimentary shipping.
            </span>
          )}
          <div
            style={{
              width: '100%',
              height: '3px',
              background: 'var(--velox-sand)',
              borderRadius: '2px',
              marginTop: '0.5rem',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: '100%',
                background: bagTotal >= freeShippingThreshold ? 'var(--velox-success)' : 'var(--velox-black)',
                transition: 'width 0.4s ease',
              }}
            />
          </div>
        </div>

        {/* Bag Items list or Empty State */}
        <div className="velox-drawer-body">
          {bag.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--velox-graphite)' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', marginBottom: '1rem' }}>
                Your bag is empty.
              </p>
              <p style={{ fontSize: '0.875rem', color: 'var(--velox-stone)', marginBottom: '2rem' }}>
                Explore our latest drops and select your preferred size and color.
              </p>
              <Link
                to="/collections"
                onClick={() => setIsDrawerOpen(false)}
                className="velox-btn velox-btn--primary"
              >
                Explore Collection <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            bag.map((item) => (
              <div key={item.id} className="velox-bag-item">
                <div className="velox-bag-item-img">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="velox-bag-item-details">
                  <div>
                    <h3 className="velox-bag-item-title">{item.title}</h3>
                    <div className="velox-bag-item-meta">
                      Color: {item.color} | Size: {item.size}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>
                      {item.currency} {(item.price * item.quantity).toLocaleString()}
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                    <div className="velox-qty-control">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromBag(item.id)}
                      style={{ color: 'var(--velox-stone)', cursor: 'pointer', padding: '0.25rem' }}
                      title="Remove item"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Drawer Footer with Subtotal & WhatsApp Inquiry Trigger */}
        {bag.length > 0 && (
          <div className="velox-drawer-footer">
            <div className="velox-drawer-summary">
              <span>Estimated Subtotal</span>
              <span>{bag[0]?.currency || 'PKR'} {bagTotal.toLocaleString()}</span>
            </div>

            <p style={{ fontSize: '0.75rem', color: 'var(--velox-stone)', lineHeight: 1.4 }}>
              Clicking below will format your complete order inquiry and open an official chat with our WhatsApp atelier at <strong>+{activeWhatsapp}</strong>.
            </p>

            <a
              href={generateBagInquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="velox-whatsapp-cta"
            >
              <MessageSquare size={16} /> Order via WhatsApp
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
