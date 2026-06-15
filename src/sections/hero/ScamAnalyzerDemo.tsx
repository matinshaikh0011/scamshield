"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ShieldAlert, ScanLine, Check, RotateCcw, Ban, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { demoScenarios, type Severity } from "./demoScenarios";

type Phase = "typing" | "scanning" | "result";

const severityStyles: Record<
  Severity,
  { border: string; bg: string; text: string; bar: string; chip: string }
> = {
  critical: {
    border: "border-red-500/25",
    bg: "bg-red-500/[0.08]",
    text: "text-red-300",
    bar: "from-amber-400 to-red-500",
    chip: "bg-red-500/15 text-red-400",
  },
  warning: {
    border: "border-amber-500/25",
    bg: "bg-amber-500/[0.08]",
    text: "text-amber-300",
    bar: "from-yellow-400 to-amber-500",
    chip: "bg-amber-500/15 text-amber-400",
  },
  safe: {
    border: "border-emerald-500/25",
    bg: "bg-emerald-500/[0.08]",
    text: "text-emerald-300",
    bar: "from-emerald-400 to-emerald-500",
    chip: "bg-emerald-500/15 text-emerald-400",
  },
};

/**
 * Multi-context, tab-driven demo of ScamShield's trust layer. Cycles through
 * scenarios (WhatsApp, Email, Websites, Job Offers, Investments), typing the
 * input, running a scan, and revealing the verdict. Switching tabs animates
 * between analyses. Fully respects prefers-reduced-motion.
 */
export function ScamAnalyzerDemo() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [typed, setTyped] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [runId, setRunId] = useState(0);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scenario = demoScenarios[active];
  const styles = severityStyles[scenario.severity];

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);

  // Run the analysis sequence whenever the active scenario or run changes.
  useEffect(() => {
    clearTimers();
    const { input, confidence: target } = scenario;

    if (reduceMotion) {
      setTyped(input);
      setConfidence(target);
      setPhase("result");
      return clearTimers;
    }

    setTyped("");
    setConfidence(0);
    setPhase("typing");

    const charDelay = 18;
    for (let i = 1; i <= input.length; i++) {
      schedule(() => setTyped(input.slice(0, i)), 300 + i * charDelay);
    }
    const typingDone = 300 + input.length * charDelay;

    schedule(() => setPhase("scanning"), typingDone + 200);

    const scanStart = typingDone + 450;
    for (let v = 1; v <= target; v++) {
      schedule(() => setConfidence(v), scanStart + v * 14);
    }

    schedule(() => setPhase("result"), scanStart + target * 14 + 150);

    // Auto-advance to the next tab after the result has had time to land.
    if (autoplay) {
      const total = scanStart + target * 14 + 150 + 3200;
      schedule(() => setActive((i) => (i + 1) % demoScenarios.length), total);
    }

    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, runId, reduceMotion, autoplay]);

  const selectTab = (i: number) => {
    setAutoplay(false);
    setActive(i);
  };

  const replay = () => {
    setAutoplay(false);
    setRunId((n) => n + 1);
  };

  const listVariants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };
  const flagVariants: Variants = {
    hidden: { opacity: 0, x: -8 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.35 } },
  };

  return (
    <div>
      {/* Context tabs */}
      <div
        role="tablist"
        aria-label="Trust contexts ScamShield checks"
        className="mb-4 flex flex-wrap gap-1.5"
      >
        {demoScenarios.map((s, i) => {
          const Icon = s.icon;
          const selected = i === active;
          return (
            <button
              key={s.id}
              role="tab"
              type="button"
              id={`demo-tab-${s.id}`}
              aria-selected={selected}
              aria-controls="demo-panel"
              onClick={() => selectTab(i)}
              className={cn(
                "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                selected ? "text-white" : "text-slate-400 hover:text-slate-200",
              )}
            >
              {selected ? (
                <motion.span
                  layoutId="demo-tab-pill"
                  className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              ) : null}
              <Icon className="relative h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative">{s.tab}</span>
            </button>
          );
        })}
      </div>

      <div className="surface-card relative overflow-hidden p-2.5 shadow-glow">
        {/* Window chrome */}
        <div className="flex items-center justify-between rounded-t-2xl px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400/70" />
            <span className="h-3 w-3 rounded-full bg-amber-400/70" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
          </div>
          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <Lock className="h-3 w-3" aria-hidden="true" />
            app.scamshield.ai
          </span>
          <button
            type="button"
            onClick={replay}
            className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Replay
          </button>
        </div>

        <div
          id="demo-panel"
          role="tabpanel"
          aria-labelledby={`demo-tab-${scenario.id}`}
          className="min-h-[24rem] rounded-2xl bg-background/60 p-5 sm:p-6"
        >
          {/* Input area */}
          <label className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {scenario.source}
          </label>
          <div className="mt-2 min-h-[5.5rem] rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={scenario.id}
                initial={{ opacity: reduceMotion ? 1 : 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="text-left text-sm leading-relaxed text-slate-300"
              >
                {typed}
                {phase === "typing" ? (
                  <span className="ml-0.5 inline-block h-4 w-px translate-y-0.5 animate-pulse bg-brand-400" />
                ) : null}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Scanning indicator */}
          <AnimatePresence mode="wait">
            {phase === "scanning" ? (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative mt-4 flex items-center gap-3 overflow-hidden rounded-xl border border-brand-500/20 bg-brand-500/[0.06] px-4 py-3"
              >
                <ScanLine
                  className="h-4 w-4 flex-none text-brand-400"
                  aria-hidden="true"
                />
                <span className="text-sm text-brand-200">
                  Assessing language, sender & trust signals&hellip;
                </span>
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-brand-400/20 to-transparent"
                  initial={{ x: "-100%" }}
                  animate={{ x: "300%" }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            ) : null}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence mode="wait">
            {phase === "result" ? (
              <motion.div
                key={`result-${scenario.id}`}
                initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4"
                role="status"
                aria-live="polite"
              >
                {/* Verdict banner */}
                <div
                  className={cn(
                    "flex items-center justify-between rounded-xl border px-4 py-3",
                    styles.border,
                    styles.bg,
                  )}
                >
                  <span
                    className={cn(
                      "flex items-center gap-2 text-sm font-semibold",
                      styles.text,
                    )}
                  >
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                    {scenario.verdict}
                  </span>
                  <span className="text-right">
                    <span
                      className={cn(
                        "block text-lg font-semibold tabular-nums",
                        styles.text,
                      )}
                    >
                      {confidence}%
                    </span>
                    <span
                      className={cn(
                        "block text-[0.65rem] uppercase tracking-wider opacity-80",
                        styles.text,
                      )}
                    >
                      confidence
                    </span>
                  </span>
                </div>

                {/* Confidence bar */}
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    className={cn(
                      "h-full rounded-full bg-gradient-to-r",
                      styles.bar,
                    )}
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                </div>

                {/* Flags */}
                <motion.ul
                  variants={listVariants}
                  initial="hidden"
                  animate="visible"
                  className="mt-4 space-y-2"
                >
                  {scenario.flags.map((flag) => (
                    <motion.li
                      key={flag}
                      variants={flagVariants}
                      className="flex items-center gap-2.5 text-sm text-slate-300"
                    >
                      <span
                        className={cn(
                          "grid h-5 w-5 flex-none place-items-center rounded-full",
                          styles.chip,
                        )}
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                      </span>
                      {flag}
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Recommendation */}
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <Ban
                    className={cn("mt-0.5 h-4 w-4 flex-none", styles.text)}
                    aria-hidden="true"
                  />
                  <p className="text-left text-sm text-slate-300">
                    <span className="font-medium text-white">
                      Recommendation:
                    </span>{" "}
                    {scenario.recommendation}
                  </p>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
