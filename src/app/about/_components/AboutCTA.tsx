"use client";

/**
 * AboutCTA.tsx
 *
 * Page-closing CTA: two action paths — start a project enquiry (/contact)
 * or explore the technology (/technology).
 * Background: cream (#F5F3E9).
 */

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

// ── Design tokens ─────────────────────────────────────────────────────────────
const CREAM     = "#F5F3E9";
const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const LEMON     = "#E8EF83";
const MUTED     = "#5A6B5C";
const BORDER    = "#C8D9B8";
const SAGE_MID  = "#69756A";

// ── Animations ─────────────────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const;
const VP   = { once: true, margin: "0px 0px -40px 0px" };

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE, delay } },
});

export default function AboutCTA() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="about-cta-heading"
      style={{ background: CREAM, overflowX: "hidden" }}
    >
      <div style={{ height: "1px", background: BORDER }} />

      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: `clamp(3.5rem, 7vw, 5.5rem) clamp(1.25rem, 4vw, 4rem)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* Icon */}
        <motion.div
          variants={reduce ? undefined : fadeUp(0)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "56px",
            height: "56px",
            borderRadius: "14px",
            background: `${LIME}22`,
            border: `1px solid ${LIME}44`,
            marginBottom: "1.5rem",
          }}
        >
          <Mail size={24} color={LIME_DARK} strokeWidth={1.8} />
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          variants={reduce ? undefined : fadeUp(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: SAGE_MID,
            marginBottom: "1rem",
          }}
        >
          Start Your Project
        </motion.p>

        {/* Heading */}
        <motion.h2
          id="about-cta-heading"
          variants={reduce ? undefined : fadeUp(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.045em",
            color: FOREST,
            maxWidth: "640px",
            marginBottom: "1.25rem",
          }}
        >
          Ready to Bring Wind Energy{" "}
          <span style={{ color: LIME_DARK }}>to Your Site?</span>
        </motion.h2>

        {/* Sub-copy */}
        <motion.p
          variants={reduce ? undefined : fadeUp(0.16)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
            lineHeight: 1.85,
            color: MUTED,
            maxWidth: "520px",
            marginBottom: "clamp(2rem, 4vw, 3rem)",
          }}
        >
          Submit a project enquiry and our engineering team will respond within
          two working days to discuss your site, feasibility, and next steps —
          at no cost and with no commitment.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={reduce ? undefined : fadeUp(0.22)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          <a
            href="/contact"
            className="group"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              borderRadius: "9999px",
              background: `linear-gradient(135deg, ${FOREST} 0%, #344B38 100%)`,
              color: "#ffffff",
              fontWeight: 600,
              fontSize: "clamp(0.875rem, 1vw, 1rem)",
              textDecoration: "none",
              minHeight: "52px",
              padding: "1rem 1.75rem",
              boxShadow: "0 8px 28px rgba(38,53,43,0.18)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-3px)";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 16px 40px rgba(38,53,43,0.26)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "none";
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 28px rgba(38,53,43,0.18)";
            }}
          >
            Start a Project Enquiry
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "28px",
                height: "28px",
                borderRadius: "9999px",
                background: LEMON,
                color: FOREST,
                flexShrink: 0,
              }}
            >
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </span>
          </a>

          <a
            href="/technology"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.6rem",
              borderRadius: "9999px",
              border: `2px solid ${BORDER}`,
              color: FOREST,
              fontWeight: 600,
              fontSize: "clamp(0.875rem, 1vw, 1rem)",
              textDecoration: "none",
              minHeight: "52px",
              padding: "14px 1.75rem",
              transition: "transform 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-3px)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = LIME;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.transform = "none";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = BORDER;
            }}
          >
            Explore Our Technology
            <ArrowUpRight size={15} strokeWidth={2.5} />
          </a>
        </motion.div>
      </div>

      <div style={{ height: "1px", background: BORDER }} />
    </section>
  );
}
