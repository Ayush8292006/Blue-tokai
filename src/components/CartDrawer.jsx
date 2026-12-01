import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart, FREE_DELIVERY_THRESHOLD } from '../context/CartContext';

export default function CartDrawer() {
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    subtotal,
    hasTbdItems,
    remainingForFree,
    freeProgress,
  } = useCart();

  return (
    <AnimatePresence>
      {drawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 z-[95] bg-[#0B0A09]/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-[100] w-full max-w-md bg-[#FAF7F2] text-[#0B0A09] flex flex-col hairline-all border-r-0"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#0B0A09] text-[#FAF7F2] flex items-center justify-between">
              <div>
                <p className="section-label text-[#C89B5E]">YOUR BAG</p>
                <h2 className="font-editorial text-2xl mt-0.5">Freshly Roasted</h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close bag"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-[#C89B5E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Progress Bar (₹350) */}
            <div className="px-6 py-4 bg-[#EFE9DF] hairline-b">
              <div className="flex items-center justify-between text-xs mb-2">
                {remainingForFree > 0 ? (
                  <span>
                    Add <strong className="font-semibold">₹{remainingForFree}</strong> more for
                    free delivery
                  </span>
                ) : (
                  <span className="text-[#0A7B73] font-medium">
                    Unlocked: Free delivery above ₹{FREE_DELIVERY_THRESHOLD}
                  </span>
                )}
                <span className="mono-data text-[10px] text-[#7A7268]">
                  {Math.round(freeProgress)}%
                </span>
              </div>
              <div className="h-[3px] w-full bg-[#0B0A09]/12 overflow-hidden rounded-full">
                <motion.div
                  initial={false}
                  animate={{ width: `${freeProgress}%` }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[#1B45C8]"
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#0B0A09]/10">
              {items.length === 0 ? (
                <div className="py-16 text-center">
                  <p className="font-editorial text-2xl mb-2">Your bag is empty.</p>
                  <p className="text-sm text-[#7A7268] mb-6">
                    Roasted fresh twice a week — explore single-estate Arabica and cold brews.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setDrawerOpen(false)}
                    className="btn-editorial btn-tokai px-6 py-3 text-sm"
                  >
                    <span>Explore Coffee</span>
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.key} className="py-5 flex gap-4">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="w-20 h-24 rounded-[4px] bg-[#EFE9DF] overflow-hidden shrink-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover photo-grade"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.slug}`}
                            onClick={() => setDrawerOpen(false)}
                            className="text-sm font-medium leading-snug hover:text-[#1B45C8]"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#7A7268] hover:text-[#0B0A09] p-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {item.grind && (
                            <span className="mono-data text-[10px] px-1.5 py-0.5 bg-[#EFE9DF] rounded-[2px]">
                              {item.grind}
                            </span>
                          )}
                          {item.weight && (
                            <span className="mono-data text-[10px] px-1.5 py-0.5 bg-[#EFE9DF] rounded-[2px]">
                              {item.weight}
                            </span>
                          )}
                          {item.subscribe && (
                            <span className="mono-data text-[10px] px-1.5 py-0.5 bg-[#0A7B73]/15 text-[#0A7B73] rounded-[2px]">
                              SUBSCRIPTION
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center hairline-all rounded-[3px] bg-white">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EFE9DF]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="mono-data text-xs w-8 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-8 h-8 flex items-center justify-center hover:bg-[#EFE9DF]"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="mono-data text-xs font-medium">
                          {item.price != null ? `₹${item.price * item.quantity}` : '₹—'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 hairline-t bg-white space-y-4">
                <div className="flex items-center justify-between text-xs text-[#0A7B73]">
                  <span className="mono-data text-[10px]">CIRCLE LOYALTY</span>
                  <span>Earn Circle coins on this order</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#7A7268]">Subtotal</span>
                  <span className="font-editorial text-2xl">
                    {subtotal > 0 ? `₹${subtotal}` : '₹—'}
                    {hasTbdItems && subtotal > 0 ? ' + ₹—' : ''}
                  </span>
                </div>
                <p className="text-[11px] text-[#7A7268]">
                  Roasted fresh twice a week. Shipping calculated at checkout.
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full btn-editorial btn-tokai py-4 text-sm font-medium flex items-center justify-center gap-2"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
