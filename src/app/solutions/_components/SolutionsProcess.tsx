"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/data";

const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const LEMON     = "#E8EF83";
const SAGE_MID  = "#69756A";
const DARK_CARD = "#2F3F35";

const EASE = [0.22, 1, 0.36, 1] as const;

const gridReveal = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
};
const cardAnim = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const PHASE_COLORS: string[] = [
  LIME,
  LEMON,
  LIME,
  LEMON,
  LIME,
  LEMON,
];

export default function SolutionsProcess() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        background: FOREST,
        position:   "relative",
        overflow:   "hidden",
        padding:    `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 4vw, 4rem)`,
      }}
    >
      {/* grid texture */}
      <div
        aria-hidden
        style={{
          position:        "absolute",
          inset:           0,
          backgroundImage: `
            linear-gradient(rgba(167,201,87,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(167,201,87,.05) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          pointerEvents:  "none",
        }}
      />

      <div style={{ maxWidth: "1440px", margin: "0 auto", position: "relative" }}>
        {/* header */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            textAlign:    "center",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          <motion.p
            variants={fadeUp}
            style={{
              color:         LIME,
              fontSize:      "clamp(0.7rem, 1.5vw, 0.8rem)",
              fontWeight:    700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom:  "0.75rem",
            }}
          >
            How We Work
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{
              color:     "#F5F3E9",
              fontSize:  "clamp(1.6rem, 4vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              margin:    "0 auto",
              maxWidth:  "680px",
            }}
          >
            A Six-Phase Process Built for{" "}
            <span style={{ color: LIME }}>Accountability</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{
              color:      SAGE_MID,
              fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.7,
              marginTop:  "1rem",
              maxWidth:   "580px",
              margin:     "1rem auto 0",
            }}
          >
            Each phase has defined inputs, outputs, and a named owner — so
            projects move forward without ambiguity.
          </motion.p>
        </motion.div>

        {/* steps grid */}
        <motion.div
          variants={gridReveal}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))",
            gap:                 "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {PROCESS_STEPS.map((step, idx) => {
            const accent = PHASE_COLORS[idx] ?? LIME;
            return (
              <motion.div
                key={step.phase}
                variants={cardAnim}
                whileHover={{
                  borderColor: accent,
                  boxShadow:   "0 8px 32px rgba(0,0,0,0.25)",
                }}
                style={{
                  background:    DARK_CARD,
                  border:        "1px solid rgba(167,201,87,.18)",
                  borderRadius:  "16px",
                  padding:       "clamp(1.25rem, 2.5vw, 2rem)",
                  display:       "flex",
                  flexDirection: "column",
                  gap:           "0.9rem",
                  transition:    "border-color 0.25s, box-shadow 0.25s",
                }}
              >
                {/* phase badge + step number */}
                <div
                  style={{
                    display:        "flex",
                    alignItems:     "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      background:    "rgba(167,201,87,.12)",
                      border:        `1px solid ${accent}40`,
                      borderRadius:  "6px",
                      padding:       "0.2rem 0.6rem",
                      color:         accent,
                      fontSize:      "0.7rem",
                      fontWeight:    700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {step.phase}
                  </span>
                  <span
                    style={{
                      color:      "rgba(167,201,87,.25)",
                      fontWeight: 800,
                      fontSize:   "clamp(1.6rem, 3vw, 2rem)",
                      lineHeight: 1,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* title */}
                <h3
                  style={{
                    color:      "#F5F3E9",
                    fontSize:   "clamp(1rem, 1.8vw, 1.15rem)",
                    fontWeight: 700,
                    margin:     0,
                    lineHeight: 1.3,
                  }}
                >
                  {step.title}
                </h3>

                {/* divider */}
                <div
                  style={{
                    height:     "1px",
                    background: "rgba(167,201,87,.15)",
                  }}
                />

                {/* description */}
                <p
                  style={{
                    color:      SAGE_MID,
                    fontSize:   "clamp(0.85rem, 1.5vw, 0.95rem)",
                    lineHeight: 1.65,
                    margin:     0,
                    flexGrow:   1,
                  }}
                >
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
