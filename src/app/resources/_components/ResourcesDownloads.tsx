"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FileText, AlertTriangle } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const SPEC_SHEETS = [
  {
    id:      "gw-50-spec",
    model:   "GW-50",
    label:   "Compact Configuration",
    desc:    "50 W VAWT — rooftop and urban deployments",
  },
  {
    id:      "gw-250-spec",
    model:   "GW-250",
    label:   "Commercial Configuration",
    desc:    "250 W VAWT — commercial campus and campus sites",
  },
  {
    id:      "gw-1200-spec",
    model:   "GW-1200",
    label:   "Industrial Configuration",
    desc:    "1.2 kW VAWT — large industrial and infrastructure sites",
  },
];

export default function ResourcesDownloads() {
  const reduce = useReducedMotion();

  const fadeUp = {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0  },
  };

  return (
    <section
      style={{
        backgroundColor: "#26352B",
        padding:         `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 5vw, 3rem)`,
        position:        "relative",
        overflow:        "hidden",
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

      <div style={{ position: "relative", maxWidth: "1440px", margin: "0 auto" }}>
        {/* header */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE }}
          style={{ textAlign: "center", marginBottom: "clamp(2.5rem, 6vw, 4rem)" }}
        >
          <p
            style={{
              color:         "#A7C957",
              fontSize:      "clamp(0.75rem, 1.5vw, 0.875rem)",
              fontWeight:    600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom:  "clamp(0.75rem, 2vw, 1rem)",
            }}
          >
            Technical Documents
          </p>
          <h2
            style={{
              color:         "#F5F3E9",
              fontSize:      "clamp(1.75rem, 4.5vw, 3rem)",
              fontWeight:    700,
              lineHeight:    1.15,
              letterSpacing: "-0.02em",
              marginBottom:  "clamp(1rem, 2.5vw, 1.25rem)",
            }}
          >
            Turbine Specification Sheets
          </h2>
          <p
            style={{
              color:     "#C8D9B8",
              fontSize:  "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.65,
              maxWidth:  "580px",
              margin:    "0 auto",
            }}
          >
            Downloadable datasheets for each turbine configuration. Contact us to request the latest documents.
          </p>
        </motion.div>

        {/* pending notice */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.05 }}
          style={{
            display:        "flex",
            alignItems:     "center",
            gap:            "0.75rem",
            backgroundColor: "rgba(232,239,131,0.1)",
            border:         "1px solid rgba(232,239,131,0.25)",
            borderRadius:   "10px",
            padding:        "1rem 1.25rem",
            marginBottom:   "clamp(2rem, 5vw, 3rem)",
            maxWidth:       "700px",
            margin:         `0 auto clamp(2rem, 5vw, 3rem)`,
          }}
        >
          <AlertTriangle size={18} style={{ color: "#E8EF83", flexShrink: 0 }} />
          <p style={{ color: "#E8EF83", fontSize: "clamp(0.8rem, 1.5vw, 0.9rem)", lineHeight: 1.5 }}>
            Specification sheets are under preparation. Use the enquiry form below or contact us directly to request the latest datasheet for your project.
          </p>
        </motion.div>

        {/* cards */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap:                 "clamp(1rem, 2.5vw, 1.5rem)",
          }}
        >
          {SPEC_SHEETS.map((sheet, i) => (
            <motion.div
              key={sheet.id}
              variants={fadeUp}
              initial={reduce ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: EASE, delay: 0.1 + i * 0.08 }}
              style={{
                backgroundColor: "#2F3F35",
                borderRadius:    "16px",
                border:          "1px solid rgba(200,217,184,0.15)",
                padding:         "clamp(1.5rem, 3vw, 2rem)",
                display:         "flex",
                flexDirection:   "column",
                gap:             "1rem",
              }}
            >
              {/* icon */}
              <div
                style={{
                  width:           "2.75rem",
                  height:          "2.75rem",
                  borderRadius:    "10px",
                  backgroundColor: "rgba(167,201,87,0.15)",
                  border:          "1px solid rgba(167,201,87,0.25)",
                  display:         "flex",
                  alignItems:      "center",
                  justifyContent:  "center",
                  flexShrink:      0,
                }}
              >
                <FileText size={18} style={{ color: "#A7C957" }} />
              </div>

              {/* model badge */}
              <div>
                <span
                  style={{
                    display:         "inline-block",
                    backgroundColor: "rgba(167,201,87,0.15)",
                    color:           "#A7C957",
                    fontSize:        "0.7rem",
                    fontWeight:      700,
                    letterSpacing:   "0.1em",
                    textTransform:   "uppercase",
                    padding:         "0.2rem 0.6rem",
                    borderRadius:    "9999px",
                    marginBottom:    "0.5rem",
                  }}
                >
                  {sheet.model}
                </span>
                <p
                  style={{
                    color:      "#F5F3E9",
                    fontSize:   "clamp(0.95rem, 1.8vw, 1.05rem)",
                    fontWeight: 600,
                    lineHeight: 1.35,
                  }}
                >
                  {sheet.label}
                </p>
              </div>

              <p
                style={{
                  color:      "#69756A",
                  fontSize:   "clamp(0.8rem, 1.5vw, 0.9rem)",
                  lineHeight: 1.6,
                  flexGrow:   1,
                }}
              >
                {sheet.desc}
              </p>

              {/* pending badge */}
              <div
                style={{
                  borderTop:  "1px solid rgba(200,217,184,0.1)",
                  paddingTop: "1rem",
                }}
              >
                <span
                  style={{
                    display:         "inline-block",
                    backgroundColor: "rgba(232,239,131,0.1)",
                    color:           "#E8EF83",
                    fontSize:        "0.75rem",
                    fontWeight:      500,
                    padding:         "0.25rem 0.75rem",
                    borderRadius:    "9999px",
                    border:          "1px solid rgba(232,239,131,0.2)",
                  }}
                >
                  Available on request
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
