/**
 * VELOX — Firestore Data Service
 * Handles all product, collection, and store data operations.
 * Falls back to demo data when Firebase is not configured.
 */

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  serverTimestamp,
  writeBatch,
  increment,
} from 'firebase/firestore';
import { db, isConfigured } from '../config/firebase';
import { DEMO_PRODUCTS, DEMO_COLLECTIONS, DEMO_SETTINGS } from './demoData';

/* ── Collection References ── */
const col = (name) => (isConfigured ? collection(db, name) : null);
const docRef = (name, id) => (isConfigured ? doc(db, name, id) : null);

/* ═══════════════════════════════════════════════════════════
   PRODUCTS
   ═══════════════════════════════════════════════════════════ */

export async function getProducts({ 
  categoryFilter, 
  collectionFilter, 
  sortBy = 'createdAt', 
  sortDir = 'desc',
  limitCount = 24,
  lastDoc = null,
  featuredOnly = false,
  status = 'published',
} = {}) {
  if (!isConfigured) {
    let products = [...DEMO_PRODUCTS];
    if (categoryFilter) products = products.filter(p => p.category === categoryFilter);
    if (collectionFilter) products = products.filter(p => p.collections?.includes(collectionFilter));
    if (featuredOnly) products = products.filter(p => p.featured);
    if (status) products = products.filter(p => p.status === status);
    return { products, lastDoc: null, hasMore: false };
  }

  const constraints = [];
  if (status) constraints.push(where('status', '==', status));
  if (categoryFilter) constraints.push(where('category', '==', categoryFilter));
  if (collectionFilter) constraints.push(where('collections', 'array-contains', collectionFilter));
  if (featuredOnly) constraints.push(where('featured', '==', true));
  constraints.push(orderBy(sortBy, sortDir));
  constraints.push(limit(limitCount));
  if (lastDoc) constraints.push(startAfter(lastDoc));

  const q = query(col('products'), ...constraints);
  const snap = await getDocs(q);
  const products = snap.docs.map(d => ({ id: d.id, ...d.data() }));
  const newLastDoc = snap.docs[snap.docs.length - 1] || null;

  return { products, lastDoc: newLastDoc, hasMore: snap.docs.length === limitCount };
}

export async function getProductBySlug(slug) {
  if (!isConfigured) {
    return DEMO_PRODUCTS.find(p => p.slug === slug) || null;
  }

  const q = query(col('products'), where('slug', '==', slug), limit(1));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { id: snap.docs[0].id, ...snap.docs[0].data() };
}

export async function getProductById(id) {
  if (!isConfigured) {
    return DEMO_PRODUCTS.find(p => p.id === id) || null;
  }

  const snap = await getDoc(docRef('products', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
}

export async function getRelatedProducts(product, limitCount = 4) {
  if (!isConfigured) {
    return DEMO_PRODUCTS
      .filter(p => p.id !== product.id && p.category === product.category)
      .slice(0, limitCount);
  }

  const q = query(
    col('products'),
    where('category', '==', product.category),
    where('status', '==', 'published'),
    limit(limitCount + 1)
  );
  const snap = await getDocs(q);
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() }))
    .filter(p => p.id !== product.id)
    .slice(0, limitCount);
}

/* ── Admin: Product CRUD ── */

export async function createProduct(data) {
  if (!isConfigured) throw new Error('Firebase not configured');
  const productData = {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    status: data.status || 'draft',
  };
  const ref = await addDoc(col('products'), productData);
  return ref.id;
}

export async function updateProduct(id, data) {
  if (!isConfigured) throw new Error('Firebase not configured');
  await updateDoc(docRef('products', id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProduct(id) {
  if (!isConfigured) throw new Error('Firebase not configured');
  await deleteDoc(docRef('products', id));
}

/* ═══════════════════════════════════════════════════════════
   COLLECTIONS
   ═══════════════════════════════════════════════════════════ */

export async function getCollections() {
  if (!isConfigured) return DEMO_COLLECTIONS;

  const snap = await getDocs(query(col('collections'), orderBy('order', 'asc')));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function getCollectionBySlug(slug) {
  if (!isConfigured) {
    return DEMO_COLLECTIONS.find(c => c.slug === slug) || null;
  }

  const q = query(col('collections'), where('slug', '==', slug), limit(1));
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return { id: snap.docs[0].id, ...snap.docs[0].data() };
}

export async function createCollection(data) {
  if (!isConfigured) throw new Error('Firebase not configured');
  const ref = await addDoc(col('collections'), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function updateCollection(id, data) {
  if (!isConfigured) throw new Error('Firebase not configured');
  await updateDoc(docRef('collections', id), data);
}

export async function deleteCollection(id) {
  if (!isConfigured) throw new Error('Firebase not configured');
  await deleteDoc(docRef('collections', id));
}

/* ═══════════════════════════════════════════════════════════
   STORE SETTINGS
   ═══════════════════════════════════════════════════════════ */

export async function getStoreSettings() {
  if (!isConfigured) return DEMO_SETTINGS;

  const snap = await getDoc(docRef('settings', 'store'));
  if (!snap.exists()) return DEMO_SETTINGS;
  return snap.data();
}

export async function updateStoreSettings(data) {
  if (!isConfigured) throw new Error('Firebase not configured');
  await updateDoc(docRef('settings', 'store'), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

/* ═══════════════════════════════════════════════════════════
   NEWSLETTER
   ═══════════════════════════════════════════════════════════ */

export async function subscribeNewsletter(email) {
  if (!isConfigured) {
    console.log('Demo mode: newsletter subscription for', email);
    return true;
  }

  await addDoc(col('newsletter'), {
    email,
    subscribedAt: serverTimestamp(),
    status: 'active',
  });
  return true;
}

/* ═══════════════════════════════════════════════════════════
   REVIEWS
   ═══════════════════════════════════════════════════════════ */

export async function getProductReviews(productId, { approved = true } = {}) {
  if (!isConfigured) return [];

  const constraints = [where('productId', '==', productId)];
  if (approved) constraints.push(where('approved', '==', true));
  constraints.push(orderBy('createdAt', 'desc'));

  const q = query(col('reviews'), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

export async function submitReview(data) {
  if (!isConfigured) throw new Error('Firebase not configured');
  await addDoc(col('reviews'), {
    ...data,
    approved: false,
    createdAt: serverTimestamp(),
  });
}

/* ═══════════════════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════════════════ */

export async function getFAQs() {
  if (!isConfigured) return DEMO_SETTINGS.faqs || [];

  const snap = await getDocs(query(col('faqs'), orderBy('order', 'asc')));
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

/* ═══════════════════════════════════════════════════════════
   PRODUCT & INVENTORY HELPERS
   ═══════════════════════════════════════════════════════════ */

export function formatPrice(price, currency = 'PKR') {
  const num = Number(price) || 0;
  return `${currency} ${num.toLocaleString()}`;
}

export function isProductAvailable(product) {
  if (!product) return false;
  if (!Array.isArray(product.variants) || product.variants.length === 0) {
    return true;
  }
  return product.variants.some((v) => (Number(v.stock) || 0) > 0);
}

export function getAvailableSizes(product, selectedColor) {
  const sizes = Array.isArray(product?.sizes) && product.sizes.length > 0
    ? product.sizes
    : ['S', 'M', 'L', 'XL'];

  if (!Array.isArray(product?.variants) || product.variants.length === 0) {
    return sizes.map((size) => ({ size, stock: 10, available: true }));
  }

  return sizes.map((size) => {
    const match = product.variants.find(
      (v) => (!selectedColor || v.color === selectedColor) && v.size === size
    );
    const stock = match ? Number(match.stock) || 0 : 10;
    return {
      size,
      stock,
      available: stock > 0,
    };
  });
}
