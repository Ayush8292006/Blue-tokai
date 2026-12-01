import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { PHOTOGRAPHY } from '../data/media';
import { EditorialButton, PeacockEye } from '../components/PeacockMotif';

export function WholesaleSection() {
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    quantity: '10–25 kg / month',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#0B0A09] text-[#FAF7F2] py-20 sm:py-28 border-t border-[#C89B5E]/20">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Pitch */}
          <div className="lg:col-span-5">
            <p className="section-label text-[#C89B5E] mb-4">07 — CORPORATE &amp; WHOLESALE</p>
            <h2 className="font-editorial font-light text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.04] tracking-[-0.02em] mb-6">
              Coffee for your <em className="italic text-[#C89B5E]">office, cafe</em> or event.
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7F2]/75 leading-relaxed mb-8">
              Roasted twice a week at our Gurgaon and Bangalore roasteries, backed by barista
              training centres, equipment calibration, and custom single-estate programmes.
            </p>

            <div className="space-y-4 py-6 hairline-dark-t hairline-dark-b text-sm text-[#FAF7F2]/85">
              <div className="flex items-center justify-between">
                <span>Office Coffee &amp; Equipment</span>
                <span className="mono-data text-[10px] text-[#C89B5E]">CUSTOM PLANS</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Cafe, Hotel &amp; Restaurant Supply</span>
                <span className="mono-data text-[10px] text-[#0A7B73]">BARISTA TRAINING</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Events, Pop-Ups &amp; Corporate Gifting</span>
                <span className="mono-data text-[10px] text-[#C89B5E]">PAN-INDIA</span>
              </div>
            </div>

            <div className="mt-8">
              <Link
                to="/wholesale"
                className="mono-data text-xs text-[#C89B5E] hover:text-[#FAF7F2] inline-flex items-center gap-2 link-draw"
              >
                Franchise &amp; Partnership Enquiries <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Bulk Order Enquiry Form */}
          <div className="lg:col-span-7 bg-[#161311] border border-[#C89B5E]/25 rounded-[6px] p-6 sm:p-10">
            <p className="section-label text-[#C89B5E] mb-6">BULK-ORDER ENQUIRY</p>
            {submitted ? (
              <div className="py-12">
                <div className="w-10 h-10 rounded-[4px] bg-[#0A7B73]/25 text-[#5CE0D6] flex items-center justify-center mb-5">
                  <Check className="w-5 h-5" />
                </div>
                <h3 className="font-editorial text-3xl mb-2">Enquiry received.</h3>
                <p className="text-sm text-[#FAF7F2]/75 max-w-md mb-6 leading-relaxed">
                  Thank you, {form.name || 'partner'}. Our wholesale team will reach out within one
                  business day with roast schedules and sampling options.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mono-data text-xs text-[#C89B5E] link-draw"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="mono-data text-[10px] text-[#FAF7F2]/60 block mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                    className="w-full bg-transparent border-b border-[#FAF7F2]/25 focus:border-[#C89B5E] py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7A7268] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#FAF7F2]/60 block mb-2">
                    Company / Cafe *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="Organization name"
                    className="w-full bg-transparent border-b border-[#FAF7F2]/25 focus:border-[#C89B5E] py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7A7268] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#FAF7F2]/60 block mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full bg-transparent border-b border-[#FAF7F2]/25 focus:border-[#C89B5E] py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7A7268] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mono-data text-[10px] text-[#FAF7F2]/60 block mb-2">
                    Estimated Quantity
                  </label>
                  <select
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    className="w-full bg-[#161311] border-b border-[#FAF7F2]/25 focus:border-[#C89B5E] py-2.5 text-sm text-[#FAF7F2] focus:outline-none"
                  >
                    <option value="5–10 kg / month">5–10 kg / month</option>
                    <option value="10–25 kg / month">10–25 kg / month</option>
                    <option value="25–100 kg / month">25–100 kg / month</option>
                    <option value="100+ kg / month">100+ kg / month</option>
                    <option value="One-time Event / Gifting">One-time Event / Gifting</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mono-data text-[10px] text-[#FAF7F2]/60 block mb-2">
                    Tell Us About Your Programme
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Preferred roast profile, espresso machine needs, or event dates..."
                    className="w-full bg-transparent border-b border-[#FAF7F2]/25 focus:border-[#C89B5E] py-2.5 text-sm text-[#FAF7F2] placeholder:text-[#7A7268] focus:outline-none resize-none"
                  />
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="mono-data text-[10px] text-[#7A7268]">
                    OR WRITE TO GETCOFFEE@BLUETOKAI.COM
                  </span>
                  <EditorialButton type="submit" variant="crema" className="min-h-[46px] px-8">
                    Request Wholesale Sheet
                  </EditorialButton>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GiftingAndSubscriptionsSection() {
  return (
    <section aria-label="Subscriptions and Gifting" className="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      {/* Left: Royal Tokai Cobalt Panel "Never run out." */}
      <div className="bg-[#1B45C8] text-[#FAF7F2] px-6 sm:px-12 lg:px-16 py-20 sm:py-24 flex flex-col justify-between min-h-[460px] relative overflow-hidden">
        <motion.div
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'right' }}
          aria-hidden="true"
          className="absolute inset-0 bg-[#0B0A09] z-20 pointer-events-none"
        />
        <div className="relative z-10">
          <p className="section-label text-[#C89B5E] mb-4">08 — SUBSCRIPTIONS</p>
          <h2 className="font-editorial font-light text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.02] mb-5">
            Never <em className="italic">run out</em>.
          </h2>
          <p className="text-sm sm:text-base text-[#FAF7F2]/85 max-w-md leading-relaxed">
            Pick your roast profile, grind size, and delivery cadence. Roasted fresh twice a week
            and shipped directly from our roasteries.
          </p>
        </div>

        <div className="relative z-10 mt-10 flex items-center justify-between gap-4 pt-6 border-t border-[#FAF7F2]/20">
          <EditorialButton to="/product/attikan-estate" variant="crema">
            Build Your Subscription
          </EditorialButton>
          <PeacockEye className="w-8 h-6" stroke="#FAF7F2" accent="#C89B5E" />
        </div>
      </div>

      {/* Right: Warm Linen Panel "Gift good coffee." */}
      <div className="bg-[#EFE9DF] text-[#0B0A09] px-6 sm:px-12 lg:px-16 py-20 sm:py-24 flex flex-col justify-between min-h-[460px] relative overflow-hidden">
        <motion.div
          initial={{ scaleX: 1 }}
          whileInView={{ scaleX: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left' }}
          aria-hidden="true"
          className="absolute inset-0 bg-[#FAF7F2] z-20 pointer-events-none"
        />
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
          <div className="sm:col-span-7">
            <p className="section-label text-[#6B4A35] mb-4">GIFTING</p>
            <h2 className="font-editorial font-light text-[clamp(2.5rem,5vw,4.4rem)] leading-[1.02] mb-5">
              Gift <em className="italic text-[#1B45C8]">good</em> coffee.
            </h2>
            <p className="text-sm sm:text-base text-[#0B0A09]/78 leading-relaxed">
              Curated tasting boxes, Easy Pour assortments, Matcha Kits, and Coffee + French Press
              combos wrapped for people who care about their morning cup.
            </p>
          </div>
          <div className="sm:col-span-5 aspect-[4/4.6] rounded-[6px] overflow-hidden bg-[#0B0A09] border border-[#0B0A09]/10">
            <img
              src={PHOTOGRAPHY.giftingTable}
              alt="Blue Tokai specialty coffee gifting assortment"
              loading="lazy"
              className="w-full h-full object-cover photo-grade"
            />
          </div>
        </div>

        <div className="relative z-10 mt-10 flex items-center justify-between gap-4 pt-6 hairline-t">
          <EditorialButton to="/shop" variant="tokai">
            Explore Gifting &amp; Combos
          </EditorialButton>
          <span className="mono-data text-[10px] text-[#7A7268]">FREE DELIVERY ABOVE ₹350</span>
        </div>
      </div>
    </section>
  );
}

export function AppLoyaltyStrip() {
  const phoneRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf;
    const onScroll = () => {
      if (window.innerWidth < 768) return;
      raf = requestAnimationFrame(() => {
        if (!stripRef.current || !phoneRef.current) return;
        const rect = stripRef.current.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height))
        );
        const tiltY = (progress - 0.5) * 14;
        const tiltX = (0.5 - progress) * 8;
        phoneRef.current.style.transform = `perspective(900px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`;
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
      ref={stripRef}
      className="bg-[#FAF7F2] text-[#0B0A09] py-20 sm:py-24 hairline-t overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <p className="section-label text-[#0A7B73] mb-3">BLUE TOKAI APP &amp; CIRCLE</p>
            <h2 className="font-editorial font-light text-[clamp(2.2rem,4.5vw,3.8rem)] leading-[1.06] tracking-[-0.02em] mb-5">
              Earn <em className="italic text-[#1B45C8]">Circle</em> coins on every order.
            </h2>
            <p className="text-sm sm:text-base text-[#0B0A09]/75 max-w-xl leading-relaxed mb-8">
              Order ahead at your neighbourhood cafe, reorder your favourite estate with one tap,
              and collect Circle loyalty coins across online orders and in-cafe visits.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noreferrer"
                className="min-h-[48px] px-6 py-3 bg-[#0B0A09] text-[#FAF7F2] rounded-[4px] hover:bg-[#1B45C8] transition-colors inline-flex flex-col justify-center"
              >
                <span className="mono-data text-[9px] text-[#C89B5E] leading-none">
                  DOWNLOAD ON THE
                </span>
                <span className="text-sm font-medium mt-0.5">App Store</span>
              </a>
              <a
                href="https://play.google.com"
                target="_blank"
                rel="noreferrer"
                className="min-h-[48px] px-6 py-3 bg-white border border-[#0B0A09]/20 text-[#0B0A09] rounded-[4px] hover:border-[#1B45C8] hover:text-[#1B45C8] transition-colors inline-flex flex-col justify-center"
              >
                <span className="mono-data text-[9px] text-[#7A7268] leading-none">GET IT ON</span>
                <span className="text-sm font-medium mt-0.5">Google Play</span>
              </a>
            </div>
          </div>

          {/* Sleek CSS Phone Mockup Tilting on Scroll */}
          <div className="md:col-span-5 flex justify-center">
            <div
              ref={phoneRef}
              className="w-[260px] sm:w-[280px] bg-[#0B0A09] rounded-[26px] p-2.5 border border-[#C89B5E]/40 will-change-transform transition-transform duration-150"
            >
              <div className="bg-[#FAF7F2] text-[#0B0A09] rounded-[20px] p-5 min-h-[360px] flex flex-col justify-between">
                <div>
                  <div className="w-16 h-1 bg-[#0B0A09]/15 rounded-full mx-auto mb-5" />
                  <div className="flex items-center justify-between mb-4">
                    <span className="mono-data text-[9px] text-[#7A7268]">BLUE TOKAI CIRCLE</span>
                    <PeacockEye className="w-5 h-3.5" stroke="#1B45C8" accent="#0A7B73" />
                  </div>
                  <div className="bg-[#0B0A09] text-[#FAF7F2] rounded-[5px] p-4 mb-4 border border-[#C89B5E]/35">
                    <p className="mono-data text-[9px] text-[#C89B5E]">CIRCLE BALANCE</p>
                    <p className="font-editorial text-3xl mt-1">Circle Coins</p>
                    <p className="text-[11px] text-[#FAF7F2]/75 mt-2">
                      Redeemable on freshly roasted bags &amp; cafe orders.
                    </p>
                  </div>
                  <div className="space-y-2.5 text-xs">
                    <div className="flex items-center justify-between py-2 hairline-b">
                      <span>RDC Ghaziabad · Pickup</span>
                      <span className="mono-data text-[9px] text-[#0A7B73]">OPEN</span>
                    </div>
                    <div className="flex items-center justify-between py-2 hairline-b">
                      <span>Drop Concentrate</span>
                      <span className="mono-data text-[10px]">₹250</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span>Free Delivery</span>
                      <span className="mono-data text-[10px] text-[#1B45C8]">ABOVE ₹350</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-3 hairline-t flex items-center justify-between mono-data text-[9px] text-[#7A7268]">
                  <span>ROASTED 2× WEEKLY</span>
                  <span>100% ARABICA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
