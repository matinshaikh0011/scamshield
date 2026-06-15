import {
  Navbar,
  Hero,
  TrustMoments,
  HowItWorks,
  Features,
  WhyScamShield,
  FamilyProtection,
  FutureVision,
  FinalCTA,
  Footer,
} from "@/sections";

export default function HomePage() {
  return (
    <>
      {/* Skip link for keyboard and screen reader users */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <TrustMoments />
        <HowItWorks />
        <Features />
        <WhyScamShield />
        <FamilyProtection />
        <FutureVision />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
