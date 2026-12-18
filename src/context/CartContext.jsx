import React, { createContext, useContext, useState, useEffect } from 'react';
import { WHATSAPP_NUMBER } from '../config/firebase';

const CartContext = createContext(null);

export function CartProvider({ children, configuredWhatsapp = '' }) {
  const [bag, setBag] = useState(() => {
    try {
      const saved = localStorage.getItem('velox_bag');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const activeWhatsapp = configuredWhatsapp || WHATSAPP_NUMBER || '923001234567';

  useEffect(() => {
    try {
      localStorage.setItem('velox_bag', JSON.stringify(bag));
    } catch (e) {
      console.warn('Could not save bag to local storage', e);
    }
  }, [bag]);

  const addToBag = (product, { color, size, quantity = 1, selectedImage = null }) => {
    setBag((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.productId === product.id && item.color === color && item.size === size
      );

      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      }

      return [
        ...prev,
        {
          id: `${product.id}-${color}-${size}`,
          productId: product.id,
          slug: product.slug,
          title: product.title,
          price: product.price,
          currency: product.currency || 'PKR',
          color,
          size,
          quantity,
          image: selectedImage || (product.images && product.images[0]) || '',
          sku: product.variants?.find((v) => v.color === color && v.size === size)?.sku || product.slug,
        },
      ];
    });

    setIsDrawerOpen(true);
  };

  const removeFromBag = (itemId) => {
    setBag((prev) => prev.filter((item) => item.id !== itemId));
  };

  const updateQuantity = (itemId, delta) => {
    setBag((prev) =>
      prev
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearBag = () => setBag([]);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagTotal = bag.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Generate WhatsApp inquiry for a single product directly from PDP
  const generateSingleProductInquiryUrl = ({ product, color, size, quantity = 1 }) => {
    const sku = product.variants?.find((v) => v.color === color && v.size === size)?.sku || product.slug;
    const pageUrl = window.location.href;
    const currency = product.currency || 'PKR';
    const total = (product.price * quantity).toLocaleString();

    const text = 
`*NEW VELOX PRODUCT INQUIRY*
---------------------------------
*Product:* ${product.title}
*SKU:* ${sku}
*Color:* ${color}
*Size:* ${size}
*Quantity:* ${quantity}
*Price:* ${currency} ${product.price.toLocaleString()} each
*Total:* ${currency} ${total}

*Product Link:* ${pageUrl}
---------------------------------
Hi VELOX Team, I would like to order this item. Please confirm availability and shipping details.`;

    const cleanNumber = activeWhatsapp.replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  };

  // Generate WhatsApp inquiry for the entire Bag
  const generateBagInquiryUrl = () => {
    if (bag.length === 0) return '#';

    let itemsList = '';
    bag.forEach((item, idx) => {
      itemsList += 
`${idx + 1}. *${item.title}*
   • Color: ${item.color} | Size: ${item.size}
   • Qty: ${item.quantity} × ${item.currency} ${item.price.toLocaleString()}
   • SKU: ${item.sku}
\n`;
    });

    const currency = bag[0]?.currency || 'PKR';
    const text = 
`*VELOX ORDER INQUIRY — BAG SUMMARY*
=================================
${itemsList}=================================
*Total Items:* ${bagCount}
*Estimated Subtotal:* ${currency} ${bagTotal.toLocaleString()}

Hi VELOX Team, I would like to confirm and place this order. Please share availability and payment/delivery instructions.`;

    const cleanNumber = activeWhatsapp.replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
  };

  const addItem = (product, color, size, quantity = 1) =>
    addToBag(product, { color, size, quantity });

  const generateSingleProductWhatsAppUrl = (product, color, size, quantity = 1) =>
    generateSingleProductInquiryUrl({ product, color, size, quantity });

  return (
    <CartContext.Provider
      value={{
        bag,
        addToBag,
        addItem,
        removeFromBag,
        updateQuantity,
        clearBag,
        bagCount,
        itemCount: bagCount,
        bagTotal,
        isDrawerOpen,
        setIsDrawerOpen,
        setIsOpen: setIsDrawerOpen,
        activeWhatsapp,
        generateSingleProductInquiryUrl,
        generateSingleProductWhatsAppUrl,
        generateBagInquiryUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
