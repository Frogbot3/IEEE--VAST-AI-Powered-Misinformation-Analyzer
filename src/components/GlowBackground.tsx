"use client";

import React from "react";
import { motion } from "framer-motion";

export const GlowBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#060b12] pointer-events-none">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(6,182,212,0.10),transparent_28%,rgba(16,185,129,0.08)_58%,transparent_78%),linear-gradient(45deg,rgba(139,92,246,0.08),transparent_36%)]" />
      <div className="absolute inset-0 cyber-grid opacity-35" />
      <div className="absolute inset-0 scanline-mask opacity-40" />

      <motion.div
        className="absolute -left-1/3 top-1/4 h-28 w-[170%] rotate-[-12deg] bg-gradient-to-r from-transparent via-accent-cyan/12 to-transparent blur-2xl"
        animate={{ x: ["-16%", "16%", "-16%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-1/3 bottom-1/4 h-24 w-[150%] rotate-[10deg] bg-gradient-to-r from-transparent via-accent-emerald/10 to-transparent blur-2xl"
        animate={{ x: ["12%", "-12%", "12%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-cyan/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-emerald/50 to-transparent" />
    </div>
  );
};

export default GlowBackground;
