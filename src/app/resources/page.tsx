import type { Metadata } from "next";
import ResourcesHero     from "./_components/ResourcesHero";
import ResourcesArticles from "./_components/ResourcesArticles";
import ResourcesFAQ      from "./_components/ResourcesFAQ";
import ResourcesDownloads from "./_components/ResourcesDownloads";
import ResourcesCTA      from "./_components/ResourcesCTA";

export const metadata: Metadata = {
  title:       "Resources | GEO Wind Turbine",
  description:
    "Technical specifications, FAQs, and reference materials for facilities managers and project developers planning a VAWT wind energy installation.",
  openGraph: {
    title:       "Resources | GEO Wind Turbine",
    description: "Turbine datasheets, technical FAQs, and project planning resources from GEO Wind Turbine.",
    type:        "website",
  },
};

export default function ResourcesPage() {
  return (
    <main>
      <ResourcesHero />
      <ResourcesArticles />
      <ResourcesFAQ />
      <ResourcesDownloads />
      <ResourcesCTA />
    </main>
  );
}
