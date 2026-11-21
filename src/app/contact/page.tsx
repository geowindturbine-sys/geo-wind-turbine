/**
 * @file app/contact/page.tsx
 * @description Dedicated /contact page — GEO Wind Turbine
 *
 * Sections:
 *  1. Hero — "Get in Touch" on forest background, animated
 *  2. Enquiry form — full <Enquiry /> component (11-field form + trust points + contact info)
 *  3. FAQ strip — 4 enquiry-process questions in an accordion
 *
 * Contact details match the placeholders already used in Enquiry.tsx — replace before launch.
 */

import type { Metadata } from "next";
import EnquirySection    from "@/components/sections/Enquiry";
import ContactFAQ        from "./_components/ContactFAQ";
import ContactHero       from "./_components/ContactHero";

export const metadata: Metadata = {
  title:       "Contact Us | GEO Wind Turbine",
  description:
    "Start your wind energy project. Submit an enquiry and our engineers will reach out within 2 working days to discuss your site, feasibility, and next steps.",
  openGraph: {
    title:       "Contact GEO Wind Turbine",
    description: "Submit a project enquiry. Free feasibility discussion. Turnkey wind energy delivery across India.",
    type:        "website",
  },
};

export default function ContactPage() {
  return (
    <main>
      {/* 1 — Hero */}
      <ContactHero />

      {/* 2 — Full enquiry form (reuses homepage Enquiry section) */}
      <EnquirySection />

      {/* 3 — FAQ strip */}
      <ContactFAQ />
    </main>
  );
}
