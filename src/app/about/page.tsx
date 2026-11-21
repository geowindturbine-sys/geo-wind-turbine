import type { Metadata } from "next";
import AboutHero from "./_components/AboutHero";
import AboutMission from "./_components/AboutMission";
import WhyUs from "@/components/sections/WhyUs";
import AboutProcess from "./_components/AboutProcess";
import AboutCTA from "./_components/AboutCTA";

export const metadata: Metadata = {
  title: "About Us | GEO Wind Turbine",
  description:
    "Learn about GEO Wind Turbine — an Indian manufacturer of vertical-axis wind turbines delivering full-scope wind energy projects for industrial, commercial, and infrastructure sites.",
  openGraph: {
    title: "About GEO Wind Turbine",
    description:
      "Purpose-built VAWT technology, end-to-end project delivery, and long-term operational support — made in India.",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutMission />
      <WhyUs />
      <AboutProcess />
      <AboutCTA />
    </main>
  );
}
