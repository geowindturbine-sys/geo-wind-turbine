"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function ResourcesCTA() {
  const reduce = useReducedMotion();

  const fadeUp = {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0  },
  };

  return (
    <section
      style={{
        backgroundColor: "#F5F3E9",
        padding:         `clamp(4rem, 10vw, 7rem) clamp(1.25rem, 5vw, 3rem)`,
      }}
    >
      <div
        style={{
          maxWidth:  "1440px",
          margin:    "0 auto",
          textAlign: "center",
        }}
      >
        {/* icon */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE }}
          style={{
            display:         "inline-flex",
            alignItems:      "center",
            justifyContent:  "center",
            width:           "clamp(3rem, 6vw, 4rem)",
            height:          "clamp(3rem, 6vw, 4rem)",
            borderRadius:    "12px",
            backgroundColor: "rgba(95,138,46,0.12)",
            border:          "1px solid rgba(95,138,46,0.25)",
            marginBottom:    "clamp(1.25rem, 3vw, 1.75rem)",
          }}
        >
          <Mail style={{ color: "#5F8A2E" }} size={24} />
        </motion.div>

        {/* eyebrow */}
        <motion.p
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.05 }}
          style={{
            color:         "#5F8A2E",
            fontSize:      "clamp(0.75rem, 1.5vw, 0.875rem)",
            fontWeight:    600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            marginBottom:  "clamp(0.75rem, 2vw, 1rem)",
          }}
        >
          Need More Information?
        </motion.p>

        {/* H2 */}
        <motion.h2
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
          style={{
            color:         "#26352B",
            fontSize:      "clamp(1.75rem, 4.5vw, 3rem)",
            fontWeight:    700,
            lineHeight:    1.15,
            letterSpacing: "-0.02em",
            marginBottom:  "clamp(1rem, 2.5vw, 1.25rem)",
          }}
        >
          Talk to Our Engineering Team
        </motion.h2>

        {/* sub-copy */}
        <motion.p
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.15 }}
          style={{
            color:     "#5A6B5C",
            fontSize:  "clamp(0.95rem, 1.8vw, 1.1rem)",
            lineHeight: 1.65,
            maxWidth:  "580px",
            margin:    "0 auto clamp(2rem, 5vw, 3rem)",
          }}
        >
          Share your site sector and project details through our enquiry form.
          Our team will review your submission and follow up with the technical
          information relevant to your site.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.2 }}
          style={{
            display:        "flex",
            flexWrap:       "wrap",
            justifyContent: "center",
            gap:            "1rem",
          }}
        >
          {/* Primary */}
          <Link
            href="/contact"
            style={{
              display:         "inline-flex",
              alignItems:      "center",
              gap:             "0.5rem",
              background:      "linear-gradient(135deg, #26352B 0%, #2F3F35 100%)",
              color:           "#F5F3E9",
              fontSize:        "clamp(0.875rem, 1.6vw, 1rem)",
              fontWeight:      600,
              padding:         "clamp(0.75rem, 2vw, 0.875rem) clamp(1.5rem, 3.5vw, 2rem)",
              borderRadius:    "9999px",
              border:          "1px solid #5F8A2E",
              textDecoration:  "none",
              transition:      "opacity 0.2s ease",
            }}
          >
            Submit an Enquiry
            <span
              style={{
                display:         "inline-flex",
                alignItems:      "center",
                justifyContent:  "center",
                width:           "1.5rem",
                height:          "1.5rem",
                borderRadius:    "9999px",
                backgroundColor: "#E8EF83",
              }}
            >
              <ArrowUpRight size={14} style={{ color: "#26352B" }} />
            </span>
          </Link>

          {/* Secondary */}
          <Link
            href="/technology"
            style={{
              display:        "inline-flex",
              alignItems:     "center",
              gap:            "0.5rem",
              color:          "#5F8A2E",
              fontSize:       "clamp(0.875rem, 1.6vw, 1rem)",
              fontWeight:     600,
              padding:        "clamp(0.75rem, 2vw, 0.875rem) clamp(1.5rem, 3.5vw, 2rem)",
              borderRadius:   "9999px",
              border:         "1px solid #5F8A2E",
              textDecoration: "none",
              transition:     "opacity 0.2s ease",
            }}
          >
            View Technology
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
