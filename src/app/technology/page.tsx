import type { Metadata } from "next";
import TechHero from "./_components/TechHero";
import TechVAWT from "./_components/TechVAWT";
import TechProducts from "./_components/TechProducts";
import TechConfigs from "./_components/TechConfigs";
import TechCTA from "./_components/TechCTA";

export const metadata: Metadata = {
  title: "Technology | GEO Wind Turbine",
  description:
    "Explore GEO Wind Turbine's vertical-axis wind turbine technology — helical blade design, omnidirectional wind capture, and three turbine configurations engineered for global conditions.",
  openGraph: {
    title: "GEO Wind Turbine Technology",
    description:
      "Purpose-built VAWT technology covering compact, commercial, and industrial configurations — with detailed specifications from product imagery.",
    type: "website",
  },
};

export default function TechnologyPage() {
  return (
    <main>
      <TechHero />
      <TechVAWT />
      <TechProducts />
      <TechConfigs />
      <TechCTA />
    </main>
  );
}
