"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/landing/animated-section";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

export function FinalCta() {
  return (
    <AnimatedSection className="mx-auto mt-24 max-w-7xl px-6 pb-20 sm:px-8" delay={0.35}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="rounded-3xl border border-cyan-300/40 bg-gradient-to-r from-fuchsia-500/20 via-indigo-500/20 to-cyan-400/20 p-8 text-center backdrop-blur-xl sm:p-12"
      >
        <motion.h2 variants={fadeUp} className="text-3xl font-semibold text-white sm:text-4xl">
          Turn every call into an intelligence advantage
        </motion.h2>
        <motion.p
          variants={fadeUp}
          className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-200 sm:text-base"
        >
          Launch AI voice agents that close faster, support better, and uncover what your customers really mean in every conversation.
        </motion.p>
        <motion.div variants={fadeUp} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-fuchsia-500 to-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition-transform duration-300 hover:scale-[1.04]"
          >
            Start Building
          </a>
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/20"
          >
            Talk to Sales
          </a>
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
}
