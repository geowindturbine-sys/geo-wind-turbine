import type { Metadata } from "next";
import IndustriesHero  from "./_components/IndustriesHero";
import IndustriesGrid  from "./_components/IndustriesGrid";
import IndustriesVAWT  from "./_components/IndustriesVAWT";
import IndustriesCTA   from "./_components/IndustriesCTA";

export const metadata: Metadata = {
  title: "Industries | GEO Wind Turbine",
  description:
    "GEO Wind Turbine serves manufacturing, industrial parks, smart cities, resorts, commercial infrastructure, and institutional facilities — bringing vertical-axis wind generation to the environments where it performs best.",
  openGraph: {
    title:       "Industries Served | GEO Wind Turbine",
    description:
      "Discover how GEO's VAWT technology and full-scope project delivery model applies across manufacturing, commercial, hospitality, and institutional sectors.",
    type: "website",
  },
};

export default function IndustriesPage() {
  return (
    <main>
      <IndustriesHero />
      <IndustriesGrid />
      <IndustriesVAWT />
      <IndustriesCTA />
    </main>
  );
}
