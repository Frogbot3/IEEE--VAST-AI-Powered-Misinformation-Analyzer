"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/toast";
import Button from "@/components/ui/button";
import Card, { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import GlowBackground from "@/components/GlowBackground";
import { ShieldAlert, Mail, Lock } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const { success, error } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        error(data.error || "Authentication failed", "Login Error");
      } else {
        success("Successfully authenticated.", "Access Granted");
        router.push("/admin/dashboard");
      }
    } catch (err) {
      console.error(err);
      error("Network error. Please try again.", "Connection Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4">
      {/* Background Particles Grid */}
      <GlowBackground />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md relative z-10"
      >
        <Card glow>
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="h-12 w-12 rounded-full border border-red-500/30 bg-red-500/10 flex items-center justify-center shadow-[0_0_15px_rgba(239,68,68,0.15)]">
                <ShieldAlert className="h-6 w-6 text-red-400" />
              </div>
            </div>
            <CardTitle className="text-2xl font-black tracking-wider text-white">
              ADMIN CONTROL CENTER
            </CardTitle>
            <CardDescription>
              Provide credentials to access secure dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Admin Email */}
              <div className="space-y-1">
                <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5" /> Security Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
                  placeholder="admin@ieee.org"
                  required
                />
              </div>

              {/* Admin Password */}
              <div className="space-y-1">
                <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" /> Security Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>

              {/* Submit Login */}
              <Button
                type="submit"
                variant="danger"
                className="w-full mt-2 glowing-button"
                isLoading={loading}
                disabled={loading}
              >
                Access Terminals
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
