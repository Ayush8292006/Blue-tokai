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
    <section className="bg-[#FAF7F2] text-[#0B0A09] py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 hairline-b">
          <div>
            <p className="section-label text-[#C89B5E] mb-3">06 — VISIT US · GHAZIABAD &amp; NCR</p>
            <h2 className="font-editorial font-light text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.02em]">
              Your nearest <em className="italic text-[#1B45C8]">Blue Tokai</em>.
            </h2>
          </div>
          <Link
            to="/visit"
            className="mono-data text-xs text-[#1B45C8] inline-flex items-center gap-2 link-draw self-start md:self-end"
          >
            All Cafes &amp; Roastery Tours <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Featured RDC Ghaziabad Flagship Obsidian Card */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-0 bg-[#0B0A09] text-[#FAF7F2] border border-[#C89B5E]/30 rounded-[6px] overflow-hidden">
          <div className="lg:col-span-6 relative aspect-[16/11] lg:aspect-auto bg-[#161311]">
            <img
              src={FEATURED_OUTLET.image}
              alt={FEATURED_OUTLET.name}
              loading="lazy"
              className="w-full h-full object-cover photo-grade"
            />
            <span className="mono-data text-[10px] bg-[#0B0A09]/90 border border-[#C89B5E]/40 text-[#C89B5E] px-3 py-1.5 rounded-[3px] absolute top-4 left-4">
              FEATURED OUTLET · GHAZIABAD
            </span>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="section-label text-[#C89B5E]">{FEATURED_OUTLET.type}</span>
                {/* Live IST Open Pill */}
                <span
                  className={`inline-flex items-center gap-2 mono-data text-[10px] px-2.5 py-1 rounded-[3px] ${
                    isOpen
                      ? 'bg-[#0A7B73]/25 text-[#5CE0D6] border border-[#0A7B73]/50'
                      : 'bg-[#FAF7F2]/10 text-[#FAF7F2]/70'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isOpen ? 'bg-[#5CE0D6]' : 'bg-[#7A7268]'
                    }`}
                  />
                  {isOpen ? 'OPEN NOW' : 'CLOSED'} · {formattedTime}
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl leading-tight mb-3">
                {FEATURED_OUTLET.name}
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-sm mb-5">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#C89B5E]">
                  <Star className="w-4 h-4 fill-[#C89B5E] text-[#C89B5E]" />
                  {FEATURED_OUTLET.rating}★
                  <span className="text-[#FAF7F2]/65 font-normal">
                    ({FEATURED_OUTLET.reviews} reviews)
                  </span>
                </span>
                <span className="text-[#FAF7F2]/30">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#FAF7F2]/80">
                  <Clock className="w-4 h-4 text-[#C89B5E]" />
                  {FEATURED_OUTLET.hours}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#FAF7F2]/78 leading-relaxed mb-6">
                {FEATURED_OUTLET.address}
              </p>

              <div className="pt-5 hairline-dark-t">
                <p className="mono-data text-[10px] text-[#C89B5E] mb-2.5">ON THE CAFE MENU</p>
                <div className="flex flex-wrap gap-1.5">
                  {BRAND_COPY.cafeMenuHighlights.map((item) => (
                    <span
                      key={item}
                      className="mono-data text-[10px] px-2.5 py-1 bg-[#161311] border border-[#FAF7F2]/15 text-[#FAF7F2]/90 rounded-[3px]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-4 hairline-dark-t">
              <a
                href={FEATURED_OUTLET.telHref}
                className="btn-editorial btn-tokai-dark px-3 sm:px-6 py-3.5 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[46px] whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Call Cafe</span>
              </a>
              <a
                href={FEATURED_OUTLET.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial border border-[#FAF7F2]/30 text-[#FAF7F2] hover:border-[#1B45C8] px-3 sm:px-6 py-3.5 text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 sm:gap-2 min-h-[46px] whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span>Directions</span>
              </a>
            </div>
          </div>
        </div>

        {/* Nearby Outlets List with City Chips & Photo Crossfade */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <p className="section-label text-[#7A7268]">NEARBY OUTLETS</p>
              <div className="flex flex-wrap gap-1.5">
                {OUTLET_CITIES.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => setCityFilter(city)}
                    className={`mono-data text-[10px] px-3 py-1.5 rounded-[3px] border transition-colors ${
                      cityFilter === city
                        ? 'bg-[#1B45C8] text-[#FAF7F2] border-[#1B45C8]'
                        : 'bg-white border-[#0B0A09]/15 hover:border-[#1B45C8]'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              {filteredNearby.map((outlet) => {
                const isSelected = hoveredOutlet?.id === outlet.id;
                return (
                  <div
                    key={outlet.id}
                    onMouseEnter={() => setHoveredOutlet(outlet)}
                    onClick={() => setHoveredOutlet(outlet)}
                    className={`p-4 sm:p-5 rounded-[6px] border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-white border-[#1B45C8]/50'
                        : 'bg-white/60 border-[#0B0A09]/10 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      {/* Compact real cafe thumbnail on mobile/tablet */}
                      <div className="lg:hidden w-16 h-16 rounded-[4px] overflow-hidden bg-[#EFE9DF] shrink-0 mt-0.5">
                        <img
                          src={outlet.image}
                          alt={outlet.shortName}
                          loading="lazy"
                          className="w-full h-full object-cover photo-grade"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="min-w-0">
                          <span className="mono-data text-[10px] text-[#0A7B73]">{outlet.city}</span>
                          <h4 className="font-editorial text-lg sm:text-2xl mt-0.5 text-[#0B0A09] leading-snug">
                            {outlet.shortName}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#7A7268] mt-0.5 line-clamp-2">
                            {outlet.address}
                          </p>
                        </div>
                        <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 pt-2 sm:pt-0 shrink-0">
                          <a
                            href={outlet.telHref}
                            className="mono-data text-[10px] sm:text-[11px] text-[#0B0A09] hover:text-[#1B45C8] whitespace-nowrap"
                          >
                            {outlet.phone}
                          </a>
                          <a
                            href={outlet.mapsUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mono-data text-[10px] text-[#1B45C8] link-draw whitespace-nowrap"
                          >
                            Directions →
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Photo Crossfade Preview on Desktop */}
          <div className="lg:col-span-5 hidden lg:block">
            <div className="relative aspect-[4/3.4] rounded-[6px] overflow-hidden bg-[#0B0A09] border border-[#0B0A09]/10">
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
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#0B0A09]/90 via-[#0B0A09]/45 to-transparent text-[#FAF7F2]">
                <p className="mono-data text-[10px] text-[#C89B5E]">{hoveredOutlet?.hours}</p>
                <p className="font-editorial text-2xl mt-0.5">{hoveredOutlet?.shortName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
