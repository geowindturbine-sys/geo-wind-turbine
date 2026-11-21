"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Wind,
  VolumeX,
  Compass,
  Settings2,
  ArrowDown,
} from "lucide-react";
import { BENEFITS } from "@/lib/data";
import type { LucideIcon } from "lucide-react";

const CREAM       = "#F5F3E9";
const FOREST      = "#26352B";
const LIME        = "#A7C957";
const LIME_DARK   = "#5F8A2E";
const MUTED       = "#5A6B5C";
const CARD_BORDER = "#C8D9B8";
const DARK_CARD   = "#2F3F35";

const ICON_MAP: Record<string, LucideIcon> = {
  wind:        Wind,
  "volume-x":  VolumeX,
  compass:     Compass,
  "building-2": Settings2,  // mapped to Settings2 as stand-in
  "settings-2": Settings2,
  leaf:        Wind,
};

// Only surface the 4 most technology-relevant BENEFITS for this section
const TECH_BENEFIT_IDS = ["wind", "volume-x", "compass", "settings-2"];

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

const gridReveal = {
  hidden:  { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardAnim = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } },
};

// How VAWT differs from HAWT — purely structural/design facts
const VAWT_VS_HAWT = [
  {
    aspect: "Wind Direction",
    vawt:   "Omnidirectional — no yaw control required",
    hawt:   "Must face into the wind; yaw mechanism required",
  },
  {
    aspect: "Cut-in Speed",
    vawt:   "Operates at low wind speeds (from 2 m/s)",
    hawt:   "Requires higher minimum wind speeds to operate",
  },
  {
    aspect: "Noise Profile",
    vawt:   "Near-silent helical blade geometry",
    hawt:   "Aerodynamic noise from blade tips at higher RPM",
  },
  {
    aspect: "Maintenance Access",
    vawt:   "Ground-level generator — accessible without climbing",
    hawt:   "Nacelle and hub servicing requires elevated access",
  },
  {
    aspect: "Built-Environment Fit",
    vawt:   "Compact footprint; roof and structure-mount capable",
    hawt:   "Open-land siting; not suited to rooftops or urban areas",
  },
];

export default function TechVAWT() {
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
            How It Works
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
            The VAWT Advantage —{" "}
            <span style={{ color: LIME_DARK }}>Engineered Differently</span>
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
            GEO&apos;s vertical-axis design solves the deployment constraints that
            limit conventional horizontal-axis turbines in built and
            mixed-use environments.
          </p>
        </motion.div>

        {/* ── VAWT vs HAWT comparison table ── */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          style={{
            overflowX:    "auto",
            marginBottom: "clamp(3rem, 7vw, 5.5rem)",
          }}
        >
          <table
            style={{
              width:          "100%",
              borderCollapse: "collapse",
              minWidth:       "580px",
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    padding:    "0.85rem 1.25rem",
                    textAlign:  "left",
                    background: FOREST,
                    color:      "#F5F3E9",
                    fontWeight: 700,
                    fontSize:   "clamp(0.78rem, 1.4vw, 0.88rem)",
                    borderRadius: "8px 0 0 0",
                  }}
                >
                  Aspect
                </th>
                <th
                  style={{
                    padding:    "0.85rem 1.25rem",
                    textAlign:  "left",
                    background: LIME_DARK,
                    color:      "#F5F3E9",
                    fontWeight: 700,
                    fontSize:   "clamp(0.78rem, 1.4vw, 0.88rem)",
                  }}
                >
                  GEO VAWT
                </th>
                <th
                  style={{
                    padding:     "0.85rem 1.25rem",
                    textAlign:   "left",
                    background:  MUTED,
                    color:       "#F5F3E9",
                    fontWeight:  700,
                    fontSize:    "clamp(0.78rem, 1.4vw, 0.88rem)",
                    borderRadius: "0 8px 0 0",
                  }}
                >
                  Conventional HAWT
                </th>
              </tr>
            </thead>
            <tbody>
              {VAWT_VS_HAWT.map((row, i) => (
                <tr
                  key={row.aspect}
                  style={{
                    background: i % 2 === 0 ? "#EEF0E8" : "#E6E9DF",
                  }}
                >
                  <td
                    style={{
                      padding:    "0.9rem 1.25rem",
                      fontWeight: 600,
                      color:      FOREST,
                      fontSize:   "clamp(0.8rem, 1.5vw, 0.9rem)",
                      borderRight: `1px solid ${CARD_BORDER}`,
                    }}
                  >
                    {row.aspect}
                  </td>
                  <td
                    style={{
                      padding:     "0.9rem 1.25rem",
                      color:       LIME_DARK,
                      fontWeight:  500,
                      fontSize:    "clamp(0.8rem, 1.5vw, 0.9rem)",
                      borderRight: `1px solid ${CARD_BORDER}`,
                    }}
                  >
                    {row.vawt}
                  </td>
                  <td
                    style={{
                      padding:   "0.9rem 1.25rem",
                      color:     MUTED,
                      fontSize:  "clamp(0.8rem, 1.5vw, 0.9rem)",
                    }}
                  >
                    {row.hawt}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* ── Design highlights from BENEFITS ── */}
        <div
          style={{
            textAlign:     "center",
            marginBottom:  "clamp(2rem, 4vw, 3rem)",
          }}
        >
          <p
            style={{
              color:         LIME_DARK,
              fontSize:      "clamp(0.7rem, 1.4vw, 0.78rem)",
              fontWeight:    700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom:  "0.5rem",
            }}
          >
            Design Highlights
          </p>
          <h3
            style={{
              color:      FOREST,
              fontSize:   "clamp(1.3rem, 3vw, 2rem)",
              fontWeight: 700,
              margin:     0,
            }}
          >
            What the Technology Delivers
          </h3>
        </div>

        <motion.div
          variants={gridReveal}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
            gap:                 "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {BENEFITS.map((benefit) => {
            const Icon = ICON_MAP[benefit.icon] ?? Wind;
            return (
              <motion.div
                key={benefit.icon}
                variants={cardAnim}
                whileHover={{
                  borderColor: LIME,
                  boxShadow:   `0 6px 24px rgba(167,201,87,.15)`,
                }}
                style={{
                  background:   "#EEF1E6",
                  borderRadius: "12px",
                  border:       `1px solid ${CARD_BORDER}`,
                  padding:      "clamp(1.25rem, 2.5vw, 1.75rem)",
                  display:      "flex",
                  flexDirection: "column",
                  gap:          "0.75rem",
                  transition:   "border-color 0.25s, box-shadow 0.25s",
                }}
              >
                <div
                  style={{
                    display:        "inline-flex",
                    alignItems:     "center",
                    justifyContent: "center",
                    width:          "44px",
                    height:         "44px",
                    borderRadius:   "10px",
                    background:     "rgba(95,138,46,.12)",
                    flexShrink:     0,
                  }}
                >
                  <Icon size={22} color={LIME_DARK} />
                </div>
                <h4
                  style={{
                    color:      FOREST,
                    fontWeight: 700,
                    fontSize:   "clamp(0.9rem, 1.6vw, 1rem)",
                    margin:     0,
                  }}
                >
                  {benefit.title}
                </h4>
                <p
                  style={{
                    color:      MUTED,
                    fontSize:   "clamp(0.82rem, 1.5vw, 0.9rem)",
                    lineHeight: 1.65,
                    margin:     0,
                  }}
                >
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{
            display:        "flex",
            justifyContent: "center",
            marginTop:      "clamp(2.5rem, 5vw, 4rem)",
            opacity:        0.4,
          }}
        >
          <ArrowDown size={22} color={FOREST} />
        </motion.div>
      </div>
    </section>
  );
}
