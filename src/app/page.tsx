"use client";

import React from "react";
import { motion } from "framer-motion";
import RegistrationForm from "@/components/RegistrationForm";
import GlowBackground from "@/components/GlowBackground";
import HackathonVisual from "@/components/HackathonVisual";
import AnalyzerSimulator from "@/components/AnalyzerSimulator";
import VastLogo from "@/components/VastLogo";
import {
  AudioLines,
  BrainCircuit,
  CalendarClock,
  CheckCircle2,
  FileSearch,
  GalleryHorizontalEnd,
  Languages,
  MapPin,
  MessageSquareWarning,
  Newspaper,
  ScanText,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const eventFacts = [
  { icon: CalendarClock, label: "Date", value: "Stay tuned", tone: "text-amber-300" },
  { icon: MapPin, label: "Venue", value: "To be announced", tone: "text-amber-300" },
  { icon: BrainCircuit, label: "Track", value: "AI for Social Impact", tone: "text-accent-cyan" },
  { icon: Users, label: "Host", value: "IEEE VAST", tone: "text-accent-emerald" },
];

const mediaTargets = [
  { icon: Newspaper, title: "News Articles" },
  { icon: MessageSquareWarning, title: "Social Media Posts" },
  { icon: GalleryHorizontalEnd, title: "Images and Screenshots" },
  { icon: ScanText, title: "Short Videos" },
  { icon: AudioLines, title: "Audio and Voice Notes" },
  { icon: Languages, title: "Multiple Indian Languages" },
];

const challengeSignals = [
  "Clickbait headlines",
  "Edited or recycled images",
  "Out-of-context media",
  "AI-generated content",
  "Emotionally manipulative language",
  "Missing or unreliable sources",
];

const deliverables = [
  "Extract text from images and screenshots using OCR.",
  "Explain why a piece of content appears suspicious in simple language.",
  "Recommend trusted news, government, or fact-checking sources for verification.",
  "Assign a confidence or credibility score instead of declaring content absolutely true or false.",
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden text-white font-sans selection:bg-accent-cyan/30 selection:text-white">
      <GlowBackground />

      {/* Futuristic Nav Header */}
      <header className="relative z-10 border-b border-white/[0.06] bg-[#060b12]/60 backdrop-blur-xl sticky top-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <VastLogo />
          <a
            href="#registration"
            className="rounded-lg border border-accent-cyan/35 bg-accent-cyan/10 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-accent-cyan shadow-glow hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300 hover:bg-accent-cyan/25 active:scale-95 sm:inline-flex"
          >
            Register Now
          </a>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8 lg:pb-24 lg:pt-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.6 }}
            className="max-w-3xl space-y-6"
          >
            <div className="cyber-badge cyber-badge-emerald">
              <Sparkles className="h-3.5 w-3.5" /> IEEE Hackathon Challenge
            </div>
            
            <h1 className="font-display text-4xl font-black uppercase leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              AI-Powered <br />
              <span className="text-gradient-cyan-emerald font-extrabold">Misinformation</span> <br />
              Analyzer
            </h1>
            
            <p className="max-w-2xl text-lg font-semibold leading-8 text-slate-300 sm:text-xl border-l-2 border-accent-cyan/50 pl-4">
              Track: Artificial Intelligence for Social Impact
            </p>
            
            <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
              Design and develop an AI-powered verification assistant to analyze social media content. Debug misunderstood news, detect viral manipulation, and help communities share responsibly.
            </p>

            {/* Stay tuned Info Cards */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              {eventFacts.map((fact, index) => {
                const Icon = fact.icon;
                const isTBA = fact.value === "Stay tuned" || fact.value === "To be announced";
                return (
                  <motion.div
                    key={fact.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 * index }}
                    className={`rounded-xl border p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${
                      isTBA 
                        ? "border-amber-400/20 bg-amber-400/[0.03] hover:border-amber-400/40" 
                        : "border-white/10 bg-white/[0.03] hover:border-accent-cyan/30"
                    }`}
                  >
                    <Icon className={`h-5 w-5 ${isTBA ? "text-amber-400 animate-pulse" : fact.tone}`} />
                    <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500">
                      {fact.label}
                    </p>
                    <p className={`mt-1 text-xs font-extrabold ${isTBA ? "text-amber-400" : "text-white"}`}>
                      {fact.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Interactive AI Simulator Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="w-full"
          >
            <AnalyzerSimulator />
          </motion.div>
        </section>

        {/* Background & Context Section */}
        <section className="border-y border-white/[0.06] bg-white/[0.015] relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-glow opacity-30 pointer-events-none" />
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-3 lg:px-8">
            <div className="lg:col-span-1 space-y-4">
              <span className="cyber-badge">Background</span>
              <h2 className="font-display text-3xl font-black uppercase tracking-normal text-white sm:text-4xl">
                The Cost of Lost Context
              </h2>
            </div>
            <div className="space-y-6 text-sm leading-7 text-slate-400 sm:text-base lg:col-span-2">
              <p>
                Social media has become the primary window to news. However, misleading content spreads rapidly through reposts, edited screenshots, memes, short videos, voice notes, and sensational captions. As media moves across WhatsApp, Instagram, and Telegram, original context gets lost, spawning false narratives.
              </p>
              <p>
                In India, this is amplified by multilingual communication and sharing of regional-language contents. Fact-checking groups often respond only after a rumor goes viral. There is a critical need for systems that explain <strong className="text-white">why</strong> a piece of content is suspicious instead of just true/false labels.
              </p>
            </div>
          </div>
        </section>

        {/* Problem Statement Section */}
        <section className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="space-y-6"
          >
            <span className="cyber-badge cyber-badge-emerald">Problem Statement</span>
            <h2 className="font-display text-3xl font-black uppercase tracking-normal text-white sm:text-4xl">
              Design a Smarter verification tool
            </h2>
            <p className="text-sm leading-7 text-slate-400 sm:text-base">
              Develop an AI-powered misinformation analysis platform to help people identify, understand, and verify suspicious news or social media items before forwarding them. The system should analyze multimedia inputs, catch misinformation markers, and generate clear references.
            </p>
            
            <div className="rounded-xl border border-accent-cyan/20 bg-accent-cyan/[0.04] p-5 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-accent-cyan/10 border border-accent-cyan/25 text-accent-cyan">
                  <FileSearch className="h-5 w-5" />
                </div>
                <p className="text-xs leading-5 text-slate-300">
                  <strong className="text-white block mb-1">Multilingual Requirement:</strong>
                  Must support a minimum of three Indian languages. Additional regional languages are highly encouraged for better local impact.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interactive Floating Diagram */}
          <div className="w-full flex items-center justify-center">
            <HackathonVisual />
          </div>
        </section>

        {/* Focus Features Grid */}
        <section className="border-y border-white/[0.06] bg-[#070b13]/60 relative py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="cyber-badge cyber-badge-amber">System Targets</span>
              <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-normal text-white sm:text-4xl">
                Scope & Deliverables
              </h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-white tracking-wide flex items-center gap-2">
                  <span className="h-1.5 w-8 rounded-full bg-amber-400" />
                  What the AI System Should Detect
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {challengeSignals.map((signal) => (
                    <div key={signal} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-amber-400/20 hover:bg-white/[0.04]">
                      <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />
                      <span className="text-xs font-semibold text-slate-200">{signal}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-white tracking-wide flex items-center gap-2">
                  <span className="h-1.5 w-8 rounded-full bg-accent-cyan" />
                  Key Output Expectations
                </h3>
                <div className="space-y-3">
                  {deliverables.map((item) => (
                    <div key={item} className="flex gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-all duration-300 hover:border-accent-cyan/20 hover:bg-white/[0.04]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-emerald" />
                      <p className="text-xs leading-5 text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Input formats grid */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="cyber-badge">Form Factors</span>
            <h2 className="mt-4 font-display text-3xl font-black uppercase tracking-normal text-white sm:text-4xl">
              Supported Media Formats
            </h2>
          </div>
          <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {mediaTargets.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.04 }}
                  className="rounded-xl border border-white/10 bg-[#070b13]/40 p-5 text-center flex flex-col items-center justify-center group hover:border-accent-cyan/35 hover:bg-white/[0.04] transition-all duration-300"
                >
                  <div className="p-3 rounded-xl bg-white/[0.03] group-hover:bg-accent-cyan/10 group-hover:text-accent-cyan transition-colors">
                    <Icon className="h-5 w-5 text-slate-400 group-hover:text-accent-cyan transition-colors" />
                  </div>
                  <h3 className="mt-4 text-[10px] font-bold uppercase tracking-wider text-slate-300 group-hover:text-white transition-colors leading-4">
                    {item.title}
                  </h3>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Registration Section */}
        <section id="registration" className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8 lg:py-24 relative">
          <div className="space-y-6">
            <span className="cyber-badge cyber-badge-emerald">Registration</span>
            <h2 className="font-display text-3xl font-black uppercase tracking-normal text-white sm:text-4xl">
              Join the IEEE VAST challenge
            </h2>
            <p className="text-sm leading-7 text-slate-400 sm:text-base">
              Sign up below to secure your place in the hackathon challenge. We have removed the college ID photo upload requirement to make registration quick and easy. Simply enter your college details and TL number.
            </p>
            
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "College", value: "Vidya Academy of Science and Technology" },
                { label: "Location", value: "Announced soon (Thrissur, Kerala)" },
                { label: "Event", value: "IEEE Hackathon Challenge" },
                { label: "Theme", value: "AI for Social Impact" },
              ].map((item) => (
                <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 hover:bg-white/[0.04] transition-colors">
                  <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-500">{item.label}</p>
                  <p className="mt-2 text-xs font-semibold leading-5 text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="w-full"
          >
            <RegistrationForm />
          </motion.div>
        </section>
      </main>

      {/* Futuristic Sci-fi Footer */}
      <footer className="relative z-10 border-t border-white/[0.06] bg-[#03070c] px-4 py-10 text-center text-xs text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-accent-emerald animate-pulse" />
            <span className="font-display font-black uppercase tracking-[0.15em] text-slate-400">
              IEEE VAST Student Branch
            </span>
          </div>
          <div className="text-slate-500 font-medium">
            © 2026 Vidya Academy of Science and Technology. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}


