import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_ASSETS } from '../data/media';

const STORAGE_KEY = 'bt_preloader_seen_v1';

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return false;
    return !window.sessionStorage.getItem(STORAGE_KEY);
  });

  useEffect(() => {
    if (!visible) return;
    window.sessionStorage.setItem(STORAGE_KEY, '1');
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1350);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] bg-[#0B0A09] text-[#FAF7F2] flex flex-col items-center justify-center px-6"
          aria-label="Loading Blue Tokai Coffee Roasters"
        >
          {/* Thin peacock-plume eye drawing in blue + teal */}
          <svg
            viewBox="0 0 180 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-36 h-24 mb-7"
          >
            <motion.path
              d="M10 55C34 16 62 6 90 6C118 6 146 16 170 55C146 94 118 104 90 104C62 104 34 94 10 55Z"
              stroke="#1B45C8"
              strokeWidth="1.25"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.path
              d="M42 55C56 31 73 22 90 22C107 22 124 31 138 55C124 79 107 88 90 88C73 88 56 79 42 55Z"
              stroke="#0A7B73"
              strokeWidth="1.25"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.circle
              cx="90"
              cy="55"
              r="11"
              stroke="#FAF7F2"
              strokeWidth="1"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            />
            <motion.circle
              cx="90"
              cy="55"
              r="4"
              fill="#1B45C8"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.35, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-3"
          >
            <img
              src={BRAND_ASSETS.logo}
              alt="Blue Tokai Coffee Roasters"
              className="h-10 w-auto object-contain brightness-0 invert"
            />
            <p className="section-label text-[#7A7268] tracking-[0.26em]">
              EST. 2013 — NEW DELHI
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
