"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Factory,
  Building,
  Landmark,
  PalmtreeIcon,
  Store,
  School,
  CheckCircle2,
} from "lucide-react";
import { INDUSTRIES } from "@/lib/data";

const CREAM     = "#F5F3E9";
const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const MUTED     = "#5A6B5C";
const CARD_BDR  = "#C8D9B8";

const EASE = [0.22, 1, 0.36, 1] as const;

const gridReveal = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const cardAnim = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

type IconName = "factory" | "building" | "landmark" | "palmtree" | "store" | "school";

const ICON_MAP: Record<IconName, React.ElementType> = {
  "factory":  Factory,
  "building": Building,
  "landmark": Landmark,
  "palmtree": PalmtreeIcon,
  "store":    Store,
  "school":   School,
};

function getIcon(name: string): React.ElementType {
  return ICON_MAP[name as IconName] ?? Building;
}

export default function IndustriesGrid() {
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
            textAlign:    "center",
            marginBottom: "clamp(2.5rem, 5vw, 4rem)",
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
            Sector Applications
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
            Where{" "}
            <span style={{ color: LIME_DARK }}>GEO Installations</span>{" "}
            Are Applicable
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{
              color:      MUTED,
              fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.7,
              maxWidth:   "560px",
              margin:     "1rem auto 0",
            }}
          >
            Our VAWT technology is designed for sites where conventional wind
            turbines are impractical. Each sector below represents environments
            where GEO&rsquo;s system characteristics offer a practical fit.
          </motion.p>
        </motion.div>

        {/* industry cards grid */}
        <motion.div
          variants={gridReveal}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
            gap:                 "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {INDUSTRIES.map((industry) => {
            const Icon = getIcon(industry.icon);
            return (
              <motion.div
                key={industry.id}
                variants={cardAnim}
                whileHover={{
                  borderColor: LIME,
                  boxShadow:   "0 8px 32px rgba(38,53,43,0.12)",
                }}
                style={{
                  background:    "#fff",
                  border:        `1px solid ${CARD_BDR}`,
                  borderRadius:  "16px",
                  overflow:      "hidden",
                  display:       "flex",
                  flexDirection: "column",
                  transition:    "border-color 0.25s, box-shadow 0.25s",
                }}
              >
                {/* image */}
                <div
                  style={{
                    position: "relative",
                    height:   "200px",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={industry.image ?? ""}
                    alt={industry.title}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  {/* overlay */}
                  <div
                    style={{
                      position:   "absolute",
                      inset:      0,
                      background: "linear-gradient(to bottom, transparent 50%, rgba(38,53,43,0.7) 100%)",
                    }}
                  />
                  {/* icon badge */}
                  <div
                    style={{
                      position:       "absolute",
                      top:            "1rem",
                      left:           "1rem",
                      display:        "inline-flex",
                      alignItems:     "center",
                      justifyContent: "center",
                      width:          "40px",
                      height:         "40px",
                      borderRadius:   "10px",
                      background:     "rgba(167,201,87,.85)",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    <Icon size={20} color={FOREST} />
                  </div>
                </div>

                {/* body */}
                <div
                  style={{
                    padding:       "clamp(1.25rem, 2.5vw, 1.75rem)",
                    display:       "flex",
                    flexDirection: "column",
                    gap:           "0.9rem",
                    flexGrow:      1,
                  }}
                >
                  <h3
                    style={{
                      color:      FOREST,
                      fontSize:   "clamp(1.05rem, 1.9vw, 1.2rem)",
                      fontWeight: 700,
                      margin:     0,
                      lineHeight: 1.3,
                    }}
                  >
                    {industry.title}
                  </h3>

                  <p
                    style={{
                      color:      MUTED,
                      fontSize:   "clamp(0.85rem, 1.5vw, 0.95rem)",
                      lineHeight: 1.65,
                      margin:     0,
                      flexGrow:   1,
                    }}
                  >
                    {industry.description}
                  </p>

                  {/* divider */}
                  <div style={{ height: "1px", background: CARD_BDR }} />

                  {/* use cases */}
                  <ul
                    style={{
                      listStyle: "none",
                      padding:   0,
                      margin:    0,
                      display:   "flex",
                      flexDirection: "column",
                      gap:       "0.4rem",
                    }}
                  >
                    {industry.useCases.map((uc) => (
                      <li
                        key={uc}
                        style={{
                          display:    "flex",
                          alignItems: "center",
                          gap:        "0.5rem",
                          color:      MUTED,
                          fontSize:   "clamp(0.8rem, 1.4vw, 0.88rem)",
                        }}
                      >
                        <CheckCircle2
                          size={14}
                          color={LIME_DARK}
                          style={{ flexShrink: 0 }}
                        />
                        {uc}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
