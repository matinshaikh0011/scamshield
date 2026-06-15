import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { footerGroups } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-white/10 bg-white/[0.015]"
      aria-label="Footer"
    >
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="max-w-xs">
            <Link
              href="#top"
              className="flex items-center gap-2.5 text-base font-semibold text-white"
            >
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-500/30">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              ScamShield
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              The trust layer for the internet. The second opinion behind every
              click, reply, payment, investment, and share.
            </p>
          </div>

          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h3 className="text-sm font-semibold text-white">{group.title}</h3>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-500 transition-colors hover:text-slate-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {year} ScamShield. All rights reserved.
          </p>
          <p className="text-sm text-slate-500">
            Built to keep people safe online.
          </p>
        </div>
      </div>
    </footer>
  );
}
