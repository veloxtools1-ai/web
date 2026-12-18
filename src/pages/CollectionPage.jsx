import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal, RotateCcw } from 'lucide-react';

export default function CollectionPage() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, collections } = useStore();

  const queryCategory = searchParams.get('category') || '';
  const [selectedCategory, setSelectedCategory] = useState(queryCategory);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured'); // featured | price-asc | price-desc | newest

  // Active collection metadata
  const currentCollection = useMemo(() => {
    if (!slug) return null;
    return collections.find((c) => c.slug === slug);
  }, [slug, collections]);

  const categories = ['All', 'T-Shirts', 'Hoodies', 'Clothing', 'Wearables', 'Accessories'];
  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Slug collection filter
    if (slug) {
      result = result.filter((p) => p.collections?.includes(slug));
    }

    // Category filter
    const activeCat = selectedCategory || queryCategory;
    if (activeCat && activeCat !== 'All') {
      result = result.filter((p) => p.category === activeCat);
    }

    // Size filter
    if (selectedSize) {
      result = result.filter((p) => p.sizes?.includes(selectedSize));
    }

    // In-stock only filter
    if (inStockOnly) {
      result = result.filter((p) => {
        const total = p.variants?.reduce((sum, v) => sum + (v.stock || 0), 0) ?? 10;
        return total > 0;
      });
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }

    return result;
  }, [products, slug, selectedCategory, queryCategory, selectedSize, inStockOnly, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('');
    setSelectedSize('');
    setSelectedColor('');
    setInStockOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  const hasActiveFilters = Boolean(selectedCategory || selectedSize || inStockOnly || queryCategory);

  return (
    <main className="velox-section">
      <div className="velox-container">
        {/* Collection Header */}
        <div style={{ marginBottom: '3rem' }}>
          <span className="velox-section-tag">
            {currentCollection ? 'Collection Catalog' : 'The Storefront'}
          </span>
          <h1 className="velox-section-title" style={{ fontSize: 'clamp(2.25rem, 1.8rem + 2vw, 4rem)', margin: '0.5rem 0 1rem' }}>
            {currentCollection ? currentCollection.title : selectedCategory ? selectedCategory : 'All Clothes'}
          </h1>
          <p style={{ color: 'var(--velox-graphite)', maxWidth: '36rem', lineHeight: 1.6 }}>
            {currentCollection
              ? currentCollection.description
              : 'Super-soft, thick cotton hoodies and t-shirts designed for everyday comfort. Pick your favorite color and size to order in seconds.'}
          </p>
        </div>

        {/* Filter and Sort Toolbar */}
        <div className="velox-filter-bar">
          <div className="velox-filter-chips">
            {categories.map((cat) => {
              const active = (selectedCategory || queryCategory || 'All') === cat;
              return (
                <button
                  key={cat}
                  className={`velox-chip ${active ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedCategory(cat === 'All' ? '' : cat);
                    setSearchParams(cat === 'All' ? {} : { category: cat });
                  }}
                >
                  {cat}
                </button>
              );
            })}

            {/* Size Filter Dropdown or Pills */}
            <div style={{ display: 'inline-flex', gap: '0.35rem', marginLeft: '0.5rem' }}>
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(selectedSize === s ? '' : s)}
                  className={`velox-chip ${selectedSize === s ? 'active' : ''}`}
                  style={{ minWidth: '2.25rem', padding: '0.5rem 0.65rem' }}
                >
                  {s}
                </button>
              ))}
            </div>

            {/* In-Stock Toggle */}
            <button
              onClick={() => setInStockOnly(!inStockOnly)}
              className={`velox-chip ${inStockOnly ? 'active' : ''}`}
            >
              In Stock Only
            </button>

            {/* Reset Button */}
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="velox-chip"
                style={{ color: 'var(--velox-error)', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                title="Reset all filters"
              >
                <RotateCcw size={12} /> Clear
              </button>
            )}
          </div>

          {/* Sort Control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--velox-stone)', letterSpacing: '0.08em' }}>
              {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="velox-sort-select"
              aria-label="Sort products by"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '6rem 1rem',
              background: 'var(--surface-secondary)',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '0.75rem' }}>
              No garments found matching your filters.
            </h3>
            <p style={{ color: 'var(--velox-stone)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Try adjusting your category, size, or stock selections.
            </p>
            <button onClick={resetFilters} className="velox-btn velox-btn--primary">
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="velox-catalog-grid">
            {filteredProducts.map((p, idx) => (
              <ProductCard key={p.id} product={p} index={idx} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
