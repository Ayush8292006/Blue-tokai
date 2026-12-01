import React, { useEffect, useState, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, User, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/media';
import { BRAND_COPY } from '../data/copy';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { PeacockEye } from './PeacockMotif';

export default function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { count, bumpKey, setDrawerOpen, searchOpen, setSearchOpen } = useCart();
  const isHome = pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const lastScrollY = useRef(0);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname, setSearchOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      if (y > 140 && y > lastScrollY.current + 6 && !activeMega && !mobileOpen) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= 60) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeMega, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const overDarkHero = isHome && !scrolled && !activeMega && !mobileOpen;

  const filteredSearch = searchQuery.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.notes.some((n) => n.toLowerCase().includes(searchQuery.toLowerCase())) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : PRODUCTS.slice(0, 4);

  return (
    <>
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        {/* 1. Announcement Bar */}
        <div className="bg-[#0B0A09] text-[#FAF7F2] h-9 px-4 flex items-center justify-center border-b border-[#C89B5E]/25">
          <p className="mono-data text-[10px] sm:text-[11px] tracking-[0.18em] text-center truncate">
            <span className="text-[#C89B5E] mr-2">●</span>
            {BRAND_COPY.announcement}
          </p>
        </div>

        {/* 2. Main Navigation Bar */}
        <div
          className={`transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            overDarkHero
              ? 'bg-[#0B0A09]/25 backdrop-blur-[2px] text-[#FAF7F2] border-b border-[#FAF7F2]/10'
              : 'bg-[#FAF7F2]/94 backdrop-blur-md text-[#0B0A09] hairline-b'
          }`}
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 sm:h-[74px] grid grid-cols-3 items-center">
            {/* Left navigation */}
            <nav aria-label="Primary" className="flex items-center gap-6 lg:gap-8">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="lg:hidden min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center"
              >
                <Menu className="w-5 h-5" strokeWidth={1.6} />
              </button>

              <div className="hidden lg:flex items-center gap-8 text-[12px] tracking-[0.12em] uppercase font-medium">
                <button
                  type="button"
                  onMouseEnter={() => setActiveMega('shop')}
                  onClick={() => setActiveMega(activeMega === 'shop' ? null : 'shop')}
                  className="inline-flex items-center gap-1.5 py-2 link-draw whitespace-nowrap"
                  aria-expanded={activeMega === 'shop'}
                >
                  Shop
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      activeMega === 'shop' ? 'rotate-180 text-[#C89B5E]' : ''
                    }`}
                  />
                </button>
                <Link to="/farms" className="py-2 link-draw whitespace-nowrap">
                  Farms
                </Link>
                <button
                  type="button"
                  onMouseEnter={() => setActiveMega('learn')}
                  onClick={() => setActiveMega(activeMega === 'learn' ? null : 'learn')}
                  className="inline-flex items-center gap-1.5 py-2 link-draw whitespace-nowrap"
                  aria-expanded={activeMega === 'learn'}
                >
                  Learn
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${
                      activeMega === 'learn' ? 'rotate-180 text-[#C89B5E]' : ''
                    }`}
                  />
                </button>
              </div>
            </nav>

            {/* Centre logo */}
            <div className="flex justify-center">
              <Link
                to="/"
                aria-label="Blue Tokai Coffee Roasters Home"
                className="flex items-center gap-2.5 py-1"
              >
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Blue Tokai Coffee Roasters"
                  className={`h-8 sm:h-9 w-auto object-contain transition-all duration-300 ${
                    overDarkHero ? 'brightness-0 invert' : 'brightness-0'
                  }`}
                />
              </Link>
            </div>

            {/* Right utilities */}
            <div className="flex items-center justify-end gap-2 sm:gap-5">
              <Link
                to="/visit"
                className="hidden lg:inline-flex whitespace-nowrap text-[12px] tracking-[0.12em] uppercase font-medium py-2 link-draw"
              >
                Visit Us
              </Link>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search coffee"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-[#1B45C8] transition-colors"
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                aria-label="Circle Account"
                className="hidden sm:flex min-w-[44px] min-h-[44px] items-center justify-center hover:text-[#1B45C8] transition-colors"
              >
                <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={`Open cart, ${count} items`}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center gap-1.5 hover:text-[#1B45C8] transition-colors relative"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
                <motion.span
                  key={bumpKey}
                  initial={{ scale: 1.4 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`mono-data text-[10px] min-w-[18px] h-[18px] px-1 rounded-[3px] flex items-center justify-center font-medium ${
                    overDarkHero
                      ? 'bg-[#C89B5E] text-[#0B0A09]'
                      : 'bg-[#1B45C8] text-[#FAF7F2]'
                  }`}
                >
                  {count}
                </motion.span>
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block bg-[#FAF7F2] text-[#0B0A09] hairline-b"
            >
              <div className="max-w-[1440px] mx-auto px-8 py-10">
                {activeMega === 'shop' ? (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-3 hairline-r pr-6">
                      <p className="section-label text-[#C89B5E] mb-4">Roasted Coffee</p>
                      <ul className="space-y-2.5 text-[15px]">
                        {BRAND_COPY.megaMenu.roastedCoffee.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={item.to}
                              onClick={() => setActiveMega(null)}
                              className="link-draw hover:text-[#1B45C8] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-3 hairline-r pr-6">
                      <p className="section-label text-[#C89B5E] mb-4">Offers &amp; More</p>
                      <ul className="space-y-2.5 text-[15px]">
                        {BRAND_COPY.megaMenu.offersAndMore.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={item.to}
                              onClick={() => setActiveMega(null)}
                              className="link-draw hover:text-[#1B45C8] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-6">
                      <div className="flex items-center justify-between mb-4">
                        <p className="section-label text-[#7A7268]">From the Roaster&apos;s Shelf</p>
                        <Link
                          to="/shop"
                          onClick={() => setActiveMega(null)}
                          className="mono-data text-[11px] text-[#1B45C8] inline-flex items-center gap-1.5 link-draw"
                        >
                          Shop All <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        {BRAND_COPY.megaMenu.featuredProducts.map((prod) => (
                          <Link
                            key={prod.name}
                            to={prod.to}
                            onClick={() => setActiveMega(null)}
                            className="group block bg-white p-2.5 rounded-[5px] border border-[#0B0A09]/10 hover:border-[#1B45C8]/40 transition-colors"
                          >
                            <div className="aspect-[4/4.6] bg-[#EFE9DF] rounded-[3px] overflow-hidden mb-2.5">
                              <img
                                src={prod.image}
                                alt={prod.name}
                                loading="lazy"
                                className="w-full h-full object-cover photo-grade photo-grade-zoom"
                              />
                            </div>
                            <p className="text-sm font-medium leading-snug group-hover:text-[#1B45C8] transition-colors">
                              {prod.name}
                            </p>
                            <p className="mono-data text-[11px] text-[#C89B5E] mt-0.5">
                              {prod.price}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-12 gap-8 items-start">
                    <div className="col-span-4 hairline-r pr-8">
                      <p className="section-label text-[#C89B5E] mb-4">Learn &amp; Origins</p>
                      <ul className="space-y-3 text-base">
                        {BRAND_COPY.megaMenu.learn.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={item.to}
                              onClick={() => setActiveMega(null)}
                              className="link-draw hover:text-[#1B45C8] transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="col-span-4 hairline-r pr-8">
                      <p className="section-label text-[#C89B5E] mb-4">About Blue Tokai</p>
                      <ul className="space-y-3 text-base">
                        <li>
                          <Link
                            to="/about"
                            onClick={() => setActiveMega(null)}
                            className="link-draw hover:text-[#1B45C8]"
                          >
                            Our Story &amp; Beliefs
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/wholesale"
                            onClick={() => setActiveMega(null)}
                            className="link-draw hover:text-[#1B45C8]"
                          >
                            Corporate &amp; Wholesale
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="/visit"
                            onClick={() => setActiveMega(null)}
                            className="link-draw hover:text-[#1B45C8]"
                          >
                            Gurgaon &amp; Bangalore Roasteries
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div className="col-span-4 bg-[#0B0A09] text-[#FAF7F2] p-6 rounded-[5px]">
                      <PeacockEye className="w-8 h-6 mb-3" stroke="#C89B5E" accent="#0A7B73" />
                      <p className="font-editorial text-2xl leading-snug mb-2">
                        Every roasted batch is <em className="italic text-[#C89B5E]">cupped</em>{' '}
                        before it ships.
                      </p>
                      <p className="text-sm text-[#FAF7F2]/70 leading-relaxed">
                        Overseen by our Q-Grade certified Director of Coffee across our Gurgaon and
                        Bangalore roasteries.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Screen Mobile Menu (--ink obsidian) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] bg-[#0B0A09] text-[#FAF7F2] flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between px-5 h-16 hairline-dark-b shrink-0">
              <img
                src={BRAND_ASSETS.logo}
                alt="Blue Tokai Coffee Roasters"
                className="h-7 w-auto brightness-0 invert"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF7F2]"
              >
                <X className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 px-6 py-6 flex flex-col justify-between gap-8">
              {/* Mobile 1-Tap Quick Actions */}
              <div className="grid grid-cols-2 gap-2.5">
                <Link
                  to="/shop"
                  onClick={() => setMobileOpen(false)}
                  className="bg-[#1B45C8] text-[#FAF7F2] rounded-[5px] p-3.5 flex flex-col justify-between min-h-[76px]"
                >
                  <span className="mono-data text-[9px] text-[#FAF7F2]/75">FRESH ROAST</span>
                  <span className="font-editorial text-lg leading-tight">Shop Coffee →</span>
                </Link>
                <Link
                  to="/visit"
                  onClick={() => setMobileOpen(false)}
                  className="bg-[#161311] border border-[#C89B5E]/35 text-[#FAF7F2] rounded-[5px] p-3.5 flex flex-col justify-between min-h-[76px]"
                >
                  <span className="mono-data text-[9px] text-[#C89B5E]">GHAZIABAD · NCR</span>
                  <span className="font-editorial text-lg leading-tight">Find a Cafe →</span>
                </Link>
              </div>

              <nav className="space-y-1">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="hairline-dark-b py-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'shop' ? null : 'shop')
                    }
                    className="w-full flex items-center justify-between font-editorial text-4xl text-left py-1"
                  >
                    <span>Shop</span>
                    <ChevronDown
                      className={`w-6 h-6 transition-transform duration-300 ${
                        mobileAccordion === 'shop' ? 'rotate-180 text-[#C89B5E]' : 'text-[#7A7268]'
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileAccordion === 'shop' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-2 pl-2 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#FAF7F2]/80">
                          {BRAND_COPY.megaMenu.roastedCoffee.map((item) => (
                            <Link
                              key={item.label}
                              to={item.to}
                              onClick={() => setMobileOpen(false)}
                              className="py-1"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {[
                  { label: 'Our Farms', to: '/farms' },
                  { label: 'Visit Us', to: '/visit' },
                  { label: 'About', to: '/about' },
                  { label: 'Wholesale', to: '/wholesale' },
                ].map((link, idx) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.1 + idx * 0.06,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="hairline-dark-b py-3"
                  >
                    <Link
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className="block font-editorial text-4xl py-1 hover:italic hover:text-[#C89B5E] transition-all"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.34, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="hairline-dark-b py-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion(mobileAccordion === 'learn' ? null : 'learn')
                    }
                    className="w-full flex items-center justify-between font-editorial text-4xl text-left py-1"
                  >
                    <span>Learn</span>
                    <ChevronDown
                      className={`w-6 h-6 transition-transform duration-300 ${
                        mobileAccordion === 'learn' ? 'rotate-180 text-[#0A7B73]' : 'text-[#7A7268]'
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {mobileAccordion === 'learn' && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 pb-2 pl-2 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#FAF7F2]/80">
                          {BRAND_COPY.megaMenu.learn.map((item) => (
                            <Link
                              key={item.label}
                              to={item.to}
                              onClick={() => setMobileOpen(false)}
                              className="py-1"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </nav>

              <div className="space-y-3">
                <p className="mono-data text-[#C89B5E]">
                  EST. 2013 · 80+ PARTNER FARMS · 100% ARABICA
                </p>
                <p className="text-sm text-[#FAF7F2]/70">{BRAND_COPY.company.email}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] bg-[#0B0A09]/70 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#FAF7F2] text-[#0B0A09] rounded-[6px] p-6 sm:p-8 hairline-all"
            >
              <div className="flex items-center gap-3 pb-4 hairline-b">
                <Search className="w-5 h-5 text-[#7A7268]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search estates, roasts, cold brew, flavour notes..."
                  className="w-full bg-transparent text-lg focus:outline-none placeholder:text-[#7A7268]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="p-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5">
                <p className="section-label text-[#C89B5E] mb-3">
                  {searchQuery ? 'Matching Coffees' : 'Roaster Picks'}
                </p>
                <div className="divide-y divide-[#0B0A09]/10">
                  {filteredSearch.length > 0 ? (
                    filteredSearch.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate(`/product/${prod.slug}`);
                        }}
                        className="w-full flex items-center gap-4 py-3 text-left hover:bg-[#EFE9DF] px-2 rounded-[4px] transition-colors"
                      >
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="w-12 h-14 object-cover rounded-[3px] bg-[#EFE9DF] shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm sm:text-base truncate">{prod.name}</p>
                          <p className="mono-data text-[10px] text-[#7A7268] mt-0.5">
                            {prod.roastName} · {prod.notes.slice(0, 2).join(' · ')}
                          </p>
                        </div>
                        <span className="mono-data text-xs text-[#1B45C8]">
                          {prod.priceDisplay}
                        </span>
                      </button>
                    ))
                  ) : (
                    <p className="py-6 text-sm text-[#7A7268]">
                      No coffees match &ldquo;{searchQuery}&rdquo;. Try Attikan, Cold Brew, or Drop.
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Circle Account Quick Modal */}
      <AnimatePresence>
        {accountOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAccountOpen(false)}
            className="fixed inset-0 z-[85] bg-[#0B0A09]/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#FAF7F2] text-[#0B0A09] p-8 rounded-[6px] hairline-all"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="section-label text-[#C89B5E] mb-1">CIRCLE LOYALTY</p>
                  <h3 className="font-editorial text-2xl">Sign in to Blue Tokai</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAccountOpen(false)}
                  aria-label="Close sign in"
                  className="p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-[#7A7268] mb-6 leading-relaxed">
                Track twice-weekly roast dispatches, manage coffee subscriptions, and earn Circle
                loyalty coins on every order.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setAccountOpen(false);
                }}
                className="space-y-4"
              >
                <div>
                  <label className="mono-data text-[10px] text-[#7A7268] block mb-1.5">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b border-[#0B0A09]/25 py-2.5 text-sm focus:outline-none focus:border-[#1B45C8]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full btn-editorial btn-tokai py-3.5 text-sm font-medium mt-2"
                >
                  <span>Continue with OTP</span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
