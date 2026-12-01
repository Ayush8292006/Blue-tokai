import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, SHELF_FILTERS } from '../data/products';

const ROAST_FILTERS = ['All', 'Light', 'Medium', 'Medium Dark'];
const PROCESS_FILTERS = ['All', 'Washed', 'Pulp Sun Dried', 'Cold-Extracted'];
const NOTE_FILTERS = ['All', 'Chocolate', 'Cocoa', 'Caramel', 'Citrus', 'Plum'];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [category, setCategory] = useState(
    SHELF_FILTERS.includes(initialCategory) ? initialCategory : 'All'
  );
  const [roast, setRoast] = useState('All');
  const [process, setProcess] = useState('All');
  const [note, setNote] = useState('All');
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && SHELF_FILTERS.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const resetAll = () => {
    handleCategoryChange('All');
    setRoast('All');
    setProcess('All');
    setNote('All');
    setMaxPrice(1000);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (roast !== 'All' && !p.roastName.toLowerCase().includes(roast.toLowerCase())) {
        return false;
      }
      if (process !== 'All' && !p.process.toLowerCase().includes(process.toLowerCase())) {
        return false;
      }
      if (
        note !== 'All' &&
        !p.notes.some((n) => n.toLowerCase().includes(note.toLowerCase()))
      ) {
        return false;
      }
      if (p.price != null && p.price > maxPrice) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => (a.price ?? 99999) - (b.price ?? 99999));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    }
    if (sortBy === 'roast-asc') {
      return [...list].sort((a, b) => a.roastLevel - b.roastLevel);
    }
    return list;
  }, [category, roast, process, note, maxPrice, sortBy]);

  const FilterControls = () => (
    <div className="space-y-8">
      <div>
        <p className="section-label text-[#7A7268] mb-3">Category</p>
        <div className="flex flex-col gap-1.5">
          {SHELF_FILTERS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => handleCategoryChange(c)}
              className={`text-left text-sm py-1.5 px-2.5 rounded-[2px] transition-colors ${
                category === c
                  ? 'bg-[#0B0A09] text-[#FAF7F2]'
                  : 'hover:bg-[#EFE9DF] text-[#0B0A09]/85'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="hairline-t pt-6">
        <p className="section-label text-[#7A7268] mb-3">Roast Profile</p>
        <div className="flex flex-wrap gap-1.5">
          {ROAST_FILTERS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoast(r)}
              className={`mono-data text-[10px] px-2.5 py-1.5 rounded-[2px] border transition-colors ${
                roast === r
                  ? 'bg-[#1B45C8] text-[#FAF7F2] border-[#1B45C8]'
                  : 'border-[#0B0A09]/18 hover:border-[#1B45C8]'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="hairline-t pt-6">
        <p className="section-label text-[#7A7268] mb-3">Process</p>
        <div className="flex flex-wrap gap-1.5">
          {PROCESS_FILTERS.map((pr) => (
            <button
              key={pr}
              type="button"
              onClick={() => setProcess(pr)}
              className={`mono-data text-[10px] px-2.5 py-1.5 rounded-[2px] border transition-colors ${
                process === pr
                  ? 'bg-[#0A7B73] text-[#FAF7F2] border-[#0A7B73]'
                  : 'border-[#0B0A09]/18 hover:border-[#0A7B73]'
              }`}
            >
              {pr}
            </button>
          ))}
        </div>
      </div>

      <div className="hairline-t pt-6">
        <p className="section-label text-[#7A7268] mb-3">Flavour Notes</p>
        <div className="flex flex-wrap gap-1.5">
          {NOTE_FILTERS.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setNote(n)}
              className={`mono-data text-[10px] px-2.5 py-1.5 rounded-[2px] border transition-colors ${
                note === n
                  ? 'bg-[#0B0A09] text-[#FAF7F2] border-[#0B0A09]'
                  : 'border-[#0B0A09]/18 hover:border-[#0B0A09]'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="hairline-t pt-6">
        <div className="flex items-center justify-between mb-2">
          <p className="section-label text-[#7A7268]">Max Price</p>
          <span className="mono-data text-[11px]">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={250}
          max={1000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#1B45C8]"
        />
      </div>

      <button
        type="button"
        onClick={resetAll}
        className="mono-data text-[10px] text-[#7A7268] hover:text-[#1B45C8] link-draw"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <PageTransition>
      <main className="bg-[#FAF7F2] text-[#0B0A09] pt-32 sm:pt-40 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          {/* Header */}
          <div className="pb-10 hairline-b flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="section-label text-[#7A7268] mb-3">ROASTED TWICE A WEEK · 100% ARABICA</p>
              <h1 className="font-editorial font-light text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.98] tracking-[-0.025em]">
                The Roaster&apos;s <em className="italic">Shop</em>.
              </h1>
            </div>
            <p className="text-sm text-[#7A7268] max-w-md">
              Direct from 80+ Indian partner estates. Free delivery above ₹350 and Circle loyalty
              coins on every order.
            </p>
          </div>

          {/* Toolbar */}
          <div className="py-5 hairline-b flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden min-h-[40px] px-3.5 py-2 hairline-all rounded-[3px] mono-data text-[11px] inline-flex items-center gap-2"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
              </button>
              <span className="mono-data text-[11px] text-[#7A7268]">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'COFFEE' : 'COFFEES'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label htmlFor="shop-sort" className="mono-data text-[10px] text-[#7A7268] hidden sm:inline">
                SORT
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent hairline-all rounded-[3px] px-3 py-2 text-xs focus:outline-none focus:border-[#1B45C8]"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="roast-asc">Roast: Light to Dark</option>
              </select>
            </div>
          </div>

          {/* Sidebar + Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10">
            <aside className="hidden lg:block lg:col-span-3 hairline-r pr-8">
              <FilterControls />
            </aside>

            <section className="lg:col-span-9">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-7 gap-y-10 sm:gap-y-12">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="py-20 text-center hairline-all rounded-[4px] bg-[#EFE9DF]/40">
                  <p className="font-editorial text-3xl mb-2">No coffees match these filters.</p>
                  <p className="text-sm text-[#7A7268] mb-6">
                    Try clearing a note or roast filter to explore the rest of our shelf.
                  </p>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="btn-editorial btn-tokai px-6 py-3 text-sm"
                  >
                    <span>Reset Filters</span>
                  </button>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Mobile Filters Drawer */}
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-[90] bg-[#0B0A09]/60 flex justify-end lg:hidden"
            onClick={() => setMobileFiltersOpen(false)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs bg-[#FAF7F2] h-full p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 mb-6 hairline-b">
                <p className="section-label">FILTERS</p>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="p-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterControls />
            </div>
          </div>
        )}
      </main>
    </PageTransition>
  );
}
