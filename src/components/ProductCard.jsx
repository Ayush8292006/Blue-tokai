import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { RoastDots } from './PeacockMotif';

export default function ProductCard({ product, featured = false, className = '' }) {
  const { addItem, setQuickViewProduct } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      className={`group flex flex-col justify-between transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 ${className}`}
    >
      <div>
        <div
          className={`relative bg-[#E8E0D2] rounded-[4px] overflow-hidden ${
            featured ? 'aspect-[4/4.6] sm:aspect-[16/13]' : 'aspect-[4/4.8]'
          }`}
          data-cursor="View"
        >
          <Link to={`/product/${product.slug}`} className="block w-full h-full">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover photo-grade photo-grade-zoom"
            />
          </Link>

          {/* Top mono category badge */}
          <span className="mono-data text-[10px] absolute top-3 left-3 px-2 py-1 bg-[#F5F1EA]/90 text-[#111111] rounded-[2px]">
            {product.category}
          </span>

          {/* Quick view bar on desktop hover */}
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="hidden sm:flex items-center justify-center absolute inset-x-3 bottom-3 py-2.5 bg-[#111111]/92 text-[#F5F1EA] mono-data text-[10px] tracking-[0.16em] rounded-[2px] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1F3FA8]"
          >
            QUICK VIEW
          </button>
        </div>

        {/* Metadata */}
        <div className="pt-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <RoastDots level={product.roastLevel} showLabel roastName={product.roastName} />
            <span className="mono-data text-[10px] text-[#8E8A84] hidden sm:inline">
              {product.unit}
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3
              className={`font-editorial leading-snug group-hover:text-[#1F3FA8] transition-colors ${
                featured ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
              }`}
            >
              {product.name}
            </h3>
          </Link>

          {/* Flavour note chips */}
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {product.notes.slice(0, 3).map((note) => (
              <span
                key={note}
                className="mono-data text-[9px] sm:text-[10px] px-2 py-0.5 bg-[#E8E0D2] text-[#111111]/85 rounded-[2px]"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Price + Add */}
      <div className="flex items-center justify-between gap-3 mt-4 pt-3 hairline-t">
        <span className="font-editorial text-lg sm:text-xl">{product.priceDisplay}</span>
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to bag`}
          className={`min-h-[38px] px-3.5 py-2 rounded-[2px] mono-data text-[10px] inline-flex items-center gap-1.5 transition-colors duration-300 ${
            justAdded
              ? 'bg-[#0F6E6A] text-[#F5F1EA]'
              : 'bg-[#111111] text-[#F5F1EA] hover:bg-[#1F3FA8]'
          }`}
        >
          {justAdded ? (
            <>
              Added <Check className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              Add <Plus className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </article>
  );
}
