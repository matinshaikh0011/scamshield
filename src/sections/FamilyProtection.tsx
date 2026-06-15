import { Heart, ShieldCheck, PhoneCall } from "lucide-react";
import { familyProtection } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Float } from "@/components/ui/Float";

export function FamilyProtection() {
  return (
    <Section id="families" aria-labelledby="families-heading">
      <div className="surface-card relative overflow-hidden p-8 sm:p-12 lg:p-16">
        <Float
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72"
          amplitude={16}
          duration={10}
        >
          <span
            aria-hidden="true"
            className="block h-72 w-72 rounded-full bg-accent-500/10 blur-3xl"
          />
        </Float>
        <Float
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72"
          amplitude={16}
          duration={12}
          delay={1}
        >
          <span
            aria-hidden="true"
            className="block h-72 w-72 rounded-full bg-brand-500/10 blur-3xl"
          />
        </Float>

        <div className="relative grid items-center gap-12 lg:grid-cols-2">
          {/* Story column */}
          <div className="flex flex-col items-start text-left">
            <Badge icon={<Heart className="h-3.5 w-3.5 text-accent-400" />}>
              Family protection
            </Badge>
            <h2
              id="families-heading"
              className="mt-5 text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-4xl md:text-[2.75rem] md:leading-[1.1]"
            >
              Protect the people you care about.
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-slate-400">
              Parents and grandparents are among the most frequent targets of
              online scams.
            </p>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-slate-500">
              The scary part is rarely the technology. It&rsquo;s the moment of
              doubt, alone, with a convincing message and a ticking clock.
              ScamShield extends the same trust layer to the people you love, so
              they never have to decide what&rsquo;s real by themselves.
            </p>

            <p className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400">
              <ShieldCheck className="h-4 w-4 text-accent-400" aria-hidden="true" />
              One subscription covers up to six family members.
            </p>
          </div>

          {/* Emotional vignette + points */}
          <div className="flex flex-col gap-4">
            <Reveal>
              <figure className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                <div className="flex items-start gap-3">
                  <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-accent-500/15 text-accent-400 ring-1 ring-inset ring-accent-500/25">
                    <PhoneCall className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <blockquote className="text-sm leading-relaxed text-slate-300">
                    &ldquo;Mum forwarded me a &lsquo;bank&rsquo; text before she
                    clicked. ScamShield flagged it in seconds and pinged me too.
                    That one check saved her savings.&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-3 pl-[3.25rem] text-xs text-slate-500">
                  &mdash; Priya, caring for her mother from two cities away
                </figcaption>
              </figure>
            </Reveal>

            <ul className="flex flex-col gap-3">
              {familyProtection.map((point, i) => {
                const Icon = point.icon;
                return (
                  <Reveal as="li" key={point.title} delay={i * 0.1}>
                    <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                      <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-accent-500/15 text-accent-400 ring-1 ring-inset ring-accent-500/25">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {point.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
