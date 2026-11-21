"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/data";
import type { FAQItem } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

// Group FAQ items by category
const CATEGORIES: string[] = Array.from(new Set(FAQ_ITEMS.map((f) => f.category))).filter((c): c is string => c !== undefined);
const GROUPED: Record<string, FAQItem[]> = {} as Record<string, FAQItem[]>;
CATEGORIES.forEach((cat) => {
  GROUPED[cat] = FAQ_ITEMS.filter((f) => f.category === cat);
});

function AccordionItem({ item, isOpen, onToggle }: {
  item:     FAQItem;
  isOpen:   boolean;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      style={{
        borderBottom: "1px solid #C8D9B8",
      }}
    >
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        style={{
          width:          "100%",
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          gap:            "1rem",
          padding:        "clamp(1rem, 2.5vw, 1.25rem) 0",
          background:     "none",
          border:         "none",
          cursor:         "pointer",
          textAlign:      "left",
        }}
      >
        <span
          style={{
            color:      "#26352B",
            fontSize:   "clamp(0.9rem, 1.8vw, 1.05rem)",
            fontWeight: 600,
            lineHeight: 1.4,
          }}
        >
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: reduce ? 0 : 0.3, ease: EASE }}
          style={{ flexShrink: 0 }}
        >
          <ChevronDown size={20} style={{ color: "#5F8A2E" }} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="answer"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            style={{ overflow: "hidden" }}
          >
            <p
              style={{
                color:         "#5A6B5C",
                fontSize:      "clamp(0.875rem, 1.6vw, 1rem)",
                lineHeight:    1.7,
                paddingBottom: "clamp(1rem, 2.5vw, 1.25rem)",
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

export default function ResourcesFAQ() {
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>(CATEGORIES[0] ?? "Technology");

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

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
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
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
              color:         "#5F8A2E",
              fontSize:      "clamp(0.75rem, 1.5vw, 0.875rem)",
              fontWeight:    600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              marginBottom:  "clamp(0.75rem, 2vw, 1rem)",
            }}
          >
            Frequently Asked Questions
          </p>
          <h2
            style={{
              color:         "#26352B",
              fontSize:      "clamp(1.75rem, 4.5vw, 3rem)",
              fontWeight:    700,
              lineHeight:    1.15,
              letterSpacing: "-0.02em",
              marginBottom:  "clamp(1rem, 2.5vw, 1.25rem)",
            }}
          >
            Answers to Common Project Questions
          </h2>
          <p
            style={{
              color:     "#5A6B5C",
              fontSize:  "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.65,
              maxWidth:  "620px",
              margin:    "0 auto",
            }}
          >
            Covering technology, installation, financial considerations, and ongoing maintenance.
          </p>
        </motion.div>

        {/* category tabs */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
          style={{
            display:        "flex",
            flexWrap:       "wrap",
            justifyContent: "center",
            gap:            "0.5rem",
            marginBottom:   "clamp(2rem, 5vw, 3rem)",
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => { setActiveTab(cat as string); setOpenId(null); }}
              style={{
                padding:         "0.5rem 1.25rem",
                borderRadius:    "9999px",
                border:          `1px solid ${activeTab === cat ? "#5F8A2E" : "#C8D9B8"}`,
                backgroundColor: activeTab === cat ? "#5F8A2E" : "transparent",
                color:           activeTab === cat ? "#F5F3E9" : "#5A6B5C",
                fontSize:        "clamp(0.8rem, 1.4vw, 0.9rem)",
                fontWeight:      activeTab === cat ? 600 : 400,
                cursor:          "pointer",
                transition:      "all 0.2s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* accordion */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.15 }}
          style={{
            maxWidth:        "800px",
            margin:          "0 auto",
            backgroundColor: "#FFFFFF",
            borderRadius:    "16px",
            padding:         "clamp(1.5rem, 4vw, 2.5rem)",
            border:          "1px solid #C8D9B8",
            boxShadow:       "0 2px 16px rgba(38,53,43,0.06)",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={reduce ? false : { opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              {(GROUPED[activeTab] ?? []).map((item) => (
                <AccordionItem
                  key={item.id}
                  item={item}
                  isOpen={openId === item.id}
                  onToggle={() => toggle(item.id)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
