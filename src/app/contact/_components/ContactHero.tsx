"use client";

/**
 * @file app/contact/_components/ContactHero.tsx
 * @description Hero section for the /contact page.
 *
 * Forest (#26352B) background, lime (#A7C957) eyebrow, white heading.
 * Animated with Framer Motion respecting reduced-motion preference.
 * All spacing via inline clamp() — Tailwind v4 beta responsive utilities unreliable.
 */

import { motion, useReducedMotion } from "framer-motion";
import { Mail }                     from "lucide-react";

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

const staggerParent = {
  hidden:  {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

export default function ContactHero() {
  const shouldReduceMotion = useReducedMotion();

  const motionProps = shouldReduceMotion
    ? { initial: false }
    : {
        initial:  "hidden" as const,
        animate:  "visible" as const,
      };

  return (
    <section
      aria-labelledby="contact-hero-heading"
      style={{
        position:   "relative",
        background: "#26352B",
        overflow:   "hidden",
        width:      "100%",
      }}
    >
      {/* Background grid texture */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset:    0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), " +
            "linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          pointerEvents:  "none",
        }}
      />

      {/* Radial lime glow — top right */}
      <div
        aria-hidden="true"
        style={{
          position:   "absolute",
          top:        "-30%",
          right:      "-15%",
          width:      "60%",
          height:     "120%",
          background: "radial-gradient(ellipse 55% 55% at 70% 30%, rgba(167,201,87,0.14) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position:  "relative",
          zIndex:    1,
          maxWidth:  "1440px",
          margin:    "0 auto",
          padding:   "clamp(5rem, 9vw, 9rem) clamp(1.25rem, 4vw, 4rem) clamp(4rem, 7vw, 7rem)",
          textAlign: "center",
        }}
      >
        <motion.div variants={staggerParent} {...motionProps}>
          {/* Icon */}
          <motion.div variants={fadeUp}>
            <div
              style={{
                width:          "3.5rem",
                height:         "3.5rem",
                borderRadius:   "0.9rem",
                background:     "rgba(167,201,87,0.15)",
                border:         "1px solid rgba(167,201,87,0.3)",
                display:        "flex",
                alignItems:     "center",
                justifyContent: "center",
                margin:         "0 auto clamp(1rem, 1.5vw, 1.5rem)",
              }}
            >
              <Mail size={22} style={{ color: "#A7C957" }} />
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={fadeUp}
            style={{
              fontSize:      "clamp(0.65rem, 0.78vw, 0.72rem)",
              fontWeight:    700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color:         "#A7C957",
              marginBottom:  "0.75rem",
            }}
          >
            Project Enquiries
          </motion.p>

          {/* Heading */}
          <motion.h1
            id="contact-hero-heading"
            variants={fadeUp}
            style={{
              fontFamily:    "var(--font-manrope, Manrope, system-ui, sans-serif)",
              fontSize:      "clamp(2.2rem, 4.5vw, 3.5rem)",
              fontWeight:    800,
              letterSpacing: "-0.04em",
              lineHeight:    1.1,
              color:         "#ffffff",
              marginBottom:  "clamp(1rem, 1.5vw, 1.5rem)",
              maxWidth:      "720px",
              marginLeft:    "auto",
              marginRight:   "auto",
            }}
          >
            Get in Touch with&nbsp;
            <span style={{ color: "#A7C957" }}>Our Team</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeUp}
            style={{
              fontSize:   "clamp(0.95rem, 1.15vw, 1.1rem)",
              color:      "rgba(255,255,255,0.6)",
              maxWidth:   "580px",
              margin:     "0 auto",
              lineHeight: 1.65,
            }}
          >
            Share your project details below and our engineers will reach out within
            2 working days to discuss feasibility, site requirements, and next steps —
            at no obligation.
          </motion.p>

          {/* Stats strip */}
          <motion.div
            variants={fadeUp}
            style={{
              display:         "flex",
              flexWrap:        "wrap",
              justifyContent:  "center",
              gap:             "clamp(1.5rem, 3vw, 3rem)",
              marginTop:       "clamp(2rem, 3.5vw, 3.5rem)",
              paddingTop:      "clamp(1.5rem, 2.5vw, 2.5rem)",
              borderTop:       "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {[
              { value: "2 Days",   label: "Response time" },
              { value: "Free",     label: "Feasibility discussion" },
              { value: "Turnkey",  label: "Project delivery" },
            ].map(({ value, label }) => (
              <div key={label} style={{ textAlign: "center" }}>
                <p
                  style={{
                    fontFamily:  "var(--font-manrope, Manrope, system-ui, sans-serif)",
                    fontSize:    "clamp(1.3rem, 2vw, 1.8rem)",
                    fontWeight:  800,
                    color:       "#A7C957",
                    lineHeight:  1,
                    marginBottom:"0.3rem",
                  }}
                >
                  {value}
                </p>
                <p
                  style={{
                    fontSize:  "clamp(0.72rem, 0.85vw, 0.8rem)",
                    color:     "rgba(255,255,255,0.45)",
                    fontWeight:600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
