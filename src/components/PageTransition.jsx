import React from 'react';
import { motion } from 'framer-motion';

/**
 * Editorial --ink panel wipe (0.6s) wrapping each page route.
 */
export default function PageTransition({ children }) {
  return (
    <>
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'top' }}
        aria-hidden="true"
        className="fixed inset-0 z-[70] bg-[#0B0A09] pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </>
  );
}
