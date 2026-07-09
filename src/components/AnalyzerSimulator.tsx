"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Scan, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  RefreshCw, 
  Terminal,
  Sparkles
} from "lucide-react";

interface Rumor {
  headline: string;
  score: number;
  status: "safe" | "warning" | "danger";
  signals: string[];
  explanation: string;
}

const sampleRumors: Rumor[] = [
  {
    headline: "URGENT: WhatsApp will charge 10 rupees per message from next Monday unless you forward this to 15 friends!",
    score: 8,
    status: "danger",
    signals: ["Clickbait headlines", "Emotionally manipulative language", "Missing or unreliable sources"],
    explanation: "This is a classic viral chain message hoax. WhatsApp is free for personal messaging, and forwarding messages does not affect account status or billing."
  },
  {
    headline: "BREAKING: NASA confirms 15 days of total darkness on Earth in December due to solar storm.",
    score: 18,
    status: "danger",
    signals: ["Out-of-context media", "AI-generated content indicators", "Missing or unreliable sources"],
    explanation: "NASA has issued no such warning. This rumor circulates annually with different dates and is scientifically incorrect."
  },
  {
    headline: "IEEE VAST announces national-level AI Hackathon at Vidya Academy of Science and Technology.",
    score: 98,
    status: "safe",
    signals: ["Verified institutional source", "Authentic academic context"],
    explanation: "This is a verified announcement by the IEEE Student Branch of Vidya Academy of Science and Technology for the upcoming Hackathon Challenge."
  }
];

export default function AnalyzerSimulator() {
  const [inputText, setInputText] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);
  const [result, setResult] = useState<Rumor | null>(null);

  const handleSelectSample = (rumor: Rumor) => {
    setInputText(rumor.headline);
    setResult(null);
  };

  const startScan = () => {
    if (!inputText.trim()) return;
    setIsScanning(true);
    setResult(null);
    setScanStep(0);

    const interval = setInterval(() => {
      setScanStep((prev) => {
        if (prev >= 3) {
          clearInterval(interval);
          setTimeout(() => {
            const matched = sampleRumors.find(r => r.headline.toLowerCase().trim() === inputText.toLowerCase().trim()) 
              || sampleRumors.find(r => inputText.length > 25 && r.headline.includes(inputText.slice(0, 15)));
            
            if (matched) {
              setResult(matched);
            } else {
              const score = Math.floor(Math.random() * 60) + 20;
              setResult({
                headline: inputText,
                score,
                status: score > 70 ? "safe" : score > 40 ? "warning" : "danger",
                signals: [
                  "Unverified web-source references", 
                  "Sensationalist phrasing detected", 
                  "Clickbait likelihood: Medium"
                ],
                explanation: `Our NLP heuristics detected emotional tone signals. This source has a credibility score of ${score}%. We recommend checking fact-checking registries before sharing.`
              });
            }
            setIsScanning(false);
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 600);
  };

  const getStatusColor = (status: "safe" | "warning" | "danger") => {
    if (status === "safe") return "text-accent-emerald border-accent-emerald/30 bg-accent-emerald/5";
    if (status === "warning") return "text-amber-400 border-amber-400/30 bg-amber-400/5";
    return "text-red-400 border-red-400/30 bg-red-400/5";
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-accent-emerald drop-shadow-[0_0_10px_rgba(16,185,129,0.4)]";
    if (score >= 50) return "text-amber-400 drop-shadow-[0_0_10px_rgba(245,158,11,0.4)]";
    return "text-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.4)]";
  };

  return (
    <div className="relative w-full rounded-2xl border border-white/10 bg-[#070b13]/85 p-6 backdrop-blur-xl shadow-2xl neon-glow-card overflow-hidden">
      {isScanning && (
        <div className="glowing-scanner-line animate-scanner" />
      )}

      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-5">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-accent-cyan" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
            AI Misinformation Simulator
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest">
            Demo Active
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
            Paste social media headline / rumor:
          </label>
          <div className="relative">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isScanning}
              placeholder="e.g. Breaking news or viral WhatsApp forward..."
              className="w-full h-24 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-600 focus:border-accent-cyan focus:bg-white/[0.05] outline-none transition-all resize-none font-sans"
            />
            {inputText && (
              <button
                onClick={() => setInputText("")}
                className="absolute right-3 bottom-3 text-xs text-slate-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 items-center justify-between">
          <div className="flex gap-1.5 flex-wrap">
            <span className="text-[10px] font-semibold text-slate-500 self-center">Try:</span>
            {sampleRumors.map((r, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSelectSample(r)}
                className="rounded px-2 py-1 text-[10px] bg-white/[0.04] border border-white/10 text-slate-300 hover:bg-accent-cyan/10 hover:border-accent-cyan/30 transition-all font-medium"
              >
                Rumor #{i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={startScan}
            disabled={isScanning || !inputText.trim()}
            className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-accent-cyan to-accent-darkCyan px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:shadow-accent-cyan/20 active:scale-95 transition-all disabled:opacity-50 disabled:pointer-events-none"
          >
            {isScanning ? (
              <>
                <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Scanning
              </>
            ) : (
              <>
                <Scan className="h-3.5 w-3.5" /> Analyze News
              </>
            )}
          </button>
        </div>

        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-lg bg-black/40 border border-white/[0.05] p-3 font-mono text-[10px] text-accent-cyan/80 space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping" />
                <span>[INFO] Starting analyzer sequence...</span>
              </div>
              {scanStep >= 1 && (
                <div className="text-slate-400">✓ [NLP] Running lexical parser & sentiment model...</div>
              )}
              {scanStep >= 2 && (
                <div className="text-amber-400/90">✓ [OCR] Image/screenshot search filters deployed...</div>
              )}
              {scanStep >= 3 && (
                <div className="text-accent-emerald/90">✓ [GRAPH] Cross-referencing against fact-registry APIs...</div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {result && !isScanning && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="border-t border-white/[0.08] pt-5 mt-5 space-y-4"
            >
              <div className="grid grid-cols-[1fr_auto] gap-4 items-center">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Credibility Rating
                  </h4>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className={`text-4xl font-black font-display ${getScoreColor(result.score)}`}>
                      {result.score}%
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase">
                      Confidence Index
                    </span>
                  </div>
                </div>

                <div className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold uppercase tracking-widest ${getStatusColor(result.status)}`}>
                  {result.status === "safe" ? (
                    <>
                      <ShieldCheck className="h-4 w-4 text-accent-emerald" /> Safe Source
                    </>
                  ) : result.status === "warning" ? (
                    <>
                      <AlertTriangle className="h-4 w-4 text-amber-400" /> Caution
                    </>
                  ) : (
                    <>
                      <ShieldAlert className="h-4 w-4 text-red-400" /> Suspicious
                    </>
                  )}
                </div>
              </div>

              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Suspicious Indicators Flagged:
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {result.signals.map((sig, idx) => (
                    <span 
                      key={idx}
                      className="rounded bg-white/[0.03] border border-white/[0.07] px-2.5 py-1 text-[10px] font-medium text-slate-300 flex items-center gap-1.5"
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${result.status === 'safe' ? 'bg-accent-emerald' : 'bg-red-400'}`} />
                      {sig}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-white/[0.02] border border-white/[0.05] p-3 text-xs leading-5 text-slate-400">
                <span className="font-bold text-white block mb-1">Analyzer Explanation:</span>
                {result.explanation}
              </div>

              <div className="flex justify-between items-center bg-accent-cyan/5 border border-accent-cyan/10 rounded-lg p-3 text-xs">
                <span className="text-slate-400">Think you can build a better AI verification tool?</span>
                <a 
                  href="#registration" 
                  className="font-bold text-accent-cyan hover:underline flex items-center gap-1"
                >
                  Register Now <Sparkles className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
