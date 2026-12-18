import React from 'react';
import { Sparkles, MessageSquare, Flame, Truck, ShieldCheck } from 'lucide-react';

export default function HeadlineBar() {
  const marqueeItems = [
    { icon: Sparkles, text: 'NEW SEASON COLLECTION NOW AVAILABLE' },
    { icon: Truck, text: 'FREE EXPRESS DELIVERY ON ORDERS OVER PKR 8,000' },
    { icon: MessageSquare, text: 'EASY ORDERING DIRECTLY ON WHATSAPP' },
    { icon: Flame, text: 'SUPER SOFT & THICK HOODIES AND T-SHIRTS' },
    { icon: ShieldCheck, text: '7-DAY EASY SIZE EXCHANGE GUARANTEE' },
    { icon: Truck, text: 'FAST 2–4 DAY DELIVERY NATIONWIDE' },
  ];

  return (
    <div className="velox-headline-marquee-bar" aria-label="Store Announcements">
      <div className="velox-marquee-track">
        {[...marqueeItems, ...marqueeItems].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="velox-marquee-item">
              <span className="velox-marquee-dot" />
              <Icon size={13} className="velox-marquee-icon" />
              <span className="velox-marquee-text">{item.text}</span>
              <span className="velox-marquee-separator">✦</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
