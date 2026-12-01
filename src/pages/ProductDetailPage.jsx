import React, { useState, useMemo, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, ArrowLeft, Repeat } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProductCard from '../components/ProductCard';
import { RoastDots } from '../components/PeacockMotif';
import { PRODUCTS, GRIND_OPTIONS, WEIGHT_OPTIONS } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { addItem } = useCart();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0],
    [slug]
  );

  const [activeImage, setActiveImage] = useState(product.gallery[0] || product.image);
  const [selectedGrind, setSelectedGrind] = useState(GRIND_OPTIONS[0].label);
  const [selectedWeight, setSelectedWeight] = useState(WEIGHT_OPTIONS[0].label);
  const [subscribe, setSubscribe] = useState(false);
  const [cadence, setCadence] = useState('Every 2 weeks');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setActiveImage(product.gallery[0] || product.image);
    setSelectedGrind(GRIND_OPTIONS[0].label);
    setSelectedWeight(WEIGHT_OPTIONS[0].label);
    setSubscribe(false);
  }, [product]);

  const related = useMemo(
    () => PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3),
    [product]
  );

  const handleAdd = () => {
    addItem(product, {
      grind: product.hasGrind ? selectedGrind : null,
      weight: product.hasWeight ? selectedWeight : product.unit,
      subscribe,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.gallery,
    description: product.summary,
    brand: { '@type': 'Brand', name: 'Blue Tokai Coffee Roasters' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      ...(product.price != null ? { price: String(product.price) } : {}),
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <PageTransition>
      <main className="bg-[#FAF7F2] text-[#0B0A09] pt-28 sm:pt-36 pb-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />

        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          {/* Breadcrumb */}
          <div className="mb-8 flex items-center justify-between">
            <Link
              to="/shop"
              className="mono-data text-[11px] text-[#7A7268] hover:text-[#1B45C8] inline-flex items-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Shop
            </Link>
            <span className="mono-data text-[10px] text-[#7A7268]">{product.format}</span>
          </div>

          {/* Product Main Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="aspect-[4/4.6] bg-[#EFE9DF] rounded-[4px] overflow-hidden">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover photo-grade"
                />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(imgUrl)}
                    className={`aspect-square rounded-[3px] overflow-hidden bg-[#EFE9DF] border transition-colors ${
                      activeImage === imgUrl ? 'border-[#1B45C8]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${product.name} view ${idx + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover photo-grade"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Buy Box + Roaster's Lab Specs */}
            <div className="lg:col-span-6">
              <p className="section-label text-[#0A7B73] mb-2">
                {product.estate} · {product.region}
              </p>
              <h1 className="font-editorial font-light text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.04] tracking-[-0.02em]">
                {product.name}
              </h1>
              <p className="text-sm text-[#7A7268] mt-2">{product.subtitle}</p>

              <div className="flex items-center justify-between gap-4 py-5 mt-5 hairline-t hairline-b">
                <span className="font-editorial text-3xl sm:text-4xl">{product.priceDisplay}</span>
                <RoastDots level={product.roastLevel} showLabel roastName={product.roastName} />
              </div>

              <p className="text-sm sm:text-base text-[#0B0A09]/82 leading-relaxed mt-6">
                {product.summary}
              </p>

              {/* Flavour Note Chips */}
              <div className="mt-5">
                <p className="mono-data text-[10px] text-[#7A7268] mb-2">TASTING NOTES</p>
                <div className="flex flex-wrap gap-2">
                  {product.notes.map((n) => (
                    <span
                      key={n}
                      className="mono-data text-[11px] px-3 py-1.5 bg-[#EFE9DF] rounded-[2px]"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Grind Selector (6 authentic methods) */}
              {product.hasGrind && (
                <div className="mt-7">
                  <div className="flex items-center justify-between mb-2.5">
                    <p className="mono-data text-[10px] text-[#7A7268]">GRIND SIZE</p>
                    <span className="text-xs text-[#7A7268]">
                      {GRIND_OPTIONS.find((g) => g.label === selectedGrind)?.note}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {GRIND_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedGrind(opt.label)}
                        className={`min-h-[44px] px-3 py-2 text-xs rounded-[3px] border text-left transition-colors ${
                          selectedGrind === opt.label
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

              {/* Weight Selector */}
              {product.hasWeight && (
                <div className="mt-6">
                  <p className="mono-data text-[10px] text-[#7A7268] mb-2.5">PACK WEIGHT</p>
                  <div className="flex gap-2">
                    {WEIGHT_OPTIONS.map((w) => (
                      <button
                        key={w.id}
                        type="button"
                        onClick={() => setSelectedWeight(w.label)}
                        className={`min-h-[44px] px-5 py-2 mono-data text-xs rounded-[3px] border transition-colors ${
                          selectedWeight === w.label
                            ? 'bg-[#0B0A09] text-[#FAF7F2] border-[#0B0A09]'
                            : 'border-[#0B0A09]/20 hover:border-[#1B45C8]'
                        }`}
                      >
                        {w.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Subscribe Toggle */}
              {product.subscribable && (
                <div className="mt-6 p-4 bg-[#EFE9DF]/65 hairline-all rounded-[4px]">
                  <div className="flex items-center justify-between gap-4">
                    <label
                      htmlFor="subscribe-toggle"
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <Repeat className="w-4 h-4 text-[#1B45C8]" />
                      <div>
                        <p className="text-sm font-medium">Subscribe &amp; Never Run Out</p>
                        <p className="text-xs text-[#7A7268]">
                          Roasted fresh twice a week · Pause or cancel anytime
                        </p>
                      </div>
                    </label>
                    <input
                      id="subscribe-toggle"
                      type="checkbox"
                      checked={subscribe}
                      onChange={(e) => setSubscribe(e.target.checked)}
                      className="w-5 h-5 accent-[#1B45C8] cursor-pointer"
                    />
                  </div>
                  {subscribe && (
                    <div className="mt-3 pt-3 hairline-t flex items-center gap-2">
                      {['Every 2 weeks', 'Every 4 weeks', 'Monthly'].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setCadence(c)}
                          className={`mono-data text-[10px] px-2.5 py-1 rounded-[2px] border ${
                            cadence === c
                              ? 'bg-[#1B45C8] text-[#FAF7F2] border-[#1B45C8]'
                              : 'border-[#0B0A09]/20'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Add to Bag Button */}
              <div className="mt-7 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 min-h-[52px] btn-editorial ${
                    added ? 'bg-[#0A7B73] text-[#FAF7F2]' : 'btn-tokai'
                  } text-sm font-medium`}
                >
                  <span className="inline-flex items-center gap-2">
                    {added ? (
                      <>
                        Added to Bag <Check className="w-4 h-4" />
                      </>
                    ) : (
                      `${subscribe ? 'Start Subscription' : 'Add to Bag'} — ${product.priceDisplay}`
                    )}
                  </span>
                </button>
              </div>
              <p className="mono-data text-[10px] text-[#7A7268] mt-3">
                FREE DELIVERY ABOVE ₹350 · EARN CIRCLE LOYALTY COINS · EVERY BATCH CUPPED
              </p>

              {/* Roaster's Lab Mono Data Table */}
              <div className="mt-10 pt-8 hairline-t">
                <p className="section-label text-[#7A7268] mb-4">ROASTER&apos;S LAB SPECIFICATIONS</p>
                <dl className="divide-y divide-[#0B0A09]/12 hairline-t hairline-b text-xs">
                  {[
                    ['ESTATE', product.estate],
                    ['REGION', product.region],
                    ['ALTITUDE', product.altitude],
                    ['PROCESS', product.process],
                    ['VARIETAL', product.varietal],
                    ['ROAST LEVEL', `${product.roastName} (${product.roastLevel}/5)`],
                    ['RECOMMENDED BREW', product.brewGuide.method],
                    ['RATIO & TEMP', `${product.brewGuide.ratio} · ${product.brewGuide.temp}`],
                  ].map(([k, v]) => (
                    <div key={k} className="py-3 grid grid-cols-12 gap-2">
                      <dt className="col-span-5 mono-data text-[10px] text-[#7A7268]">{k}</dt>
                      <dd className="col-span-7 text-sm font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Estate Story */}
              <div className="mt-8">
                <p className="section-label text-[#7A7268] mb-3">THE ESTATE STORY</p>
                <p className="text-sm sm:text-base text-[#0B0A09]/80 leading-relaxed">
                  {product.estateStory}
                </p>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-24 pt-16 hairline-t">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="section-label text-[#7A7268] mb-2">FROM THE SAME SHELF</p>
                <h2 className="font-editorial text-3xl sm:text-4xl">
                  Explore more <em className="italic">roasts</em>.
                </h2>
              </div>
              <Link to="/shop" className="mono-data text-xs text-[#1B45C8] link-draw">
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 sm:gap-x-7 gap-y-10">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
