import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getProducts,
  getCollections,
  getStoreSettings,
  updateStoreSettings as persistStoreSettings,
  createProduct as persistCreateProduct,
  updateProduct as persistUpdateProduct,
  deleteProduct as persistDeleteProduct,
} from '../services/dataService';
import { isConfigured } from '../config/firebase';
import { DEMO_PRODUCTS, DEMO_COLLECTIONS, DEMO_SETTINGS } from '../services/demoData';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [products, setProducts] = useState(DEMO_PRODUCTS);
  const [collections, setCollections] = useState(DEMO_COLLECTIONS);
  const [settings, setSettings] = useState(DEMO_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        if (isConfigured) {
          const [prodRes, colRes, setRes] = await Promise.all([
            getProducts({ limitCount: 50, status: null }),
            getCollections(),
            getStoreSettings(),
          ]);
          if (prodRes?.products?.length > 0) setProducts(prodRes.products);
          if (colRes?.length > 0) setCollections(colRes);
          if (setRes) setSettings(setRes);
        } else {
          // Check if local modifications exist in localStorage for the demo session
          const localProducts = localStorage.getItem('velox_local_products');
          const localSettings = localStorage.getItem('velox_local_settings');
          if (localProducts) setProducts(JSON.parse(localProducts));
          if (localSettings) setSettings(JSON.parse(localSettings));
        }
      } catch (err) {
        console.error('Failed to load store data:', err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    loadData();
  }, []);

  // Admin Actions
  const addProduct = async (newProductData) => {
    if (isConfigured) {
      const id = await persistCreateProduct(newProductData);
      setProducts((prev) => [{ id, ...newProductData }, ...prev]);
    } else {
      const id = `prod-${Date.now()}`;
      const product = { id, ...newProductData, createdAt: new Date() };
      setProducts((prev) => {
        const next = [product, ...prev];
        localStorage.setItem('velox_local_products', JSON.stringify(next));
        return next;
      });
    }
  };

  const editProduct = async (id, updatedFields) => {
    if (isConfigured) {
      await persistUpdateProduct(id, updatedFields);
      setProducts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
      );
    } else {
      setProducts((prev) => {
        const next = prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p));
        localStorage.setItem('velox_local_products', JSON.stringify(next));
        return next;
      });
    }
  };

  const removeProduct = async (id) => {
    if (isConfigured) {
      await persistDeleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } else {
      setProducts((prev) => {
        const next = prev.filter((p) => p.id !== id);
        localStorage.setItem('velox_local_products', JSON.stringify(next));
        return next;
      });
    }
  };

  const saveSettings = async (newSettings) => {
    if (isConfigured) {
      await persistStoreSettings(newSettings);
      setSettings(newSettings);
    } else {
      setSettings(newSettings);
      localStorage.setItem('velox_local_settings', JSON.stringify(newSettings));
    }
  };

  const resetToDemoDefaults = () => {
    localStorage.removeItem('velox_local_products');
    localStorage.removeItem('velox_local_settings');
    setProducts(DEMO_PRODUCTS);
    setSettings(DEMO_SETTINGS);
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        collections,
        settings,
        isLoading,
        error,
        addProduct,
        editProduct,
        removeProduct,
        saveSettings,
        resetToDemoDefaults,
        isConfigured,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within a StoreProvider');
  return ctx;
}
