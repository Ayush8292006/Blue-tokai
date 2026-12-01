import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_COPY } from '../data/copy';
import { PHOTOGRAPHY } from '../data/media';

const revealTransition = { duration: 0.9, ease: [0.22, 1, 0.36, 1] };

export default function OurStorySection() {
  return (
    <section className="bg-[#FAF7F2] text-[#0B0A09] py-14 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Sticky Left Column: Monumental Crema-Gold "2013" + Framed Photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="section-label text-[#C89B5E] mb-3 sm:mb-4">04 — OUR STORY</p>
            <div className="relative">
              <p
                className="font-editorial font-light text-[clamp(4rem,13vw,9.5rem)] leading-[0.82] tracking-[-0.04em] text-[#C89B5E] select-none"
                aria-hidden="true"
              >
                2013
              </p>
              <div className="-mt-3 sm:-mt-6 sm:ml-12 aspect-[16/11] sm:aspect-[4/4.6] rounded-[6px] overflow-hidden bg-[#161311] border border-[#0B0A09]/10 relative z-10">
                <img
                  src={PHOTOGRAPHY.storyRoast}
                  alt="Small-batch roasted coffee beans and espresso craft"
                  loading="lazy"
                  className="w-full h-full object-cover photo-grade"
                />
              </div>
              <div className="sm:ml-12 mt-3 flex items-center justify-between mono-data text-[10px] text-[#7A7268]">
                <span>NEW DELHI · 1 KG ROASTER</span>
                <span className="text-[#1B45C8]">→ 80+ PARTNER FARMS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Story + Obsidian Real Stats Band + 3 Numbered Beliefs */}
          <div className="lg:col-span-7 lg:pt-8">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={revealTransition}
              className="font-editorial font-light text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] mb-10"
            >
              From a tiny <em className="italic text-[#1B45C8]">1 kg roaster</em> running fourteen
              hours through the night to eighty-plus Indian estates.
            </motion.h2>

            <div className="space-y-6 text-base sm:text-lg text-[#0B0A09]/80 leading-relaxed">
              {BRAND_COPY.storyParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ ...revealTransition, delay: idx * 0.1 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            {/* Founders Strip */}
            <div className="mt-10 py-5 hairline-t hairline-b flex flex-wrap items-center justify-between gap-4">
              <span className="mono-data text-[10px] text-[#C89B5E]">FOUNDERS</span>
              <p className="font-editorial text-lg sm:text-xl">
                {BRAND_COPY.founders.join(' · ')}
              </p>
            </div>

            {/* Real Stats Band on Deep Obsidian */}
            <div className="mt-8 bg-[#0B0A09] text-[#FAF7F2] rounded-[6px] p-6 sm:p-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border border-[#C89B5E]/25">
              {BRAND_COPY.realStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#C89B5E]">{stat.value}</p>
                  <p className="mono-data text-[10px] text-[#FAF7F2]/65 mt-1.5 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* 3 Beliefs — Numbered Editorial Paragraphs with Hairlines */}
            <div className="mt-16">
              <div className="flex items-center justify-between mb-6">
                <p className="section-label text-[#C89B5E]">WHAT WE BELIEVE</p>
                <Link
                  to="/about"
                  className="mono-data text-[11px] text-[#1B45C8] inline-flex items-center gap-1.5 link-draw"
                >
                  About Us &amp; Roasteries <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-[#0B0A09]/12 hairline-t hairline-b">
                {BRAND_COPY.beliefs.map((belief) => (
                  <motion.div
                    key={belief.num}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={revealTransition}
                    className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                  >
                    <span className="sm:col-span-2 font-editorial italic text-4xl text-[#C89B5E]">
                      {belief.num}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-editorial text-xl sm:text-2xl leading-snug mb-3 text-[#0B0A09]">
                        {belief.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#0B0A09]/74 leading-relaxed">
                        {belief.body}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
