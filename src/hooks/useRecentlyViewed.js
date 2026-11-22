import { useState, useEffect, useCallback } from 'react';
import { PRODUCTS } from '../data/products';

const STORAGE_KEY = 'artiva_recently_viewed';
const MAX_ITEMS = 8;

export const useRecentlyViewed = () => {
  const [recentProducts, setRecentProducts] = useState([]);

  // Load from localStorage
  const loadRecent = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return [];
      const ids = JSON.parse(stored);
      if (!Array.isArray(ids)) return [];
      // Resolve product IDs to full product objects
      return ids
        .map(id => PRODUCTS.find(p => p.id === id))
        .filter(Boolean);
    } catch (e) {
      console.warn('Failed to parse recently viewed products', e);
      return [];
    }
  }, []);

  useEffect(() => {
    setRecentProducts(loadRecent());
  }, [loadRecent]);

  // Record a product view
  const addRecentlyViewed = useCallback((productId) => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      let ids = stored ? JSON.parse(stored) : [];
      if (!Array.isArray(ids)) ids = [];

      // Move to front, remove duplicates
      ids = [productId, ...ids.filter(id => id !== productId)].slice(0, MAX_ITEMS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));

      setRecentProducts(
        ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean)
      );
    } catch (e) {
      console.warn('Failed to save recently viewed product', e);
    }
  }, []);

  const clearRecentlyViewed = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      setRecentProducts([]);
    } catch (e) {
      console.warn('Failed to clear recently viewed products', e);
    }
  }, []);

  return {
    recentProducts,
    addRecentlyViewed,
    clearRecentlyViewed
  };
};

export default useRecentlyViewed;
