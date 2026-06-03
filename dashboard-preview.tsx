"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/landing/animated-section";
import { fadeUp, gentleFloat, staggerContainer } from "@/components/landing/motion";

export function DashboardPreview() {
  return (
    <AnimatedSection className="mx-auto mt-24 max-w-7xl px-6 sm:px-8" delay={0.2}>
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="rounded-3xl border border-white/15 bg-white/5 p-6 backdrop-blur-xl sm:p-8"
      >
        <motion.p variants={fadeUp} className="text-xs font-medium tracking-[0.18em] text-cyan-200 uppercase">
          Dashboard Preview
        </motion.p>
        <motion.h2 variants={fadeUp} className="mt-4 text-3xl font-semibold text-white sm:text-4xl">
          See every conversation signal in one command center
        </motion.h2>

        <motion.div animate={gentleFloat} className="mt-8 grid gap-5 lg:grid-cols-5">
          <motion.div variants={fadeUp} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 lg:col-span-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold tracking-wide text-slate-200 uppercase">Conversion Trend</h3>
              <span className="rounded-full bg-cyan-300/20 px-2.5 py-1 text-xs text-cyan-200">Live</span>
            </div>
            <div className="mt-6 grid h-44 grid-cols-12 items-end gap-2">
              {[30, 40, 34, 55, 46, 66, 58, 75, 60, 82, 78, 90].map((height, idx) => (
                <motion.div
                  key={idx}
                  className="rounded-t-md bg-gradient-to-t from-fuchsia-500/70 to-cyan-300/80"
                  style={{ height: `${height}%` }}
                  initial={{ opacity: 0.2 }}
                  animate={{ opacity: [0.35, 1, 0.45] }}
                  transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.08 }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="rounded-2xl border border-white/10 bg-slate-950/60 p-5 lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide text-slate-200 uppercase">Intent Split</h3>
            <div className="mt-6 space-y-4">
              {[
                ["Purchase intent", 52],
                ["Support request", 31],
                ["General inquiry", 17],
              ].map(([label, value]) => (
                <div key={String(label)}>
                  <div className="mb-1 flex justify-between text-xs text-slate-300">
                    <span>{label}</span>
                    <span>{value}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10">
                    <motion.div
                      className="h-2 rounded-full bg-gradient-to-r from-cyan-300 to-fuchsia-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-5 rounded-2xl border border-white/10 bg-slate-950/60 p-5">
          <h3 className="text-sm font-semibold tracking-wide text-slate-200 uppercase">Recent Calls</h3>
          <div className="mt-4 space-y-3">
            {[
              ["Outbound Lead Qualification", "Positive", "High intent"],
              ["Billing Support Follow-up", "Neutral", "Needs escalation"],
              ["Post-purchase Feedback Survey", "Positive", "Advocate potential"],
            ].map(([title, sentiment, intent]) => (
              <motion.div
                key={String(title)}
                whileHover={{ scale: 1.02, y: -2 }}
                className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-slate-200">{title}</span>
                <div className="flex gap-2 text-xs">
                  <span className="rounded-full bg-cyan-300/20 px-2.5 py-1 text-cyan-200">{sentiment}</span>
                  <span className="rounded-full bg-fuchsia-400/20 px-2.5 py-1 text-fuchsia-200">{intent}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </AnimatedSection>
  );
}
