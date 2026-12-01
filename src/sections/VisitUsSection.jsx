import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Navigation, Clock, Star, ArrowRight } from 'lucide-react';
import { FEATURED_OUTLET, OUTLETS, OUTLET_CITIES, isOutletOpenIST } from '../data/outlets';
import { BRAND_COPY } from '../data/copy';

export default function VisitUsSection() {
  const [cityFilter, setCityFilter] = useState('All Cities');
  const nearbyOutlets = useMemo(() => OUTLETS.slice(1), []);
  const filteredNearby = useMemo(
    () =>
      cityFilter === 'All Cities'
        ? nearbyOutlets
        : nearbyOutlets.filter((o) => o.city === cityFilter),
    [cityFilter, nearbyOutlets]
  );

  const [hoveredOutlet, setHoveredOutlet] = useState(nearbyOutlets[0]);
  const { isOpen, formattedTime } = isOutletOpenIST(
    FEATURED_OUTLET.openHour,
    FEATURED_OUTLET.closeHour
  );

  return (
    <section className="bg-[#F5F1EA] text-[#111111] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 hairline-b">
          <div>
            <p className="section-label text-[#8E8A84] mb-3">06 — VISIT US · GHAZIABAD &amp; NCR</p>
            <h2 className="font-editorial font-light text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.02em]">
              Your nearest <em className="italic">Blue Tokai</em>.
            </h2>
          </div>
          <Link
            to="/visit"
            className="mono-data text-xs text-[#1F3FA8] inline-flex items-center gap-2 link-draw self-start md:self-end"
          >
            All Cafes &amp; Roastery Tours <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured RDC Ghaziabad Card */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#E8E0D2] hairline-all rounded-[4px] overflow-hidden">
          <div className="lg:col-span-6 relative aspect-[16/11] lg:aspect-auto bg-[#111111]">
            <img
              src={FEATURED_OUTLET.image}
              alt={FEATURED_OUTLET.name}
              loading="lazy"
              className="w-full h-full object-cover photo-grade"
            />
            <span className="mono-data text-[10px] bg-[#111111]/88 text-[#F5F1EA] px-3 py-1.5 rounded-[2px] absolute top-4 left-4">
              FEATURED OUTLET · GHAZIABAD
            </span>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="section-label text-[#6B4A35]">{FEATURED_OUTLET.type}</span>
                {/* Live IST Open Pill */}
                <span
                  className={`inline-flex items-center gap-2 mono-data text-[10px] px-2.5 py-1 rounded-[2px] ${
                    isOpen
                      ? 'bg-[#0F6E6A]/15 text-[#0F6E6A]'
                      : 'bg-[#111111]/10 text-[#111111]/70'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isOpen ? 'bg-[#0F6E6A]' : 'bg-[#8E8A84]'
                    }`}
                  />
                  {isOpen ? 'OPEN NOW' : 'CLOSED'} · {formattedTime}
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl leading-tight mb-3">
                {FEATURED_OUTLET.name}
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-sm mb-5">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Star className="w-4 h-4 fill-[#1F3FA8] text-[#1F3FA8]" />
                  {FEATURED_OUTLET.rating}★
                  <span className="text-[#8E8A84] font-normal">
                    ({FEATURED_OUTLET.reviews} reviews)
                  </span>
                </span>
                <span className="text-[#8E8A84]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#111111]/80">
                  <Clock className="w-4 h-4 text-[#6B4A35]" />
                  {FEATURED_OUTLET.hours}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#111111]/80 leading-relaxed mb-6">
                {FEATURED_OUTLET.address}
              </p>

              {/* Cafe Menu Highlights */}
              <div className="pt-5 hairline-t">
                <p className="mono-data text-[10px] text-[#8E8A84] mb-2.5">ON THE CAFE MENU</p>
                <div className="flex flex-wrap gap-1.5">
                  {BRAND_COPY.cafeMenuHighlights.map((item) => (
                    <span
                      key={item}
                      className="mono-data text-[10px] px-2.5 py-1 bg-[#F5F1EA] text-[#111111] rounded-[2px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4 hairline-t">
              <a
                href={FEATURED_OUTLET.telHref}
                className="btn-editorial btn-tokai px-6 py-3.5 text-sm font-medium inline-flex items-center gap-2 min-h-[44px]"
              >
                <Phone className="w-4 h-4" />
                <span>Call {FEATURED_OUTLET.phone}</span>
              </a>
              <a
                href={FEATURED_OUTLET.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial border border-[#111111]/25 text-[#111111] hover:text-[#F5F1EA] hover:border-[#1F3FA8] px-6 py-3.5 text-sm font-medium inline-flex items-center gap-2 min-h-[44px]"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Nearby Outlets List with City Chips & Photo Crossfade */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="section-label text-[#8E8A84]">NEARBY OUTLETS</p>
              <div className="flex flex-wrap gap-1.5">
                {OUTLET_CITIES.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setCityFilter(city)}
                    className={`mono-data text-[10px] px-3 py-1.5 rounded-[2px] border transition-colors ${
                      cityFilter === city
                        ? 'bg-[#111111] text-[#F5F1EA] border-[#111111]'
                        : 'border-[#111111]/20 hover:border-[#1F3FA8]'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[#111111]/15 hairline-t hairline-b">
              {filteredNearby.map((outlet) => {
                const isSelected = hoveredOutlet?.id === outlet.id;
                return (
                  <div
                    key={outlet.id}
                    onMouseEnter={() => setHoveredOutlet(outlet)}
                    onClick={() => setHoveredOutlet(outlet)}
                    className={`py-5 px-3 -mx-3 rounded-[3px] cursor-pointer transition-colors ${
                      isSelected ? 'bg-[#E8E0D2]/70' : 'hover:bg-[#E8E0D2]/40'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="mono-data text-[10px] text-[#0F6E6A]">{outlet.city}</span>
                        <h4 className="font-editorial text-xl sm:text-2xl mt-0.5">
                          {outlet.shortName}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#8E8A84] mt-1">{outlet.address}</p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 shrink-0">
                        <a
                          href={outlet.telHref}
                          className="mono-data text-[11px] text-[#111111] hover:text-[#1F3FA8]"
                        >
                          {outlet.phone}
                        </a>
                        <a
                          href={outlet.mapsUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="mono-data text-[10px] text-[#1F3FA8] link-draw"
                        >
                          Directions →
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Photo Crossfade Preview on Desktop */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative aspect-[4/3.4] rounded-[4px] overflow-hidden bg-[#111111]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={hoveredOutlet?.id}
                  src={hoveredOutlet?.image}
                  alt={hoveredOutlet?.name}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 w-full h-full object-cover photo-grade"
                />
              </AnimatePresence>
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#111111]/85 via-[#111111]/40 to-transparent text-[#F5F1EA]">
                <p className="mono-data text-[10px] text-[#F5F1EA]/70">{hoveredOutlet?.hours}</p>
                <p className="font-editorial text-2xl mt-0.5">{hoveredOutlet?.shortName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
