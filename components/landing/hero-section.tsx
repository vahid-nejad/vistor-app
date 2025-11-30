// components/landing/hero-section.tsx
"use client";

import { motion } from "framer-motion";
import { Building2, Cpu, Users } from "lucide-react";

export function HeroSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center mb-8 md:mb-12"
    >
      {/* Company Icon */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="flex justify-center mb-6"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-blue-500/30 blur-xl rounded-full animate-pulse" />
          <div className="relative bg-linear-to-br from-white to-indigo-200 p-4 rounded-2xl shadow-2xl">
            <img
              src={"/goharZamin.webp"}
              className="w-12 h-12 md:w-16 md:h-16"
            />
          </div>
        </div>
      </motion.div>

      {/* Company Name */}
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg"
      >
        شرکت معدنی و صنعتی گهرزمین
      </motion.h1>

      {/* Department */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex items-center justify-center gap-2 mb-6"
      >
        <Cpu className="w-5 h-5 text-cyan-400" />
        <h2 className="text-xl md:text-2xl text-cyan-300 font-medium">
          واحد فن آوری اطلاعات و هوشمندسازی
        </h2>
      </motion.div>

      {/* Form Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mx-auto w-fit"
      >
        <Users className="w-5 h-5 text-emerald-400" />
        <h3 className="text-lg md:text-xl text-white/90">
          فرم ثبت نام بازدید کنندگان از نمایشگاه
        </h3>
      </motion.div>

      {/* Decorative Line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-8 mx-auto w-32 h-1 bg-linear-to-r from-transparent via-blue-400 to-transparent rounded-full"
      />
    </motion.div>
  );
}
