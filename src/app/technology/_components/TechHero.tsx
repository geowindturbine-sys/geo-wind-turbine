"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu } from "lucide-react";

const staggerParent = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

const FOREST   = "#26352B";
const LIME     = "#A7C957";
const LEMON    = "#E8EF83";
const SAGE_MID = "#69756A";

const PILLARS = [
  { label: "VAWT Design",          sub: "Vertical-axis architecture" },
  { label: "Helical Blade Geometry", sub: "Omnidirectional wind capture" },
  { label: "Globally Engineered",   sub: "Built for diverse conditions worldwide" },
];

export default function TechHero() {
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
          position:        "absolute",
          inset:           0,
          background:      "radial-gradient(ellipse 60% 50% at 50% 60%, rgba(167,201,87,.12) 0%, transparent 70%)",
          pointerEvents:   "none",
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
              display:         "inline-flex",
              alignItems:      "center",
              justifyContent:  "center",
              width:           "56px",
              height:          "56px",
              borderRadius:    "14px",
              background:      "rgba(167,201,87,.15)",
              border:          "1px solid rgba(167,201,87,.3)",
              marginBottom:    "0.5rem",
            }}
          >
            <Cpu size={28} color={LIME} />
          </div>
        </motion.div>

        {/* eyebrow */}
        <motion.p
          variants={fadeUp}
          style={{
            color:          LIME,
            fontSize:       "clamp(0.7rem, 1.5vw, 0.8rem)",
            fontWeight:     700,
            letterSpacing:  "0.14em",
            textTransform:  "uppercase",
            margin:         0,
          }}
        >
          Our Technology
        </motion.p>

        {/* h1 */}
        <motion.h1
          variants={fadeUp}
          style={{
            color:        "#F5F3E9",
            fontSize:     "clamp(2rem, 5.5vw, 3.5rem)",
            fontWeight:   800,
            lineHeight:   1.12,
            margin:       0,
          }}
        >
          Vertical-Axis Wind Turbines{" "}
          <span style={{ color: LIME }}>Built for Real Sites</span>
        </motion.h1>

        {/* subhead */}
        <motion.p
          variants={fadeUp}
          style={{
            color:      SAGE_MID,
            fontSize:   "clamp(1rem, 2vw, 1.2rem)",
            lineHeight: 1.7,
            margin:     0,
            maxWidth:   "620px",
          }}
        >
          GEO&apos;s helical-blade VAWT technology captures wind from any direction,
          operates at low wind speeds, and integrates into built environments
          where conventional turbines cannot.
        </motion.p>

        {/* stat strip */}
        <motion.div
          variants={fadeUp}
          style={{
            display:         "flex",
            flexWrap:        "wrap",
            justifyContent:  "center",
            gap:             "clamp(1rem, 3vw, 2rem)",
            borderTop:       "1px solid rgba(167,201,87,.18)",
            paddingTop:      "clamp(1.5rem, 3vw, 2.5rem)",
            marginTop:       "clamp(0.5rem, 1.5vw, 1rem)",
            width:           "100%",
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
                  color:       LEMON,
                  fontWeight:  700,
                  fontSize:    "clamp(0.85rem, 1.6vw, 1rem)",
                  textAlign:   "center",
                }}
              >
                {label}
              </span>
              <span
                style={{
                  color:      SAGE_MID,
                  fontSize:   "clamp(0.75rem, 1.3vw, 0.85rem)",
                  textAlign:  "center",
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
