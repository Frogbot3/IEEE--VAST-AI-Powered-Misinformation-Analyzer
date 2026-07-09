"use client";

import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Languages, Radio, ScanLine, ShieldAlert } from "lucide-react";

const signalCards = [
  { label: "Edited screenshot", value: "Context gap", color: "text-amber-300", x: "left-4", bottom: "bottom-28", delay: 0 },
  { label: "Viral caption", value: "Emotion spike", color: "text-red-300", x: "right-4", bottom: "bottom-32", delay: 0.18 },
  { label: "Voice note", value: "Source missing", color: "text-accent-cyan", x: "left-10", bottom: "bottom-14", delay: 0.36 },
];

export default function HackathonVisual() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-xl border border-white/10 bg-[#07101a]/85 shadow-2xl shadow-black/40">
      <div className="absolute inset-0 analyzer-grid opacity-75" />
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-accent-cyan/10 to-transparent" />
      <motion.div
        className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-accent-cyan/10 to-transparent"
        animate={{ x: ["-40%", "520%"] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute left-4 right-4 top-4 flex items-center justify-between rounded-lg border border-white/10 bg-black/20 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent-emerald" />
        </div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400">
          misinformation.analyzer
        </p>
      </div>

      <div className="absolute inset-x-5 top-[22%] grid grid-cols-3 gap-3 text-[10px] sm:text-xs">
        {[
          { icon: Radio, label: "Social Posts", value: "Live signals" },
          { icon: ScanLine, label: "OCR", value: "Image text" },
          { icon: Languages, label: "Languages", value: "India-ready" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="rounded-lg border border-white/10 bg-white/[0.04] p-3 backdrop-blur"
            >
              <Icon className="mb-3 h-4 w-4 text-accent-cyan" />
              <p className="font-bold uppercase tracking-wider text-white">{item.label}</p>
              <p className="mt-1 text-slate-500">{item.value}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="absolute bottom-7 left-1/2 flex h-40 w-40 -translate-x-1/2 items-center justify-center sm:h-48 sm:w-48">
        <motion.div
          className="absolute inset-0 rounded-full border border-accent-cyan/25"
          animate={{ rotate: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-5 rounded-full border border-dashed border-accent-emerald/35"
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-10 rounded-full bg-accent-cyan/10"
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-white/10 bg-[#0d1724] text-center shadow-glow sm:h-28 sm:w-28">
          <BrainCircuit className="h-8 w-8 text-accent-emerald" />
          <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300">
            Explain why
          </p>
        </div>
      </div>

      {signalCards.map((card, index) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.4, delay: card.delay },
            y: { duration: 4 + index, repeat: Infinity, ease: "easeInOut", delay: card.delay },
          }}
          className={`${card.bottom} ${card.x} absolute hidden w-36 rounded-lg border border-white/10 bg-[#101827]/90 p-3 backdrop-blur sm:block`}
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">{card.label}</p>
          <p className={`mt-1 text-xs font-semibold ${card.color}`}>{card.value}</p>
        </motion.div>
      ))}

      <motion.div
        className="absolute bottom-5 right-5 flex items-center gap-2 rounded-lg border border-amber-300/25 bg-amber-300/10 px-3 py-2 text-amber-100"
        animate={{ opacity: [0.72, 1, 0.72] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ShieldAlert className="h-4 w-4 text-amber-300" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Credibility score</span>
      </motion.div>
    </div>
  );
}

