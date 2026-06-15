import { siteConfig } from "@/lib/site";

/**
 * Emits JSON-LD structured data for richer search results. Rendered on the
 * server with no client cost. Covers the organization, the site (with a
 * search action), and the product itself.
 */
export function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        slogan: siteConfig.tagline,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "SoftwareApplication",
        name: siteConfig.name,
        applicationCategory: "SecurityApplication",
        operatingSystem: "Web, iOS, Android",
        description: siteConfig.description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "Free to try, no account required.",
        },
        featureList: [
          "Screenshot scanner",
          "Explainable AI verdicts",
          "Website verification",
          "Email protection",
          "Job offer verification",
          "Investment safety checks",
          "Scam pattern detection",
          "Family protection",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD is static and trusted; safe to inject.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
