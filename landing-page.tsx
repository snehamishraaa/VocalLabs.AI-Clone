"use client";

import { motion } from "framer-motion";
import { DashboardPreview } from "@/components/landing/dashboard-preview";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { Hero } from "@/components/landing/hero";
import { HowItWorks } from "@/components/landing/how-it-works";
import { Pricing } from "@/components/landing/pricing";
import { Testimonials } from "@/components/landing/testimonials";
import { TrustBar } from "@/components/landing/trust-bar";
import { UseCases } from "@/components/landing/use-cases";

export function LandingPage() {
  return (
    <div className="relative overflow-x-clip bg-slate-950 text-slate-100">
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(217,70,239,0.22),transparent_30%),radial-gradient(circle_at_80%_0%,rgba(34,211,238,0.24),transparent_30%),radial-gradient(circle_at_50%_100%,rgba(99,102,241,0.2),transparent_35%)]"
        animate={{ backgroundPosition: ["0% 0%", "60% 30%", "0% 0%"] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <Hero />
      <TrustBar />
      <Features />
      <HowItWorks />
      <DashboardPreview />
      <UseCases />
      <Testimonials />
      <Pricing />
      <FinalCta />
      <Footer />
    </div>
  );
}
