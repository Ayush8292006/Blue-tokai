import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { BRAND_COPY } from '../data/copy';
import { PeacockEye } from './PeacockMotif';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0B0A09] text-[#FAF7F2] pt-16 sm:pt-28 pb-28 md:pb-10 overflow-hidden border-t border-[#C89B5E]/25">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Newsletter editorial band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 sm:pb-20 hairline-dark-b items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <PeacockEye className="w-7 h-5" stroke="#C89B5E" accent="#0A7B73" />
              <span className="section-label text-[#C89B5E]">ROAST DISPATCH · TWICE WEEKLY</span>
            </div>
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.6rem)] leading-[1.08] max-w-2xl">
              &ldquo;The coffee we roast is the coffee we like to{' '}
              <em className="italic text-[#C89B5E]">drink</em>, and we hope you like it too.&rdquo;
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm text-[#FAF7F2]/70 mb-5 leading-relaxed">
              Fresh harvest releases from 80+ Indian partner estates, brew guides, and roastery notes
              — never spam.
            </p>
            {subscribed ? (
              <div className="py-3.5 px-4 bg-[#0A7B73]/20 border border-[#0A7B73]/60 rounded-[4px] flex items-center gap-2.5 text-sm">
                <Check className="w-4 h-4 text-[#0A7B73]" />
                <span>You&apos;re on the roast list. Welcome to Blue Tokai.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-end gap-3">
                <div className="flex-1">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-transparent border-b border-[#FAF7F2]/30 focus:border-[#C89B5E] py-3 text-base sm:text-sm text-[#FAF7F2] placeholder:text-[#7A7268] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-3 mono-data text-xs text-[#C89B5E] hover:text-[#FAF7F2] inline-flex items-center gap-2 transition-colors border-b border-[#C89B5E]/60 hover:border-[#FAF7F2]"
                >
                  Subscribe <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Four Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 sm:py-16 hairline-dark-b text-sm">
          <div>
            <p className="section-label text-[#C89B5E] mb-5">Shop</p>
            <ul className="space-y-2.5 text-[#FAF7F2]/80">
              <li>
                <Link to="/shop?category=Single+Origin" className="link-draw hover:text-[#FAF7F2]">
                  Single Origins &amp; Blends
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Easy+Pour" className="link-draw hover:text-[#FAF7F2]">
                  Easy Pour
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Cold+Brew" className="link-draw hover:text-[#FAF7F2]">
                  Cold Brew Bags
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Ready+to+Drink" className="link-draw hover:text-[#FAF7F2]">
                  Drop Concentrate &amp; Cans
                </Link>
              </li>
              <li>
                <Link to="/shop" className="link-draw hover:text-[#FAF7F2]">
                  Subscriptions &amp; Gifting
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="section-label text-[#C89B5E] mb-5">Learn</p>
            <ul className="space-y-2.5 text-[#FAF7F2]/80">
              <li>
                <Link to="/farms" className="link-draw hover:text-[#FAF7F2]">
                  All Partner Farms
                </Link>
              </li>
              <li>
                <Link to="/about#brewing" className="link-draw hover:text-[#FAF7F2]">
                  Brewing Guides
                </Link>
              </li>
              <li>
                <Link to="/#brew-at-home" className="link-draw hover:text-[#FAF7F2]">
                  Indian Flavour Wheel
                </Link>
              </li>
              <li>
                <Link to="/farms#farm-tour" className="link-draw hover:text-[#FAF7F2]">
                  Farm Tour 2027
                </Link>
              </li>
              <li>
                <Link to="/about" className="link-draw hover:text-[#FAF7F2]">
                  Roasteries &amp; Cupping Lab
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="section-label text-[#C89B5E] mb-5">About</p>
            <ul className="space-y-2.5 text-[#FAF7F2]/80">
              <li>
                <Link to="/about" className="link-draw hover:text-[#FAF7F2]">
                  Our Story (Since 2013)
                </Link>
              </li>
              <li>
                <Link to="/visit" className="link-draw hover:text-[#FAF7F2]">
                  Visit Our Cafes
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="link-draw hover:text-[#FAF7F2]">
                  Corporate &amp; Wholesale
                </Link>
              </li>
              <li>
                <Link to="/visit#roasteries" className="link-draw hover:text-[#FAF7F2]">
                  Gurgaon &amp; Bangalore Tours
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="section-label text-[#C89B5E] mb-5">Help &amp; Contact</p>
            <ul className="space-y-2.5 text-[#FAF7F2]/80">
              <li>
                <a
                  href={`mailto:${BRAND_COPY.company.email}`}
                  className="link-draw hover:text-[#FAF7F2] break-all"
                >
                  {BRAND_COPY.company.email}
                </a>
              </li>
              <li>
                <Link to="/visit" className="link-draw hover:text-[#FAF7F2]">
                  RDC Ghaziabad: +91 92114 46516
                </Link>
              </li>
              <li className="text-[#7A7268] text-xs pt-2">
                Free delivery above ₹350 · Circle Loyalty Coins
              </li>
              <li className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
                {BRAND_COPY.company.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mono-data text-[11px] text-[#FAF7F2]/70 hover:text-[#C89B5E] transition-colors"
                  >
                    {soc.label}
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>

        {/* Big Faded BLUE TOKAI Wordmark */}
        <div className="pt-10 pb-6 select-none pointer-events-none" aria-hidden="true">
          <p className="font-editorial font-light tracking-[-0.04em] text-[clamp(3.6rem,14.5vw,13.5rem)] leading-[0.86] text-[#C89B5E]/[0.08] text-center whitespace-nowrap">
            BLUE TOKAI
          </p>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 text-xs text-[#7A7268] text-center sm:text-left">
          <p>{BRAND_COPY.company.copyright}</p>
          <div className="flex items-center gap-4">
            <p className="mono-data text-[10px] hidden sm:block">
              {BRAND_COPY.company.handle} · TRANSPARENCY · TRACEABILITY · QUALITY
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="mono-data text-[10px] px-3 py-1.5 rounded-[3px] border border-[#FAF7F2]/20 text-[#C89B5E] hover:border-[#C89B5E] transition-colors"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
