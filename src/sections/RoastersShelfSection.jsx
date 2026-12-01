import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, SHELF_FILTERS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function RoastersShelfSection() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <section className="bg-[#FAF7F2] text-[#0B0A09] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 hairline-b">
          <div>
            <p className="section-label text-[#C89B5E] mb-3">02 — THE ROASTER&apos;S SHELF</p>
            <h2 className="font-editorial font-light text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.02] tracking-[-0.02em]">
              Find your <em className="italic text-[#1B45C8]">coffee</em>.
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-4">
            <p className="text-sm text-[#7A7268] max-w-md sm:text-right">
              100% Arabica roasted fresh twice a week. Filter by format or explore our full
              single-estate catalog.
            </p>
            <Link
              to="/shop"
              className="mono-data text-xs text-[#1B45C8] inline-flex items-center gap-2 link-draw self-start sm:self-end"
            >
              View Full Roaster Catalog <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Filter Chips */}
        <div
          role="tablist"
          aria-label="Filter coffees by format"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar py-6"
        >
          {SHELF_FILTERS.map((chip) => {
            const active = activeFilter === chip;
            return (
              <button
                key={chip}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveFilter(chip)}
                className={`min-h-[42px] px-5 py-2 rounded-[4px] mono-data text-[11px] whitespace-nowrap transition-all duration-300 border ${
                  active
                    ? 'bg-[#1B45C8] text-[#FAF7F2] border-[#1B45C8]'
                    : 'bg-white text-[#0B0A09] border-[#0B0A09]/12 hover:border-[#1B45C8] hover:text-[#1B45C8]'
                }`}
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Editorial Mixed-Size Grid on Desktop, 2-Column on Mobile */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-2 md:grid-cols-12 gap-4 sm:gap-6 mt-4"
          >
            {filtered.map((product, idx) => {
              const isHeroSlot = activeFilter === 'All' && idx === 0;
              const isWideSlot = activeFilter === 'All' && idx === 3;
              const colSpan = isHeroSlot
                ? 'col-span-2 md:col-span-6'
                : isWideSlot
                ? 'col-span-2 md:col-span-6'
                : 'col-span-1 md:col-span-3';

              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  featured={isHeroSlot || isWideSlot}
                  className={colSpan}
                />
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
