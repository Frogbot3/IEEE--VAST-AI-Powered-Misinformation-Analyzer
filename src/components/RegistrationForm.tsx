"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useToast } from "@/components/ui/toast";
import Button from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertCircle,
  BadgeCheck,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

interface FormData {
  fullName: string;
  department: string;
  semester: string;
  email: string;
  phoneNumber: string;
  tlNumber: string;
}

interface SuccessData {
  registrationId: string;
  fullName: string;
  department: string;
  semester: string;
  tlNumber: string;
}

const departments = [
  "Computer Science and Engineering (CSE)",
  "Civil Engineering (CE)",
  "Electronics and Communication Engineering (ECE)",
  "Electrical and Electronics Engineering (EEE)",
  "Mechanical Engineering (MEC)",
  "Artificial Intelligence and Data Science (AI)",
];

const semesters = ["S1", "S2", "S3", "S4", "S5", "S6", "S7", "S8"];

const initialFormData: FormData = {
  fullName: "",
  department: "",
  semester: "",
  email: "",
  phoneNumber: "",
  tlNumber: "",
};

export const RegistrationForm: React.FC = () => {
  const { success, error } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [successData, setSuccessData] = useState<SuccessData | null>(null);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isStep1Valid, setIsStep1Valid] = useState(false);
  const [isStep2Valid, setIsStep2Valid] = useState(false);

  useEffect(() => {
    const nextErrors: Record<string, string> = {};

    if (formData.fullName && formData.fullName.trim().length < 3) {
      nextErrors.fullName = "Name must be at least 3 characters.";
    }

    if (formData.email && !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (formData.phoneNumber && !/^[6-9]\d{9}$/.test(formData.phoneNumber)) {
      nextErrors.phoneNumber = "Enter a valid 10-digit Indian phone number.";
    }

    if (formData.tlNumber && formData.tlNumber.trim().length < 3) {
      nextErrors.tlNumber = "Enter a valid college TL number.";
    }

    setErrors(nextErrors);

    setIsStep1Valid(
      formData.fullName.trim().length >= 3 &&
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email) &&
        /^[6-9]\d{9}$/.test(formData.phoneNumber)
    );

    setIsStep2Valid(
      formData.department !== "" &&
        formData.semester !== "" &&
        formData.tlNumber.trim().length >= 3
    );
  }, [formData]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (step === 1 && isStep1Valid) setStep(2);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!isStep1Valid || !isStep2Valid) return;

    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        error(data.error || "Something went wrong. Please try again.", "Registration Failed");
        return;
      }

      success("Your registration has been received.", "Registration Confirmed");
      setSuccessData(data.registration);

      confetti({
        particleCount: 180,
        spread: 90,
        origin: { y: 0.62 },
        colors: ["#06b6d4", "#10b981", "#8b5cf6", "#f59e0b"],
      });
    } catch (err) {
      console.error(err);
      error("Connection error. Please try again later.", "Network Error");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadReceipt = async () => {
    if (!successData) return;

    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a5" });

      doc.setFillColor(7, 10, 18);
      doc.rect(0, 0, 148, 210, "F");
      doc.setFillColor(6, 182, 212);
      doc.rect(0, 0, 148, 7, "F");
      doc.setFillColor(16, 185, 129);
      doc.rect(0, 203, 148, 7, "F");

      doc.setTextColor(255, 255, 255);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(15);
      doc.text("IEEE HACKATHON CHALLENGE", 74, 24, { align: "center" });
      doc.setFontSize(9);
      doc.setTextColor(6, 182, 212);
      doc.text("AI-POWERED MISINFORMATION ANALYZER", 74, 31, { align: "center" });
      doc.setTextColor(148, 163, 184);
      doc.text("IEEE VAST | VIDYA ACADEMY OF SCIENCE AND TECHNOLOGY", 74, 37, {
        align: "center",
      });

      doc.setDrawColor(6, 182, 212);
      doc.roundedRect(11, 47, 126, 125, 3, 3, "S");

      const fields = [
        { label: "REGISTRATION ID", value: successData.registrationId, highlight: true },
        { label: "FULL NAME", value: successData.fullName },
        { label: "DEPARTMENT", value: successData.department },
        { label: "SEMESTER", value: successData.semester },
        { label: "TL NUMBER", value: successData.tlNumber },
        { label: "DATE", value: "Stay tuned" },
        { label: "VENUE", value: "To be announced" },
      ];

      let y = 61;
      fields.forEach((field) => {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.setTextColor(148, 163, 184);
        doc.text(field.label, 18, y);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(field.highlight ? 13 : 9);
        doc.setTextColor(field.highlight ? 16 : 255, field.highlight ? 185 : 255, field.highlight ? 129 : 255);
        doc.text(field.value, 18, y + 6, { maxWidth: 111 });
        y += field.highlight ? 19 : 16;
      });

      doc.setTextColor(100, 116, 139);
      doc.setFont("helvetica", "italic");
      doc.setFontSize(7);
      doc.text("Keep this receipt for check-in and future announcements.", 74, 185, { align: "center" });
      doc.text("IEEE VAST Hackathon Portal", 74, 190, { align: "center" });

      doc.save(`IEEE-VAST-Hackathon-Receipt-${successData.registrationId}.pdf`);
      success("Receipt downloaded successfully.", "Download Complete");
    } catch (err) {
      console.error(err);
      error("Failed to generate receipt PDF.", "Download Error");
    }
  };

  if (successData) {
    return (
      <Card className="w-full max-w-xl mx-auto" glow>
        <CardContent className="relative overflow-hidden p-7 text-center md:p-10">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent" />
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-accent-emerald/45 bg-accent-emerald/10 shadow-glow-emerald"
          >
            <Check className="h-10 w-10 text-accent-emerald" />
          </motion.div>

          <p className="text-xs font-bold uppercase tracking-[0.28em] text-accent-emerald">
            Registration Confirmed
          </p>
          <h2 className="mt-3 font-display text-3xl font-black uppercase tracking-wide text-white">
            You are on the list
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-400">
            Event date and venue updates will be shared once they are announced by IEEE VAST.
          </p>

          <div className="mt-8 rounded-lg border border-accent-cyan/20 bg-accent-cyan/5 p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Unique Registration ID
            </p>
            <p className="mt-2 font-mono text-3xl font-bold tracking-widest text-accent-cyan neon-glow-cyan">
              {successData.registrationId}
            </p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <Button variant="emerald" onClick={handleDownloadReceipt} className="glowing-button">
              <Download className="mr-2 h-4 w-4" /> Receipt
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setSuccessData(null);
                setFormData(initialFormData);
                setStep(1);
              }}
            >
              Register Another
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-xl mx-auto" glow>
      <CardContent className="p-5 md:p-7">
        <div className="mb-7 flex items-start justify-between gap-4 border-b border-white/[0.06] pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-cyan/20 bg-accent-cyan/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-accent-cyan">
              <Sparkles className="h-3.5 w-3.5" /> Secure Entry
            </div>
            <h2 className="mt-4 font-display text-2xl font-black uppercase tracking-wide text-white md:text-3xl">
              Register for the Challenge
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              AI for Social Impact track at IEEE VAST.
            </p>
          </div>
          <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-accent-emerald shadow-glow-emerald sm:flex">
            <ShieldCheck className="h-7 w-7" />
          </div>
        </div>

        <div className="mb-7 grid grid-cols-2 gap-3">
          {[
            { id: 1, label: "Personal", icon: User },
            { id: 2, label: "Academic", icon: GraduationCap },
          ].map((item) => {
            const Icon = item.icon;
            const active = step === item.id;
            const complete = step > item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => complete && setStep(item.id)}
                className={`flex h-12 items-center justify-center gap-2 rounded-lg border text-xs font-bold uppercase tracking-wider transition-all ${
                  active
                    ? "border-accent-cyan/50 bg-accent-cyan/15 text-white shadow-glow"
                    : complete
                      ? "border-accent-emerald/35 bg-accent-emerald/10 text-accent-emerald"
                      : "border-white/10 bg-white/[0.03] text-slate-500"
                }`}
              >
                {complete ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                {item.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="personal"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <FieldLabel icon={<User className="h-3.5 w-3.5" />} label="Full Name" />
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`form-input ${errors.fullName ? "border-red-500/50" : "border-white/10"}`}
                  placeholder="Enter your full name"
                  required
                />
                <FieldError message={errors.fullName} />

                <FieldLabel icon={<Mail className="h-3.5 w-3.5" />} label="Email Address" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-input ${errors.email ? "border-red-500/50" : "border-white/10"}`}
                  placeholder="name@example.com"
                  required
                />
                <FieldError message={errors.email} />

                <FieldLabel icon={<Phone className="h-3.5 w-3.5" />} label="Phone Number" />
                <input
                  type="tel"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className={`form-input ${errors.phoneNumber ? "border-red-500/50" : "border-white/10"}`}
                  placeholder="9876543210"
                  required
                />
                <FieldError message={errors.phoneNumber} />
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="academic"
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <FieldLabel icon={<GraduationCap className="h-3.5 w-3.5" />} label="Department" />
                <div className="relative">
                  <select
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="form-input appearance-none bg-[#10131c] pr-10"
                    required
                  >
                    <option value="" disabled>
                      Select your department
                    </option>
                    {departments.map((department) => (
                      <option key={department} value={department}>
                        {department}
                      </option>
                    ))}
                  </select>
                  <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-slate-500" />
                </div>

                <FieldLabel icon={<Calendar className="h-3.5 w-3.5" />} label="Semester" />
                <div className="relative">
                  <select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    className="form-input appearance-none bg-[#10131c] pr-10"
                    required
                  >
                    <option value="" disabled>
                      Select your semester
                    </option>
                    {semesters.map((semester) => (
                      <option key={semester} value={semester}>
                        {semester}
                      </option>
                    ))}
                  </select>
                  <ChevronRight className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-slate-500" />
                </div>

                <FieldLabel icon={<FileText className="h-3.5 w-3.5" />} label="College TL Number" />
                <input
                  type="text"
                  name="tlNumber"
                  value={formData.tlNumber}
                  onChange={handleChange}
                  className={`form-input ${errors.tlNumber ? "border-red-500/50" : "border-white/10"}`}
                  placeholder="TL20260015"
                  required
                />
                <FieldError message={errors.tlNumber} />

                <div className="rounded-lg border border-amber-400/20 bg-amber-400/10 p-4 text-xs leading-5 text-amber-100/80">
                  <BadgeCheck className="mb-2 h-4 w-4 text-amber-300" />
                  Keep the registration ID after submitting. Date and venue will be announced soon.
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-3 border-t border-white/[0.06] pt-5">
            {step > 1 && (
              <Button type="button" variant="outline" onClick={prevStep} className="flex-1" disabled={loading}>
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
            )}

            {step === 1 ? (
              <Button
                type="button"
                variant="primary"
                onClick={nextStep}
                className="flex-1 glowing-button"
                disabled={!isStep1Valid}
              >
                Next <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button
                type="submit"
                variant="emerald"
                className="flex-1 glowing-button shadow-glow-emerald"
                isLoading={loading}
                disabled={!isStep2Valid || loading}
              >
                <Send className="mr-2 h-4 w-4" /> Submit
              </Button>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

function FieldLabel({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-slate-400">
      {icon} {label} <span className="text-accent-cyan">*</span>
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;

  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="-mt-2 flex items-center gap-1 text-xs font-medium text-red-400"
    >
      <AlertCircle className="h-3 w-3" /> {message}
    </motion.p>
  );
}

export default RegistrationForm;
