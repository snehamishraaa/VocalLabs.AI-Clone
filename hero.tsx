"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-500/25 blur-3xl"
          animate={{ x: [0, 80, 0], y: [0, 30, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-10 top-32 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"
          animate={{ x: [0, -60, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-300/30 to-transparent" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-7xl px-6 sm:px-8"
      >
        <div className="mx-auto max-w-4xl text-center">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase backdrop-blur-xl"
          >
            Voice AI Automation Platform
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-7 bg-gradient-to-r from-white via-indigo-100 to-cyan-100 bg-clip-text text-4xl leading-tight font-semibold text-transparent sm:text-6xl"
          >
            AI Voice Agents That Talk, Understand & Convert
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            Automate high-volume calls with intelligent voice agents, analyze conversations in real time, and unlock sentiment, intent, and performance insights that move revenue.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#"
              className="group inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(103,232,249,0.35)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_0_40px_rgba(168,85,247,0.5)] sm:w-auto"
            >
              Get Started
            </a>
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/60 hover:bg-white/10 sm:w-auto"
            >
              Book Demo
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={fadeUp}
          className="mt-12 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xl"
        >
          <div className="grid h-16 grid-cols-[repeat(18,minmax(0,1fr))] items-end gap-1 rounded-xl border border-white/10 bg-slate-950/50 px-3 py-2">
            {[38, 55, 44, 68, 52, 71, 47, 76, 63, 80, 56, 72, 50, 66, 48, 61, 45, 58].map(
              (height, idx) => (
                <motion.div
                  key={idx}
                  className="rounded-sm bg-gradient-to-t from-fuchsia-500/70 to-cyan-300/80"
                  style={{ height: `${height}%` }}
                  animate={{ opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: idx * 0.08 }}
                />
              ),
            )}
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="mt-8 grid gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-xl sm:grid-cols-3"
        >
          {[
            ["98.2%", "Call intent detection"],
            ["2.3x", "Lead conversion lift"],
            ["65%", "Lower support load"],
          ].map(([value, label]) => (
            <motion.div
              variants={fadeUp}
              key={label}
              whileHover={{ y: -5, scale: 1.04, boxShadow: "0 0 30px rgba(56, 189, 248, 0.22)" }}
              className="rounded-xl border border-white/10 bg-slate-950/40 p-4 text-left"
            >
              <p className="text-2xl font-semibold text-cyan-200">{value}</p>
              <p className="mt-1 text-sm text-slate-400">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
