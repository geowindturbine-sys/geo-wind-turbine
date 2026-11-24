"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ARTICLES } from "@/lib/articles";

const EASE = [0.22, 1, 0.36, 1] as const;

function ArticleCard({ article, index }: { article: typeof ARTICLES[0]; index: number }) {
  const reduce = useReducedMotion();

  const fadeUp = {
    hidden:  { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0  },
  };

  return (
    <motion.article
      variants={fadeUp}
      initial={reduce ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: EASE, delay: index * 0.1 }}
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius:    "16px",
        border:          "1px solid #C8D9B8",
        padding:         "clamp(1.5rem, 3vw, 2rem)",
        display:         "flex",
        flexDirection:   "column",
        gap:             "1rem",
        boxShadow:       "0 2px 16px rgba(38,53,43,0.06)",
        transition:      "box-shadow 0.25s ease, transform 0.25s ease",
      }}
      whileHover={reduce ? {} : {
        y:          -4,
        boxShadow:  "0 8px 32px rgba(38,53,43,0.12)",
      }}
    >
      {/* Category tag */}
      <div>
        <span
          style={{
            display:         "inline-block",
            padding:         "0.25rem 0.75rem",
            borderRadius:    "9999px",
            backgroundColor: "rgba(95,138,46,0.1)",
            border:          "1px solid rgba(95,138,46,0.25)",
            color:           "#5F8A2E",
            fontSize:        "0.75rem",
            fontWeight:      600,
            letterSpacing:   "0.08em",
            textTransform:   "uppercase",
          }}
        >
          {article.category}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          color:         "#26352B",
          fontSize:      "clamp(1.05rem, 2vw, 1.2rem)",
          fontWeight:    700,
          lineHeight:    1.3,
          letterSpacing: "-0.01em",
        }}
      >
        {article.title}
      </h3>

      {/* Excerpt */}
      <p
        style={{
          color:      "#5A6B5C",
          fontSize:   "clamp(0.875rem, 1.6vw, 0.95rem)",
          lineHeight: 1.65,
          flexGrow:   1,
        }}
      >
        {article.excerpt}
      </p>

      {/* Footer row */}
      <div
        style={{
          display:        "flex",
          alignItems:     "center",
          justifyContent: "space-between",
          paddingTop:     "0.75rem",
          borderTop:      "1px solid #C8D9B8",
          gap:            "0.5rem",
        }}
      >
        <span
          style={{
            color:    "#5A6B5C",
            fontSize: "0.8rem",
          }}
        >
          {article.readTime}
        </span>

        <Link
          href={`/resources/${article.slug}`}
          style={{
            display:        "inline-flex",
            alignItems:     "center",
            gap:            "0.35rem",
            color:          "#5F8A2E",
            fontSize:       "0.875rem",
            fontWeight:     600,
            textDecoration: "none",
          }}
        >
          Read article
          <ArrowRight size={15} />
        </Link>
      </div>
    </motion.article>
  );
}

export default function ResourcesArticles() {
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
      <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial={reduce ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: EASE }}
          style={{ marginBottom: "clamp(2.5rem, 6vw, 4rem)" }}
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
            Technical Articles
          </p>
          <h2
            style={{
              color:         "#26352B",
              fontSize:      "clamp(1.75rem, 4.5vw, 3rem)",
              fontWeight:    700,
              lineHeight:    1.15,
              letterSpacing: "-0.02em",
              marginBottom:  "clamp(1rem, 2.5vw, 1.25rem)",
              maxWidth:      "640px",
            }}
          >
            Guides for Developers and Facilities Managers
          </h2>
          <p
            style={{
              color:      "#5A6B5C",
              fontSize:   "clamp(0.95rem, 1.8vw, 1.1rem)",
              lineHeight: 1.65,
              maxWidth:   "580px",
            }}
          >
            Plain-language engineering articles to help you evaluate wind
            energy options and make informed decisions for your site.
          </p>
        </motion.div>

        {/* Article card grid */}
        <div
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
            gap:                 "clamp(1.25rem, 3vw, 1.75rem)",
          }}
        >
          {ARTICLES.map((article, i) => (
            <ArticleCard key={article.slug} article={article} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
