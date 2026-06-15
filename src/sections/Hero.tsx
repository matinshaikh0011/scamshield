"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, ArrowRight, Play, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/ui/Parallax";
import { ScamAnalyzerDemo } from "./hero/ScamAnalyzerDemo";

export function Hero() {
  const reduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-28"
      aria-label="Introduction"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-brand"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:44px_44px] [mask-image:radial-gradient(70%_55%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-brand-500/10 blur-[120px]"
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
          {/* Copy column */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <motion.div variants={item}>
              <Badge icon={<Sparkles className="h-3.5 w-3.5 text-brand-400" />}>
                The trust layer for the internet
              </Badge>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-balance text-4xl font-semibold tracking-tight text-gradient sm:text-5xl lg:text-6xl lg:leading-[1.05]"
            >
              Know Before You Trust.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-slate-400"
            >
              Before you click, reply, pay, invest, or share, ScamShield helps
              you decide what to trust, across every message, site, and
              opportunity that reaches you.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
            >
              <Button href="#cta" size="lg">
                Join the Waitlist
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#how-it-works" variant="secondary" size="lg">
                <Play className="h-4 w-4" aria-hidden="true" />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:gap-5"
            >
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-sm text-slate-500">
                The internet&rsquo;s second opinion &middot; Trusted by early
                users in 40+ countries
              </p>
            </motion.div>
          </motion.div>

          {/* Interactive demo column */}
          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 30, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="relative w-full"
          >
            <Parallax offset={28}>
              <ScamAnalyzerDemo />
            </Parallax>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
