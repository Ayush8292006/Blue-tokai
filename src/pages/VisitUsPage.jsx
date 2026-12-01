import React, { useState, useMemo } from 'react';
import { Phone, Navigation, Clock, Star, Search } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import {
  OUTLETS,
  OUTLET_CITIES,
  ROASTERIES,
  FEATURED_OUTLET,
  isOutletOpenIST,
} from '../data/outlets';
import { BRAND_COPY } from '../data/copy';

export default function VisitUsPage() {
  const [city, setCity] = useState('All Cities');
  const [query, setQuery] = useState('');
  const [selectedOutlet, setSelectedOutlet] = useState(FEATURED_OUTLET);

  const filtered = useMemo(() => {
    return OUTLETS.filter((o) => {
      if (city !== 'All Cities' && o.city !== city) return false;
      if (
        query.trim() &&
        !`${o.name} ${o.address} ${o.city}`.toLowerCase().includes(query.toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [city, query]);

  const { isOpen, formattedTime } = isOutletOpenIST(
    selectedOutlet.openHour,
    selectedOutlet.closeHour
  );

  const mapQuery = encodeURIComponent(
    selectedOutlet.coords || `${selectedOutlet.city}, Uttar Pradesh, India`
  );

  return (
    <PageTransition>
      <main className="bg-[#F5F1EA] text-[#111111] pt-32 sm:pt-40 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          {/* Header */}
          <div className="pb-10 hairline-b flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="section-label text-[#0F6E6A] mb-3">CAFES &amp; ROASTERIES</p>
              <h1 className="font-editorial font-light text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.025em]">
                Visit <em className="italic">Blue Tokai</em>.
              </h1>
            </div>
            <p className="text-sm sm:text-base text-[#111111]/75 max-w-md leading-relaxed">
              Refractometer-dialed espresso, single-estate pour overs, cold brew, and freshly baked
              pastry counters — starting with our Ghaziabad &amp; NCR cafes.
            </p>
          </div>

          {/* Filter & Search Bar */}
          <div className="py-6 hairline-b flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {OUTLET_CITIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCity(c)}
                  className={`min-h-[40px] px-4 py-2 mono-data text-[11px] rounded-[3px] border transition-colors ${
                    city === c
                      ? 'bg-[#111111] text-[#F5F1EA] border-[#111111]'
                      : 'border-[#111111]/20 hover:border-[#1F3FA8]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 border-b border-[#111111]/25 pb-1.5 min-w-[240px]">
              <Search className="w-4 h-4 text-[#8E8A84]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search locality or road..."
                className="bg-transparent text-sm w-full focus:outline-none"
              />
            </div>
          </div>

          {/* Outlet Finder + Map Embed */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-10 items-start">
            {/* Outlets list */}
            <div className="lg:col-span-6 space-y-4">
              {filtered.map((outlet) => {
                const active = selectedOutlet.id === outlet.id;
                const status = isOutletOpenIST(outlet.openHour, outlet.closeHour);
                return (
                  <article
                    key={outlet.id}
                    onClick={() => setSelectedOutlet(outlet)}
                    className={`p-6 rounded-[4px] border cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#E8E0D2] border-[#1F3FA8]'
                        : 'bg-[#F5F1EA] border-[#111111]/14 hover:bg-[#E8E0D2]/50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <span className="mono-data text-[10px] text-[#6B4A35]">
                          {outlet.city} · {outlet.type}
                        </span>
                        <h2 className="font-editorial text-2xl sm:text-3xl mt-0.5">
                          {outlet.name}
                        </h2>
                      </div>
                      <span
                        className={`mono-data text-[10px] px-2 py-1 rounded-[2px] shrink-0 ${
                          status.isOpen
                            ? 'bg-[#0F6E6A]/15 text-[#0F6E6A]'
                            : 'bg-[#111111]/10 text-[#111111]/70'
                        }`}
                      >
                        {status.isOpen ? 'OPEN' : 'CLOSED'}
                      </span>
                    </div>

                    <p className="text-sm text-[#111111]/75 leading-relaxed mb-3">
                      {outlet.address}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-[#111111]/80 mb-4">
                      {outlet.rating && (
                        <span className="inline-flex items-center gap-1 font-medium">
                          <Star className="w-3.5 h-3.5 fill-[#1F3FA8] text-[#1F3FA8]" />
                          {outlet.rating}★ ({outlet.reviews} reviews)
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#8E8A84]" />
                        {outlet.hours}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-3 hairline-t">
                      <a
                        href={outlet.telHref}
                        onClick={(e) => e.stopPropagation()}
                        className="mono-data text-[11px] inline-flex items-center gap-1.5 text-[#111111] hover:text-[#1F3FA8]"
                      >
                        <Phone className="w-3.5 h-3.5" /> {outlet.phone}
                      </a>
                      <a
                        href={outlet.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mono-data text-[11px] inline-flex items-center gap-1.5 text-[#1F3FA8] link-draw"
                      >
                        <Navigation className="w-3.5 h-3.5" /> Directions
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right Sticky Map Embed + Selected Outlet Photo */}
            <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
              <div className="bg-[#E8E0D2] hairline-all rounded-[4px] overflow-hidden">
                <div className="aspect-[16/9] bg-[#111111] relative">
                  <img
                    src={selectedOutlet.image}
                    alt={selectedOutlet.name}
                    className="w-full h-full object-cover photo-grade"
                  />
                  <span className="mono-data text-[10px] bg-[#111111]/85 text-[#F5F1EA] px-3 py-1.5 rounded-[2px] absolute bottom-3 left-3">
                    {isOpen ? `OPEN NOW · ${formattedTime}` : `CLOSED · ${formattedTime}`}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-editorial text-2xl">{selectedOutlet.name}</h3>
                  <p className="text-sm text-[#111111]/75 mt-1">{selectedOutlet.address}</p>
                </div>
              </div>

              <div className="aspect-[16/11] w-full rounded-[4px] overflow-hidden hairline-all bg-[#E8E0D2]">
                <iframe
                  title={`Map location for ${selectedOutlet.name}`}
                  src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0 grayscale-[20%] contrast-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Cafe Menu Highlights Strip */}
          <section className="mt-20 py-10 hairline-t hairline-b">
            <p className="section-label text-[#8E8A84] mb-4">ACROSS OUR CAFES</p>
            <div className="flex flex-wrap gap-3">
              {BRAND_COPY.cafeMenuHighlights.map((item) => (
                <span
                  key={item}
                  className="font-editorial text-xl sm:text-2xl px-4 py-2 bg-[#E8E0D2] rounded-[3px]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          {/* Gurgaon & Bangalore Roasteries */}
          <section id="roasteries" className="mt-20">
            <p className="section-label text-[#0F6E6A] mb-3">ROASTERY TOURS ON REQUEST</p>
            <h2 className="font-editorial font-light text-4xl sm:text-5xl mb-10">
              Our <em className="italic">Roasteries</em>.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ROASTERIES.map((roastery) => (
                <article
                  key={roastery.city}
                  className="bg-[#111111] text-[#F5F1EA] rounded-[4px] overflow-hidden"
                >
                  <div className="aspect-[16/10]">
                    <img
                      src={roastery.image}
                      alt={roastery.title}
                      loading="lazy"
                      className="w-full h-full object-cover photo-grade"
                    />
                  </div>
                  <div className="p-7">
                    <p className="mono-data text-[10px] text-[#0F6E6A] mb-2">{roastery.city}</p>
                    <h3 className="font-editorial text-2xl sm:text-3xl mb-3">{roastery.title}</h3>
                    <p className="text-sm text-[#F5F1EA]/75 leading-relaxed mb-5">
                      {roastery.detail}
                    </p>
                    <a
                      href={`mailto:getcoffee@bluetokai.com?subject=${encodeURIComponent(
                        `${roastery.city} Roastery Tour Request`
                      )}`}
                      className="mono-data text-xs text-[#F5F1EA] hover:text-[#1F3FA8] link-draw"
                    >
                      Request a Tour →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
