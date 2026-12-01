import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';

const CartContext = createContext(null);

export const FREE_DELIVERY_THRESHOLD = 350;

export function CartProvider({ children }) {
  const [items, setItems] = useState([
    {
      key: 'cold-brew-kalledeverapura::default::default::once',
      id: 'cold-brew-kalledeverapura',
      slug: 'cold-brew-bags-kalledeverapura',
      name: 'Cold Brew Bags – Kalledeverapura',
      price: 600,
      priceDisplay: '₹600',
      image:
        'https://cdn.shopify.com/s/files/1/0738/1409/files/Creative1_10.jpg?v=1705469195',
      grind: null,
      weight: 'Pack of 5',
      subscribe: false,
      quantity: 1,
    },
  ]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bumpKey, setBumpKey] = useState(0);

  const addItem = useCallback((product, options = {}) => {
    const grind = options.grind || null;
    const weight = options.weight || product.unit || null;
    const subscribe = Boolean(options.subscribe);
    const key = `${product.id}::${grind || 'default'}::${weight || 'default'}::${
      subscribe ? 'sub' : 'once'
    }`;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + (options.quantity || 1) } : i
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          price: product.price,
          priceDisplay: product.priceDisplay,
          image: product.image,
          grind,
          weight,
          subscribe,
          quantity: options.quantity || 1,
        },
      ];
    });
    setBumpKey((k) => k + 1);
    setDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const totals = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + (i.price ? i.price * i.quantity : 0), 0);
    const hasTbdItems = items.some((i) => i.price == null);
    const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
    const freeProgress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
    return { count, subtotal, hasTbdItems, remainingForFree, freeProgress };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      drawerOpen,
      setDrawerOpen,
      quickViewProduct,
      setQuickViewProduct,
      searchOpen,
      setSearchOpen,
      addItem,
      updateQuantity,
      removeItem,
      bumpKey,
      ...totals,
    }),
    [
      items,
      drawerOpen,
      quickViewProduct,
      searchOpen,
      addItem,
      updateQuantity,
      removeItem,
      bumpKey,
      totals,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
