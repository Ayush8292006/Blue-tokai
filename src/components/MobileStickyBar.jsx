import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Coffee, MapPin, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

/**
 * Native app-style floating mobile bottom navigation dock (< 768px).
 * Gives thumb-zone 1-tap access to Home, Shop, Cafes, and Bag with live item count.
 */
export default function MobileStickyBar() {
  const { pathname } = useLocation();
  const { count, setDrawerOpen } = useCart();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = pathname === '/' ? window.innerHeight * 0.6 : 120;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const navItems = [
    { label: 'Home', to: '/', icon: Home, active: pathname === '/' },
    {
      label: 'Shop',
      to: '/shop',
      icon: Coffee,
      active: pathname.startsWith('/shop') || pathname.startsWith('/product'),
    },
    { label: 'Cafes', to: '/visit', icon: MapPin, active: pathname === '/visit' },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className={`md:hidden fixed bottom-3 left-3 right-3 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-[#0B0A09]/95 backdrop-blur-md border border-[#C89B5E]/30 rounded-[12px] px-2 py-1.5 grid grid-cols-4 gap-1 shadow-[0_12px_32px_rgba(0,0,0,0.38)]">
        {navItems.map(({ label, to, icon: Icon, active }) => (
          <Link
            key={label}
            to={to}
            className={`min-h-[48px] rounded-[8px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
              active
                ? 'bg-[#1B45C8] text-[#FAF7F2]'
                : 'text-[#FAF7F2]/75 hover:text-[#FAF7F2]'
            }`}
          >
            <Icon className="w-4 h-4" strokeWidth={1.8} />
            <span className="text-[10px] font-medium tracking-wide">{label}</span>
          </Link>
        ))}

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="min-h-[48px] rounded-[8px] flex flex-col items-center justify-center gap-0.5 text-[#C89B5E] hover:bg-[#FAF7F2]/10 transition-colors relative"
        >
          <span className="relative">
            <ShoppingBag className="w-4 h-4" strokeWidth={1.8} />
            {count > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#C89B5E] text-[#0B0A09] text-[9px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </span>
          <span className="text-[10px] font-medium tracking-wide">Bag</span>
        </button>
      </div>
    </nav>
  );
}
