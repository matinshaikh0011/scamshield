import { trustMoments } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Stagger";

export function TrustMoments() {
  return (
    <Section id="trust-moments" aria-labelledby="trust-moments-heading">
      <SectionHeading
        id="trust-moments-heading"
        eyebrow="Moments that matter"
        title="Trust matters in every decision."
        description="The internet asks you to make dozens of small judgment calls a day. ScamShield is there for the ones that count, turning a moment of doubt into a moment of clarity."
      />

      <Stagger
        as="ul"
        stagger={0.08}
        className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {trustMoments.map((moment, i) => {
          const Icon = moment.icon;
          // The last card spans the remaining column on the 3-col grid so the
          // row of five stays visually balanced.
          const isLast = i === trustMoments.length - 1;
          return (
            <StaggerItem
              as="li"
              key={moment.moment}
              className={isLast ? "lg:col-span-1 sm:col-span-2" : undefined}
            >
              <article className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 shadow-card transition-all duration-300 will-change-transform hover:-translate-y-1.5 hover:border-white/20 hover:shadow-glow">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.05] text-brand-400 ring-1 ring-inset ring-white/10 transition-all duration-300 group-hover:scale-110 group-hover:text-brand-300">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-medium uppercase tracking-wider text-brand-400">
                  {moment.moment}
                </p>
                <h3 className="mt-2 text-lg font-semibold leading-snug text-white">
                  {moment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {moment.description}
                </p>
              </article>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
