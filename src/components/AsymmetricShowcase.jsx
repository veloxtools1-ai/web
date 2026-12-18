import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { ArrowRight } from 'lucide-react';

export default function AsymmetricShowcase({ products, title, subtitle, id = 'editorial-showcase' }) {
  if (!products || products.length === 0) return null;

  const leadProduct = products[0];
  const sideProducts = products.slice(1, 4);

  return (
    <section id={id} className="velox-section" aria-label="Featured Showcase">
      <div className="velox-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <span className="velox-section-tag">{subtitle || 'Signature Silhouettes'}</span>
            <h2 className="velox-section-title">{title || 'The Editorial Selection'}</h2>
          </div>
          <Link
            to="/collections"
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--velox-black)',
            }}
          >
            All Products <ArrowRight size={14} />
          </Link>
        </div>

        {/* Asymmetric composition: Large anchor product + Staggered grid */}
        <div className="velox-asymmetric-grid">
          {leadProduct && (
            <div className="velox-feature-hero-card">
              <ProductCard product={leadProduct} layout="lead-hero" />
            </div>
          )}

          {sideProducts.map((p) => (
            <div key={p.id}>
              <ProductCard product={p} layout="companion" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
