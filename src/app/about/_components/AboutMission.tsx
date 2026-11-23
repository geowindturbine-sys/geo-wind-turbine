"use client";

/**
 * AboutMission.tsx
 *
 * Two-panel section: left column = company story / mission copy;
 * right column = 6 VAWT technology benefits from BENEFITS data.
 * Background: cream (#F5F3E9). No HERO_STATS used (all unverified).
 */

import { motion, useReducedMotion } from "framer-motion";
import {
  Wind, VolumeX, Compass, Building2, Settings2, Leaf,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { BENEFITS } from "@/lib/data";

// ── Design tokens ─────────────────────────────────────────────────────────────
const CREAM     = "#F5F3E9";
const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const LIME_PALE = "#EEF7D3";
const MUTED     = "#5A6B5C";
const SAGE_MID  = "#69756A";
const BORDER    = "#C8D9B8";

// ── Icon resolver ─────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, LucideIcon> = {
  "wind":        Wind,
  "volume-x":   VolumeX,
  "compass":    Compass,
  "building-2": Building2,
  "settings-2": Settings2,
  "leaf":       Leaf,
};

// ── Animations ─────────────────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const;
const VP   = { once: true, margin: "0px 0px -60px 0px" };

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE, delay } },
});

const gridReveal = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const cardAnim = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function AboutMission() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about-mission"
      aria-labelledby="mission-heading"
      style={{ background: CREAM, overflowX: "hidden" }}
    >
      {/* Top rule */}
      <div style={{ height: "1px", background: BORDER }} />

      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: `clamp(3.5rem, 8vw, 6rem) clamp(1.25rem, 4vw, 4rem)`,
        }}
      >
        {/* ── Section header ── */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "clamp(2.5rem, 5vw, 4rem)",
            marginBottom: "clamp(3rem, 6vw, 5rem)",
          }}
          className="lg:grid-cols-[1fr_1fr]"
        >
          {/* Left: Mission copy */}
          <div>
            <motion.div
              variants={reduce ? undefined : fadeUp(0)}
              initial="hidden"
              whileInView="visible"
              viewport={VP}
              style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}
            >
              <span style={{ display: "block", width: "2.5rem", height: "2px", background: LIME }} />
              <span
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: SAGE_MID,
                }}
              >
                Who We Are
              </span>
            </motion.div>

            <motion.h2
              id="mission-heading"
              variants={reduce ? undefined : fadeUp(0.08)}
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
                margin: 0,
                marginBottom: "1.5rem",
              }}
            >
              Engineered for{" "}
              <span style={{ color: LIME_DARK }}>Real-World Deployment</span>
            </motion.h2>

            <motion.p
              variants={reduce ? undefined : fadeUp(0.14)}
              initial="hidden"
              whileInView="visible"
              viewport={VP}
              style={{
                fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
                lineHeight: 1.9,
                color: MUTED,
                marginBottom: "1.25rem",
              }}
            >
              GEO Wind Turbine was founded to bring viable wind energy to the
              built environments where conventional turbines cannot operate —
              rooftops, industrial campuses, perimeter sites, and urban locations
              where low-profile, low-noise generation is a requirement rather
              than a preference.
            </motion.p>

            <motion.p
              variants={reduce ? undefined : fadeUp(0.2)}
              initial="hidden"
              whileInView="visible"
              viewport={VP}
              style={{
                fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
                lineHeight: 1.9,
                color: MUTED,
                marginBottom: "1.25rem",
              }}
            >
              Our vertical-axis wind turbines use a helical blade geometry
              specifically designed to capture wind from any direction, generate
              at low cut-in speeds, and operate quietly in environments where
              noise and visual impact are managed considerations.
            </motion.p>

            <motion.p
              variants={reduce ? undefined : fadeUp(0.26)}
              initial="hidden"
              whileInView="visible"
              viewport={VP}
              style={{
                fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
                lineHeight: 1.9,
                color: MUTED,
              }}
            >
              Every GEO project is delivered end-to-end — site assessment,
              engineering design, civil and electrical works, installation, and
              long-term support — so project developers and facilities managers
              work with a single accountable partner from first enquiry through
              commissioning and beyond.
            </motion.p>
          </div>

          {/* Right: 3 pillars */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.25rem",
              justifyContent: "flex-start",
            }}
          >
            {[
              {
                label: "Vertical-Axis Design",
                body: "Unlike horizontal-axis turbines that require yaw adjustment, GEO VAWTs capture wind from any horizontal direction — making them practical on sites with variable or turbulent wind patterns.",
              },
              {
                label: "Global Reach",
                body: "Our turbines are engineered and assembled to the highest precision standards, with product configurations matched to the full range of wind regimes, structural conditions, and project scales encountered worldwide.",
              },
              {
                label: "Turnkey Project Delivery",
                body: "From the first site assessment to final commissioning and ongoing support, GEO coordinates every discipline internally — removing the coordination burden from the client.",
              },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.label}
                variants={reduce ? undefined : fadeUp(0.1 + i * 0.1)}
                initial="hidden"
                whileInView="visible"
                viewport={VP}
                style={{
                  borderRadius: "16px",
                  border: `1px solid ${BORDER}`,
                  padding: "clamp(1.25rem, 2vw, 1.75rem)",
                  background: "rgba(255,255,255,0.65)",
                }}
              >
                <p
                  style={{
                    fontSize: "clamp(0.9rem, 1vw, 1rem)",
                    fontWeight: 700,
                    color: FOREST,
                    marginBottom: "0.5rem",
                  }}
                >
                  {pillar.label}
                </p>
                <p
                  style={{
                    fontSize: "clamp(0.85rem, 0.95vw, 0.95rem)",
                    lineHeight: 1.75,
                    color: MUTED,
                    margin: 0,
                  }}
                >
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Benefits grid ── */}
        <motion.div
          variants={reduce ? undefined : fadeUp(0)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "clamp(1.5rem, 3vw, 2.5rem)",
          }}
        >
          <span style={{ display: "block", width: "2.5rem", height: "2px", background: LIME }} />
          <span
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: SAGE_MID,
            }}
          >
            Technology Advantages
          </span>
        </motion.div>

        <motion.h3
          variants={reduce ? undefined : fadeUp(0.06)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
            fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            color: FOREST,
            marginBottom: "clamp(2rem, 4vw, 3.5rem)",
          }}
        >
          What Makes GEO{" "}
          <span style={{ color: LIME_DARK }}>Different</span>
        </motion.h3>

        <motion.div
          variants={reduce ? undefined : gridReveal}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
            gap: "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {BENEFITS.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon] ?? Wind;
            return (
              <motion.article
                key={benefit.title}
                variants={reduce ? undefined : cardAnim}
                style={{
                  borderRadius: "16px",
                  border: `1px solid ${BORDER}`,
                  padding: "clamp(1.25rem, 2vw, 1.75rem)",
                  background: "#FFFFFF",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.85rem",
                  transition: "box-shadow 0.25s ease, border-color 0.25s ease",
                }}
                whileHover={{
                  boxShadow: "0 8px 32px rgba(38,53,43,0.10)",
                  borderColor: LIME,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "12px",
                    background: LIME_PALE,
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} color={LIME_DARK} strokeWidth={2} />
                </div>
                <h4
                  style={{
                    fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
                    fontSize: "clamp(0.9rem, 1.05vw, 1rem)",
                    fontWeight: 700,
                    color: FOREST,
                    margin: 0,
                  }}
                >
                  {benefit.title}
                </h4>
                <p
                  style={{
                    fontSize: "clamp(0.82rem, 0.95vw, 0.9rem)",
                    lineHeight: 1.75,
                    color: MUTED,
                    margin: 0,
                  }}
                >
                  {benefit.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>

      <div style={{ height: "1px", background: BORDER }} />
    </section>
  );
}
