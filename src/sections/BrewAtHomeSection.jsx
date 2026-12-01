import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { BRAND_COPY } from '../data/copy';
import { PHOTOGRAPHY } from '../data/media';

export default function BrewAtHomeSection() {
  const wheelRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        if (!sectionRef.current || !wheelRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const deg = Math.max(-30, Math.min(180, progress * 115));
        wheelRef.current.style.transform = `rotate(${deg}deg)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="brew-at-home"
      className="bg-[#EFE9DF] text-[#0B0A09] py-20 sm:py-28 hairline-t hairline-b"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 hairline-b">
          <div>
            <p className="section-label text-[#C89B5E] mb-3">05 — BREW AT HOME</p>
            <h2 className="font-editorial font-light text-[clamp(2.3rem,5vw,4.4rem)] leading-[1.03] tracking-[-0.02em]">
              Specialty rituals, <em className="italic text-[#1B45C8]">at your counter</em>.
            </h2>
          </div>
          <Link
            to="/about#brewing"
            className="mono-data text-xs text-[#1B45C8] inline-flex items-center gap-2 link-draw self-start md:self-end"
          >
            Read Brewing Guides <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Asymmetric Split: Big Pour-Over Photo Left + 4 Elevated White Product Rows Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12 items-stretch">
          {/* Big Pour-Over Photo */}
          <div className="lg:col-span-6 relative">
            <div
              className="aspect-[4/4.6] lg:h-full rounded-[6px] overflow-hidden bg-[#0B0A09] border border-[#0B0A09]/10"
              data-cursor="Brew"
            >
              <img
                src={PHOTOGRAPHY.v60Bloom}
                alt="Fresh V60 pour-over coffee bloom with gooseneck kettle"
                loading="lazy"
                className="w-full h-full object-cover photo-grade"
              />
            </div>
            <div className="absolute bottom-5 left-5 right-5 bg-[#0B0A09]/92 text-[#FAF7F2] border border-[#C89B5E]/35 p-4 sm:p-5 rounded-[4px] flex items-end justify-between gap-4">
              <div>
                <p className="mono-data text-[10px] text-[#C89B5E] mb-1">POUR OVER BENCHMARK</p>
                <p className="font-editorial text-lg sm:text-xl">
                  16g fresh Arabica · 240ml at 92°C
                </p>
              </div>
              <span className="mono-data text-[10px] text-[#FAF7F2]/70 shrink-0">02:45 MIN</span>
            </div>
          </div>

          {/* 4 Elevated White Product Rows + Obsidian Flavour Wheel */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              {BRAND_COPY.brewAtHomeRows.map((row) => (
                <Link
                  key={row.id}
                  to={row.to}
                  className="group bg-white border border-[#0B0A09]/10 hover:border-[#1B45C8]/50 p-4 rounded-[6px] flex items-center gap-4 sm:gap-5 transition-all duration-400 hover:-translate-y-0.5"
                >
                  <div className="w-16 h-20 sm:w-20 sm:h-24 rounded-[4px] overflow-hidden bg-[#EFE9DF] shrink-0">
                    <img
                      src={row.image}
                      alt={row.title}
                      loading="lazy"
                      className="w-full h-full object-cover photo-grade photo-grade-zoom"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="mono-data text-[10px] text-[#0A7B73]">{row.tag}</span>
                    <h3 className="font-editorial text-lg sm:text-xl leading-snug mt-0.5 text-[#0B0A09] group-hover:text-[#1B45C8] transition-colors">
                      {row.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#7A7268] mt-1 line-clamp-2">
                      {row.desc}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="mono-data text-xs font-medium text-[#0B0A09]">{row.price}</p>
                    <ArrowRight className="w-4 h-4 ml-auto mt-2 text-[#C89B5E] group-hover:text-[#1B45C8] group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Indian Flavour Wheel Preview on Deep Obsidian Card (Rotates on Scroll) */}
            <div className="bg-[#0B0A09] text-[#FAF7F2] border border-[#C89B5E]/30 rounded-[6px] p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6">
              <div className="relative w-36 h-36 sm:w-40 sm:h-40 shrink-0">
                <svg
                  ref={wheelRef}
                  viewBox="0 0 200 200"
                  className="w-full h-full will-change-transform"
                  aria-label="Indian Coffee Flavour Wheel preview"
                >
                  <circle cx="100" cy="100" r="94" stroke="#C89B5E" strokeOpacity="0.35" strokeWidth="1" fill="none" />
                  <circle cx="100" cy="100" r="62" stroke="#FAF7F2" strokeOpacity="0.16" strokeWidth="1" fill="none" />
                  <circle cx="100" cy="100" r="26" stroke="#C89B5E" strokeWidth="1.2" fill="#161311" />
                  {BRAND_COPY.flavourWheelSegments.map((seg) => {
                    const rad = (seg.angle * Math.PI) / 180;
                    const x1 = 100 + Math.cos(rad) * 26;
                    const y1 = 100 + Math.sin(rad) * 26;
                    const x2 = 100 + Math.cos(rad) * 94;
                    const y2 = 100 + Math.sin(rad) * 94;
                    const tx = 100 + Math.cos(rad + Math.PI / 8) * 76;
                    const ty = 100 + Math.sin(rad + Math.PI / 8) * 76;
                    return (
                      <g key={seg.label}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FAF7F2" strokeOpacity="0.15" strokeWidth="1" />
                        <circle
                          cx={100 + Math.cos(rad + Math.PI / 8) * 44}
                          cy={100 + Math.sin(rad + Math.PI / 8) * 44}
                          r="4.5"
                          fill={seg.color}
                        />
                        <text
                          x={tx}
                          y={ty}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fontSize="6.5"
                          fontFamily="JetBrains Mono"
                          fill="#FAF7F2"
                        >
                          {seg.label.split(' ')[0].toUpperCase()}
                        </text>
                      </g>
                    );
                  })}
                  <circle cx="100" cy="100" r="7" fill="#C89B5E" />
                </svg>
              </div>

              <div>
                <p className="section-label text-[#C89B5E] mb-1.5">INDIAN FLAVOUR WHEEL</p>
                <h3 className="font-editorial text-2xl leading-snug mb-2">
                  Taste the spectrum of South Indian Arabica.
                </h3>
                <p className="text-xs sm:text-sm text-[#FAF7F2]/72 leading-relaxed mb-3">
                  From Biligirirangana dark cocoa and jaggery to Nilgiris citrus peel and floral
                  tea — every bag maps its sensory notes directly from our cupping table.
                </p>
                <Link
                  to="/about#brewing"
                  className="mono-data text-[11px] text-[#C89B5E] hover:text-[#FAF7F2] inline-flex items-center gap-1.5 link-draw"
                >
                  Explore Guides &amp; Recipes <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
