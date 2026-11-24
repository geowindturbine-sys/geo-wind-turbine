import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ARTICLES } from "@/lib/articles";

// ─── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};

  return {
    title:       `${article.title} | GEO Wind Turbine`,
    description: article.metaDescription,
    openGraph: {
      title:       article.title,
      description: article.metaDescription,
      type:        "article",
    },
  };
}

// ─── Page ──────────────────────────────────────────────────────────────────────

export default async function ArticlePage(
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <main>
      {/* Hero */}
      <section
        style={{
          backgroundColor: "#26352B",
          padding:         "clamp(5rem, 12vw, 9rem) clamp(1.25rem, 5vw, 3rem) clamp(3rem, 7vw, 5rem)",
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
        {/* radial glow */}
        <div
          aria-hidden
          style={{
            position:      "absolute",
            inset:         0,
            background:    "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(167,201,87,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", maxWidth: "800px", margin: "0 auto" }}>
          {/* Back link */}
          <Link
            href="/resources"
            style={{
              display:        "inline-flex",
              alignItems:     "center",
              gap:            "0.4rem",
              color:          "#A7C957",
              fontSize:       "0.875rem",
              fontWeight:     500,
              textDecoration: "none",
              marginBottom:   "clamp(1.5rem, 3vw, 2rem)",
            }}
          >
            <ArrowLeft size={15} />
            Back to Resources
          </Link>

          {/* Category + read time */}
          <div
            style={{
              display:      "flex",
              flexWrap:     "wrap",
              alignItems:   "center",
              gap:          "0.75rem",
              marginBottom: "clamp(1rem, 2.5vw, 1.5rem)",
            }}
          >
            <span
              style={{
                display:         "inline-block",
                padding:         "0.25rem 0.75rem",
                borderRadius:    "9999px",
                backgroundColor: "rgba(167,201,87,0.15)",
                border:          "1px solid rgba(167,201,87,0.3)",
                color:           "#A7C957",
                fontSize:        "0.75rem",
                fontWeight:      600,
                letterSpacing:   "0.08em",
                textTransform:   "uppercase",
              }}
            >
              {article.category}
            </span>
            <span
              style={{
                color:    "#5A6B5C",
                fontSize: "0.8rem",
              }}
            >
              {article.readTime}
            </span>
          </div>

          {/* Title */}
          <h1
            style={{
              color:         "#F5F3E9",
              fontSize:      "clamp(1.75rem, 4.5vw, 3rem)",
              fontWeight:    700,
              lineHeight:    1.15,
              letterSpacing: "-0.02em",
              marginBottom:  "clamp(1.25rem, 3vw, 1.75rem)",
            }}
          >
            {article.title}
          </h1>

          {/* Excerpt */}
          <p
            style={{
              color:      "#C8D9B8",
              fontSize:   "clamp(1rem, 2vw, 1.2rem)",
              lineHeight: 1.65,
            }}
          >
            {article.excerpt}
          </p>

          {/* Author */}
          <p
            style={{
              color:      "#5A6B5C",
              fontSize:   "0.85rem",
              marginTop:  "clamp(1.5rem, 3vw, 2rem)",
              paddingTop: "clamp(1rem, 2vw, 1.5rem)",
              borderTop:  "1px solid rgba(167,201,87,0.2)",
            }}
          >
            {article.author}
          </p>
        </div>
      </section>

      {/* Article body */}
      <section
        style={{
          backgroundColor: "#F5F3E9",
          padding:         `clamp(3rem, 8vw, 6rem) clamp(1.25rem, 5vw, 3rem)`,
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          {article.sections.map((section, i) => (
            <div
              key={i}
              style={{
                marginBottom: "clamp(2rem, 5vw, 3rem)",
              }}
            >
              <h2
                style={{
                  color:         "#26352B",
                  fontSize:      "clamp(1.15rem, 2.5vw, 1.4rem)",
                  fontWeight:    700,
                  lineHeight:    1.25,
                  letterSpacing: "-0.015em",
                  marginBottom:  "clamp(0.75rem, 2vw, 1rem)",
                }}
              >
                {section.heading}
              </h2>
              {section.body.split("\n\n").map((para, j) => (
                <p
                  key={j}
                  style={{
                    color:        "#5A6B5C",
                    fontSize:     "clamp(0.9rem, 1.7vw, 1rem)",
                    lineHeight:   1.75,
                    marginBottom: j < section.body.split("\n\n").length - 1 ? "1rem" : 0,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>
          ))}

          {/* CTA */}
          <div
            style={{
              marginTop:       "clamp(3rem, 7vw, 5rem)",
              padding:         "clamp(1.75rem, 4vw, 2.5rem)",
              backgroundColor: "#26352B",
              borderRadius:    "16px",
              border:          "1px solid rgba(167,201,87,0.2)",
            }}
          >
            <p
              style={{
                color:         "#A7C957",
                fontSize:      "clamp(0.75rem, 1.5vw, 0.875rem)",
                fontWeight:    600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom:  "0.75rem",
              }}
            >
              Ready to evaluate your site?
            </p>
            <h3
              style={{
                color:         "#F5F3E9",
                fontSize:      "clamp(1.25rem, 2.5vw, 1.6rem)",
                fontWeight:    700,
                lineHeight:    1.2,
                letterSpacing: "-0.015em",
                marginBottom:  "clamp(0.75rem, 2vw, 1rem)",
              }}
            >
              Get a site assessment from GEO Wind Turbine
            </h3>
            <p
              style={{
                color:        "#C8D9B8",
                fontSize:     "clamp(0.9rem, 1.7vw, 1rem)",
                lineHeight:   1.65,
                marginBottom: "clamp(1.25rem, 3vw, 1.75rem)",
              }}
            >
              We assess commercial and industrial sites for VAWT suitability — covering wind resource, structural compatibility, planning context, and indicative energy yield.
            </p>
            <Link
              href="/contact"
              style={{
                display:         "inline-flex",
                alignItems:      "center",
                gap:             "0.5rem",
                backgroundColor: "#5F8A2E",
                color:           "#F5F3E9",
                padding:         "0.75rem 1.5rem",
                borderRadius:    "8px",
                fontSize:        "0.9rem",
                fontWeight:      600,
                textDecoration:  "none",
              }}
            >
              Request a site assessment
              <ArrowLeft size={15} style={{ transform: "rotate(180deg)" }} />
            </Link>
          </div>

          {/* Back to resources */}
          <div style={{ marginTop: "clamp(2rem, 5vw, 3rem)" }}>
            <Link
              href="/resources"
              style={{
                display:        "inline-flex",
                alignItems:     "center",
                gap:            "0.4rem",
                color:          "#5F8A2E",
                fontSize:       "0.875rem",
                fontWeight:     600,
                textDecoration: "none",
              }}
            >
              <ArrowLeft size={15} />
              Back to all resources
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
