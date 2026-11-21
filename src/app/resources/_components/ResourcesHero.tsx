"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpen } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ResourcesHero() {
  const reduce = useReducedMotion();

  const fadeUp = {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0  },
  };

  return (
    <section
      style={{
        backgroundColor: "#26352B",
        padding: `clamp(5rem, 12vw, 9rem) clamp(1.25rem, 5vw, 3rem)`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* grid texture */}
      <div
        aria-hidden
        style={{
          position:        "absolute",
          inset:           0,
          backgroundImage: "linear-gradient(rgba(167,201,87,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(167,201,87,0.04) 1px, transparent 1px)",
          backgroundSize:  "48px 48px",
          pointerEvents:   "none",
        }}
      />
      {/* radial glow */}
      <div
        aria-hidden
        style={{
          position:        "absolute",
          inset:           0,
          background:      "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(167,201,87,0.08) 0%, transparent 70%)",
          pointerEvents:   "none",
        }}
      />

      <div
        style={{
          position:  "relative",
          maxWidth:  "1440px",
          margin:    "0 auto",
          textAlign: "center",
        }}
      >
        {/* icon */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          animate="visible"
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            display:         "inline-flex",
            alignItems:      "center",
            justifyContent:  "center",
            width:           "clamp(3rem, 6vw, 4rem)",
            height:          "clamp(3rem, 6vw, 4rem)",
            borderRadius:    "12px",
            backgroundColor: "rgba(167,201,87,0.15)",
            border:          "1px solid rgba(167,201,87,0.3)",
            marginBottom:    "clamp(1.25rem, 3vw, 1.75rem)",
          }}
        >
          <BookOpen
            style={{ color: "#A7C957" }}
            size={24}
          />
        </motion.div>

        {/* eyebrow */}
        <motion.p
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          animate="visible"
          transition={{ duration: 0.5, ease: EASE, delay: 0.05 }}
          style={{
            color:          "#A7C957",
            fontSize:       "clamp(0.75rem, 1.5vw, 0.875rem)",
            fontWeight:     600,
            letterSpacing:  "0.1em",
            textTransform:  "uppercase",
            marginBottom:   "clamp(0.75rem, 2vw, 1rem)",
          }}
        >
          Resources
        </motion.p>

        {/* H1 */}
        <motion.h1
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          animate="visible"
          transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
          style={{
            color:        "#F5F3E9",
            fontSize:     "clamp(2rem, 5.5vw, 3.75rem)",
            fontWeight:   700,
            lineHeight:   1.1,
            letterSpacing: "-0.02em",
            marginBottom: "clamp(1.25rem, 3vw, 1.75rem)",
          }}
        >
          Technical Resources for{" "}
          <span style={{ color: "#A7C957" }}>Wind Project Planning</span>
        </motion.h1>

        {/* subhead */}
        <motion.p
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          animate="visible"
          transition={{ duration: 0.55, ease: EASE, delay: 0.15 }}
          style={{
            color:      "#C8D9B8",
            fontSize:   "clamp(1rem, 2vw, 1.2rem)",
            lineHeight: 1.65,
            maxWidth:   "680px",
            margin:     "0 auto",
          }}
        >
          Specifications, frequently asked questions, and reference materials
          to support facilities managers and project developers at every stage
          of a VAWT deployment.
        </motion.p>

        {/* stat strip */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          animate="visible"
          transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
          style={{
            display:        "flex",
            flexWrap:       "wrap",
            justifyContent: "center",
            gap:            "clamp(1.5rem, 4vw, 3rem)",
            marginTop:      "clamp(2.5rem, 6vw, 4rem)",
            paddingTop:     "clamp(1.5rem, 3vw, 2rem)",
            borderTop:      "1px solid rgba(167,201,87,0.2)",
          }}
        >
          {[
            { label: "Turbine Specifications",   sub: "GW-50, GW-250, GW-1200" },
            { label: "Technical FAQs",           sub: "11 questions answered"   },
            { label: "Project Enquiry Pathway",  sub: "Direct access to our team" },
          ].map(({ label, sub }) => (
            <div key={label} style={{ textAlign: "center" }}>
              <p style={{ color: "#F5F3E9", fontWeight: 600, fontSize: "clamp(0.9rem, 1.8vw, 1.05rem)", marginBottom: "0.25rem" }}>
                {label}
              </p>
              <p style={{ color: "#5A6B5C", fontSize: "clamp(0.75rem, 1.4vw, 0.85rem)" }}>
                {sub}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
