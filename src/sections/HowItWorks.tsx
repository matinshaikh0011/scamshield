"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { howItWorks } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function HowItWorks() {
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.18 } },
  };
  const card: Variants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <Section id="how-it-works" aria-labelledby="how-heading">
      <SectionHeading
        id="how-heading"
        eyebrow="How it works"
        title="Detect. Explain. Empower."
        description="No security expertise required. ScamShield reads the signals, shows its reasoning in plain language, and leaves the decision with you, now made with confidence."
      />

      <motion.ol
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="relative mt-16 grid gap-6 md:grid-cols-3"
      >
        {howItWorks.map((step, i) => {
          const Icon = step.icon;
          const isLast = i === howItWorks.length - 1;
          return (
            <motion.li key={step.title} variants={card} className="relative">
              <div className="surface-card group relative h-full p-7 transition-colors hover:border-white/20">
                <span
                  className="absolute right-6 top-6 text-5xl font-semibold text-white/[0.05]"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-500/25 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </div>

              {/* Animated connector between steps */}
              {!isLast ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-full z-10 hidden -translate-x-1/2 translate-y-2 text-brand-400/60 md:left-full md:top-1/2 md:-translate-y-1/2 md:translate-x-0 md:block"
                >
                  <motion.span
                    initial={{ opacity: 0, x: reduceMotion ? 0 : -6 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.18, duration: 0.4 }}
                    className="grid h-8 w-8 place-items-center"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.span>
                </span>
              ) : null}
            </motion.li>
          );
        })}
      </motion.ol>
    </Section>
  );
}
