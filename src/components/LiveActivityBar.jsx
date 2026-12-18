import React, { useState, useEffect } from 'react';
import { X, Sparkles, MessageSquare, Flame, Package } from 'lucide-react';

const LIVE_EVENTS = [
  {
    icon: MessageSquare,
    text: 'A customer in Lahore just inquired about Essential Tee (M / Off White) via WhatsApp',
    badge: 'Live Inquiry',
    color: '#25D366',
  },
  {
    icon: Flame,
    text: 'Low stock alert: Only 2 items remaining in Oversized Hoodie (Charcoal)',
    badge: 'High Demand',
    color: '#E06C75',
  },
  {
    icon: Package,
    text: 'Complimentary shipping order dispatched to Karachi via Express Courier',
    badge: 'Dispatched',
    color: '#61AFEF',
  },
  {
    icon: Sparkles,
    text: '28 shoppers currently exploring the VELOX FW26 Collection',
    badge: 'Live Atelier',
    color: '#D4AF37',
  },
  {
    icon: MessageSquare,
    text: 'New WhatsApp inquiry received for Cargo Pants (32 / Olive)',
    badge: 'Live Order',
    color: '#25D366',
  },
];

export default function LiveActivityBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setIsFading(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % LIVE_EVENTS.length);
        setIsFading(false);
      }, 350);
    }, 4800);

    return () => clearInterval(interval);
  }, [isVisible]);

  if (!isVisible) return null;

  const current = LIVE_EVENTS[currentIndex];
  const IconComponent = current.icon;

  return (
    <div
      className="velox-live-activity"
      style={{
        opacity: isFading ? 0 : 1,
        transform: isFading ? 'translateY(8px)' : 'translateY(0)',
        transition: 'opacity 0.35s ease, transform 0.35s ease',
      }}
      role="status"
      aria-live="polite"
    >
      <span className="velox-live-pulse-dot" style={{ backgroundColor: current.color }} />
      <div className="velox-live-text">
        <span
          style={{
            display: 'block',
            fontSize: '0.625rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: current.color,
            fontWeight: 700,
            marginBottom: '0.15rem',
          }}
        >
          {current.badge}
        </span>
        {current.text}
      </div>
      <button
        onClick={() => setIsVisible(false)}
        className="velox-live-close"
        aria-label="Dismiss live activity notifications"
      >
        <X size={14} />
      </button>
    </div>
  );
}
