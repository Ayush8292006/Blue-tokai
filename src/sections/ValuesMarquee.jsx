import React, { useEffect, useRef } from 'react';
import { BRAND_COPY } from '../data/copy';
import { PeacockEye } from '../components/PeacockMotif';

export default function ValuesMarquee() {
  const trackRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !trackRef.current) return;

    let offset = 0;
    let baseSpeed = 0.55;
    let boost = 0;
    let lastY = window.scrollY;
    let raf;

    const onScroll = () => {
      const y = window.scrollY;
      const delta = Math.abs(y - lastY);
      boost = Math.min(4.2, boost + delta * 0.045);
      lastY = y;
    };

    const tick = () => {
      boost *= 0.94;
      offset -= baseSpeed + boost;
      const el = trackRef.current;
      if (el) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0 && Math.abs(offset) >= halfWidth) {
          offset += halfWidth;
        }
        el.style.transform = `translate3d(${offset}px, 0, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const repeated = [...BRAND_COPY.coreValues, ...BRAND_COPY.coreValues];

  return (
    <section
      aria-label="Blue Tokai Values"
      className="bg-[#F5F1EA] text-[#111111] hairline-b py-5 sm:py-6 overflow-hidden select-none"
    >
      <div ref={trackRef} className="marquee-track items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {repeated.map((val, i) => (
              <div key={`${dup}-${i}`} className="flex items-center shrink-0">
                <span className="font-editorial text-lg sm:text-2xl tracking-[-0.01em] px-6 sm:px-8 whitespace-nowrap">
                  {val}
                </span>
                <PeacockEye
                  className="w-6 h-4 shrink-0"
                  stroke="#1F3FA8"
                  accent="#0F6E6A"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
