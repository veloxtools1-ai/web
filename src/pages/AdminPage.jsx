import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  XCircle,
  Save,
  RotateCcw,
  ShieldCheck,
  Package,
  Sliders,
  Database,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AdminPage() {
  const {
    products,
    settings,
    addProduct,
    editProduct,
    removeProduct,
    saveSettings,
    resetToDemoDefaults,
    isConfigured,
  } = useStore();

  const [activeTab, setActiveTab] = useState('products'); // products | homepage | settings
  const [editingProduct, setEditingProduct] = useState(null); // null or product object
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saveSuccessNotice, setSaveSuccessNotice] = useState(false);

  // Form state for product add/edit
  const [formTitle, setFormTitle] = useState('');
  const [formSlug, setFormSlug] = useState('');
  const [formCategory, setFormCategory] = useState('T-Shirts');
  const [formPrice, setFormPrice] = useState(4500);
  const [formCompareAtPrice, setFormCompareAtPrice] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formMaterial, setFormMaterial] = useState('100% Organic Cotton, 240 GSM');
  const [formFit, setFormFit] = useState('Relaxed drop shoulder fit');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formFeatured, setFormFeatured] = useState(false);
  const [formStatus, setFormStatus] = useState('published');
  const [formSizes, setFormSizes] = useState('S, M, L, XL');

  // Homepage Settings form state
  const [announcementText, setAnnouncementText] = useState(settings?.announcement?.text || '');
  const [announcementActive, setAnnouncementActive] = useState(settings?.announcement?.active ?? true);
  const [heroHeadline, setHeroHeadline] = useState(settings?.hero?.headline || '');
  const [heroSubheadline, setHeroSubheadline] = useState(settings?.hero?.subheadline || '');
  const [heroImage, setHeroImage] = useState(settings?.hero?.images?.[0] || '');
  const [whatsappNumber, setWhatsappNumber] = useState(settings?.whatsappNumber || '923001234567');

  const openCreateModal = () => {
    setEditingProduct(null);
    setFormTitle('');
    setFormSlug('');
    setFormCategory('T-Shirts');
    setFormPrice(4500);
    setFormCompareAtPrice('');
    setFormDescription('');
    setFormMaterial('100% Organic Cotton, 240 GSM');
    setFormFit('Relaxed drop shoulder fit');
    setFormImageUrl('https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80');
    setFormFeatured(false);
    setFormStatus('published');
    setFormSizes('S, M, L, XL');
    setIsModalOpen(true);
  };

  const openEditModal = (p) => {
    setEditingProduct(p);
    setFormTitle(p.title);
    setFormSlug(p.slug);
    setFormCategory(p.category);
    setFormPrice(p.price);
    setFormCompareAtPrice(p.compareAtPrice || '');
    setFormDescription(p.description);
    setFormMaterial(p.material || '');
    setFormFit(p.fit || '');
    setFormImageUrl(p.images?.[0] || '');
    setFormFeatured(p.featured || false);
    setFormStatus(p.status || 'published');
    setFormSizes((p.sizes || []).join(', '));
    setIsModalOpen(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const sizesArr = formSizes
      .split(',')
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);

    const productPayload = {
      title: formTitle,
      slug: formSlug || formTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category: formCategory,
      price: Number(formPrice),
      compareAtPrice: formCompareAtPrice ? Number(formCompareAtPrice) : null,
      description: formDescription,
      material: formMaterial,
      fit: formFit,
      images: [formImageUrl],
      sizes: sizesArr,
      featured: formFeatured,
      status: formStatus,
      variants: sizesArr.map((s) => ({
        color: 'Standard',
        size: s,
        stock: 12,
        sku: `VX-${formSlug}-${s}`,
      })),
    };

    if (editingProduct) {
      await editProduct(editingProduct.id, productPayload);
    } else {
      await addProduct(productPayload);
    }

    setIsModalOpen(false);
    setSaveSuccessNotice('Product updated successfully.');
    setTimeout(() => setSaveSuccessNotice(false), 3000);
  };

  const handleDeleteProduct = async (id, title) => {
    if (confirm(`Are you sure you want to delete ${title}?`)) {
      await removeProduct(id);
    }
  };

  const handleSaveStoreSettings = async (e) => {
    e.preventDefault();
    const updated = {
      ...settings,
      whatsappNumber,
      announcement: {
        text: announcementText,
        active: announcementActive,
        link: '/collections',
      },
      hero: {
        ...settings?.hero,
        headline: heroHeadline,
        subheadline: heroSubheadline,
        images: [heroImage],
      },
    };

    await saveSettings(updated);
    setSaveSuccessNotice('Storefront settings updated successfully.');
    setTimeout(() => setSaveSuccessNotice(false), 3000);
  };

  return (
    <main className="velox-section">
      <div className="velox-container">
        {/* Admin Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--velox-accent)', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
              <ShieldCheck size={14} /> VELOX Merchant Console
            </div>
            <h1 className="velox-section-title" style={{ fontSize: '2.5rem', marginTop: '0.5rem' }}>
              Storefront Management
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <Link to="/" className="velox-btn velox-btn--secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.75rem' }}>
              View Live Store <ExternalLink size={12} />
            </Link>
            <button
              onClick={resetToDemoDefaults}
              className="velox-btn velox-btn--secondary"
              style={{ padding: '0.5rem 1rem', fontSize: '0.75rem', color: 'var(--velox-stone)' }}
              title="Reset products and settings to default demo catalog"
            >
              <RotateCcw size={12} /> Reset Defaults
            </button>
          </div>
        </div>

        {/* Backend Connectivity Status */}
        <div
          style={{
            padding: '1rem 1.5rem',
            background: isConfigured ? 'rgba(74, 124, 89, 0.08)' : 'rgba(196, 135, 59, 0.08)',
            border: `1px solid ${isConfigured ? 'var(--velox-success)' : 'var(--velox-warning)'}`,
            borderRadius: 'var(--radius-sm)',
            marginBottom: '2rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.85rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Database size={16} color={isConfigured ? 'var(--velox-success)' : 'var(--velox-warning)'} />
            <span>
              <strong>Database Mode:</strong>{' '}
              {isConfigured
                ? 'Connected to Firebase Firestore Cloud Instance'
                : 'Interactive Local Mode (changes persist in browser storage until .env Firebase keys are set)'}
            </span>
          </div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
            {products.length} Products Live
          </span>
        </div>

        {saveSuccessNotice && (
          <div
            style={{
              padding: '0.875rem 1.25rem',
              background: 'var(--velox-black)',
              color: 'var(--velox-white)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '1.5rem',
              fontSize: '0.875rem',
            }}
          >
            ✓ {saveSuccessNotice}
          </div>
        )}

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '1rem', borderBottom: 'var(--border-subtle)', marginBottom: '2rem' }}>
          <button
            onClick={() => setActiveTab('products')}
            style={{
              padding: '0.75rem 1.25rem',
              borderBottom: activeTab === 'products' ? '2px solid var(--velox-black)' : '2px solid transparent',
              fontWeight: 600,
              fontSize: '0.875rem',
              color: activeTab === 'products' ? 'var(--velox-black)' : 'var(--velox-stone)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Package size={16} /> Products Catalog ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('homepage')}
            style={{
              padding: '0.75rem 1.25rem',
              borderBottom: activeTab === 'homepage' ? '2px solid var(--velox-black)' : '2px solid transparent',
              fontWeight: 600,
              fontSize: '0.875rem',
              color: activeTab === 'homepage' ? 'var(--velox-black)' : 'var(--velox-stone)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Sliders size={16} /> Homepage & Announcement
          </button>
        </div>

        {/* TAB 1: Products Management */}
        {activeTab === 'products' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem' }}>Live Catalog</h3>
              <button onClick={openCreateModal} className="velox-btn velox-btn--primary">
                <Plus size={16} /> Add New Garment
              </button>
            </div>

            <div style={{ background: 'var(--surface-primary)', border: 'var(--border-subtle)', borderRadius: 'var(--radius-sm)', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem', textAlign: 'left' }}>
                <thead>
                  <tr style={{ background: 'var(--surface-secondary)', borderBottom: 'var(--border-default)' }}>
                    <th style={{ padding: '1rem' }}>Product</th>
                    <th style={{ padding: '1rem' }}>Category</th>
                    <th style={{ padding: '1rem' }}>Price</th>
                    <th style={{ padding: '1rem' }}>Sizes</th>
                    <th style={{ padding: '1rem' }}>Status</th>
                    <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} style={{ borderBottom: 'var(--border-subtle)' }}>
                      <td style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img
                          src={p.images?.[0] || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&q=80'}
                          alt=""
                          style={{ width: '2.5rem', height: '3rem', objectFit: 'cover', borderRadius: '2px' }}
                        />
                        <div>
                          <div style={{ fontWeight: 600 }}>{p.title}</div>
                          <span style={{ fontSize: '0.75rem', color: 'var(--velox-stone)' }}>/{p.slug}</span>
                        </div>
                      </td>
                      <td style={{ padding: '1rem' }}>{p.category}</td>
                      <td style={{ padding: '1rem', fontWeight: 600 }}>
                        {p.currency || 'PKR'} {p.price?.toLocaleString()}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        {(p.sizes || []).map((s) => (
                          <span
                            key={s}
                            style={{
                              display: 'inline-block',
                              fontSize: '0.65rem',
                              padding: '0.2rem 0.4rem',
                              background: 'var(--surface-secondary)',
                              marginRight: '0.25rem',
                              borderRadius: '2px',
                            }}
                          >
                            {s}
                          </span>
                        ))}
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span
                          style={{
                            fontSize: '0.75rem',
                            padding: '0.25rem 0.6rem',
                            borderRadius: '999px',
                            background: p.status === 'published' ? 'rgba(74, 124, 89, 0.1)' : 'rgba(0,0,0,0.06)',
                            color: p.status === 'published' ? 'var(--velox-success)' : 'var(--velox-stone)',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                          }}
                        >
                          {p.status || 'published'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem', textAlign: 'right' }}>
                        <button
                          onClick={() => openEditModal(p)}
                          style={{ marginRight: '0.75rem', color: 'var(--velox-graphite)' }}
                          title="Edit Product"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id, p.title)}
                          style={{ color: 'var(--velox-error)' }}
                          title="Delete Product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: Homepage & Settings */}
        {activeTab === 'homepage' && (
          <form onSubmit={handleSaveStoreSettings} style={{ maxWidth: '42rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {/* WhatsApp Config */}
              <div style={{ padding: '1.5rem', background: 'var(--surface-secondary)', borderRadius: 'var(--radius-sm)' }}>
                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Official WhatsApp Atelier Number</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--velox-stone)', marginBottom: '1rem' }}>
                  Orders generated on the storefront will be sent directly to this number with full product parameters.
                </p>
                <input
                  type="text"
                  value={whatsappNumber}
                  onChange={(e) => setWhatsappNumber(e.target.value)}
                  placeholder="e.g. 923001234567 (with country code, no +)"
                  style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                />
              </div>

              {/* Announcement Bar */}
              <div style={{ padding: '1.5rem', background: 'var(--surface-secondary)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontWeight: 600 }}>Top Announcement Bar</h4>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={announcementActive}
                      onChange={(e) => setAnnouncementActive(e.target.checked)}
                    />
                    Display Bar
                  </label>
                </div>
                <input
                  type="text"
                  value={announcementText}
                  onChange={(e) => setAnnouncementText(e.target.value)}
                  placeholder="e.g. Free complimentary shipping on orders over PKR 8,000"
                  style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                />
              </div>

              {/* Hero Banner */}
              <div style={{ padding: '1.5rem', background: 'var(--surface-secondary)', borderRadius: 'var(--radius-sm)' }}>
                <h4 style={{ fontWeight: 600, marginBottom: '1rem' }}>Hero Campaign Details</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem', fontWeight: 600 }}>
                      Headline (use \n for line break)
                    </label>
                    <textarea
                      rows={2}
                      value={heroHeadline}
                      onChange={(e) => setHeroHeadline(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem', fontWeight: 600 }}>
                      Subheadline
                    </label>
                    <input
                      type="text"
                      value={heroSubheadline}
                      onChange={(e) => setHeroSubheadline(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '0.25rem', fontWeight: 600 }}>
                      Hero Image URL
                    </label>
                    <input
                      type="url"
                      value={heroImage}
                      onChange={(e) => setHeroImage(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className="velox-btn velox-btn--primary">
                <Save size={16} /> Save Storefront Configurations
              </button>
            </div>
          </form>
        )}

        {/* PRODUCT ADD / EDIT MODAL */}
        {isModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.6)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem',
            }}
          >
            <div
              style={{
                background: 'var(--surface-primary)',
                width: '100%',
                maxWidth: '38rem',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '2.5rem',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem' }}>
                  {editingProduct ? 'Edit Garment' : 'Create New Garment'}
                </h3>
                <button onClick={() => setIsModalOpen(false)}>
                  <XCircle size={22} />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Category *
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                    >
                      <option value="T-Shirts">T-Shirts</option>
                      <option value="Hoodies">Hoodies</option>
                      <option value="Clothing">Clothing</option>
                      <option value="Accessories">Accessories</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Price (PKR) *
                    </label>
                    <input
                      type="number"
                      required
                      value={formPrice}
                      onChange={(e) => setFormPrice(e.target.value)}
                      style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Compare-at Price (Optional)
                    </label>
                    <input
                      type="number"
                      value={formCompareAtPrice}
                      onChange={(e) => setFormCompareAtPrice(e.target.value)}
                      placeholder="e.g. 5500"
                      style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>
                      Available Sizes (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={formSizes}
                      onChange={(e) => setFormSizes(e.target.value)}
                      placeholder="S, M, L, XL, XXL"
                      style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Image URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={formImageUrl}
                    onChange={(e) => setFormImageUrl(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    style={{ width: '100%', padding: '0.75rem', border: 'var(--border-default)', borderRadius: 'var(--radius-sm)' }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.85rem' }}>
                    <input
                      type="checkbox"
                      checked={formFeatured}
                      onChange={(e) => setFormFeatured(e.target.checked)}
                    />
                    Feature on Homepage
                  </label>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
                  <button type="button" onClick={() => setIsModalOpen(false)} className="velox-btn velox-btn--secondary">
                    Cancel
                  </button>
                  <button type="submit" className="velox-btn velox-btn--primary">
                    <Save size={16} /> Save Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
