import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, Feather, Scissors } from 'lucide-react';

export default function EditorialStory() {
  return (
    <section className="velox-editorial-story" aria-label="Brand Story and Craftsmanship">
      <div className="velox-container">
        <div className="velox-story-grid">
          {/* Double Imagery Composition */}
          <div className="velox-story-img-stack">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80"
              alt="VELOX garment craftsmanship"
              className="velox-story-img-main"
              loading="lazy"
            />
            <img
              src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80"
              alt="Fabric textile close up"
              className="velox-story-img-inset"
              loading="lazy"
            />
          </div>

          {/* Narrative & Craft Callouts */}
          <div className="velox-story-content">
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--velox-accent)', fontWeight: 600 }}>
              Craft & Precision
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 1.5rem + 2vw, 3.5rem)',
                fontWeight: 600,
                lineHeight: 1.1,
                margin: '1rem 0 1.5rem',
                color: 'var(--velox-white)',
              }}
            >
              Constructed for Weight, Drape, and Longevity
            </h2>
            <p style={{ color: 'var(--velox-sand)', lineHeight: 1.7, fontSize: '0.95rem' }}>
              VELOX garments are engineered without compromise. We develop our fabrics starting at the yarn level—utilizing 100% long-staple organic cotton knit to exacting weights between 240 GSM for tees and 380 GSM for loopback fleece hoodies.
            </p>

            <div className="velox-story-points">
              <div>
                <Scissors size={22} color="var(--velox-accent)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>Tailored Streetwear</h4>
                <p className="velox-story-point-text">
                  Relaxed drop-shoulder patterns that preserve natural posture and silhouette without ballooning.
                </p>
              </div>

              <div>
                <Feather size={22} color="var(--velox-accent)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>Heavyweight Drape</h4>
                <p className="velox-story-point-text">
                  Substantial fabric density creates clean lines that do not crease or lose structural form.
                </p>
              </div>

              <div>
                <Sparkles size={22} color="var(--velox-accent)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>Pre-Shrunk & Finished</h4>
                <p className="velox-story-point-text">
                  Garment-dyed and bio-washed for silky tactile feel and zero shrinkage across home laundering.
                </p>
              </div>

              <div>
                <ShieldCheck size={22} color="var(--velox-accent)" style={{ marginBottom: '0.5rem' }} />
                <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.25rem' }}>Direct Atelier Inquiry</h4>
                <p className="velox-story-point-text">
                  Every order is checked personally via WhatsApp by our specialist team prior to dispatch.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '2.5rem' }}>
              <Link to="/collections/essentials" className="velox-btn velox-btn--accent">
                Shop The Essentials
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
