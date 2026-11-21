"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Mail, FileText } from "lucide-react";
import Link from "next/link";

const CREAM     = "#F5F3E9";
const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const MUTED     = "#5A6B5C";
const LEMON     = "#E8EF83";

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function TechCTA() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        background: FOREST,
        padding:    `clamp(4.5rem, 10vw, 7rem) clamp(1.25rem, 4vw, 4rem)`,
        position:   "relative",
        overflow:   "hidden",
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

      <motion.div
        variants={fadeUp}
        initial={reduce ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{
          maxWidth:      "760px",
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
          <FileText size={26} color={LIME} />
        </div>

        {/* eyebrow */}
        <p
          style={{
            color:         LIME,
            fontSize:      "clamp(0.7rem, 1.5vw, 0.8rem)",
            fontWeight:    700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            margin:        0,
          }}
        >
          Request Information
        </p>

        {/* heading */}
        <h2
          style={{
            color:      "#F5F3E9",
            fontSize:   "clamp(1.6rem, 4vw, 2.6rem)",
            fontWeight: 800,
            lineHeight: 1.15,
            margin:     0,
          }}
        >
          Ready to Specify a System{" "}
          <span style={{ color: LIME }}>for Your Site?</span>
        </h2>

        {/* sub-copy */}
        <p
          style={{
            color:      "#69756A",
            fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
            lineHeight: 1.7,
            maxWidth:   "540px",
            margin:     0,
          }}
        >
          Share your site details and energy objectives and our engineering team
          will come back to you with an initial configuration recommendation.
          No commitment required.
        </p>

        {/* CTA buttons */}
        <div
          style={{
            display:    "flex",
            flexWrap:   "wrap",
            gap:        "clamp(0.75rem, 2vw, 1rem)",
            justifyContent: "center",
            marginTop:  "0.5rem",
          }}
        >
          {/* Primary */}
          <Link href="/contact" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              style={{
                display:      "inline-flex",
                alignItems:   "center",
                gap:          "0.5rem",
                padding:      "0.85rem 1.75rem",
                borderRadius: "8px",
                fontWeight:   700,
                fontSize:     "clamp(0.88rem, 1.6vw, 1rem)",
                cursor:       "pointer",
                border:       "none",
                background:   `linear-gradient(135deg, ${FOREST} 0%, #334539 100%)`,
                color:        "#F5F3E9",
                boxShadow:    `0 0 0 1px ${LIME_DARK}`,
              }}
            >
              <Mail size={17} />
              Start a Project Enquiry
              <span
                style={{
                  display:        "inline-flex",
                  alignItems:     "center",
                  justifyContent: "center",
                  width:          "20px",
                  height:         "20px",
                  borderRadius:   "4px",
                  background:     LEMON,
                }}
              >
                <ArrowUpRight size={13} color={FOREST} strokeWidth={2.5} />
              </span>
            </motion.button>
          </Link>

          {/* Secondary */}
          <Link href="/about" style={{ textDecoration: "none" }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              style={{
                display:      "inline-flex",
                alignItems:   "center",
                gap:          "0.5rem",
                padding:      "0.85rem 1.75rem",
                borderRadius: "8px",
                fontWeight:   700,
                fontSize:     "clamp(0.88rem, 1.6vw, 1rem)",
                cursor:       "pointer",
                background:   "transparent",
                color:        "#F5F3E9",
                border:       "1px solid rgba(167,201,87,.35)",
              }}
            >
              Learn About GEO
            </motion.button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
