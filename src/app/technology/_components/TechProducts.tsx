"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PRODUCTS } from "@/lib/data";

const FOREST      = "#26352B";
const LIME        = "#A7C957";
const LIME_DARK   = "#5F8A2E";
const LEMON       = "#E8EF83";
const MUTED       = "#5A6B5C";
const SAGE_MID    = "#69756A";
const FOREST_CARD = "#2F3F35";
const CARD_BORDER = "#334539";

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

export default function TechProducts() {
  const reduce = useReducedMotion();

  return (
    <section
      style={{
        background: FOREST,
        padding:    `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 4vw, 4rem)`,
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
            linear-gradient(rgba(167,201,87,.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(167,201,87,.05) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          pointerEvents:  "none",
        }}
      />

      <div style={{ maxWidth: "1440px", margin: "0 auto", position: "relative" }}>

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
              color:         LIME,
              fontSize:      "clamp(0.7rem, 1.4vw, 0.78rem)",
              fontWeight:    700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom:  "0.75rem",
            }}
          >
            Product Range
          </p>
          <h2
            style={{
              color:      "#F5F3E9",
              fontSize:   "clamp(1.6rem, 4vw, 2.6rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              margin:     0,
            }}
          >
            Three Turbine Models —{" "}
            <span style={{ color: LIME }}>One Delivery System</span>
          </h2>
          <p
            style={{
              color:      SAGE_MID,
              fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.7,
              maxWidth:   "580px",
              margin:     "1rem auto 0",
            }}
          >
            GEO offers the GW-50, GW-250, and GW-1200 — each sharing the same
            helical-blade VAWT platform, specified for different site scales.
            All specifications drawn from product imagery.
          </p>
        </motion.div>

        {/* ── Product cards ── */}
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
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              variants={cardAnim}
              whileHover={{
                borderColor: LIME,
                boxShadow:   `0 8px 32px rgba(0,0,0,.35)`,
              }}
              style={{
                background:    FOREST_CARD,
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
                  height:     "clamp(180px, 22vw, 240px)",
                  background: "#1D2B23",
                  overflow:   "hidden",
                }}
              >
                <Image
                  src={product.image}
                  alt={`${product.name} vertical-axis wind turbine`}
                  fill
                  style={{ objectFit: "cover", objectPosition: "center" }}
                  sizes="(max-width: 768px) 100vw, 400px"
                />
                {/* model badge */}
                <div
                  style={{
                    position:    "absolute",
                    top:         "12px",
                    left:        "12px",
                    background:  LIME_DARK,
                    color:       "#F5F3E9",
                    fontWeight:  800,
                    fontSize:    "0.75rem",
                    letterSpacing: "0.08em",
                    padding:     "4px 10px",
                    borderRadius: "6px",
                  }}
                >
                  {product.name}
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
                <div>
                  <h3
                    style={{
                      color:      "#F5F3E9",
                      fontWeight: 700,
                      fontSize:   "clamp(1rem, 1.8vw, 1.2rem)",
                      margin:     "0 0 0.3rem",
                    }}
                  >
                    {product.name}
                  </h3>
                  <p
                    style={{
                      color:    SAGE_MID,
                      fontSize: "clamp(0.8rem, 1.4vw, 0.88rem)",
                      margin:   0,
                    }}
                  >
                    {product.tagline}
                  </p>
                </div>

                {/* specs grid */}
                <div
                  style={{
                    display:             "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap:                 "0.5rem",
                    background:          "rgba(0,0,0,.2)",
                    borderRadius:        "8px",
                    padding:             "0.85rem",
                  }}
                >
                  {product.specs.map((spec) => (
                    <div key={spec.label}>
                      <div
                        style={{
                          color:         SAGE_MID,
                          fontSize:      "0.68rem",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                          marginBottom:  "0.1rem",
                        }}
                      >
                        {spec.label}
                      </div>
                      <div
                        style={{
                          color:      LEMON,
                          fontWeight: 700,
                          fontSize:   "clamp(0.9rem, 1.6vw, 1rem)",
                        }}
                      >
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* highlights */}
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                  {product.highlights.map((h) => (
                    <li
                      key={h}
                      style={{
                        display:    "flex",
                        alignItems: "flex-start",
                        gap:        "0.5rem",
                        color:      SAGE_MID,
                        fontSize:   "clamp(0.8rem, 1.4vw, 0.88rem)",
                        lineHeight: 1.5,
                      }}
                    >
                      <CheckCircle2
                        size={15}
                        color={LIME}
                        style={{ flexShrink: 0, marginTop: "2px" }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* spec source note */}
        <motion.p
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true }}
          style={{
            color:         SAGE_MID,
            fontSize:      "0.75rem",
            textAlign:     "center",
            marginTop:     "clamp(1.5rem, 3vw, 2.5rem)",
            opacity:       0.65,
          }}
        >
          All specifications confirmed from product imagery. Contact us for site-specific configuration data.
        </motion.p>
      </div>
    </section>
  );
}
