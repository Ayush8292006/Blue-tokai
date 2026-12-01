import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FARMS } from '../data/farms';

export default function KnowYourFarmSection() {
  const [selected, setSelected] = useState(FARMS[0]);

  return (
    <section className="bg-[#0B1211] text-[#FAF7F2] py-20 sm:py-28 overflow-hidden border-y border-[#C89B5E]/20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 hairline-dark-b">
          <div>
            <p className="section-label text-[#C89B5E] mb-3">03 — KNOW YOUR FARM</p>
            <h2 className="font-editorial font-light text-[clamp(2.3rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.02em] max-w-2xl">
              Direct from India&apos;s <em className="italic text-[#C89B5E]">shade-grown</em>{' '}
              estates.
            </h2>
          </div>
          <Link
            to="/farms"
            className="mono-data text-xs text-[#C89B5E] hover:text-[#FAF7F2] inline-flex items-center gap-2 link-draw self-start md:self-end"
          >
            Explore All 80+ Partner Farms <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Desktop Interactive South India Line-Map + Detail Panel */}
        <div className="hidden md:grid grid-cols-12 gap-10 pt-12 items-center">
          {/* Architectural Line-Map of South India */}
          <div className="col-span-6 relative">
            <div className="relative aspect-[4/4.4] w-full max-w-[540px] mx-auto bg-[#101A19] border border-[#C89B5E]/25 rounded-[6px] p-6">
              <div className="flex items-center justify-between mono-data text-[10px] text-[#C89B5E]/80 mb-2">
                <span>SOUTH INDIA COFFEE BELT</span>
                <span>10°N – 15°N · WESTERN GHATS</span>
              </div>

              <svg
                viewBox="0 0 100 100"
                className="w-full h-[90%]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Map of South India coffee regions: Karnataka, Kerala, Tamil Nadu"
              >
                {[20, 40, 60, 80].map((pos) => (
                  <g key={pos} opacity="0.12">
                    <line x1={pos} y1="6" x2={pos} y2="94" stroke="#C89B5E" strokeWidth="0.25" />
                    <line x1="6" y1={pos} x2="94" y2={pos} stroke="#C89B5E" strokeWidth="0.25" />
                  </g>
                ))}

                {/* Peninsular South India silhouette */}
                <path
                  d="M22 10 L74 10 L79 25 L75 44 L67 62 L57 78 L47 92 L41 85 L36 72 L30 56 L26 38 L22 10 Z"
                  stroke="#FAF7F2"
                  strokeOpacity="0.3"
                  strokeWidth="0.7"
                  fill="#0A7B73"
                  fillOpacity="0.1"
                />

                {/* State dividers */}
                <path
                  d="M28 48 C38 47 46 50 54 49 C62 48 68 44 75 44"
                  stroke="#C89B5E"
                  strokeOpacity="0.25"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.5"
                />
                <path
                  d="M46 50 C44 62 43 74 47 92"
                  stroke="#C89B5E"
                  strokeOpacity="0.25"
                  strokeWidth="0.45"
                  strokeDasharray="1.5 1.5"
                />

                {/* Western Ghats ridge accent */}
                <path
                  d="M29 18 C32 32 35 46 39 60 C42 70 44 78 46 86"
                  stroke="#0A7B73"
                  strokeOpacity="0.8"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />

                <text x="41" y="21" fill="#C89B5E" fontSize="2.7" fontFamily="JetBrains Mono" letterSpacing="0.4">
                  KARNATAKA
                </text>
                <text x="27" y="74" fill="#C89B5E" fontSize="2.5" fontFamily="JetBrains Mono" letterSpacing="0.35">
                  KERALA
                </text>
                <text x="54" y="72" fill="#C89B5E" fontSize="2.5" fontFamily="JetBrains Mono" letterSpacing="0.35">
                  TAMIL NADU
                </text>

                {FARMS.map((farm) => {
                  const active = selected.id === farm.id;
                  return (
                    <g
                      key={farm.id}
                      onMouseEnter={() => setSelected(farm)}
                      onClick={() => setSelected(farm)}
                      className="cursor-pointer"
                    >
                      {active && (
                        <circle
                          cx={farm.mapPos.x}
                          cy={farm.mapPos.y}
                          r="4.6"
                          stroke="#C89B5E"
                          strokeWidth="0.65"
                          opacity="0.8"
                        >
                          <animate
                            attributeName="r"
                            from="2.5"
                            to="6.5"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            from="0.9"
                            to="0"
                            dur="2.2s"
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        cx={farm.mapPos.x}
                        cy={farm.mapPos.y}
                        r={active ? '2.4' : '1.5'}
                        fill={active ? '#C89B5E' : '#1B45C8'}
                        stroke="#FAF7F2"
                        strokeWidth={active ? '0.6' : '0.35'}
                      />
                      <text
                        x={farm.mapPos.x + 3.4}
                        y={farm.mapPos.y + 0.9}
                        fill={active ? '#FAF7F2' : '#9AA3A0'}
                        fontSize={active ? '2.8' : '2.3'}
                        fontFamily="Inter Tight, sans-serif"
                      >
                        {farm.name.replace(' Estate', '').replace(' Partner Estates', '')}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="flex flex-wrap gap-1.5 mt-2">
                {FARMS.map((farm) => (
                  <button
                    key={farm.id}
                    type="button"
                    onClick={() => setSelected(farm)}
                    className={`mono-data text-[9px] px-2.5 py-1 rounded-[3px] border transition-colors ${
                      selected.id === farm.id
                        ? 'bg-[#C89B5E] border-[#C89B5E] text-[#0B0A09] font-medium'
                        : 'border-[#FAF7F2]/15 text-[#FAF7F2]/70 hover:border-[#C89B5E]'
                    }`}
                  >
                    {farm.region.split(',')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Dynamic Estate Dossier Card */}
          <div className="col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#101A19] border border-[#C89B5E]/25 rounded-[6px] p-6 lg:p-7"
              >
                <div
                  className="aspect-[16/10] w-full rounded-[4px] overflow-hidden bg-[#161311] mb-6"
                  data-cursor="Explore"
                >
                  <img
                    src={selected.image}
                    alt={`${selected.name}, ${selected.region}`}
                    loading="lazy"
                    className="w-full h-full object-cover photo-grade"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="section-label text-[#C89B5E]">
                    {selected.region} · {selected.state}
                  </span>
                  <span className="mono-data text-[11px] text-[#FAF7F2]/70">
                    {selected.altitude}
                  </span>
                </div>

                <h3 className="font-editorial text-4xl leading-tight mb-4">{selected.name}</h3>
                <p className="text-sm sm:text-base text-[#FAF7F2]/78 leading-relaxed mb-6">
                  {selected.summary}
                </p>

                <div className="grid grid-cols-3 gap-4 py-4 hairline-dark-t hairline-dark-b mb-6">
                  <div>
                    <p className="mono-data text-[10px] text-[#C89B5E]/80 mb-1">ALTITUDE</p>
                    <p className="mono-data text-xs text-[#FAF7F2]">{selected.altitude}</p>
                  </div>
                  <div>
                    <p className="mono-data text-[10px] text-[#C89B5E]/80 mb-1">PROCESS</p>
                    <p className="mono-data text-xs text-[#FAF7F2]">{selected.process}</p>
                  </div>
                  <div>
                    <p className="mono-data text-[10px] text-[#C89B5E]/80 mb-1">VARIETALS</p>
                    <p className="mono-data text-xs text-[#FAF7F2]">{selected.varietals}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {selected.notes.map((n) => (
                      <span
                        key={n}
                        className="mono-data text-[10px] px-2.5 py-1 bg-[#0A7B73]/25 border border-[#0A7B73]/50 text-[#FAF7F2] rounded-[3px]"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/farms"
                    className="mono-data text-xs text-[#C89B5E] hover:text-[#FAF7F2] inline-flex items-center gap-1.5 link-draw"
                  >
                    Read Estate Story <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Interactive Estate Selector + Swipeable Cards */}
        <div className="md:hidden pt-6">
          <div className="flex items-center justify-between mb-3">
            <span className="mono-data text-[10px] text-[#C89B5E]">TAP OR SWIPE ESTATES</span>
            <span className="mono-data text-[10px] text-[#FAF7F2]/55">{FARMS.length} FEATURED</span>
          </div>

          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-4">
            {FARMS.map((farm) => (
              <button
                key={farm.id}
                type="button"
                onClick={() => setSelected(farm)}
                className={`min-h-[38px] px-3 py-1.5 rounded-[4px] mono-data text-[10px] whitespace-nowrap border transition-colors ${
                  selected.id === farm.id
                    ? 'bg-[#C89B5E] border-[#C89B5E] text-[#0B0A09] font-medium'
                    : 'bg-[#101A19] border-[#FAF7F2]/15 text-[#FAF7F2]/75'
                }`}
              >
                {farm.name.replace(' Estate', '').replace(' Partner Estates', '')}
              </button>
            ))}
          </div>

          <article className="bg-[#101A19] border border-[#C89B5E]/25 rounded-[6px] overflow-hidden">
            <div className="aspect-[16/10] bg-[#161311] relative">
              <img
                src={selected.image}
                alt={selected.name}
                className="w-full h-full object-cover photo-grade"
              />
              <span className="mono-data text-[9px] bg-[#0B0A09]/90 text-[#C89B5E] px-2.5 py-1 rounded-[3px] absolute bottom-3 left-3">
                {selected.altitude}
              </span>
            </div>
            <div className="p-5">
              <p className="mono-data text-[10px] text-[#C89B5E] mb-1">
                {selected.region} · {selected.state}
              </p>
              <h3 className="font-editorial text-2xl mb-2">{selected.name}</h3>
              <p className="text-sm text-[#FAF7F2]/78 leading-relaxed mb-4">{selected.summary}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {selected.notes.map((n) => (
                  <span
                    key={n}
                    className="mono-data text-[9px] px-2 py-0.5 bg-[#0A7B73]/25 border border-[#0A7B73]/50 text-[#FAF7F2] rounded-[3px]"
                  >
                    {n}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between mono-data text-[10px] text-[#FAF7F2]/70 pt-3 hairline-dark-t">
                <span>{selected.process}</span>
                <Link to="/farms" className="text-[#C89B5E]">
                  Estate Story →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
