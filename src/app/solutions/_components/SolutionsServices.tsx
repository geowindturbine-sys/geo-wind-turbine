"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  DraftingCompass,
  MapPin,
  HardHat,
  Zap,
  Wrench,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_SOLUTIONS } from "@/lib/data";

const CREAM     = "#F5F3E9";
const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const MUTED     = "#5A6B5C";
const CARD_BDR  = "#C8D9B8";

const EASE = [0.22, 1, 0.36, 1] as const;

const gridReveal = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};
const cardAnim = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

type IconName =
  | "cpu"
  | "drafting-compass"
  | "map-pin"
  | "hard-hat"
  | "zap"
  | "wrench"
  | "check-circle"
  | "shield-check";

const ICON_MAP: Record<IconName, React.ElementType> = {
  "cpu":              Cpu,
  "drafting-compass": DraftingCompass,
  "map-pin":          MapPin,
  "hard-hat":         HardHat,
  "zap":              Zap,
  "wrench":           Wrench,
  "check-circle":     CheckCircle2,
  "shield-check":     ShieldCheck,
};

function getIcon(name: string): React.ElementType {
  return ICON_MAP[name as IconName] ?? Cpu;
}

export default function SolutionsServices() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        background: CREAM,
        padding:    `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 4vw, 4rem)`,
      }}
    >
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
        {/* header */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          style={{
            textAlign:     "center",
            marginBottom:  "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          <motion.p
            variants={fadeUp}
            style={{
              color:         LIME_DARK,
              fontSize:      "clamp(0.7rem, 1.5vw, 0.8rem)",
              fontWeight:    700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom:  "0.75rem",
            }}
          >
            What We Deliver
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{
              color:      FOREST,
              fontSize:   "clamp(1.6rem, 4vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              margin:     "0 auto",
              maxWidth:   "680px",
            }}
          >
            Eight Services.{" "}
            <span style={{ color: LIME_DARK }}>One Project Team.</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{
              color:     MUTED,
              fontSize:  "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.7,
              marginTop: "1rem",
              maxWidth:  "560px",
              margin:    "1rem auto 0",
            }}
          >
            GEO coordinates every discipline in-house, so project owners work
            with a single team across the full project lifecycle.
          </motion.p>
        </motion.div>

        {/* services grid */}
        <motion.div
          variants={gridReveal}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
            gap:                 "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {PROJECT_SOLUTIONS.map((item, idx) => {
            const Icon = getIcon(item.icon);
            return (
              <motion.div
                key={item.title}
                variants={cardAnim}
                whileHover={{
                  borderColor: LIME,
                  boxShadow:   "0 8px 32px rgba(38,53,43,0.12)",
                }}
                style={{
                  background:   "#fff",
                  border:       `1px solid ${CARD_BDR}`,
                  borderRadius: "16px",
                  padding:      "clamp(1.25rem, 2.5vw, 2rem)",
                  display:      "flex",
                  flexDirection: "column",
                  gap:          "1rem",
                  transition:   "border-color 0.25s, box-shadow 0.25s",
                }}
              >
                {/* number + icon row */}
                <div
                  style={{
                    display:        "flex",
                    alignItems:     "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      color:      CARD_BDR,
                      fontWeight: 800,
                      fontSize:   "clamp(1.6rem, 3vw, 2rem)",
                      lineHeight: 1,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div
                    style={{
                      display:        "inline-flex",
                      alignItems:     "center",
                      justifyContent: "center",
                      width:          "44px",
                      height:         "44px",
                      borderRadius:   "12px",
                      background:     "rgba(167,201,87,.12)",
                    }}
                  >
                    <Icon size={22} color={LIME_DARK} />
                  </div>
                </div>

                {/* title */}
                <h3
                  style={{
                    color:      FOREST,
                    fontSize:   "clamp(1rem, 1.8vw, 1.15rem)",
                    fontWeight: 700,
                    margin:     0,
                    lineHeight: 1.3,
                  }}
                >
                  {item.title}
                </h3>

                {/* description */}
                <p
                  style={{
                    color:      MUTED,
                    fontSize:   "clamp(0.85rem, 1.5vw, 0.95rem)",
                    lineHeight: 1.65,
                    margin:     0,
                    flexGrow:   1,
                  }}
                >
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
