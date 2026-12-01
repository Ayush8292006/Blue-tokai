import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_COPY } from '../data/copy';
import { PHOTOGRAPHY } from '../data/media';

const revealTransition = { duration: 0.9, ease: [0.22, 1, 0.36, 1] };

export default function OurStorySection() {
  return (
    <section className="bg-[#F5F1EA] text-[#111111] py-20 sm:py-32">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column: Monumental "2013" + Real Photo */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="section-label text-[#8E8A84] mb-4">04 — OUR STORY</p>
            <div className="relative">
              <p
                className="font-editorial font-light text-[clamp(4.5rem,11vw,9.5rem)] leading-[0.82] tracking-[-0.04em] text-[#111111] select-none"
                aria-hidden="true"
              >
                2013
              </p>
              <div className="-mt-4 sm:-mt-6 ml-6 sm:ml-12 aspect-[4/4.6] rounded-[4px] overflow-hidden bg-[#E8E0D2] relative z-10">
                <img
                  src={PHOTOGRAPHY.storyRoast}
                  alt="Small-batch roasted coffee beans and espresso craft"
                  loading="lazy"
                  className="w-full h-full object-cover photo-grade"
                />
              </div>
              <div className="ml-6 sm:ml-12 mt-3 flex items-center justify-between mono-data text-[10px] text-[#8E8A84]">
                <span>NEW DELHI · 1 KG ROASTER</span>
                <span>→ 80+ PARTNER FARMS</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Story + Real Stats + 3 Numbered Beliefs */}
          <div className="lg:col-span-7 lg:pt-8">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={revealTransition}
              className="font-editorial font-light text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-[-0.02em] mb-10"
            >
              From a tiny <em className="italic">1 kg roaster</em> running fourteen hours through
              the night to eighty-plus Indian estates.
            </motion.h2>

            {/* Line / Paragraph reveals */}
            <div className="space-y-6 text-base sm:text-lg text-[#111111]/82 leading-relaxed">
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
              <span className="mono-data text-[10px] text-[#8E8A84]">FOUNDERS</span>
              <p className="font-editorial text-lg sm:text-xl">
                {BRAND_COPY.founders.join(' · ')}
              </p>
            </div>

            {/* Real Stats Only */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 py-8 hairline-b">
              {BRAND_COPY.realStats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-editorial text-2xl sm:text-3xl text-[#1F3FA8]">{stat.value}</p>
                  <p className="mono-data text-[10px] text-[#8E8A84] mt-1 leading-snug">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* 3 Beliefs — Numbered Editorial Paragraphs with Hairlines (No Cards, No Icons) */}
            <div className="mt-16">
              <div className="flex items-center justify-between mb-6">
                <p className="section-label text-[#8E8A84]">WHAT WE BELIEVE</p>
                <Link
                  to="/about"
                  className="mono-data text-[11px] text-[#1F3FA8] inline-flex items-center gap-1.5 link-draw"
                >
                  About Us &amp; Roasteries <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="divide-y divide-[#111111]/15 hairline-t hairline-b">
                {BRAND_COPY.beliefs.map((belief) => (
                  <motion.div
                    key={belief.num}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={revealTransition}
                    className="py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                  >
                    <span className="sm:col-span-2 font-editorial italic text-3xl text-[#0F6E6A]">
                      {belief.num}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-editorial text-xl sm:text-2xl leading-snug mb-3">
                        {belief.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#111111]/75 leading-relaxed">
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
