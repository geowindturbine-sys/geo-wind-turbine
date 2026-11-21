"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Wind } from "lucide-react";

const CREAM     = "#F5F3E9";
const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const LEMON     = "#E8EF83";
const MUTED     = "#5A6B5C";

const EASE = [0.22, 1, 0.36, 1] as const;

const staggerParent = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export default function SolutionsCTA() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        background: CREAM,
        padding:    `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 4vw, 4rem)`,
      }}
    >
      <motion.div
        variants={staggerParent}
        initial={reduce ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        style={{
          maxWidth:      "760px",
          margin:        "0 auto",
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
              background:     "rgba(95,138,46,.1)",
              border:         "1px solid rgba(95,138,46,.25)",
            }}
          >
            <Wind size={28} color={LIME_DARK} />
          </div>
        </motion.div>

        {/* eyebrow */}
        <motion.p
          variants={fadeUp}
          style={{
            color:         LIME_DARK,
            fontSize:      "clamp(0.7rem, 1.5vw, 0.8rem)",
            fontWeight:    700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            margin:        0,
          }}
        >
          Start Your Project
        </motion.p>

        {/* h2 */}
        <motion.h2
          variants={fadeUp}
          style={{
            color:      FOREST,
            fontSize:   "clamp(1.8rem, 4.5vw, 3rem)",
            fontWeight: 800,
            lineHeight: 1.12,
            margin:     0,
          }}
        >
          Ready to Bring Your{" "}
          <span style={{ color: LIME_DARK }}>Wind Project Forward?</span>
        </motion.h2>

        {/* sub-copy */}
        <motion.p
          variants={fadeUp}
          style={{
            color:      MUTED,
            fontSize:   "clamp(1rem, 2vw, 1.15rem)",
            lineHeight: 1.7,
            maxWidth:   "540px",
            margin:     0,
          }}
        >
          Share your site details and project scope. The GEO engineering team
          reviews each enquiry and responds with an initial assessment — no
          commitment required.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={fadeUp}
          style={{
            display:   "flex",
            flexWrap:  "wrap",
            gap:       "1rem",
            justifyContent: "center",
          }}
        >
          {/* Primary */}
          <Link
            href="/contact"
            style={{
              display:        "inline-flex",
              alignItems:     "center",
              gap:            "0.5rem",
              background:     `linear-gradient(135deg, ${FOREST} 0%, #344F3E 100%)`,
              color:          "#F5F3E9",
              border:         `1.5px solid ${LIME_DARK}`,
              borderRadius:   "12px",
              padding:        "0.85rem 1.75rem",
              fontWeight:     700,
              fontSize:       "clamp(0.9rem, 1.6vw, 1rem)",
              textDecoration: "none",
              boxShadow:      `0 4px 20px rgba(95,138,46,.18)`,
              transition:     "opacity 0.2s",
            }}
          >
            Start a Project Enquiry
            <span
              style={{
                background:   LEMON,
                color:        FOREST,
                borderRadius: "6px",
                padding:      "2px 6px",
                fontSize:     "0.75rem",
                fontWeight:   800,
                display:      "inline-flex",
                alignItems:   "center",
                gap:          "2px",
              }}
            >
              <ArrowUpRight size={13} />
            </span>
          </Link>

          {/* Secondary */}
          <Link
            href="/technology"
            style={{
              display:        "inline-flex",
              alignItems:     "center",
              gap:            "0.4rem",
              background:     "transparent",
              color:          FOREST,
              border:         `1.5px solid ${LIME_DARK}`,
              borderRadius:   "12px",
              padding:        "0.85rem 1.75rem",
              fontWeight:     700,
              fontSize:       "clamp(0.9rem, 1.6vw, 1rem)",
              textDecoration: "none",
              transition:     "background 0.2s, color 0.2s",
            }}
          >
            Explore Our Technology
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
