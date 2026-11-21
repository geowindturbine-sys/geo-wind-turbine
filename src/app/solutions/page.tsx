import type { Metadata } from "next";
import SolutionsHero     from "./_components/SolutionsHero";
import SolutionsServices from "./_components/SolutionsServices";
import SolutionsProcess  from "./_components/SolutionsProcess";
import SolutionsCTA      from "./_components/SolutionsCTA";

export const metadata: Metadata = {
  title: "Solutions | GEO Wind Turbine",
  description:
    "GEO Wind Turbine delivers end-to-end wind energy project services — from site assessment and engineering through civil works, electrical integration, installation, commissioning, and long-term maintenance support.",
  openGraph: {
    title: "GEO Wind Turbine — Full-Scope Project Solutions",
    description:
      "One accountable partner for every phase of your wind energy project. Site assessment to commissioning, with ongoing support throughout the asset lifecycle.",
    type: "website",
  },
};

export default function SolutionsPage() {
  return (
    <main>
      <SolutionsHero />
      <SolutionsServices />
      <SolutionsProcess />
      <SolutionsCTA />
    </main>
  );
}
