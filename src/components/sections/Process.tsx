"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  MessageCircle, ClipboardCheck, DraftingCompass,
  Settings, Gauge, Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/data";

// ─── Design tokens ────────────────────────────────────────────────────────────
const CREAM      = "#FAF9F2";
const FOREST     = "#26352B";
const FOREST_MID = "#3D5244";
const LIME       = "#A7C957";
const LIME_DARK  = "#7A9B2F";
const LIME_PALE  = "#EEF7D3";
const SAGE       = "#70786F";
const IVORY      = "#FEFEF9";

const STAGE_ICONS: LucideIcon[] = [
  MessageCircle, ClipboardCheck, DraftingCompass, Settings, Gauge, Wrench,
];

// ─── Desktop zigzag geometry (1024px+) ───────────────────────────────────────
const VB_W  = 1300;
const VB_H  = 600;
const D_VB  = 88;
const TOP_Y = 230;
const BOT_Y = 370;
const NODE_X = [100, 310, 520, 730, 940, 1100];
const IS_TOP = [true, false, true, false, true, false];
const NODE_Y = IS_TOP.map((t) => (t ? TOP_Y : BOT_Y));

function buildRibbonPath(): string {
  let d = `M ${NODE_X[0]} ${NODE_Y[0]}`;
  for (let i = 1; i < NODE_X.length; i++) {
    const px = NODE_X[i-1], py = NODE_Y[i-1];
    const cx = NODE_X[i],   cy = NODE_Y[i];
    const mx = (px+cx)/2;
    d += ` C ${mx} ${py}, ${mx} ${cy}, ${cx} ${cy}`;
  }
  return d;
}
const RIBBON_PATH = buildRibbonPath();

// ─── Variants ─────────────────────────────────────────────────────────────────
const pathDraw = {
  hidden:  { pathLength:0, opacity:0 },
  visible: { pathLength:1, opacity:1,
    transition:{ duration:2.0, ease:"easeInOut" as const, delay:0.2 } },
};
const pathFadeIn = {
  hidden:  { opacity:0 },
  visible: { opacity:1, transition:{ duration:0.5, delay:0.1 } },
};
const circleReveal = (i: number) => ({
  hidden:  { scale:0.5, opacity:0 },
  visible: { scale:1, opacity:1,
    transition:{ duration:0.55,
      ease:[0.34,1.56,0.64,1] as [number,number,number,number],
      delay:0.4+i*0.15 } },
});
const textReveal = (i: number) => ({
  hidden:  { opacity:0, y:IS_TOP[i] ? -10 : 10 },
  visible: { opacity:1, y:0,
    transition:{ duration:0.5,
      ease:[0.22,1,0.36,1] as [number,number,number,number],
      delay:0.55+i*0.15 } },
});
const hoverCircle = {
  rest:  { scale:1, boxShadow:"0 4px 20px rgba(167,201,87,0)" },
  hover: { scale:1.06, boxShadow:"0 8px 32px rgba(167,201,87,0.35)",
    transition:{ duration:0.25, ease:"easeOut" as const } },
};
const cardReveal = (i: number) => ({
  hidden:  { opacity:0, y:20 },
  visible: { opacity:1, y:0,
    transition:{ duration:0.5,
      ease:[0.22,1,0.36,1] as [number,number,number,number],
      delay:i*0.08 } },
});
const mobileItem = (i: number) => ({
  hidden:  { opacity:0, x:-20 },
  visible: { opacity:1, x:0,
    transition:{ duration:0.5,
      ease:[0.22,1,0.36,1] as [number,number,number,number],
      delay:i*0.1 } },
});

// ─── Layout type ──────────────────────────────────────────────────────────────
type Layout = "mobile" | "tablet" | "desktop";

function getLayout(w: number): Layout {
  if (w >= 1024) return "desktop";
  if (w >= 768)  return "tablet";
  return "mobile";
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function Process() {
  const reduce = useReducedMotion() ?? false;
  const vp = { once:true, margin:"0px 0px -60px 0px" };

  const [layout, setLayout] = useState<Layout>("desktop");

  useEffect(() => {
    const update = () => setLayout(getLayout(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      style={{ background:CREAM, overflowX:"hidden", paddingTop:"clamp(4rem, 7vw, 6rem)", paddingBottom:"clamp(3.5rem, 6vw, 5rem)" }}
      className="overflow-x-hidden"
    >
      <div className="mx-auto max-w-[1360px] px-6 sm:px-10 lg:px-16">

        {/* ══ Header — centered, matching WhyUs / Projects pattern ══════════ */}
        <div className="mb-16 flex flex-col items-center text-center sm:mb-20">

          {/* Eyebrow */}
          <motion.div
            initial={reduce ? undefined : { opacity:0, y:24 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={vp}
            transition={{ duration:0.8, ease:[0.22,1,0.36,1] as [number,number,number,number] }}
            className="mb-6 inline-flex items-center gap-3"
          >
            <span style={{ height:1, width:40, background:LIME, display:"inline-block" }} />
            <span style={{
              fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
              fontWeight:700, letterSpacing:"0.22em", textTransform:"uppercase",
              color:SAGE, fontSize:"clamp(0.65rem,0.8vw,0.75rem)",
            }}>
              Our Process
            </span>
            <span style={{ height:1, width:40, background:LIME, display:"inline-block" }} />
          </motion.div>

          {/* Heading */}
          <motion.h2
            id="process-heading"
            initial={reduce ? undefined : { opacity:0, y:24 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={vp}
            transition={{ duration:0.8, ease:[0.22,1,0.36,1] as [number,number,number,number], delay:0.05 }}
            style={{
              fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
              fontWeight:800, lineHeight:1.07, letterSpacing:"-0.055em",
              color:FOREST, fontSize:"clamp(2.3rem,4.2vw,3.5rem)",
              maxWidth:560,
            }}
          >
            From First Conversation{" "}
            <span style={{ color:LIME_DARK }}>To Long-Term Support.</span>
          </motion.h2>

          {/* Sub-copy */}
          <motion.p
            initial={reduce ? undefined : { opacity:0, y:16 }}
            whileInView={{ opacity:1, y:0 }}
            viewport={vp}
            transition={{ duration:0.7, ease:[0.22,1,0.36,1] as [number,number,number,number], delay:0.12 }}
            style={{
              fontFamily:"var(--font-dmsans,'DM Sans',system-ui,sans-serif)",
              fontSize:"clamp(0.95rem,1.1vw,1.05rem)", lineHeight:1.8,
              color:SAGE, maxWidth:520, marginTop:"1.25rem",
            }}
          >
            A structured approach to bringing your wind energy project from initial
            consultation through engineering, installation, commissioning and ongoing support.
          </motion.p>
        </div>

        {/* ══ DESKTOP zigzag (1024px+) ════════════════════════════════════ */}
        {layout === "desktop" && (
          <div className="relative w-full" style={{ paddingBottom:`${(VB_H/VB_W)*100}%` }}>
            <div style={{ position:"absolute", inset:0 }}>

              <motion.svg
                viewBox={`0 0 ${VB_W} ${VB_H}`}
                preserveAspectRatio="none"
                aria-hidden="true"
                style={{ position:"absolute", inset:0, width:"100%", height:"100%", zIndex:0 }}
                variants={reduce ? undefined : pathFadeIn}
                initial={reduce ? undefined : "hidden"}
                whileInView={reduce ? undefined : "visible"}
                viewport={vp}
              >
                <defs>
                  <linearGradient id="ribbonGrad" x1="0" y1="0" x2={VB_W} y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%"   stopColor={LIME} />
                    <stop offset="50%"  stopColor="#C2DA79" />
                    <stop offset="100%" stopColor={LIME} />
                  </linearGradient>
                </defs>
                <motion.path d={RIBBON_PATH} fill="none" stroke={LIME_DARK} strokeWidth={20}
                  strokeLinecap="round" strokeLinejoin="round" opacity={0.2}
                  variants={reduce ? undefined : pathDraw}
                  initial={reduce ? undefined : "hidden"}
                  whileInView={reduce ? undefined : "visible"} viewport={vp} />
                <motion.path d={RIBBON_PATH} fill="none" stroke="url(#ribbonGrad)" strokeWidth={16}
                  strokeLinecap="round" strokeLinejoin="round"
                  variants={reduce ? undefined : pathDraw}
                  initial={reduce ? undefined : "hidden"}
                  whileInView={reduce ? undefined : "visible"} viewport={vp} />
              </motion.svg>

              {PROCESS_STEPS.map((step, i) => {
                const Icon  = STAGE_ICONS[i];
                const num   = String(step.step).padStart(2,"0");
                const isTop = IS_TOP[i];
                const cxPct = (NODE_X[i]/VB_W)*100;
                const cyPct = (NODE_Y[i]/VB_H)*100;
                const edgeGapH = ((D_VB/2+8)/VB_H)*100;
                return (
                  <div key={step.step}>
                    <div style={{ position:"absolute", left:`${cxPct}%`, top:`${cyPct}%`,
                      transform:"translate(-50%,-50%)", zIndex:2 }}>
                      <motion.div
                        variants={reduce ? undefined : circleReveal(i)}
                        initial={reduce ? undefined : "hidden"}
                        whileInView={reduce ? undefined : "visible"}
                        viewport={{ once:true, margin:"0px 0px -40px 0px" }}
                        style={{ width:"clamp(60px,7.5vw,100px)", height:"clamp(60px,7.5vw,100px)", position:"relative" }}
                      >
                        <motion.div className="absolute inset-0 rounded-full flex items-center justify-center"
                          style={{ boxShadow:"0 8px 32px rgba(38,53,43,0.18),0 2px 8px rgba(38,53,43,0.10)" }}
                          variants={reduce ? undefined : hoverCircle}
                          initial="rest" whileHover="hover"
                        >
                          <div className="absolute inset-0 rounded-full" style={{ background:FOREST_MID }} />
                          <div className="absolute rounded-full" style={{ inset:"5%", background:LIME }} />
                          <div className="absolute rounded-full" style={{ inset:"8%", background:"rgba(255,255,255,0.55)" }} />
                          <div className="absolute rounded-full flex items-center justify-center"
                            style={{ inset:"10%", background:`radial-gradient(circle at 38% 38%,${IVORY} 60%,${LIME_PALE} 100%)` }}>
                            <Icon style={{ width:"38%", height:"38%", color:FOREST }} strokeWidth={1.6} />
                          </div>
                          <div style={{ position:"absolute", top:"-4%", right:"-4%",
                            width:"24%", height:"24%", borderRadius:"50%",
                            background:FOREST, border:`2px solid ${LIME}`,
                            display:"flex", alignItems:"center", justifyContent:"center",
                            fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
                            fontSize:"clamp(0.4rem,0.55vw,0.58rem)", fontWeight:800, color:LIME, letterSpacing:"0.04em" }}>
                            {num}
                          </div>
                        </motion.div>
                      </motion.div>
                    </div>

                    <motion.div
                      variants={reduce ? undefined : textReveal(i)}
                      initial={reduce ? undefined : "hidden"}
                      whileInView={reduce ? undefined : "visible"}
                      viewport={{ once:true, margin:"0px 0px -40px 0px" }}
                      style={{
                        position:"absolute", left:`${cxPct}%`,
                        ...(isTop
                          ? { bottom:`${100-(cyPct-edgeGapH)}%` }
                          : { top:`${cyPct+edgeGapH}%` }),
                        transform:"translateX(-50%)",
                        zIndex:2,
                        width:"clamp(110px,11vw,160px)",
                        textAlign:"center",
                      }}
                    >
                      <span style={{ display:"inline-block",
                        fontSize:"clamp(0.46rem,0.55vw,0.58rem)", fontWeight:700,
                        letterSpacing:"0.18em", textTransform:"uppercase",
                        color:LIME_DARK, marginBottom:"0.2rem",
                        fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)" }}>
                        {step.phase}
                      </span>
                      <h3 style={{ fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
                        fontSize:"clamp(0.68rem,0.85vw,0.88rem)", fontWeight:700,
                        color:FOREST, lineHeight:1.3, marginBottom:"0.3rem" }}>
                        {step.title}
                      </h3>
                      <p style={{ fontFamily:"var(--font-dmsans,'DM Sans',system-ui,sans-serif)",
                        fontSize:"clamp(0.6rem,0.72vw,0.75rem)",
                        lineHeight:1.65, color:SAGE }}>
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                );
              })}

            </div>
          </div>
        )}

        {/* ══ TABLET — 2×3 card grid (768–1023px) ════════════════════════ */}
        {layout === "tablet" && (
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"1.5rem" }}>
            {PROCESS_STEPS.map((step, i) => {
              const Icon = STAGE_ICONS[i];
              const num  = String(step.step).padStart(2,"0");
              return (
                <motion.div
                  key={step.step}
                  variants={reduce ? undefined : cardReveal(i)}
                  initial={reduce ? undefined : "hidden"}
                  whileInView={reduce ? undefined : "visible"}
                  viewport={{ once:true, margin:"0px 0px -30px 0px" }}
                  style={{
                    display:"flex", alignItems:"flex-start", gap:"1rem",
                    padding:"1.25rem",
                    borderRadius:"1rem",
                    background:IVORY,
                    border:`1px solid ${LIME_PALE}`,
                    boxShadow:"0 2px 12px rgba(38,53,43,0.07)",
                  }}
                >
                  <div style={{ flexShrink:0, position:"relative", width:52, height:52 }}>
                    <div style={{ width:52, height:52, borderRadius:"50%",
                      boxShadow:`0 0 0 2.5px ${FOREST_MID},0 0 0 4px ${LIME},0 0 0 6px rgba(167,201,87,0.2)`,
                      background:`radial-gradient(circle at 38% 38%,${IVORY} 60%,${LIME_PALE} 100%)`,
                      display:"flex", alignItems:"center", justifyContent:"center", position:"relative" }}>
                      <Icon size={20} strokeWidth={1.6} style={{ color:FOREST }} />
                      <div style={{ position:"absolute", top:-4, right:-4,
                        width:18, height:18, borderRadius:"50%",
                        background:FOREST, border:`1.5px solid ${LIME}`,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
                        fontSize:"0.46rem", fontWeight:800, color:LIME, zIndex:2 }}>
                        {num}
                      </div>
                    </div>
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <span style={{ display:"inline-block",
                      fontSize:"0.56rem", fontWeight:700,
                      letterSpacing:"0.18em", textTransform:"uppercase",
                      color:LIME_DARK, marginBottom:"0.2rem",
                      fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)" }}>
                      {step.phase}
                    </span>
                    <h3 style={{ fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
                      fontSize:"0.9rem", fontWeight:700,
                      color:FOREST, lineHeight:1.3, margin:"0 0 0.3rem" }}>
                      {step.title}
                    </h3>
                    <p style={{ fontFamily:"var(--font-dmsans,'DM Sans',system-ui,sans-serif)",
                      fontSize:"0.8rem", lineHeight:1.7, color:SAGE, margin:0 }}>
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ══ MOBILE — Vertical timeline (< 768px) ════════════════════════ */}
        {layout === "mobile" && (
          <div style={{ position:"relative" }}>
            <div aria-hidden="true" style={{ position:"absolute", left:27, top:28, bottom:28, width:2,
              background:`linear-gradient(to bottom,${LIME},${LIME_DARK})`, zIndex:0 }} />
            <ol style={{ listStyle:"none", margin:0, padding:0 }}>
              {PROCESS_STEPS.map((step, i) => {
                const Icon = STAGE_ICONS[i];
                return (
                  <motion.li
                    key={step.step}
                    style={{ display:"flex", alignItems:"flex-start", gap:"1rem",
                      marginBottom: i < PROCESS_STEPS.length-1 ? "2rem" : 0,
                      position:"relative", zIndex:1 }}
                    variants={reduce ? undefined : mobileItem(i)}
                    initial={reduce ? undefined : "hidden"}
                    whileInView={reduce ? undefined : "visible"}
                    viewport={{ once:true, margin:"0px 0px -30px 0px" }}
                  >
                    <div style={{ flexShrink:0, width:56, height:56 }}>
                      <div style={{ width:56, height:56, borderRadius:"50%",
                        boxShadow:`0 0 0 3px ${FOREST_MID},0 0 0 5px ${LIME},0 0 0 7px rgba(167,201,87,0.25)`,
                        background:`radial-gradient(circle at 38% 38%,${IVORY} 60%,${LIME_PALE} 100%)`,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        position:"relative" }}>
                        <Icon size={22} strokeWidth={1.6} style={{ color:FOREST }} />
                        <div style={{ position:"absolute", top:-5, right:-5,
                          width:20, height:20, borderRadius:"50%",
                          background:FOREST, border:`1.5px solid ${LIME}`,
                          display:"flex", alignItems:"center", justifyContent:"center",
                          fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
                          fontSize:"0.5rem", fontWeight:800, color:LIME, zIndex:2 }}>
                          {String(step.step).padStart(2,"0")}
                        </div>
                      </div>
                    </div>
                    <div style={{ flex:1, minWidth:0, paddingTop:2 }}>
                      <span style={{ display:"inline-block",
                        fontSize:"0.58rem", fontWeight:700,
                        letterSpacing:"0.18em", textTransform:"uppercase",
                        color:LIME_DARK, marginBottom:"0.2rem",
                        fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)" }}>
                        {step.phase}
                      </span>
                      <h3 style={{ fontFamily:"var(--font-manrope,'Manrope',system-ui,sans-serif)",
                        fontSize:"1rem", fontWeight:700,
                        color:FOREST, lineHeight:1.3, margin:"0 0 0.3rem" }}>
                        {step.title}
                      </h3>
                      <p style={{ fontFamily:"var(--font-dmsans,'DM Sans',system-ui,sans-serif)",
                        fontSize:"0.875rem", lineHeight:1.75, color:SAGE, margin:0 }}>
                        {step.description}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        )}

      </div>
    </section>
  );
}
