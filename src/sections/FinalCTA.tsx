import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Float } from "@/components/ui/Float";

export function FinalCTA() {
  return (
    <section id="cta" className="py-20 sm:py-28" aria-label="Get started">
      <div className="container-page">
        <Reveal>
          <div className="surface-card relative overflow-hidden px-6 py-16 text-center sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-radial-brand"
            />
            <Float
              className="pointer-events-none absolute -right-20 top-10 h-48 w-48"
              amplitude={14}
              duration={9}
            >
              <span
                aria-hidden="true"
                className="block h-48 w-48 rounded-full bg-brand-500/10 blur-3xl"
              />
            </Float>
            <div className="relative mx-auto flex max-w-2xl flex-col items-center">
              <Float amplitude={6} duration={5}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-500/15 text-brand-400 shadow-glow ring-1 ring-inset ring-brand-500/30">
                  <ShieldCheck className="h-7 w-7" aria-hidden="true" />
                </span>
              </Float>
              <h2 className="mt-6 text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-4xl md:text-5xl">
                Never decide what to trust alone again.
              </h2>
              <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-slate-400 sm:text-lg">
                Join the people putting a trust layer between themselves and the
                internet, the second opinion behind every click, reply,
                payment, investment, and share.
              </p>
              <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                <Button href="#" size="lg">
                  Join the Waitlist
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="#how-it-works" variant="secondary" size="lg">
                  See how it works
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
