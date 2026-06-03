"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/landing/animated-section";
import { features } from "@/components/landing/data";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

const icons = ["AI", "RT", "ES", "AN", "API", "ML"];

export function Features() {
  return (
    <AnimatedSection id="features" className="mx-auto mt-24 max-w-7xl px-6 sm:px-8">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase">Features</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Everything needed to run AI voice operations at scale
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => (
            <motion.article
              variants={fadeUp}
              whileHover={{
                scale: 1.04,
                y: -8,
                boxShadow: "0 0 40px rgba(139, 92, 246, 0.26)",
              }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              key={feature.title}
              className="group rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-cyan-300/25 to-fuchsia-500/25 text-xs font-semibold tracking-[0.08em] text-cyan-100">
                {icons[index]}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-100">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{feature.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
}
