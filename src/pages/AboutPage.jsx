import React from 'react';
import PageTransition from '../components/PageTransition';
import { BRAND_COPY } from '../data/copy';
import { PHOTOGRAPHY } from '../data/media';
import { ROASTERIES } from '../data/outlets';
import { PeacockEye } from '../components/PeacockMotif';

const BREW_GUIDES = [
  {
    name: 'V60 Pour Over',
    grind: 'Medium-Fine',
    dose: '16 g coffee · 240 ml water',
    temp: '92°C',
    time: '2 min 45 sec',
    tip: 'Bloom with 40 ml water for 35 seconds, then pour in slow concentric spirals.',
  },
  {
    name: 'Cold Brew Bags',
    grind: 'Pre-ground Steep Bag',
    dose: '1 bag · 500 ml cold water',
    temp: 'Refrigerated (4°C)',
    time: '14–16 hours',
    tip: 'Steep overnight in a sealed carafe, remove bag cleanly, serve over clear ice.',
  },
  {
    name: 'French Press',
    grind: 'Coarse',
    dose: '18 g coffee · 270 ml water',
    temp: '93°C',
    time: '4 minutes',
    tip: 'Break the crust gently at 4 minutes, skim foam, plunge slowly and decant.',
  },
  {
    name: 'South Indian Filter',
    grind: 'Fine (Traditional)',
    dose: '20 g coffee · 100 ml hot water',
    temp: '95°C',
    time: '12–15 minutes',
    tip: 'Pour decoction into hot frothy milk with or without jaggery for classic richness.',
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="bg-[#F5F1EA] text-[#111111] pt-32 sm:pt-40 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          {/* Opening Editorial */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 hairline-b items-end">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <PeacockEye className="w-7 h-5" stroke="#1F3FA8" accent="#0F6E6A" />
                <span className="section-label text-[#8E8A84]">ESTABLISHED 2013 · NEW DELHI</span>
              </div>
              <h1 className="font-editorial font-light text-[clamp(2.5rem,5.8vw,5rem)] leading-[1.01] tracking-[-0.025em]">
                {BRAND_COPY.primaryQuote}
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="mono-data text-[10px] text-[#0F6E6A] mb-2">FOUNDERS</p>
              <p className="font-editorial text-2xl leading-snug">
                {BRAND_COPY.founders.join(', ')}
              </p>
            </div>
          </div>

          {/* Story + Photo */}
          <section className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center hairline-b">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] rounded-[4px] overflow-hidden bg-[#E8E0D2]">
                <img
                  src={PHOTOGRAPHY.cuppingTable}
                  alt="Blue Tokai quality control cupping table"
                  loading="lazy"
                  className="w-full h-full object-cover photo-grade"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-6 text-base sm:text-lg text-[#111111]/82 leading-relaxed">
              <p className="section-label text-[#8E8A84]">THE BEGINNING</p>
              {BRAND_COPY.storyParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 hairline-t">
                {BRAND_COPY.realStats.map((s) => (
                  <div key={s.label}>
                    <p className="font-editorial text-2xl sm:text-3xl text-[#1F3FA8]">{s.value}</p>
                    <p className="mono-data text-[10px] text-[#8E8A84] mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 3 Beliefs */}
          <section className="py-16 sm:py-24 hairline-b">
            <p className="section-label text-[#8E8A84] mb-4">OUR THREE BELIEFS</p>
            <div className="divide-y divide-[#111111]/15 hairline-t hairline-b">
              {BRAND_COPY.beliefs.map((b) => (
                <div
                  key={b.num}
                  className="py-9 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                >
                  <span className="md:col-span-2 font-editorial italic text-4xl text-[#0F6E6A]">
                    {b.num}
                  </span>
                  <h2 className="md:col-span-4 font-editorial text-2xl sm:text-3xl leading-snug pr-4">
                    {b.title}
                  </h2>
                  <p className="md:col-span-6 text-sm sm:text-base text-[#111111]/78 leading-relaxed">
                    {b.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Brewing Guides (#brewing) */}
          <section id="brewing" className="py-16 sm:py-24 hairline-b">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="section-label text-[#0F6E6A] mb-3">BREWING GUIDES &amp; RECIPES</p>
                <h2 className="font-editorial font-light text-4xl sm:text-5xl">
                  Dial in your <em className="italic">daily ritual</em>.
                </h2>
              </div>
              <p className="text-sm text-[#8E8A84] max-w-md">
                Starting recipes from our barista training centres. Adjust grind slightly finer if
                sour, coarser if bitter.
              </p>
            </div>

            <div className="divide-y divide-[#111111]/15 hairline-t hairline-b">
              {BREW_GUIDES.map((g, i) => (
                <div
                  key={g.name}
                  className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
                >
                  <span className="md:col-span-1 mono-data text-xs text-[#8E8A84]">0{i + 1}</span>
                  <h3 className="md:col-span-3 font-editorial text-2xl">{g.name}</h3>
                  <div className="md:col-span-4 mono-data text-[11px] text-[#111111]/80 space-y-1">
                    <p>GRIND: {g.grind}</p>
                    <p>
                      {g.dose} · {g.temp} · {g.time}
                    </p>
                  </div>
                  <p className="md:col-span-4 text-sm text-[#111111]/75 leading-relaxed">{g.tip}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Roasteries Note */}
          <section className="pt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {ROASTERIES.map((r) => (
              <div key={r.city} className="bg-[#E8E0D2] hairline-all rounded-[4px] p-8">
                <p className="section-label text-[#6B4A35] mb-2">{r.city}</p>
                <h3 className="font-editorial text-3xl mb-3">{r.title}</h3>
                <p className="text-sm text-[#111111]/78 leading-relaxed">{r.detail}</p>
              </div>
            ))}
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
