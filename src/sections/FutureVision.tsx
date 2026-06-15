import { Compass } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const milestones = [
  {
    period: "Available today",
    title: "The trust layer you can query",
    description:
      "Bring any message, email, link, offer, or contract and get an explained trust verdict in seconds. The foundation is live.",
  },
  {
    period: "Coming soon",
    title: "Trust that travels with you",
    description:
      "Browser, mobile, and messaging guardians that assess trust in the background, flagging risk before you ever engage.",
  },
  {
    period: "On the horizon",
    title: "Trust as infrastructure",
    description:
      "An API and shared trust network that lets banks, marketplaces, and apps verify trust at the source, protecting people before the scam ever reaches them.",
  },
];

export function FutureVision() {
  return (
    <Section id="vision" aria-labelledby="vision-heading">
      <SectionHeading
        id="vision-heading"
        eyebrow="The vision"
        title="The internet was built without a trust layer. We're shipping it."
        description="Every era of the internet added a missing primitive: security, payments, identity. The one still missing is trust. ScamShield is building it, so no one has to decide what's real on their own."
      />

      <ol className="mx-auto mt-16 max-w-3xl">
        {milestones.map((m, i) => (
          <Reveal as="li" key={m.title} delay={i * 0.1}>
            <div className="relative flex gap-6 pb-10 last:pb-0">
              {/* Connector line */}
              {i !== milestones.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute left-[1.4rem] top-12 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-brand-500/40 to-transparent"
                />
              ) : null}
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-500/30">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="pt-1">
                <span className="text-xs font-medium uppercase tracking-wider text-brand-400">
                  {m.period}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-white">
                  {m.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {m.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
