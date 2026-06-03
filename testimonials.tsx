"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/landing/animated-section";
import { testimonials } from "@/components/landing/data";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

export function Testimonials() {
  return (
    <AnimatedSection className="mx-auto mt-24 max-w-7xl px-6 sm:px-8" delay={0.25}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase">Testimonials</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Loved by high-growth teams</h2>
        </motion.div>
        <motion.div variants={staggerContainer} className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <motion.article
              key={item.name}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.03, boxShadow: "0 0 28px rgba(56, 189, 248, 0.18)" }}
              className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl"
            >
              <p className="text-sm leading-7 text-slate-200">“{item.quote}”</p>
              <p className="mt-6 text-sm font-semibold text-cyan-100">{item.name}</p>
              <p className="text-xs text-slate-400">{item.role}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
}
