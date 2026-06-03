"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

const logos = [
  "NEXORA",
  "LUMENIX",
  "ARCBYTE",
  "VELOCITI",
  "ORBITIQ",
  "AURALABS",
];

export function TrustBar() {
  return (
    <section className="mx-auto mt-8 max-w-7xl px-6 sm:px-8">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-5 backdrop-blur-xl"
      >
        <motion.p
          variants={fadeUp}
          className="text-center text-xs font-medium tracking-[0.2em] text-slate-400 uppercase"
        >
          Trusted by product teams building voice-first workflows
        </motion.p>
        <motion.div
          variants={staggerContainer}
          className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {logos.map((logo) => (
            <motion.div
              variants={fadeUp}
              key={logo}
              className="flex h-11 items-center justify-center rounded-xl border border-white/10 bg-slate-950/40 text-xs font-semibold tracking-[0.15em] text-slate-300"
            >
              {logo}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
