import { generateSeoMetadata, faqSchema, breadcrumbSchema } from "@/lib/seo";
import { siteConfig } from "@/data/config";
import AboutPageClient from "./AboutPageClient";

export const metadata = generateSeoMetadata({
  title: "About Us — Our Story & Mission",
  description:
    "Learn about Priyadarshi IAS Academy's journey — why we started, our mission of affordable education, and our commitment to building ethical civil servants for a Viksit Bharat.",
  keywords: [
    "about Priyadarshi IAS Academy",
    "IAS coaching story",
    "affordable UPSC coaching mission",
    "civil services education India",
  ],
  canonical: `${siteConfig.url}/about`,
});

export default function AboutPage() {
  const schema = [
    breadcrumbSchema([
      { name: "Home", url: siteConfig.url },
      { name: "About", url: `${siteConfig.url}/about` },
    ]),
  ];

  return (
    <>
      {schema.map((s, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
      <AboutPageClient />
    </>
  );
}
