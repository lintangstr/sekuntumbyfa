import { useState, useCallback, useEffect } from 'react';
import { CartItem, Product } from '@/types';

const CART_STORAGE_KEY = 'sekuntum_cart';

// ==========================================
// CART HOOK
// State management untuk keranjang belanja
// Dengan localStorage persistence
// ==========================================

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    // Load cart from localStorage on init
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return [];
        }
      }
    }
    return [];
  });

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Add item to cart
  const addItem = useCallback((product: Product, quantity: number = 1, notes?: string) => {
    setItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      
      if (existingIndex >= 0) {
        // Update existing item
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
          notes: notes || updated[existingIndex].notes
        };
        return updated;
      }
      
      // Add new item
      return [...prev, { product, quantity, notes }];
    });
  }, []);

  // Remove item from cart
  const removeItem = useCallback((productId: string) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  // Update item quantity
  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    setItems(prev => prev.map(item => 
      item.product.id === productId 
        ? { ...item, quantity }
        : item
    ));
  }, [removeItem]);

  // Update item notes
  const updateNotes = useCallback((productId: string, notes: string) => {
    setItems(prev => prev.map(item =>
      item.product.id === productId
        ? { ...item, notes }
        : item
    ));
  }, []);

  // Clear entire cart
  const clearCart = useCallback(() => {
    setItems([]);
    localStorage.removeItem(CART_STORAGE_KEY);
  }, []);

  // Calculate totals
  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price * item.quantity),
    0
  );

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    updateNotes,
    clearCart,
    subtotal,
    totalItems,
    isEmpty: items.length === 0
  };
}

export type CartHook = ReturnType<typeof useCart>;
