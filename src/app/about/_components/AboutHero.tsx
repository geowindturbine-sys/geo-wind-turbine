"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Building2 } from "lucide-react";

// ── Design tokens ─────────────────────────────────────────────────────────────
const FOREST   = "#26352B";
const LIME     = "#A7C957";
const LIME_D   = "#5F8A2E";
const SAGE     = "#69756A";
const WHITE90  = "rgba(255,255,255,0.90)";
const WHITE55  = "rgba(255,255,255,0.55)";

// ── Animation ─────────────────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const;

const staggerParent = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};
const VP = { once: true, margin: "0px 0px -60px 0px" };

// ── Stat strip items ──────────────────────────────────────────────────────────
const STAT_ITEMS = [
  { label: "VAWT Technology",   sub: "Vertical-axis design" },
  { label: "Full-Scope Delivery", sub: "Assessment to commissioning" },
  { label: "Globally Engineered", sub: "Built for diverse conditions worldwide" },
];

export default function AboutHero() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="about-hero-heading"
      style={{
        background: FOREST,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid texture */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />
      {/* Radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(167,201,87,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 4vw, 4rem)`,
          position: "relative",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        <motion.div
          variants={reduce ? undefined : staggerParent}
          initial={reduce ? false : "hidden"}
          animate="visible"
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem", maxWidth: "760px" }}
        >
          {/* Icon badge */}
          <motion.div variants={reduce ? undefined : fadeUp}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "56px",
                height: "56px",
                borderRadius: "14px",
                background: "rgba(167,201,87,0.15)",
                border: "1px solid rgba(167,201,87,0.30)",
              }}
            >
              <Building2 size={26} color={LIME} strokeWidth={1.8} />
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={reduce ? undefined : fadeUp}
            style={{
              fontSize: "clamp(0.7rem, 0.85vw, 0.8rem)",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: LIME,
            }}
          >
            About GEO Wind Turbine
          </motion.p>

          {/* Heading */}
          <motion.h1
            id="about-hero-heading"
            variants={reduce ? undefined : fadeUp}
            style={{
              fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
              fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)",
              fontWeight: 800,
              lineHeight: 1.07,
              letterSpacing: "-0.05em",
              color: WHITE90,
              margin: 0,
            }}
          >
            Vertical-Axis Wind Energy,{" "}
            <span style={{ color: LIME }}>Built for the World</span>
          </motion.h1>

          {/* Sub-heading */}
          <motion.p
            variants={reduce ? undefined : fadeUp}
            style={{
              fontSize: "clamp(1rem, 1.3vw, 1.15rem)",
              lineHeight: 1.85,
              color: WHITE55,
              maxWidth: "600px",
              margin: 0,
            }}
          >
            GEO Wind Turbine designs and delivers purpose-built VAWT systems for
            industrial, commercial, and infrastructure sites — from first
            consultation to long-term operational support.
          </motion.p>
        </motion.div>

        {/* Stat strip */}
        <motion.div
          variants={reduce ? undefined : fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={VP}
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "clamp(1.5rem, 4vw, 3rem)",
            marginTop: "clamp(2.5rem, 5vw, 4rem)",
            paddingTop: "clamp(1.5rem, 3vw, 2.5rem)",
            borderTop: "1px solid rgba(255,255,255,0.10)",
            width: "100%",
            maxWidth: "760px",
          }}
        >
          {STAT_ITEMS.map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.3rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
                  fontSize: "clamp(0.95rem, 1.3vw, 1.1rem)",
                  fontWeight: 700,
                  color: WHITE90,
                  letterSpacing: "-0.02em",
                }}
              >
                {item.label}
              </span>
              <span
                style={{
                  fontSize: "clamp(0.72rem, 0.85vw, 0.8rem)",
                  color: SAGE,
                  letterSpacing: "0.06em",
                }}
              >
                {item.sub}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
