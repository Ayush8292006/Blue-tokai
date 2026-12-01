import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BRAND_COPY } from '../data/copy';

gsap.registerPlugin(ScrollTrigger);

export default function FarmToCupSection() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 768px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const panels = gsap.utils.toArray('.ftc-panel', track);
      const totalScroll = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tween = gsap.to(track, {
        x: () => -totalScroll(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: () => `+=${totalScroll() + 200}`,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            const idx = Math.min(
              panels.length - 1,
              Math.round(self.progress * (panels.length - 1))
            );
            setActiveIndex(idx);
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  const steps = BRAND_COPY.farmToCupSteps;

  return (
    <section
      ref={sectionRef}
      id="farm-to-cup"
      className="bg-[#0B0A09] text-[#FAF7F2] relative overflow-hidden"
    >
      {/* Desktop Pinned Horizontal Scroll Layout */}
      <div className="hidden md:flex flex-col h-screen justify-between">
        {/* Top bar */}
        <div className="max-w-[1440px] w-full mx-auto px-8 pt-24 pb-4 flex items-center justify-between z-10">
          <div className="flex items-center gap-4">
            <span className="section-label text-[#C89B5E]">01 — FARM TO CUP</span>
            <span className="w-8 h-px bg-[#C89B5E]/40" />
            <span className="mono-data text-[11px] text-[#FAF7F2]/80">
              {steps[activeIndex]?.num} / 05 · {steps[activeIndex]?.title}
            </span>
          </div>
          <p className="mono-data text-[10px] text-[#7A7268]">
            TRANSPARENCY · TRACEABILITY · UNCOMPROMISING QUALITY
          </p>
        </div>

        {/* Horizontal Panels */}
        <div
          ref={trackRef}
          className="flex flex-1 items-center will-change-transform"
          data-cursor="Drag"
        >
          {steps.map((step) => (
            <article
              key={step.num}
              className="ftc-panel w-screen shrink-0 px-8 lg:px-16 h-full flex items-center"
            >
              <div className="max-w-[1340px] w-full mx-auto grid grid-cols-12 gap-8 lg:gap-14 items-center">
                {/* Real Photo in Luxury Gold-Hairline Frame */}
                <div className="col-span-7 relative">
                  <div className="aspect-[16/10] max-h-[62vh] w-full overflow-hidden rounded-[6px] bg-[#161311] border border-[#C89B5E]/25">
                    <img
                      src={step.image}
                      alt={`${step.title} — ${step.subtitle}`}
                      loading="lazy"
                      className="w-full h-full object-cover photo-grade"
                    />
                  </div>
                  <span className="mono-data text-[10px] text-[#FAF7F2] bg-[#0B0A09]/90 border border-[#C89B5E]/35 px-3 py-1.5 rounded-[3px] absolute bottom-4 left-4">
                    {step.meta}
                  </span>
                </div>

                {/* Editorial Copy */}
                <div className="col-span-5 pl-2 lg:pl-6">
                  <span className="font-editorial italic text-6xl lg:text-7xl text-[#C89B5E] block mb-3 leading-none">
                    {step.num}
                  </span>
                  <h2 className="font-editorial font-light text-5xl lg:text-7xl leading-[0.98] tracking-[-0.02em] mb-3">
                    {step.title}
                  </h2>
                  <p className="mono-data text-xs text-[#0A7B73] mb-6">{step.subtitle}</p>
                  <p className="text-base lg:text-lg text-[#FAF7F2]/78 leading-relaxed max-w-md">
                    {step.copy}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Progress Rail */}
        <div className="max-w-[1440px] w-full mx-auto px-8 pb-8 pt-2">
          <div className="grid grid-cols-5 gap-4 mb-3">
            {steps.map((step, idx) => (
              <div
                key={step.num}
                className={`mono-data text-[10px] transition-colors ${
                  idx <= activeIndex ? 'text-[#C89B5E]' : 'text-[#7A7268]/60'
                }`}
              >
                {step.num} {step.title}
              </div>
            ))}
          </div>
          <div className="h-[2px] w-full bg-[#FAF7F2]/12 overflow-hidden">
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0)', transformOrigin: 'left' }}
              className="h-full bg-[#1B45C8] will-change-transform"
            />
          </div>
        </div>
      </div>

      {/* Mobile Interactive App-Style Stepper (< 768px) */}
      <div className="md:hidden px-4 py-14">
        <div className="mb-6">
          <p className="section-label text-[#C89B5E] mb-2">01 — FARM TO CUP</p>
          <h2 className="font-editorial text-3xl leading-tight">
            Five deliberate steps from <em className="italic text-[#C89B5E]">estate</em> to cup.
          </h2>
        </div>

        {/* Tappable step pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-4">
          {steps.map((step, idx) => (
            <button
              key={step.num}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-[4px] mono-data text-[10px] whitespace-nowrap border transition-colors ${
                activeIndex === idx
                  ? 'bg-[#C89B5E] text-[#0B0A09] border-[#C89B5E] font-medium'
                  : 'bg-[#161311] text-[#FAF7F2]/75 border-[#FAF7F2]/15'
              }`}
            >
              {step.num} · {step.title}
            </button>
          ))}
        </div>

        {/* Active Step Card */}
        {(() => {
          const step = steps[activeIndex] || steps[0];
          return (
            <article className="bg-[#161311] border border-[#C89B5E]/25 rounded-[6px] overflow-hidden">
              <div className="relative aspect-[16/10] bg-[#0B0A09]">
                <img
                  src={step.image}
                  alt={`${step.title} — ${step.subtitle}`}
                  className="w-full h-full object-cover photo-grade"
                />
                <span className="mono-data text-[9px] bg-[#0B0A09]/90 border border-[#C89B5E]/35 text-[#FAF7F2] px-2.5 py-1 rounded-[3px] absolute bottom-3 left-3">
                  {step.meta}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-baseline justify-between mb-1">
                  <h3 className="font-editorial text-3xl">{step.title}</h3>
                  <span className="font-editorial italic text-2xl text-[#C89B5E]">{step.num}</span>
                </div>
                <p className="mono-data text-[10px] text-[#0A7B73] mb-3">{step.subtitle}</p>
                <p className="text-sm text-[#FAF7F2]/80 leading-relaxed">{step.copy}</p>

                {/* Prev / Next Step Bar */}
                <div className="mt-5 pt-4 hairline-dark-t flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => (i === 0 ? steps.length - 1 : i - 1))}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-[4px] border border-[#FAF7F2]/20 mono-data text-[10px] text-[#FAF7F2]/80"
                  >
                    ← Prev
                  </button>
                  <div className="flex items-center gap-1.5">
                    {steps.map((s, idx) => (
                      <span
                        key={s.num}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === activeIndex ? 'w-5 bg-[#C89B5E]' : 'w-1.5 bg-[#FAF7F2]/25'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((i) => (i + 1) % steps.length)}
                    className="min-h-[40px] px-3.5 py-1.5 rounded-[4px] bg-[#1B45C8] mono-data text-[10px] text-[#FAF7F2]"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </article>
          );
        })()}
      </div>
    </section>
  );
}
