import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { BRAND_ASSETS } from '../data/media';
import { BRAND_COPY } from '../data/copy';
import { EditorialButton, PeacockEye } from '../components/PeacockMotif';

export default function HeroSection() {
  const videoRef = useRef(null);
  const [usePosterOnly, setUsePosterOnly] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const slow = conn?.saveData || ['slow-2g', '2g'].includes(conn?.effectiveType || '');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (slow || reduced) {
      setUsePosterOnly(true);
    }
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section className="relative h-[100svh] min-h-[600px] w-full bg-[#0B0A09] text-[#FAF7F2] flex flex-col justify-between overflow-hidden">
      {/* FULL-SCREEN EDGE-TO-EDGE VIDEO — Completely unobstructed center */}
      <div className="absolute inset-0 w-full h-full">
        {usePosterOnly ? (
          <img
            src={BRAND_ASSETS.heroPoster}
            alt="Blue Tokai Coffee Roasters"
            className="w-full h-full object-cover"
          />
        ) : (
          <video
            ref={videoRef}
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

      {/* Subtle top vignette only for crisp header legibility */}
      <div
        className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#0B0A09]/75 via-[#0B0A09]/30 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Spacer keeping center of full-screen video 100% clear */}
      <div className="flex-1" />

      {/* Sleek Bottom Cinema Dock — Zero overlap with video center */}
      <div className="relative z-10 w-full bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/90 to-transparent pt-16 pb-6 sm:pb-8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="hairline-dark-t pt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            {/* Compact Editorial Title Tucked Cleanly at Bottom */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-2.5 mb-2"
              >
                <PeacockEye className="w-5 h-3.5" stroke="#C89B5E" accent="#0A7B73" />
                <span className="section-label text-[#C89B5E]">{BRAND_COPY.heroLabel}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial font-light text-[clamp(1.65rem,3.1vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-[#FAF7F2]"
              >
                From India&apos;s <em className="italic text-[#C89B5E]">finest</em> farms, to your cup.
              </motion.h1>
              <p className="text-xs sm:text-sm text-[#FAF7F2]/70 mt-1.5">
                {BRAND_COPY.heroSub}
              </p>
            </div>

            {/* Right CTAs + Play/Pause */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 shrink-0"
            >
              <EditorialButton to="/shop" variant="tokai-dark" className="min-h-[46px] px-6">
                Shop Coffee
              </EditorialButton>
              <EditorialButton to="/visit" variant="outline-light" className="min-h-[46px] px-6">
                <span className="inline-flex items-center gap-2">
                  Find a Cafe <ArrowRight className="w-4 h-4" />
                </span>
              </EditorialButton>
              {!usePosterOnly && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={paused ? 'Play background video' : 'Pause background video'}
                  className="w-[46px] h-[46px] rounded-[4px] border border-[#FAF7F2]/25 hover:border-[#C89B5E] text-[#FAF7F2]/80 hover:text-[#C89B5E] flex items-center justify-center transition-colors"
                >
                  {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
