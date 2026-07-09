import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "IEEE VAST Hackathon | AI-Powered Misinformation Analyzer",
  description:
    "Registration portal for the IEEE VAST Hackathon Challenge at Vidya Academy of Science and Technology.",
  keywords: ["IEEE VAST", "Hackathon", "AI", "Misinformation", "Registration", "Vidya Academy"],
  authors: [{ name: "IEEE VAST Student Branch" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <meta name="format-detection" content="telephone=no" />
      </head>
      <body className={`${inter.variable} ${outfit.variable} antialiased min-h-screen bg-[#060b12] text-[#f8fafc]`}>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
