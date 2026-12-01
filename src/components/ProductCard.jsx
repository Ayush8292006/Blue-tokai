import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Plus, Eye } from 'lucide-react';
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
      className={`group bg-[#FFFFFF] border border-[#0B0A09]/10 hover:border-[#1B45C8]/45 rounded-[6px] p-2.5 sm:p-4 flex flex-col justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 ${className}`}
    >
      <div>
        <div
          className={`relative bg-[#EFE9DF] rounded-[4px] overflow-hidden ${
            featured ? 'aspect-[4/3.6] sm:aspect-[16/11]' : 'aspect-[4/4.3] sm:aspect-[4/4.5]'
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

          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0A09]/45 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
            aria-hidden="true"
          />

          {/* Top-left category badge */}
          <span className="mono-data text-[8px] sm:text-[10px] absolute top-2 left-2 sm:top-3 sm:left-3 max-w-[calc(100%-3.25rem)] sm:max-w-none truncate px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#0B0A09]/85 text-[#FAF7F2] rounded-[3px]">
            {product.category}
          </span>

          {/* Mobile tap-friendly Quick View icon */}
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="sm:hidden absolute top-2 right-2 w-8 h-8 rounded-full bg-[#FAF7F2]/92 text-[#0B0A09] flex items-center justify-center border border-[#0B0A09]/10 active:scale-95"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>

          {/* Desktop hover Quick View bar */}
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="hidden sm:flex items-center justify-center gap-2 absolute inset-x-3 bottom-3 py-2.5 bg-[#FAF7F2]/95 text-[#0B0A09] mono-data text-[10px] tracking-[0.16em] rounded-[3px] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1B45C8] hover:text-[#FAF7F2]"
          >
            <Eye className="w-3.5 h-3.5" />
            QUICK VIEW
          </button>
        </div>

        {/* Metadata */}
        <div className="pt-3 sm:pt-4 px-0.5 sm:px-1">
          <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
            <RoastDots level={product.roastLevel} showLabel roastName={product.roastName} />
            <span className="mono-data text-[10px] text-[#7A7268] hidden sm:inline">
              {product.unit}
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3
              className={`font-editorial leading-snug text-[#0B0A09] group-hover:text-[#1B45C8] transition-colors line-clamp-2 ${
                featured ? 'text-lg sm:text-2xl' : 'text-[15px] sm:text-lg'
              }`}
            >
              {product.name}
            </h3>
          </Link>

          {/* Flavour note chips (max 2 on mobile for tidy 2-col balance, 3 on sm+) */}
          <div className="flex flex-wrap gap-1 sm:gap-1.5 mt-2">
            {product.notes.slice(0, 3).map((note, idx) => (
              <span
                key={note}
                className={`mono-data text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 bg-[#FAF7F2] border border-[#C89B5E]/35 text-[#6B4A35] rounded-[3px] ${
                  idx === 2 ? 'hidden sm:inline-block' : ''
                }`}
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Price + Add */}
      <div className="flex items-center justify-between gap-2 mt-3 sm:mt-4 pt-3 px-0.5 sm:px-1 hairline-t">
        <span className="font-editorial text-base sm:text-2xl text-[#0B0A09]">
          {product.priceDisplay}
        </span>
        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to bag`}
          className={`min-h-[38px] sm:min-h-[40px] px-3 sm:px-4 py-1.5 sm:py-2 rounded-[4px] mono-data text-[10px] inline-flex items-center gap-1 transition-colors duration-300 ${
            justAdded
              ? 'bg-[#0A7B73] text-[#FAF7F2]'
              : 'bg-[#0B0A09] text-[#FAF7F2] hover:bg-[#1B45C8]'
          }`}
        >
          {justAdded ? (
            <>
              Added <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </>
          ) : (
            <>
              Add <Plus className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </>
          )}
        </button>
      </div>
    </article>
  );
}
