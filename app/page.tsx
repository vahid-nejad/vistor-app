// app/page.tsx
"use client";

import { motion } from "framer-motion";
import { AnimatedBackground } from "@/components/landing/animated-background";
import { HeroSection } from "@/components/landing/hero-section";
import { VisitorForm } from "@/components/visitor-form";

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <AnimatedBackground />

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        <HeroSection />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <VisitorForm />
        </motion.div>

        <footer className="mt-12 text-center text-white/60 text-sm">
          <p>
            © {new Date().getFullYear()}شرکت معدنی و صنعتی گهرزمین تمامی حقوق
            محفوظ است
          </p>
        </footer>
      </div>
    </main>
  );
}
