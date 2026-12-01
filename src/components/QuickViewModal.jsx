import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { GRIND_OPTIONS } from '../data/products';
import { RoastDots } from './PeacockMotif';

export default function QuickViewModal() {
  const { quickViewProduct: product, setQuickViewProduct, addItem } = useCart();
  const [grind, setGrind] = useState('Whole Bean');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!product) return;
    addItem(product, { grind: product.hasGrind ? grind : null });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setQuickViewProduct(null);
    }, 550);
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-[96] bg-[#0B0A09]/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#FAF7F2] text-[#0B0A09] rounded-[4px] overflow-hidden grid grid-cols-1 md:grid-cols-12 hairline-all max-h-[90vh] overflow-y-auto"
          >
            <div className="md:col-span-5 bg-[#EFE9DF] aspect-[4/5] md:aspect-auto">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover photo-grade"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="section-label text-[#7A7268] mb-1.5">
                      {product.category} · {product.unit}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl leading-tight">
                      {product.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuickViewProduct(null)}
                    aria-label="Close quick view"
                    className="p-2 -mr-2 -mt-2"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-4 pb-4 hairline-b">
                  <RoastDots level={product.roastLevel} showLabel roastName={product.roastName} />
                  <span className="font-editorial text-2xl">{product.priceDisplay}</span>
                </div>

                <p className="text-sm text-[#0B0A09]/80 leading-relaxed mt-4">{product.summary}</p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {product.notes.map((note) => (
                    <span
                      key={note}
                      className="mono-data text-[10px] px-2.5 py-1 bg-[#EFE9DF] text-[#0B0A09] rounded-[2px]"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {product.hasGrind && (
                  <div className="mt-5">
                    <p className="mono-data text-[10px] text-[#7A7268] mb-2">GRIND SIZE</p>
                    <div className="flex flex-wrap gap-1.5">
                      {GRIND_OPTIONS.slice(0, 4).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setGrind(opt.label)}
                          className={`text-xs px-3 py-1.5 rounded-[2px] border transition-colors ${
                            grind === opt.label
                              ? 'bg-[#0B0A09] text-[#FAF7F2] border-[#0B0A09]'
                              : 'border-[#0B0A09]/20 hover:border-[#1B45C8]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 hairline-t">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 btn-editorial btn-tokai py-3.5 text-sm font-medium"
                >
                  <span className="inline-flex items-center gap-2">
                    {added ? (
                      <>
                        Added <Check className="w-4 h-4" />
                      </>
                    ) : (
                      `Add to Bag — ${product.priceDisplay}`
                    )}
                  </span>
                </button>
                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="px-4 py-3.5 text-xs mono-data inline-flex items-center gap-1.5 link-draw"
                >
                  Full Specs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
