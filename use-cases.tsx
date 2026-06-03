"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/landing/animated-section";
import { useCases } from "@/components/landing/data";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

export function UseCases() {
  return (
    <AnimatedSection className="mx-auto mt-24 max-w-7xl px-6 sm:px-8" delay={0.15}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase">Use Cases</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Built for support, sales, and voice-led research
          </h2>
        </motion.div>
        <motion.div variants={staggerContainer} className="mt-10 grid gap-5 md:grid-cols-2">
          {useCases.map((item) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.04, boxShadow: "0 0 34px rgba(168, 85, 247, 0.24)" }}
              className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl"
            >
              <h3 className="text-xl font-semibold text-slate-100">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
}
