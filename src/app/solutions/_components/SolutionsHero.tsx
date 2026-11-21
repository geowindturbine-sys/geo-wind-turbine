"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Layers } from "lucide-react";

const FOREST   = "#26352B";
const LIME     = "#A7C957";
const LEMON    = "#E8EF83";
const SAGE_MID = "#69756A";

const EASE = [0.22, 1, 0.36, 1] as const;

const staggerParent = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.08 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const PILLARS = [
  { label: "Single-Partner Delivery",  sub: "One point of accountability" },
  { label: "Site to Commissioning",    sub: "Every phase covered" },
  { label: "Long-Term Support",        sub: "Beyond project handover" },
];

export default function SolutionsHero() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        background: FOREST,
        position:   "relative",
        overflow:   "hidden",
        padding:    `clamp(5rem, 12vw, 9rem) clamp(1.25rem, 4vw, 4rem)`,
      }}
    >
      {/* grid texture */}
      <div
        aria-hidden
        style={{
          position:        "absolute",
          inset:           0,
          backgroundImage: `
            linear-gradient(rgba(167,201,87,.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(167,201,87,.06) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          pointerEvents:  "none",
        }}
      />
      {/* radial glow */}
      <div
        aria-hidden
        style={{
          position:      "absolute",
          inset:         0,
          background:    "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(167,201,87,.11) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <motion.div
        variants={staggerParent}
        initial={reduce ? false : "hidden"}
        animate="visible"
        style={{
          maxWidth:      "860px",
          margin:        "0 auto",
          position:      "relative",
          textAlign:     "center",
          display:       "flex",
          flexDirection: "column",
          alignItems:    "center",
          gap:           "clamp(1.25rem, 2.5vw, 2rem)",
        }}
      >
        {/* icon badge */}
        <motion.div variants={fadeUp}>
          <div
            style={{
              display:        "inline-flex",
              alignItems:     "center",
              justifyContent: "center",
              width:          "56px",
              height:         "56px",
              borderRadius:   "14px",
              background:     "rgba(167,201,87,.15)",
              border:         "1px solid rgba(167,201,87,.3)",
            }}
          >
            <Layers size={28} color={LIME} />
          </div>
        </motion.div>

        {/* eyebrow */}
        <motion.p
          variants={fadeUp}
          style={{
            color:         LIME,
            fontSize:      "clamp(0.7rem, 1.5vw, 0.8rem)",
            fontWeight:    700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            margin:        0,
          }}
        >
          Our Solutions
        </motion.p>

        {/* h1 */}
        <motion.h1
          variants={fadeUp}
          style={{
            color:      "#F5F3E9",
            fontSize:   "clamp(2rem, 5.5vw, 3.5rem)",
            fontWeight: 800,
            lineHeight: 1.12,
            margin:     0,
          }}
        >
          End-to-End Wind Energy{" "}
          <span style={{ color: LIME }}>Project Delivery</span>
        </motion.h1>

        {/* subhead */}
        <motion.p
          variants={fadeUp}
          style={{
            color:      SAGE_MID,
            fontSize:   "clamp(1rem, 2vw, 1.2rem)",
            lineHeight: 1.7,
            maxWidth:   "600px",
            margin:     0,
          }}
        >
          GEO Wind Turbine coordinates every discipline — from initial site
          assessment through civil works, electrical integration, and
          commissioning — so project owners engage a single accountable partner
          rather than managing multiple contractors.
        </motion.p>

        {/* stat strip */}
        <motion.div
          variants={fadeUp}
          style={{
            display:        "flex",
            flexWrap:       "wrap",
            justifyContent: "center",
            gap:            "clamp(1rem, 3vw, 2rem)",
            borderTop:      "1px solid rgba(167,201,87,.18)",
            paddingTop:     "clamp(1.5rem, 3vw, 2.5rem)",
            marginTop:      "clamp(0.5rem, 1.5vw, 1rem)",
            width:          "100%",
          }}
        >
          {PILLARS.map(({ label, sub }) => (
            <div
              key={label}
              style={{
                display:       "flex",
                flexDirection: "column",
                alignItems:    "center",
                gap:           "0.25rem",
                minWidth:      "160px",
              }}
            >
              <span
                style={{
                  color:     LEMON,
                  fontWeight: 700,
                  fontSize:  "clamp(0.85rem, 1.6vw, 1rem)",
                  textAlign: "center",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  color:     SAGE_MID,
                  fontSize:  "clamp(0.75rem, 1.3vw, 0.85rem)",
                  textAlign: "center",
                }}
              >
                {sub}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
