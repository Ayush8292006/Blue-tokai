import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, ShoppingBag } from 'lucide-react';

export default function MobileStickyBar() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const threshold = pathname === '/' ? window.innerHeight * 0.78 : 240;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B0A09]/95 backdrop-blur-md border-t border-[#C89B5E]/25 px-3 py-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="grid grid-cols-2 gap-2.5">
        <Link
          to="/shop"
          className="min-h-[44px] bg-[#1B45C8] text-[#FAF7F2] rounded-[4px] flex items-center justify-center gap-2 text-xs font-medium tracking-wide uppercase"
        >
          <ShoppingBag className="w-4 h-4" />
          Shop Coffee
        </Link>
        <Link
          to="/visit"
          className="min-h-[44px] bg-[#C89B5E] text-[#0B0A09] rounded-[4px] flex items-center justify-center gap-2 text-xs font-semibold tracking-wide uppercase"
        >
          <MapPin className="w-4 h-4" />
          Find Cafe
        </Link>
      </div>
    </div>
  );
}
