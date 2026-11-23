"use client";

/**
 * WhyUs.tsx — Why GEO Wind Turbine: A Partner You Can Build On
 *
 * Design: Soft sage-green (#E8EEE2) section background, four white industrial
 * feature cards in a 4-col desktop / 2-col tablet / 1-col mobile grid.
 * Two-column editorial header on desktop.
 */

import { motion, useReducedMotion } from "framer-motion";
import {
  Settings,
  Layers,
  ShieldCheck,
  Headphones,
  HelpCircle,
  type LucideIcon,
} from "lucide-react";
import { WHY_US_ITEMS } from "@/lib/data";

// ── Design tokens ─────────────────────────────────────────────────────────────
const SAGE_BG    = "#E8EEE2";   // section background — clearly distinct from cream Process
const FOREST     = "#26352B";   // primary text / heading line 1
const LIME_DARK  = "#5F8A2E";   // heading accent / icon color
const LIME       = "#A7C957";   // eyebrow rule / accent
const SAGE_MID   = "#69756A";   // eyebrow text
const MUTED      = "#5A6B5C";   // body / description
const CARD_BG    = "#FFFFFF";
const CARD_BORDER = "#C8D9B8";  // subtle sage-green card border
const ICON_BG    = "#E0EBC8";   // light lime icon container

const ICON_MAP: Record<string, LucideIcon> = {
  cog:        Settings,
  layers:     Layers,
  shield:     ShieldCheck,
  headphones: Headphones,
};

// ── Animations ────────────────────────────────────────────────────────────────
const headerReveal = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const gridReveal = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const cardAnim = (i: number) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      delay: i * 0.09,
    },
  },
});

// ── Component ─────────────────────────────────────────────────────────────────
export default function WhyUs() {
  const reduce   = useReducedMotion();
  const viewport = { once: true, margin: "0px 0px -60px 0px" };

  return (
    <section
      id="why-us"
      aria-labelledby="whyus-heading"
      style={{ background: SAGE_BG, overflowX: "hidden", paddingTop:"clamp(4rem, 7vw, 6rem)", paddingBottom:"clamp(3.5rem, 6vw, 5rem)" }}
      className="overflow-x-hidden"
    >
      <div
          className="mx-auto w-full max-w-[1440px]"
          style={{
            paddingLeft:  "clamp(1.5rem, 5vw, 4rem)",
            paddingRight: "clamp(1.5rem, 5vw, 4rem)",
          }}
        >

        {/* ══ Header — centered, matching homepage section pattern ══════════ */}
        <div className="mb-16 flex flex-col items-center text-center sm:mb-20">

          {/* Eyebrow */}
          <motion.div
            variants={reduce ? undefined : headerReveal}
            initial={reduce ? undefined : "hidden"}
            whileInView="visible"
            viewport={viewport}
            className="mb-6 inline-flex items-center gap-3"
          >
            <span className="h-px w-10" style={{ background: LIME }} />
            <span
              className="font-bold uppercase"
              style={{
                color: MUTED,
                fontSize: "clamp(0.65rem, 0.8vw, 0.75rem)",
                letterSpacing: "0.22em",
              }}
            >
              Why GEO Wind Turbine
            </span>
            <span className="h-px w-10" style={{ background: LIME }} />
          </motion.div>

          {/* Heading */}
          <motion.h2
            id="whyus-heading"
            variants={reduce ? undefined : headerReveal}
            initial={reduce ? undefined : "hidden"}
            whileInView="visible"
            viewport={viewport}
            className="font-extrabold leading-[1.07]"
            style={{
              color: FOREST,
              fontSize: "clamp(2.3rem, 4.2vw, 3.5rem)",
              letterSpacing: "-0.055em",
              maxWidth: "520px",
            }}
          >
            A Partner You Can{" "}
            <span style={{ color: LIME_DARK }}>Build On.</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={reduce ? undefined : headerReveal}
            initial={reduce ? undefined : "hidden"}
            whileInView="visible"
            viewport={viewport}
            className="mt-5 leading-[1.85]"
            style={{
              color: MUTED,
              fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)",
              maxWidth: "480px",
            }}
          >
            Beyond the product — we bring engineering depth, project management
            discipline and ongoing support that wind energy projects demand.
          </motion.p>

        </div>

        {/* ══ Four industrial feature cards ════════════════════════════════ */}
        <motion.div
          variants={reduce ? undefined : gridReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHY_US_ITEMS.map((item, i) => {
            const Icon = ICON_MAP[item.icon] ?? HelpCircle;

            return (
              <motion.div
                key={item.title}
                variants={reduce ? undefined : cardAnim(i)}
                className="group relative flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5"
                style={{
                  background: CARD_BG,
                  border: `1px solid ${CARD_BORDER}`,
                  borderRadius: 20,
                  padding: "2rem",
                  boxShadow: "0 2px 12px rgba(38,53,43,0.06)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 16px 48px rgba(38,53,43,0.12)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = LIME;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    "0 2px 12px rgba(38,53,43,0.06)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = CARD_BORDER;
                }}
              >
                {/* Top hover accent line */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{
                    background: `linear-gradient(90deg, ${LIME}, transparent)`,
                    borderRadius: "20px 20px 0 0",
                  }}
                />

                {/* Icon container */}
                <div
                  className="mb-6 flex items-center justify-center transition-colors duration-300 group-hover:bg-[#c8dfa0]"
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: 14,
                    background: ICON_BG,
                    flexShrink: 0,
                  }}
                >
                  <Icon
                    size={26}
                    strokeWidth={1.75}
                    style={{ color: FOREST }}
                    aria-hidden="true"
                  />
                </div>

                {/* Card number — industrial detail */}
                <span
                  style={{
                    position: "absolute",
                    top: "1.5rem",
                    right: "1.5rem",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: CARD_BORDER,
                    fontFamily: "var(--font-manrope,'Manrope',system-ui,sans-serif)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Title */}
                <h3
                  className="mb-3"
                  style={{
                    fontFamily: "var(--font-manrope,'Manrope',system-ui,sans-serif)",
                    fontSize: "clamp(0.95rem,1.15vw,1.1rem)",
                    fontWeight: 700,
                    color: FOREST,
                    lineHeight: 1.3,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className="flex-1"
                  style={{
                    fontFamily: "var(--font-dmsans,'DM Sans',system-ui,sans-serif)",
                    fontSize: "clamp(0.82rem,0.95vw,0.9rem)",
                    lineHeight: 1.85,
                    color: MUTED,
                    margin: 0,
                  }}
                >
                  {item.description}
                </p>

                {/* Bottom lime accent line */}
                <span
                  aria-hidden="true"
                  style={{
                    display: "block",
                    marginTop: "1.5rem",
                    height: 2,
                    width: 32,
                    borderRadius: 2,
                    background: LIME,
                    opacity: 0.5,
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
