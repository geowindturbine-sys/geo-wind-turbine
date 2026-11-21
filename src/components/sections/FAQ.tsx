"use client";

/**
 * FAQ.tsx — Frequently Asked Questions
 *
 * Design: Warm cream (#F5F3E9) background, centered editorial header,
 * pill-shaped category filters, separate white accordion cards.
 * Preserves all FAQ content, category logic, and single-open accordion behaviour.
 */

import { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/data";

// ── Tokens ────────────────────────────────────────────────────────────────────

const CREAM      = "#F5F3E9";
const FOREST     = "#26352B";
const LIME       = "#A7C957";
const LIME_DARK  = "#5F8A2E";
const MUTED      = "#5A6B5C";
const SAGE_MID   = "#69756A";
const CARD_BG    = "#FFFFFF";
const CARD_BORDER = "#C8D9B8";
const ICON_BG    = "#E8EEE2";

// ── Category logic ────────────────────────────────────────────────────────────

function useCategories(items: typeof FAQ_ITEMS) {
  return useMemo(() => {
    const cats = items
      .map((i) => i.category)
      .filter((c): c is string => Boolean(c));
    return ["All", ...Array.from(new Set(cats))];
  }, [items]);
}

// ── Animation variants ────────────────────────────────────────────────────────

const headerReveal = {
  hidden:  { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function FAQ() {
  const shouldReduceMotion = useReducedMotion();
  const viewport = { once: true, margin: "0px 0px -60px 0px" };

  const categories = useCategories(FAQ_ITEMS);
  const [active, setActive] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const filtered = useMemo(
    () => (active === "All" ? FAQ_ITEMS : FAQ_ITEMS.filter((f) => f.category === active)),
    [active],
  );

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      style={{
        background:    CREAM,
        overflowX:     "hidden",
        paddingTop:    "clamp(5rem, 8vw, 9rem)",
        paddingBottom: "clamp(5rem, 8vw, 9rem)",
      }}
    >
      {/* Outer container — matches WhyUs / ProjectSolutions / HowItWorks */}
      <div
        className="mx-auto w-full max-w-[1440px]"
        style={{
          paddingLeft:  "clamp(1.5rem, 5vw, 4rem)",
          paddingRight: "clamp(1.5rem, 5vw, 4rem)",
        }}
      >

        {/* ── Centered editorial header ─────────────────────────────────── */}
        <div
          className="flex flex-col items-center text-center"
          style={{ marginBottom: "clamp(2.5rem, 4vw, 4rem)" }}
        >
          <motion.div
            variants={shouldReduceMotion ? undefined : headerReveal}
            initial={shouldReduceMotion ? undefined : "hidden"}
            whileInView="visible"
            viewport={viewport}
            className="mb-6 inline-flex items-center gap-3"
          >
            <span className="h-px w-10" style={{ background: LIME }} />
            <span
              className="font-bold uppercase"
              style={{
                color: SAGE_MID,
                fontSize: "clamp(0.65rem, 0.8vw, 0.75rem)",
                letterSpacing: "0.22em",
              }}
            >
              FAQ
            </span>
            <span className="h-px w-10" style={{ background: LIME }} />
          </motion.div>

          <motion.h2
            id="faq-heading"
            variants={shouldReduceMotion ? undefined : headerReveal}
            initial={shouldReduceMotion ? undefined : "hidden"}
            whileInView="visible"
            viewport={viewport}
            className="font-extrabold leading-[1.07]"
            style={{
              color: FOREST,
              fontSize: "clamp(2.3rem, 4.2vw, 3.5rem)",
              letterSpacing: "-0.055em",
            }}
          >
            Common{" "}
            <span style={{ color: LIME_DARK }}>Questions</span>
          </motion.h2>

          <motion.p
            variants={shouldReduceMotion ? undefined : headerReveal}
            initial={shouldReduceMotion ? undefined : "hidden"}
            whileInView="visible"
            viewport={viewport}
            className="mt-5 leading-[1.85]"
            style={{
              color: MUTED,
              fontSize: "clamp(0.95rem, 1.2vw, 1.1rem)",
              maxWidth: "520px",
            }}
          >
            Everything you need to know before beginning your wind energy project.
          </motion.p>

          {/* ── Category pill filters ─────────────────────────────────────── */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
              delay: 0.2,
            }}
            className="mt-10 flex flex-wrap justify-center gap-2.5"
            role="group"
            aria-label="Filter by category"
          >
            {categories.map((cat) => {
              const isActive = cat === active;
              return (
                <button
                  key={cat}
                  onClick={() => { setActive(cat); setOpenId(null); }}
                  className="transition-all duration-200"
                  style={{
                    background:   isActive ? FOREST : CARD_BG,
                    color:        isActive ? "#FFFFFF" : FOREST,
                    border:       `1.5px solid ${isActive ? FOREST : CARD_BORDER}`,
                    borderRadius: "9999px",
                    padding:      "0.5rem 1.25rem",
                    fontSize:     "clamp(0.72rem, 0.88vw, 0.82rem)",
                    fontWeight:   600,
                    lineHeight:   1,
                    cursor:       "pointer",
                    whiteSpace:   "nowrap",
                  }}
                  aria-pressed={isActive}
                >
                  {cat}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* ── Accordion list ────────────────────────────────────────────── */}
        <div
          style={{ maxWidth: "860px", marginLeft: "auto", marginRight: "auto" }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="flex flex-col gap-3"
            >
              {filtered.map((item, i) => {
                const isOpen = openId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                      delay: i * 0.05,
                    }}
                    style={{
                      background:   CARD_BG,
                      border:       `1px solid ${isOpen ? LIME : CARD_BORDER}`,
                      borderRadius: "16px",
                      overflow:     "hidden",
                      boxShadow:    isOpen
                        ? "0 8px 32px rgba(38,53,43,0.08)"
                        : "0 2px 10px rgba(38,53,43,0.05)",
                      transition:   "border-color 0.25s, box-shadow 0.25s",
                    }}
                    onMouseEnter={(e) => {
                      if (!isOpen) {
                        (e.currentTarget as HTMLDivElement).style.borderColor = CARD_BORDER;
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 4px 20px rgba(38,53,43,0.08)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isOpen) {
                        (e.currentTarget as HTMLDivElement).style.borderColor = CARD_BORDER;
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 10px rgba(38,53,43,0.05)";
                      }
                    }}
                  >
                    {/* Question row */}
                    <button
                      type="button"
                      onClick={() => toggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      className="flex w-full items-center justify-between gap-4 text-left"
                      style={{ padding: "1.5rem 1.75rem" }}
                    >
                      <span
                        className="font-bold leading-snug"
                        style={{
                          color:      FOREST,
                          fontSize:   "clamp(0.9rem, 1.1vw, 1.05rem)",
                          fontFamily: "var(--font-manrope,'Manrope',system-ui,sans-serif)",
                        }}
                      >
                        {item.question}
                      </span>
                      <span
                        className="flex shrink-0 items-center justify-center transition-all duration-300"
                        style={{
                          width:        "2rem",
                          height:       "2rem",
                          borderRadius: "50%",
                          background:   isOpen ? FOREST : ICON_BG,
                          transform:    isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                        aria-hidden="true"
                      >
                        <ChevronDown
                          size={15}
                          strokeWidth={2.5}
                          style={{ color: isOpen ? "#FFFFFF" : MUTED }}
                        />
                      </span>
                    </button>

                    {/* Answer panel */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-answer-${item.id}`}
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
                          }}
                          style={{ overflow: "hidden" }}
                        >
                          <div
                            style={{
                              borderTop:   `1px solid ${CARD_BORDER}`,
                              padding:     "1.25rem 1.75rem 1.75rem",
                            }}
                          >
                            <p
                              style={{
                                color:      MUTED,
                                fontSize:   "clamp(0.85rem, 1.05vw, 1rem)",
                                lineHeight: 1.85,
                                fontFamily: "var(--font-dmsans,'DM Sans',system-ui,sans-serif)",
                                margin:     0,
                              }}
                            >
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
