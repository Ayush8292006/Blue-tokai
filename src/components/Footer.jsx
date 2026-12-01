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
    <footer className="bg-[#111111] text-[#F5F1EA] pt-20 sm:pt-28 pb-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Newsletter editorial band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 sm:pb-20 hairline-dark-b items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <PeacockEye className="w-7 h-5" stroke="#1F3FA8" accent="#0F6E6A" />
              <span className="section-label text-[#8E8A84]">ROAST DISPATCH · TWICE WEEKLY</span>
            </div>
            <h2 className="font-editorial text-[clamp(2rem,4vw,3.6rem)] leading-[1.08] max-w-2xl">
              &ldquo;The coffee we roast is the coffee we like to <em className="italic">drink</em>
              , and we hope you like it too.&rdquo;
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm text-[#F5F1EA]/70 mb-5 leading-relaxed">
              Fresh harvest releases from 80+ Indian partner estates, brew guides, and roastery notes
              — never spam.
            </p>
            {subscribed ? (
              <div className="py-3.5 px-4 bg-[#0F6E6A]/20 border border-[#0F6E6A]/50 rounded-[3px] flex items-center gap-2.5 text-sm">
                <Check className="w-4 h-4 text-[#0F6E6A]" />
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
                    className="w-full bg-transparent border-b border-[#F5F1EA]/30 focus:border-[#1F3FA8] py-3 text-sm text-[#F5F1EA] placeholder:text-[#8E8A84] focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="min-h-[44px] px-4 py-3 mono-data text-xs text-[#F5F1EA] hover:text-[#1F3FA8] inline-flex items-center gap-2 transition-colors border-b border-[#F5F1EA]/30 hover:border-[#1F3FA8]"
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
            <p className="section-label text-[#8E8A84] mb-5">Shop</p>
            <ul className="space-y-2.5 text-[#F5F1EA]/80">
              <li>
                <Link to="/shop?category=Single+Origin" className="link-draw hover:text-[#F5F1EA]">
                  Single Origins &amp; Blends
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Easy+Pour" className="link-draw hover:text-[#F5F1EA]">
                  Easy Pour
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Cold+Brew" className="link-draw hover:text-[#F5F1EA]">
                  Cold Brew Bags
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Ready+to+Drink" className="link-draw hover:text-[#F5F1EA]">
                  Drop Concentrate &amp; Cans
                </Link>
              </li>
              <li>
                <Link to="/shop" className="link-draw hover:text-[#F5F1EA]">
                  Subscriptions &amp; Gifting
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="section-label text-[#8E8A84] mb-5">Learn</p>
            <ul className="space-y-2.5 text-[#F5F1EA]/80">
              <li>
                <Link to="/farms" className="link-draw hover:text-[#F5F1EA]">
                  All Partner Farms
                </Link>
              </li>
              <li>
                <Link to="/about#brewing" className="link-draw hover:text-[#F5F1EA]">
                  Brewing Guides
                </Link>
              </li>
              <li>
                <Link to="/#brew-at-home" className="link-draw hover:text-[#F5F1EA]">
                  Indian Flavour Wheel
                </Link>
              </li>
              <li>
                <Link to="/farms#farm-tour" className="link-draw hover:text-[#F5F1EA]">
                  Farm Tour 2027
                </Link>
              </li>
              <li>
                <Link to="/about" className="link-draw hover:text-[#F5F1EA]">
                  Roasteries &amp; Cupping Lab
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="section-label text-[#8E8A84] mb-5">About</p>
            <ul className="space-y-2.5 text-[#F5F1EA]/80">
              <li>
                <Link to="/about" className="link-draw hover:text-[#F5F1EA]">
                  Our Story (Since 2013)
                </Link>
              </li>
              <li>
                <Link to="/visit" className="link-draw hover:text-[#F5F1EA]">
                  Visit Our Cafes
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="link-draw hover:text-[#F5F1EA]">
                  Corporate &amp; Wholesale
                </Link>
              </li>
              <li>
                <Link to="/visit#roasteries" className="link-draw hover:text-[#F5F1EA]">
                  Gurgaon &amp; Bangalore Tours
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="section-label text-[#8E8A84] mb-5">Help &amp; Contact</p>
            <ul className="space-y-2.5 text-[#F5F1EA]/80">
              <li>
                <a
                  href={`mailto:${BRAND_COPY.company.email}`}
                  className="link-draw hover:text-[#F5F1EA]"
                >
                  {BRAND_COPY.company.email}
                </a>
              </li>
              <li>
                <Link to="/visit" className="link-draw hover:text-[#F5F1EA]">
                  RDC Ghaziabad: +91 92114 46516
                </Link>
              </li>
              <li className="text-[#8E8A84] text-xs pt-2">
                Free delivery above ₹350 · Circle Loyalty Coins
              </li>
              <li className="pt-2 flex items-center gap-4">
                {BRAND_COPY.company.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mono-data text-[11px] text-[#F5F1EA]/70 hover:text-[#1F3FA8] transition-colors"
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
          <p className="font-editorial font-light tracking-[-0.04em] text-[clamp(3.6rem,14.5vw,13.5rem)] leading-[0.86] text-[#F5F1EA]/[0.06] text-center whitespace-nowrap">
            BLUE TOKAI
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 text-xs text-[#8E8A84]">
          <p>{BRAND_COPY.company.copyright}</p>
          <p className="mono-data text-[10px]">
            {BRAND_COPY.company.handle} · TRANSPARENCY · TRACEABILITY · QUALITY
          </p>
        </div>
      </div>
    </footer>
  );
}
