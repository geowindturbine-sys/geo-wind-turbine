"use client";

/**
 * AboutProcess.tsx
 *
 * Six-step project delivery process, displayed as a numbered vertical timeline
 * on mobile/tablet and a two-column grid on desktop.
 * Background: forest (#26352B) — dark card, contrasting with cream Mission above.
 * Data: PROCESS_STEPS from lib/data.ts (all 6 steps, confirmed content).
 */

import { motion, useReducedMotion } from "framer-motion";
import {
  MessageCircle, ClipboardCheck, DraftingCompass,
  Settings, Gauge, Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data";

// ── Design tokens ─────────────────────────────────────────────────────────────
const FOREST      = "#26352B";
const FOREST_CARD = "#2F3F35";
const LIME        = "#A7C957";
const LIME_DARK   = "#5F8A2E";
const LIME_PALE   = "rgba(167,201,87,0.12)";
const WHITE90     = "rgba(255,255,255,0.90)";
const WHITE55     = "rgba(255,255,255,0.55)";
const WHITE10     = "rgba(255,255,255,0.10)";
const SAGE_MID    = "#69756A";
const BORDER_CARD = "rgba(255,255,255,0.08)";

// ── Step icons (matches Process.tsx STAGE_ICONS order) ───────────────────────
const STEP_ICONS: LucideIcon[] = [
  MessageCircle, ClipboardCheck, DraftingCompass, Settings, Gauge, Wrench,
];

// ── Animations ─────────────────────────────────────────────────────────────────
const EASE = [0.22, 1, 0.36, 1] as const;
const VP   = { once: true, margin: "0px 0px -60px 0px" };

const fadeUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE, delay } },
});

const gridReveal = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const cardAnim = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function AboutProcess() {
  const reduce = useReducedMotion();

  return (
    <section
      id="about-process"
      aria-labelledby="about-process-heading"
      style={{ background: FOREST, overflowX: "hidden", position: "relative" }}
    >
      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          padding: `clamp(3.5rem, 8vw, 6rem) clamp(1.25rem, 4vw, 4rem)`,
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ── Section header ── */}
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
            How We Work
          </span>
        </motion.div>

        <motion.h2
          id="about-process-heading"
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
            color: WHITE90,
            margin: 0,
            marginBottom: "clamp(0.75rem, 1.5vw, 1.25rem)",
          }}
        >
          Our Project{" "}
          <span style={{ color: LIME }}>Delivery Process</span>
        </motion.h2>

        <motion.p
          variants={reduce ? undefined : fadeUp(0.14)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            fontSize: "clamp(0.95rem, 1.1vw, 1.05rem)",
            lineHeight: 1.85,
            color: WHITE55,
            maxWidth: "600px",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          Every GEO project follows a structured six-stage process — from initial
          consultation through long-term operational support — with a single team
          coordinating each phase.
        </motion.p>

        {/* ── Steps grid ── */}
        <motion.div
          variants={reduce ? undefined : gridReveal}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {PROCESS_STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? MessageCircle;
            return (
              <motion.article
                key={step.step}
                variants={reduce ? undefined : cardAnim}
                style={{
                  borderRadius: "18px",
                  border: `1px solid ${BORDER_CARD}`,
                  padding: "clamp(1.5rem, 2.5vw, 2rem)",
                  background: FOREST_CARD,
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  transition: "border-color 0.25s ease, background 0.25s ease",
                }}
                whileHover={{
                  borderColor: "rgba(167,201,87,0.35)",
                  background: "#334539",
                }}
              >
                {/* Step header row */}
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  {/* Icon container */}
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
                    <Icon size={20} color={LIME} strokeWidth={1.9} />
                  </div>

                  {/* Step number + phase */}
                  <div>
                    <span
                      style={{
                        display: "block",
                        fontSize: "0.65rem",
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: LIME,
                        marginBottom: "0.15rem",
                      }}
                    >
                      Step {String(step.step).padStart(2, "0")} — {step.phase}
                    </span>
                    <h3
                      style={{
                        fontFamily: "var(--font-display, 'Space Grotesk', sans-serif)",
                        fontSize: "clamp(0.9rem, 1.05vw, 1rem)",
                        fontWeight: 700,
                        color: WHITE90,
                        margin: 0,
                        lineHeight: 1.3,
                      }}
                    >
                      {step.title}
                    </h3>
                  </div>
                </div>

                {/* Divider */}
                <div style={{ height: "1px", background: WHITE10 }} />

                {/* Description */}
                <p
                  style={{
                    fontSize: "clamp(0.82rem, 0.95vw, 0.9rem)",
                    lineHeight: 1.75,
                    color: WHITE55,
                    margin: 0,
                  }}
                >
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
