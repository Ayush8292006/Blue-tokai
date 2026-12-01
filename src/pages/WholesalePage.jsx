import React, { useState } from 'react';
import { Check } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import { PHOTOGRAPHY } from '../data/media';
import { EditorialButton } from '../components/PeacockMotif';

export default function WholesalePage() {
  const [enquiryType, setEnquiryType] = useState('Office Coffee');
  const [submitted, setSubmitted] = useState(false);

  return (
    <PageTransition>
      <main className="bg-[#111111] text-[#F5F1EA] pt-32 sm:pt-40 pb-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          {/* Header */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 hairline-dark-b items-end">
            <div className="lg:col-span-8">
              <p className="section-label text-[#0F6E6A] mb-3">
                CORPORATE · WHOLESALE · PARTNERSHIPS
              </p>
              <h1 className="font-editorial font-light text-[clamp(2.5rem,5.8vw,5.2rem)] leading-[1.0] tracking-[-0.025em]">
                Coffee for your <em className="italic">office, cafe</em> or event.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm text-[#F5F1EA]/75 leading-relaxed">
                Direct sourcing from 80+ partner farms, twice-weekly roasting in Gurgaon and
                Bangalore, Q-Grade quality control, and dedicated barista training centres.
              </p>
            </div>
          </div>

          {/* Editorial Pillar Rows */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 hairline-dark-b items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-[4px] overflow-hidden bg-[#1D1C1A]">
                <img
                  src={PHOTOGRAPHY.roasterDrum}
                  alt="Small-batch specialty coffee roasting"
                  loading="lazy"
                  className="w-full h-full object-cover photo-grade"
                />
              </div>
            </div>
            <div className="lg:col-span-6 divide-y divide-[#F5F1EA]/15 hairline-dark-t hairline-dark-b">
              {[
                {
                  num: '01',
                  title: 'Roasted Twice a Week to Order',
                  text: 'Never warehoused for months. Every wholesale batch is cupped under our Q-Grade certified Director of Coffee prior to dispatch.',
                },
                {
                  num: '02',
                  title: 'Barista Training & Calibration',
                  text: 'Hands-on training at our barista centres plus refractometer extraction dial-in so every cup reflects the estate.',
                },
                {
                  num: '03',
                  title: 'Franchise, Corporate & Events',
                  text: 'Turnkey office bean-to-cup programmes, hotel/restaurant espresso blends, corporate gifting boxes, and franchise partnership conversations.',
                },
              ].map((item) => (
                <div key={item.num} className="py-6 grid grid-cols-12 gap-4">
                  <span className="col-span-2 font-editorial italic text-2xl text-[#1F3FA8]">
                    {item.num}
                  </span>
                  <div className="col-span-10">
                    <h2 className="font-editorial text-2xl mb-1.5">{item.title}</h2>
                    <p className="text-sm text-[#F5F1EA]/72 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Full Enquiry Form */}
          <section className="pt-16 max-w-3xl mx-auto">
            <p className="section-label text-[#8E8A84] mb-3">PARTNER WITH BLUE TOKAI</p>
            <h2 className="font-editorial text-3xl sm:text-4xl mb-8">
              Tell us what you&apos;re brewing.
            </h2>

            {/* Type Selector */}
            <div className="flex flex-wrap gap-2 mb-8">
              {['Office Coffee', 'Cafe / HoReCa', 'Events & Gifting', 'Franchise / Partnership'].map(
                (t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setEnquiryType(t)}
                    className={`min-h-[40px] px-4 py-2 mono-data text-[11px] rounded-[3px] border transition-colors ${
                      enquiryType === t
                        ? 'bg-[#1F3FA8] border-[#1F3FA8] text-[#F5F1EA]'
                        : 'border-[#F5F1EA]/20 text-[#F5F1EA]/75 hover:border-[#F5F1EA]'
                    }`}
                  >
                    {t}
                  </button>
                )
              )}
            </div>

            {submitted ? (
              <div className="p-8 bg-[#181716] hairline-dark-all rounded-[4px]">
                <Check className="w-6 h-6 text-[#0F6E6A] mb-3" />
                <h3 className="font-editorial text-3xl mb-2">Thank you for reaching out.</h3>
                <p className="text-sm text-[#F5F1EA]/75 leading-relaxed mb-6">
                  Your {enquiryType.toLowerCase()} enquiry has been logged for our team. You can
                  also reach us directly at getcoffee@bluetokai.com.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mono-data text-xs text-[#1F3FA8] link-draw"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="bg-[#181716] hairline-dark-all rounded-[4px] p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                <div>
                  <label className="mono-data text-[10px] text-[#8E8A84] block mb-2">Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="Full name"
                    className="w-full bg-transparent border-b border-[#F5F1EA]/25 focus:border-[#1F3FA8] py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#8E8A84] block mb-2">
                    Company / Brand *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Company name"
                    className="w-full bg-transparent border-b border-[#F5F1EA]/25 focus:border-[#1F3FA8] py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#8E8A84] block mb-2">Email *</label>
                  <input
                    required
                    type="email"
                    placeholder="you@company.com"
                    className="w-full bg-transparent border-b border-[#F5F1EA]/25 focus:border-[#1F3FA8] py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#8E8A84] block mb-2">Phone *</label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98XXX XXXXX"
                    className="w-full bg-transparent border-b border-[#F5F1EA]/25 focus:border-[#1F3FA8] py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#8E8A84] block mb-2">City</label>
                  <input
                    type="text"
                    placeholder="Ghaziabad / Delhi NCR / Bangalore..."
                    className="w-full bg-transparent border-b border-[#F5F1EA]/25 focus:border-[#1F3FA8] py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#8E8A84] block mb-2">
                    Monthly Volume / Headcount
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 25 kg / month or 150 employees"
                    className="w-full bg-transparent border-b border-[#F5F1EA]/25 focus:border-[#1F3FA8] py-2.5 text-sm focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mono-data text-[10px] text-[#8E8A84] block mb-2">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Share your equipment setup, timeline, or partnership goals..."
                    className="w-full bg-transparent border-b border-[#F5F1EA]/25 focus:border-[#1F3FA8] py-2.5 text-sm focus:outline-none resize-none"
                  />
                </div>
                <div className="sm:col-span-2 flex items-center justify-between pt-2">
                  <span className="mono-data text-[10px] text-[#8E8A84]">
                    MUHAVRA ENTERPRISES PVT. LTD.
                  </span>
                  <EditorialButton type="submit" variant="tokai-dark" className="px-8">
                    Submit {enquiryType} Enquiry
                  </EditorialButton>
                </div>
              </form>
            )}
          </section>
        </div>
      </main>
    </PageTransition>
  );
}
