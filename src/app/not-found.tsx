import type { Metadata } from "next";
import { ShieldQuestion } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="flex max-w-md flex-col items-center text-center">
        <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-500/15 text-brand-400 ring-1 ring-inset ring-brand-500/30">
          <ShieldQuestion className="h-8 w-8" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-gradient">
          Page not found
        </h1>
        <p className="mt-3 text-pretty leading-relaxed text-slate-400">
          The page you&rsquo;re looking for doesn&rsquo;t exist or may have
          moved. Let&rsquo;s get you back to safety.
        </p>
        <Button href="/" size="lg" className="mt-8">
          Back to home
        </Button>
      </div>
    </main>
  );
}
