import { cn } from "@/lib/utils";

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
  "aria-labelledby"?: string;
};

/**
 * Semantic section wrapper with consistent vertical rhythm and container width.
 */
export function Section({ id, className, children, ...aria }: SectionProps) {
  return (
    <section id={id} className={cn("py-20 sm:py-28", className)} {...aria}>
      <div className="container-page">{children}</div>
    </section>
  );
}
