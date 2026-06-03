"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/landing/animated-section";
import { steps } from "@/components/landing/data";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

export function HowItWorks() {
  return (
    <AnimatedSection className="mx-auto mt-24 max-w-7xl px-6 sm:px-8" delay={0.1}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/10 via-slate-900/60 to-cyan-500/10 p-8 backdrop-blur-xl sm:p-10"
      >
        <motion.p variants={fadeUp} className="text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase">
          How It Works
        </motion.p>
        <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          Deploy in minutes, optimize continuously
        </motion.h2>
        <motion.div variants={staggerContainer} className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.article
              key={step.title}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.03, boxShadow: "0 0 30px rgba(34, 211, 238, 0.2)" }}
              className="rounded-2xl border border-white/10 bg-slate-950/50 p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-300/20 text-sm font-semibold text-cyan-200">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-100">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
}
