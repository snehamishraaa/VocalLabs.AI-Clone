"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/landing/animated-section";
import { pricing } from "@/components/landing/data";
import { fadeUp, staggerContainer } from "@/components/landing/motion";

export function Pricing() {
  return (
    <AnimatedSection id="pricing" className="mx-auto mt-24 max-w-7xl px-6 sm:px-8" delay={0.3}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div variants={fadeUp} className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase">Pricing</p>
          <h2 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Plans built for every growth stage</h2>
        </motion.div>
        <motion.div variants={staggerContainer} className="mt-10 grid gap-5 lg:grid-cols-3">
          {pricing.map((plan) => (
            <motion.article
              key={plan.name}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.03 }}
              className={`rounded-2xl border p-6 backdrop-blur-xl ${
                plan.highlighted
                  ? "border-cyan-300/70 bg-gradient-to-b from-cyan-300/20 to-fuchsia-500/10 shadow-[0_0_35px_rgba(34,211,238,0.2)]"
                  : "border-white/15 bg-white/5"
              }`}
            >
              <p className="text-sm font-semibold text-cyan-100">{plan.name}</p>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-semibold text-white">{plan.price}</span>
                <span className="pb-1 text-sm text-slate-300">{plan.period}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{plan.description}</p>
              <ul className="mt-6 space-y-2 text-sm text-slate-200">
                {plan.features.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-cyan-300" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-cyan-300 to-fuchsia-400 text-slate-950 hover:scale-[1.04]"
                    : "border border-white/20 bg-white/5 text-white hover:border-cyan-300/60"
                }`}
              >
                {plan.cta}
              </a>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
}
