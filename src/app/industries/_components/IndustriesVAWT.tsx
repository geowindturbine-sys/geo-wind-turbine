"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Wind, VolumeX, Compass, Settings2 } from "lucide-react";

const FOREST    = "#26352B";
const LIME      = "#A7C957";
const LIME_DARK = "#5F8A2E";
const LEMON     = "#E8EF83";
const SAGE_MID  = "#69756A";
const DARK_CARD = "#2F3F35";

const EASE = [0.22, 1, 0.36, 1] as const;

const gridReveal = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
};
const cardAnim = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const TRAITS = [
  {
    icon:        Wind,
    title:       "Operates at Low Wind Speeds",
    description:
      "Built-environment and industrial sites often experience wind speeds below what conventional turbines require. GEO's VAWT design is engineered to generate at wind speeds where horizontal-axis turbines do not operate.",
  },
  {
    icon:        VolumeX,
    title:       "Near-Silent in Occupied Sites",
    description:
      "The helical blade geometry minimises aerodynamic noise, making the technology appropriate for occupied premises, urban rooftops, and commercial sites where acoustic performance matters.",
  },
  {
    icon:        Compass,
    title:       "No Yaw Tracking Required",
    description:
      "The vertical-axis design captures wind from all directions without mechanical yaw adjustment, simplifying installation and operation in environments where wind direction varies or structures create turbulence.",
  },
  {
    icon:        Settings2,
    title:       "Accessible Ground-Level Maintenance",
    description:
      "The generator is housed at ground level, reducing the need for elevated access equipment and simplifying scheduled servicing in busy industrial and commercial environments.",
  },
];

export default function IndustriesVAWT() {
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
            Why VAWT for Built Environments
          </motion.p>
          <motion.h2
            variants={fadeUp}
            style={{
              color:      "#F5F3E9",
              fontSize:   "clamp(1.6rem, 4vw, 2.8rem)",
              fontWeight: 800,
              lineHeight: 1.15,
              margin:     "0 auto",
              maxWidth:   "680px",
            }}
          >
            Characteristics That Suit{" "}
            <span style={{ color: LIME }}>Industrial and Urban Sites</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            style={{
              color:      SAGE_MID,
              fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.7,
              maxWidth:   "580px",
              margin:     "1rem auto 0",
            }}
          >
            Conventional turbines were designed for open land and high mast
            heights. GEO&rsquo;s vertical-axis design has characteristics that
            make it more applicable to the site types listed above.
          </motion.p>
        </motion.div>

        {/* traits grid */}
        <motion.div
          variants={gridReveal}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap:                 "clamp(1rem, 2vw, 1.5rem)",
          }}
        >
          {TRAITS.map(({ icon: Icon, title, description }, idx) => (
            <motion.div
              key={title}
              variants={cardAnim}
              whileHover={{
                borderColor: LIME,
                boxShadow:   "0 8px 32px rgba(0,0,0,0.25)",
              }}
              style={{
                background:    DARK_CARD,
                border:        "1px solid rgba(167,201,87,.18)",
                borderRadius:  "16px",
                padding:       "clamp(1.25rem, 2.5vw, 2rem)",
                display:       "flex",
                flexDirection: "column",
                gap:           "1rem",
                transition:    "border-color 0.25s, box-shadow 0.25s",
              }}
            >
              {/* number + icon */}
              <div
                style={{
                  display:        "flex",
                  alignItems:     "center",
                  justifyContent: "space-between",
                }}
              >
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
                  <Icon size={22} color={LIME} />
                </div>
              </div>

              <h3
                style={{
                  color:      LEMON,
                  fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
                  fontWeight: 700,
                  margin:     0,
                  lineHeight: 1.3,
                }}
              >
                {title}
              </h3>

              <p
                style={{
                  color:      SAGE_MID,
                  fontSize:   "clamp(0.85rem, 1.5vw, 0.95rem)",
                  lineHeight: 1.65,
                  margin:     0,
                  flexGrow:   1,
                }}
              >
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
