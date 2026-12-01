import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/media';
import { BRAND_COPY } from '../data/copy';
import { EditorialButton, PeacockEye } from '../components/PeacockMotif';

export default function HeroSection() {
  const mediaRef = useRef(null);
  const [usePosterOnly, setUsePosterOnly] = useState(false);

  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const slow =
      conn?.saveData ||
      ['slow-2g', '2g'].includes(conn?.effectiveType || '');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (slow || reduced) {
      setUsePosterOnly(true);
    }

    // Subtle desktop parallax inside the dedicated video frame (zero overlap with copy)
    if (reduced) return;
    let raf;
    const onScroll = () => {
      if (window.innerWidth < 768 || !mediaRef.current) return;
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        if (mediaRef.current) {
          mediaRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0) scale(${
            1.02 + y * 0.00006
          })`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative min-h-[100svh] bg-[#111111] text-[#F5F1EA] flex flex-col justify-between overflow-hidden pt-28 sm:pt-32 pb-8 sm:pb-12">
      {/* Main Editorial Split — Zero text/video overlap at every viewport */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full py-4 sm:py-6">
          {/* Left Column: Pure Editorial Typography on --ink */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-3 mb-6"
            >
              <PeacockEye className="w-6 h-4" stroke="#F5F1EA" accent="#0F6E6A" />
              <span className="section-label text-[#F5F1EA]/75">{BRAND_COPY.heroLabel}</span>
            </motion.div>

            {/* Line-by-line masked display headline */}
            <h1 className="font-editorial font-light text-[clamp(2.85rem,6.2vw,5.8rem)] leading-[0.96] tracking-[-0.025em]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '108%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  From India&apos;s
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '108%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                >
                  <em className="italic font-normal text-[#E8E0D2]">finest</em> farms,
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block"
                  initial={{ y: '108%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
                >
                  to your cup.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-base sm:text-lg text-[#F5F1EA]/80 max-w-lg font-light leading-relaxed"
            >
              {BRAND_COPY.heroSub} {BRAND_COPY.primaryQuote}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <EditorialButton to="/shop" variant="tokai-dark" className="min-h-[48px] px-7">
                Shop Coffee
              </EditorialButton>
              <EditorialButton to="/visit" variant="outline-light" className="min-h-[48px] px-7">
                <span className="inline-flex items-center gap-2">
                  Find a Cafe <ArrowRight className="w-4 h-4" />
                </span>
              </EditorialButton>
            </motion.div>
          </div>

          {/* Right Column: Clean Dedicated Brand Video Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-6"
          >
            <div className="relative rounded-[4px] overflow-hidden hairline-dark-all bg-[#181716] aspect-[16/10] lg:aspect-[5/4] xl:aspect-[16/11]">
              <div ref={mediaRef} className="w-full h-full will-change-transform">
                {usePosterOnly ? (
                  <img
                    src={BRAND_ASSETS.heroPoster}
                    alt="Blue Tokai specialty coffee roastery"
                    className="w-full h-full object-cover photo-grade"
                  />
                ) : (
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster={BRAND_ASSETS.heroPoster}
                    className="w-full h-full object-cover"
                  >
                    <source src={BRAND_ASSETS.heroVideo} type="video/mp4" />
                  </video>
                )}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between mono-data text-[10px] text-[#8E8A84]">
              <span>BLUE TOKAI FILM · ROASTED TWICE WEEKLY</span>
              <span>100% INDIAN ARABICA</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Editorial Rail */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 pt-6 mt-6 hairline-dark-t flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mono-data text-[10px] text-[#8E8A84]">
          <span>SINCE 2013</span>
          <span>80+ PARTNER FARMS</span>
          <span>EVERY BATCH CUPPED</span>
        </div>
        <span className="mono-data text-[10px] text-[#F5F1EA]/70">SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}
