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
      {/* FAQPage structured data for Google rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type":    "FAQPage",
            "mainEntity": [
              {
                "@type":          "Question",
                "name":           "What type of wind turbine does GEO use?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "GEO Wind Turbine produces vertical-axis wind turbines (VAWTs) with a helical blade geometry. Unlike the three-blade horizontal-axis turbines commonly associated with wind farms, our design rotates around a vertical shaft, capturing wind from any direction without yaw adjustment."
                }
              },
              {
                "@type":          "Question",
                "name":           "What wind speed is required to generate power?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "Our turbines are engineered to begin generating at low wind speeds — the GW-50 and GW-250 models have a cut-in speed of 2 m/s. This makes them viable in locations and built environments where conventional turbines would not operate effectively."
                }
              },
              {
                "@type":          "Question",
                "name":           "How much noise do the turbines produce?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "The helical blade design significantly reduces aerodynamic noise compared with conventional turbines. Our units are suitable for deployment in occupied and urban environments. Specific acoustic performance data is available upon request for site planning purposes."
                }
              },
              {
                "@type":          "Question",
                "name":           "What sites are suitable for a GEO installation?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "Our turbines are designed for rooftops, industrial campuses, perimeter fencing lines, and open ground. A site assessment determines wind resource adequacy, structural suitability, and grid connection options. We work across manufacturing, commercial, hospitality, and institutional sectors."
                }
              },
              {
                "@type":          "Question",
                "name":           "Do you handle the entire project, or just the turbine supply?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "We offer complete project delivery — from initial consultation and site assessment through engineering, civil works, electrical integration, installation, and commissioning. We also provide ongoing maintenance and monitoring. Clients can engage us for the full scope or for specific services."
                }
              },
              {
                "@type":          "Question",
                "name":           "What approvals or permits are typically required?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "Requirements vary by location, building type, and installation size. Our engineering and planning phase includes regulatory pre-screening, and we support clients through the documentation required for local authority and utility approvals."
                }
              },
              {
                "@type":          "Question",
                "name":           "What is the typical project timeline from enquiry to commissioning?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "Project timelines depend on site complexity, approval processes, and civil works requirements. We provide indicative schedules during the site assessment phase once scope is confirmed."
                }
              },
              {
                "@type":          "Question",
                "name":           "Can the system connect to the grid or operate off-grid?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "Both configurations are supported. Grid-tie installations feed surplus generation into the network, while off-grid or hybrid systems can be paired with battery storage for energy resilience. The appropriate configuration is determined during the engineering phase."
                }
              },
              {
                "@type":          "Question",
                "name":           "What maintenance does a GEO turbine require?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "The ground-level generator placement simplifies access and reduces maintenance complexity compared with nacelle-mounted designs. We offer scheduled inspection programmes and remote monitoring, with our technical team available for responsive support."
                }
              },
              {
                "@type":          "Question",
                "name":           "What monitoring options are available?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "Our installations can be equipped with remote monitoring systems that provide real-time generation data and performance alerts. Monitoring options are discussed during the project scoping phase."
                }
              },
              {
                "@type":          "Question",
                "name":           "How do I begin a project enquiry?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text":  "Complete the enquiry form on this page with your project details — site location, estimated energy requirement, and industry sector. Our team will review your submission and contact you to arrange an initial consultation."
                }
              }
            ]
          })
        }}
      />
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
