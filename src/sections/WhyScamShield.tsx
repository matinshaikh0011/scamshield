import { whyScamShield } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyScamShield() {
  return (
    <Section id="why" className="relative" aria-labelledby="why-heading">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <SectionHeading
          id="why-heading"
          align="left"
          eyebrow="Why ScamShield"
          title="Antivirus protected machines. We protect decisions."
          description="The last era of security defended devices and networks. The next one defends judgment, the split-second human choice that scammers actually exploit. That's the layer we're building."
        />

        <ul className="flex flex-col gap-4">
          {whyScamShield.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <Reveal as="li" key={benefit.title} delay={i * 0.1}>
                <div className="surface-card flex items-start gap-4 p-6">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-accent-500/15 text-accent-400 ring-1 ring-inset ring-accent-500/25">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
