"use client";

/**
 * @file app/contact/_components/ContactFAQ.tsx
 * @description FAQ strip for the /contact page — 4 enquiry-process questions.
 *
 * Cream (#F5F3E9) background, forest text. Accordion pattern with Framer Motion.
 * Questions drawn from FAQ_ITEMS (faq-05, faq-06, faq-07, faq-11) in data.ts.
 * All spacing via inline clamp() — Tailwind v4 beta unreliable for layout.
 */

import { useState }                       from "react";
import { motion, AnimatePresence,
         useReducedMotion }               from "framer-motion";
import { ChevronDown }                    from "lucide-react";

interface FAQItem {
  question: string;
  answer:   string;
}

// Subset of FAQ_ITEMS relevant to the enquiry process
const CONTACT_FAQS: FAQItem[] = [
  {
    question: "Do you handle the entire project, or just the turbine supply?",
    answer:
      "GEO Wind Turbine offers complete project delivery — from initial consultation and site assessment through engineering, civil works, electrical integration, installation, and commissioning. Ongoing maintenance and monitoring are also available. Clients can engage us for the full scope or for specific services.",
  },
  {
    question: "What approvals or permits are typically required?",
    answer:
      "Requirements vary by location, building type, and installation size. Our engineering and planning phase includes regulatory pre-screening, and we support clients through the documentation required for local authority and utility approvals.",
  },
  {
    question: "What is the typical project timeline from enquiry to commissioning?",
    answer:
      "Project timelines depend on site complexity, approval processes, and civil works requirements. We provide indicative schedules during the site assessment phase once scope is confirmed.",
  },
  {
    question: "How do I begin a project enquiry?",
    answer:
      "Complete the enquiry form above with your project details — site location, estimated energy requirement, and industry sector. Our team will review your submission and contact you to arrange an initial consultation.",
  },
];

function FAQAccordionItem({
  item,
  index,
  isOpen,
  onToggle,
  reduceMotion,
}: {
  item:        FAQItem;
  index:       number;
  isOpen:      boolean;
  onToggle:    () => void;
  reduceMotion:boolean | null;
}) {
  return (
    <div
      style={{
        borderBottom: "1px solid #C8D9B8",
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`contact-faq-answer-${index}`}
        style={{
          width:          "100%",
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          gap:            "1rem",
          padding:        "clamp(1rem, 1.5vw, 1.4rem) 0",
          background:     "none",
          border:         "none",
          cursor:         "pointer",
          textAlign:      "left",
        }}
      >
        <span
          style={{
            fontFamily:  "var(--font-manrope, Manrope, system-ui, sans-serif)",
            fontSize:    "clamp(0.9rem, 1.05vw, 1rem)",
            fontWeight:  700,
            color:       "#26352B",
            lineHeight:  1.4,
          }}
        >
          {item.question}
        </span>
        <motion.span
          animate={reduceMotion ? {} : { rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          style={{
            flexShrink:0,
            display:   "flex",
          }}
        >
          <ChevronDown
            size={18}
            style={{ color: isOpen ? "#5F8A2E" : "#69756A" }}
          />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`contact-faq-answer-${index}`}
            key="answer"
            initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                fontSize:    "clamp(0.85rem, 1vw, 0.95rem)",
                color:       "#5A6B5C",
                lineHeight:  1.7,
                paddingBottom:"clamp(1rem, 1.5vw, 1.4rem)",
              }}
            >
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactFAQ() {
  const shouldReduceMotion         = useReducedMotion();
  const [openIndex, setOpenIndex]  = useState<number | null>(null);

  const toggle = (i: number) =>
    setOpenIndex((prev) => (prev === i ? null : i));

  const motionProps = shouldReduceMotion
    ? { initial: false }
    : {
        initial:    "hidden" as const,
        whileInView:"visible" as const,
        viewport:   { once: true, margin: "0px 0px -60px 0px" },
      };

  const sectionReveal = {
    hidden:  { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      aria-labelledby="contact-faq-heading"
      style={{
        background: "#F5F3E9",
        width:      "100%",
      }}
    >
      <div
        style={{
          maxWidth: "1440px",
          margin:   "0 auto",
          padding:  "clamp(4rem, 7vw, 7rem) clamp(1.25rem, 4vw, 4rem)",
        }}
      >
        {/* Header */}
        <motion.div
          variants={sectionReveal}
          {...motionProps}
          style={{ marginBottom: "clamp(2rem, 3.5vw, 3.5rem)", textAlign: "center" }}
        >
          <span
            style={{
              display:       "inline-block",
              fontSize:      "clamp(0.65rem, 0.78vw, 0.72rem)",
              fontWeight:    700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color:         "#5F8A2E",
              marginBottom:  "0.75rem",
            }}
          >
            Common Questions
          </span>
          <h2
            id="contact-faq-heading"
            style={{
              fontFamily:    "var(--font-manrope, Manrope, system-ui, sans-serif)",
              fontSize:      "clamp(1.7rem, 2.8vw, 2.4rem)",
              fontWeight:    800,
              letterSpacing: "-0.04em",
              lineHeight:    1.15,
              color:         "#26352B",
            }}
          >
            About the Enquiry Process
          </h2>
        </motion.div>

        {/* Accordion — constrained width for readability */}
        <motion.div
          variants={sectionReveal}
          {...motionProps}
          style={{
            maxWidth:   "760px",
            marginLeft: "auto",
            marginRight:"auto",
          }}
        >
          {CONTACT_FAQS.map((item, i) => (
            <FAQAccordionItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => toggle(i)}
              reduceMotion={shouldReduceMotion}
            />
          ))}
        </motion.div>

        {/* Bottom CTA nudge */}
        <motion.p
          variants={sectionReveal}
          {...motionProps}
          style={{
            marginTop:  "clamp(2rem, 3vw, 3rem)",
            textAlign:  "center",
            fontSize:   "clamp(0.82rem, 0.95vw, 0.9rem)",
            color:      "#69756A",
          }}
        >
          Have a question not answered here?{" "}
          <a
            href="#enquiry"
            style={{
              color:          "#5F8A2E",
              fontWeight:     600,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            Use the form above
          </a>{" "}
          and our team will get back to you.
        </motion.p>
      </div>
    </section>
  );
}
