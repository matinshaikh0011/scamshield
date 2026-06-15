import { features } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";
import { cn } from "@/lib/utils";

export function Features() {
  return (
    <Section id="features" aria-labelledby="features-heading">
      <SectionHeading
        id="features-heading"
        eyebrow="The platform"
        title="A trust layer that spans your whole digital life"
        description="Trust isn't a single feature, it's an ecosystem. ScamShield brings the same protection to every place you message, browse, decide, and connect."
      />

      <Stagger as="ul" stagger={0.07} className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <StaggerItem
              as="li"
              key={feature.title}
              className={cn(feature.span && "sm:col-span-2")}
            >
              <article
                className={cn(
                  "group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-card transition-all duration-300 will-change-transform hover:-translate-y-1.5 hover:border-white/20 hover:shadow-glow",
                  feature.span && "sm:flex sm:items-center sm:gap-8",
                )}
              >
                {/* Hover glow */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className={cn(feature.span && "sm:flex-1")}>
                  <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.05] text-brand-400 ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-110 group-hover:text-brand-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-medium uppercase tracking-wider text-brand-400">
                    {feature.category}
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative visual for the wide ecosystem card */}
                {feature.span ? (
                  <div
                    aria-hidden="true"
                    className="mt-6 hidden flex-none sm:mt-0 sm:block"
                  >
                    <div className="relative h-32 w-52 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-3">
                      <div className="flex items-center gap-2">
                        <span className="h-6 w-6 rounded-full bg-brand-500/20" />
                        <span className="h-2 w-16 rounded-full bg-white/15" />
                      </div>
                      <div className="mt-3 h-2 w-28 rounded-full bg-white/10" />
                      <div className="mt-2 h-2 w-20 rounded-full bg-white/10" />
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-2 py-1 text-[0.65rem] font-medium text-emerald-300">
                        Trusted
                      </div>
                      <span className="absolute inset-x-3 bottom-3 h-px overflow-hidden">
                        <span className="block h-full w-1/2 bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />
                      </span>
                    </div>
                  </div>
                ) : null}
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
