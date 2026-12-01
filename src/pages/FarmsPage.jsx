import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import { FARMS, FARM_REGIONS } from '../data/farms';
import { PHOTOGRAPHY } from '../data/media';
import { EditorialButton } from '../components/PeacockMotif';

export default function FarmsPage() {
  const [region, setRegion] = useState('All Regions');

  const visibleFarms =
    region === 'All Regions' ? FARMS : FARMS.filter((f) => f.state === region);

  return (
    <PageTransition>
      <main className="bg-[#F5F1EA] text-[#111111] pt-32 sm:pt-40 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          {/* Editorial Opening */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 hairline-b items-end">
            <div className="lg:col-span-8">
              <p className="section-label text-[#0F6E6A] mb-3">
                80+ PARTNER ESTATES · 100% ARABICA
              </p>
              <h1 className="font-editorial font-light text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.025em]">
                Our <em className="italic">Farms</em> &amp; Growers.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
                &ldquo;Tokai&rdquo; means the plume of a peacock in ancient Malabari — celebrating
                the biodiversity of shade-grown South Indian coffee estates across Karnataka,
                Kerala, and Tamil Nadu.
              </p>
            </div>
          </div>

          {/* Region Filter */}
          <div className="py-6 hairline-b flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {FARM_REGIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRegion(r)}
                  className={`min-h-[40px] px-4 py-2 mono-data text-[11px] rounded-[3px] border transition-colors ${
                    region === r
                      ? 'bg-[#111111] text-[#F5F1EA] border-[#111111]'
                      : 'border-[#111111]/20 hover:border-[#1F3FA8]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <span className="mono-data text-[11px] text-[#8E8A84]">
              DIRECT RELATIONSHIPS SINCE 2013
            </span>
          </div>

          {/* Long-form Estate Stories Grid */}
          <div className="divide-y divide-[#111111]/15">
            {visibleFarms.map((farm, idx) => (
              <article
                key={farm.id}
                className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div
                  className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <div className="aspect-[16/10] rounded-[4px] overflow-hidden bg-[#E8E0D2]">
                    <img
                      src={farm.image}
                      alt={`${farm.name} in ${farm.region}`}
                      loading="lazy"
                      className="w-full h-full object-cover photo-grade"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <p className="section-label text-[#0F6E6A] mb-2">
                    0{idx + 1} — {farm.region}, {farm.state}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-5xl leading-tight mb-4">
                    {farm.name}
                  </h2>
                  <p className="text-base text-[#111111]/82 leading-relaxed mb-4">{farm.summary}</p>
                  <p className="text-sm text-[#111111]/70 leading-relaxed mb-6">{farm.story}</p>

                  <div className="grid grid-cols-3 gap-4 py-4 hairline-t hairline-b mb-6">
                    <div>
                      <p className="mono-data text-[10px] text-[#8E8A84]">ALTITUDE</p>
                      <p className="mono-data text-xs mt-1">{farm.altitude}</p>
                    </div>
                    <div>
                      <p className="mono-data text-[10px] text-[#8E8A84]">PROCESS</p>
                      <p className="mono-data text-xs mt-1">{farm.process}</p>
                    </div>
                    <div>
                      <p className="mono-data text-[10px] text-[#8E8A84]">VARIETALS</p>
                      <p className="mono-data text-xs mt-1">{farm.varietals}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {farm.notes.map((n) => (
                        <span
                          key={n}
                          className="mono-data text-[10px] px-2.5 py-1 bg-[#E8E0D2] rounded-[2px]"
                        >
                          {n}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/shop?category=Single+Origin"
                      className="mono-data text-xs text-[#1F3FA8] link-draw"
                    >
                      Shop Single Origins →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Farm Tour 2027 Band */}
          <section
            id="farm-tour"
            className="mt-16 bg-[#111111] text-[#F5F1EA] rounded-[4px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-6 p-8 sm:p-14 flex flex-col justify-between gap-8">
              <div>
                <p className="section-label text-[#0F6E6A] mb-3">HARVEST EXPERIENCE</p>
                <h2 className="font-editorial text-4xl sm:text-5xl leading-tight mb-4">
                  Farm Tour <em className="italic">2027</em>.
                </h2>
                <p className="text-sm sm:text-base text-[#F5F1EA]/78 leading-relaxed">
                  Walk shaded Arabica slopes with our roasters and partner growers during the
                  harvest season — pick ripe cherries, taste wet-mill lots, and cup fresh micro-lots
                  at origin.
                </p>
              </div>
              <div>
                <EditorialButton
                  href="mailto:getcoffee@bluetokai.com?subject=Farm%20Tour%202027%20Interest"
                  variant="tokai-dark"
                >
                  Register Interest for 2027
                </EditorialButton>
              </div>
            </div>
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto">
              <img
                src={PHOTOGRAPHY.peacockPlume}
                alt="Peacock plume detail inspired by South Indian coffee estates"
                loading="lazy"
                className="w-full h-full object-cover photo-grade"
              />
            </div>
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
