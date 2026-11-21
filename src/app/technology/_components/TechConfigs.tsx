"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { TURBINE_CONFIGS } from "@/lib/data";

const CREAM       = "#F5F3E9";
const FOREST      = "#26352B";
const LIME        = "#A7C957";
const LIME_DARK   = "#5F8A2E";
const MUTED       = "#5A6B5C";
const CARD_BORDER = "#C8D9B8";

const gridReveal = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const cardAnim = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function TechConfigs() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        background: CREAM,
        padding:    `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 4vw, 4rem)`,
      }}
    >
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>

        {/* ── Section header ── */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          style={{
            textAlign:     "center",
            marginBottom:  "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          <p
            style={{
              color:         LIME_DARK,
              fontSize:      "clamp(0.7rem, 1.4vw, 0.78rem)",
              fontWeight:    700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom:  "0.75rem",
            }}
          >
            Deployment Configurations
          </p>
          <h2
            style={{
              color:      FOREST,
              fontSize:   "clamp(1.6rem, 4vw, 2.6rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              margin:     0,
            }}
          >
            Configured for the Site,{" "}
            <span style={{ color: LIME_DARK }}>Not the Catalogue</span>
          </h2>
          <p
            style={{
              color:      MUTED,
              fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.7,
              maxWidth:   "600px",
              margin:     "1rem auto 0",
            }}
          >
            GEO projects are specified from three configuration categories — compact,
            commercial, and industrial — matched to site scale, structural capacity,
            and energy objectives.
          </p>
        </motion.div>

        {/* ── Config cards ── */}
        <motion.div
          variants={gridReveal}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap:                 "clamp(1.25rem, 2.5vw, 2rem)",
          }}
        >
          {TURBINE_CONFIGS.map((config) => (
            <motion.div
              key={config.id}
              variants={cardAnim}
              whileHover={{
                borderColor: LIME,
                boxShadow:   `0 6px 24px rgba(167,201,87,.15)`,
              }}
              style={{
                background:    "#EEF1E6",
                borderRadius:  "14px",
                border:        `1px solid ${CARD_BORDER}`,
                overflow:      "hidden",
                display:       "flex",
                flexDirection: "column",
                transition:    "border-color 0.25s, box-shadow 0.25s",
              }}
            >
              {/* image */}
              <div
                style={{
                  position:   "relative",
                  height:     "clamp(180px, 20vw, 220px)",
                  background: "#D6DBCC",
                  overflow:   "hidden",
                }}
              >
                <Image
                  src={config.image}
                  alt={`${config.title} — GEO Wind Turbine`}
                  fill
                  style={{ objectFit: "cover", objectPosition: "center" }}
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                {/* config number badge */}
                <div
                  style={{
                    position:    "absolute",
                    top:         "12px",
                    left:        "12px",
                    background:  FOREST,
                    color:       LIME,
                    fontWeight:  800,
                    fontSize:    "0.7rem",
                    letterSpacing: "0.1em",
                    padding:     "4px 10px",
                    borderRadius: "6px",
                  }}
                >
                  {`Config ${config.configNumber}`}
                </div>
              </div>

              {/* body */}
              <div
                style={{
                  padding:       "clamp(1.25rem, 2.5vw, 1.75rem)",
                  display:       "flex",
                  flexDirection: "column",
                  gap:           "1rem",
                  flex:          1,
                }}
              >
                <h3
                  style={{
                    color:      FOREST,
                    fontWeight: 700,
                    fontSize:   "clamp(1rem, 1.8vw, 1.15rem)",
                    margin:     0,
                  }}
                >
                  {config.title}
                </h3>

                <p
                  style={{
                    color:      MUTED,
                    fontSize:   "clamp(0.82rem, 1.5vw, 0.9rem)",
                    lineHeight: 1.65,
                    margin:     0,
                  }}
                >
                  {config.description}
                </p>

                {/* divider */}
                <div
                  style={{
                    height:     "1px",
                    background: CARD_BORDER,
                    margin:     "0.25rem 0",
                  }}
                />

                {/* application highlights */}
                <div>
                  <p
                    style={{
                      color:         LIME_DARK,
                      fontSize:      "0.68rem",
                      fontWeight:    700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom:  "0.6rem",
                    }}
                  >
                    Application Highlights
                  </p>
                  <ul
                    style={{
                      listStyle:     "none",
                      margin:        0,
                      padding:       0,
                      display:       "flex",
                      flexDirection: "column",
                      gap:           "0.4rem",
                    }}
                  >
                    {config.applicationHighlights.map((h) => (
                      <li
                        key={h}
                        style={{
                          display:    "flex",
                          alignItems: "flex-start",
                          gap:        "0.5rem",
                          color:      MUTED,
                          fontSize:   "clamp(0.8rem, 1.4vw, 0.88rem)",
                          lineHeight: 1.5,
                        }}
                      >
                        <CheckCircle2
                          size={14}
                          color={LIME_DARK}
                          style={{ flexShrink: 0, marginTop: "3px" }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* config note */}
        <motion.p
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            color:     MUTED,
            fontSize:  "0.78rem",
            textAlign: "center",
            marginTop: "clamp(1.5rem, 3vw, 2.5rem)",
            opacity:   0.7,
          }}
        >
          Configuration categories are provisional. Final specifications are determined per site during the engineering and planning phase.
        </motion.p>
      </div>
    </section>
  );
}
