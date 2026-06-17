'use client';

import { useRef, useEffect, useState } from "react";
import {
  motion, AnimatePresence,
  useScroll, useTransform,
  animate, useInView,
} from "motion/react";
import type { CaseData } from "./caseData";

// ─── Design tokens ────────────────────────────────────────────────────────────
const T = {
  bg:     "#F8F6F2",
  paper:  "#F2EFE9",
  text:   "#17211D",
  tech:   "#2F6F64",
  gold:   "#B79B7B",
  line:   "#D9D2C7",
  ai:     "#C7C1FF",
  dark:   "#0D1410",
  muted:  "rgba(23,33,29,0.38)",
  faint:  "rgba(23,33,29,0.08)",
};

const FONT_SERIF  = "'Playfair Display', serif";
const FONT_SANS   = "'DM Sans', sans-serif";
const FONT_MONO   = "'DM Mono', monospace";

// ─── Tiny helpers ─────────────────────────────────────────────────────────────
function Divider({ color = T.line, my = 0 }: { color?: string; my?: number }) {
  return <div style={{ width: "100%", height: 1, backgroundColor: color, margin: `${my}px 0` }} />;
}

function MonoLabel({ children, color = T.muted }: { children: React.ReactNode; color?: string }) {
  return (
    <div style={{ fontFamily: FONT_MONO, fontSize: "0.58rem", letterSpacing: "0.2em", textTransform: "uppercase", color }}>
      {children}
    </div>
  );
}

function CountUp({ to, suffix = "", duration = 1.5 }: { to: number; suffix?: string; duration?: number }) {
  const [val, setVal] = useState(0);
  const r = useRef(false);
  useEffect(() => {
    if (r.current) return; r.current = true;
    const c = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: v => setVal(Math.round(v)) });
    return c.stop;
  }, [to, duration]);
  return <>{val}{suffix}</>;
}

function AnimFrom({ from, to, inView }: { from: number; to: number; inView: boolean }) {
  const [val, setVal] = useState(from);
  const r = useRef(false);
  useEffect(() => {
    if (!inView || r.current) return; r.current = true;
    const c = animate(from, to, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: v => setVal(Math.round(v)) });
    return c.stop;
  }, [inView, from, to]);
  return <>{val}</>;
}

// ─── Section header — the document "chapter" divider ─────────────────────────
function ChapterHeader({
  num, title, subtitle, light = false,
}: { num: string; title: string; subtitle?: string; light?: boolean }) {
  const fg   = light ? "#F8F6F2" : T.text;
  const muted = light ? "rgba(248,246,242,0.35)" : T.muted;
  return (
    <div style={{ marginBottom: 56 }}>
      <div style={{ height: 1, backgroundColor: light ? "rgba(248,246,242,0.12)" : T.line, marginBottom: 20 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <MonoLabel color={light ? "rgba(248,246,242,0.35)" : T.muted}>{num}</MonoLabel>
          <h2 style={{ fontFamily: FONT_SERIF, fontSize: "clamp(1.7rem, 2.8vw, 2.5rem)", color: fg, fontWeight: 400, lineHeight: 1.1, marginTop: 8, letterSpacing: "-0.01em" }}>
            {title}
          </h2>
          {subtitle && (
            <div style={{ fontFamily: FONT_SANS, fontSize: "0.82rem", color: muted, fontWeight: 300, marginTop: 6, lineHeight: 1.5 }}>
              {subtitle}
            </div>
          )}
        </div>
        {/* Right-side section rule tag */}
        <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 40 }}>
          <MonoLabel color={muted}>YANORA FACIAL INTELLIGENCE REPORT</MonoLabel>
        </div>
      </div>
      <div style={{ height: 1, backgroundColor: light ? "rgba(248,246,242,0.06)" : T.faint, marginTop: 20 }} />
    </div>
  );
}

// ─── Section footer ───────────────────────────────────────────────────────────
function SectionFooter({ caseNum, sectionId }: { caseNum: string; sectionId: string }) {
  const today = "2024.11.15";
  return (
    <div style={{ marginTop: 60, paddingTop: 14, borderTop: `1px solid ${T.faint}`, display: "flex", justifyContent: "space-between" }}>
      <MonoLabel>{caseNum} · {sectionId}</MonoLabel>
      <MonoLabel>{today} · Confidential</MonoLabel>
    </div>
  );
}

// ─── Radar chart (unchanged geometry, restyled) ───────────────────────────────
function RadarChart({ data, inView }: { data: { label: string; score: number }[]; inView: boolean }) {
  const cx = 180, cy = 180, r = 135, n = data.length;
  const angle = (i: number) => (i / n) * Math.PI * 2 - Math.PI / 2;
  const pt = (i: number, scale: number) => [
    cx + Math.cos(angle(i)) * r * scale,
    cy + Math.sin(angle(i)) * r * scale,
  ];
  const dataPath = data.map((d, i) => {
    const [x, y] = pt(i, d.score / 100);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ") + " Z";

  return (
    <svg viewBox="0 0 360 360" style={{ width: "100%", maxWidth: 340, height: "auto" }} fill="none">
      {[0.25, 0.5, 0.75, 1].map(s => (
        <polygon key={s}
          points={data.map((_, i) => pt(i, s).join(",")).join(" ")}
          stroke={T.line} strokeWidth="0.7" fill="none"
        />
      ))}
      {data.map((_, i) => {
        const [x, y] = pt(i, 1);
        return <motion.line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={T.line} strokeWidth="0.7" initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ duration: 0.7, delay: i * 0.07 }} />;
      })}
      <motion.path d={dataPath} fill={`${T.tech}10`} stroke={T.tech} strokeWidth="1.2"
        initial={{ pathLength: 0, opacity: 0 }} animate={inView ? { pathLength: 1, opacity: 1 } : {}}
        transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
      {data.map((d, i) => {
        const [x, y] = pt(i, d.score / 100);
        return <motion.circle key={i} cx={x} cy={y} r="3" fill={T.tech} initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ delay: 1.2 + i * 0.07, type: "spring" }} />;
      })}
      {data.map((d, i) => {
        const [x, y] = pt(i, 1.2);
        const anchor = x < cx - 4 ? "end" : x > cx + 4 ? "start" : "middle";
        return (
          <motion.text key={i} x={x} y={y} textAnchor={anchor} dominantBaseline="middle"
            fill={T.muted} style={{ fontFamily: FONT_MONO, fontSize: 9, letterSpacing: "0.06em" }}
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 + i * 0.07 }}
          >
            {d.label}
          </motion.text>
        );
      })}
    </svg>
  );
}

// ─── Digital twin (hero right panel) ─────────────────────────────────────────
function DigitalTwin() {
  return (
    <div style={{ position: "relative", width: 280, height: 360, margin: "0 auto" }}>
      <svg viewBox="0 0 280 360" width="280" height="360" fill="none" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="tg" cx="50%" cy="44%" r="52%">
            <stop offset="0%" stopColor={T.tech} stopOpacity="0.1" />
            <stop offset="100%" stopColor={T.tech} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="140" cy="170" rx="112" ry="158" fill="url(#tg)" />
        <motion.ellipse cx="140" cy="162" rx="94" ry="130" stroke={`${T.tech}55`} strokeWidth="0.8" fill="none"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: "easeInOut" }} />
        {[92, 152, 210].map((y, i) => (
          <motion.line key={y} x1="52" y1={y} x2="228" y2={y} stroke={`${T.tech}18`} strokeWidth="0.5" strokeDasharray="4 8"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, delay: 0.5 + i * 0.15 }} />
        ))}
        <motion.line x1="140" y1="32" x2="140" y2="302" stroke={`${T.tech}18`} strokeWidth="0.5" strokeDasharray="4 8"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6, delay: 0.3 }} />
        <motion.ellipse cx="104" cy="134" rx="18" ry="9" stroke={`${T.tech}55`} strokeWidth="0.7" fill="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} />
        <motion.ellipse cx="176" cy="134" rx="18" ry="9" stroke={`${T.tech}55`} strokeWidth="0.7" fill="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }} />
        <motion.path d="M140 148 L132 175 Q140 180 148 175" stroke={`${T.tech}44`} strokeWidth="0.7" fill="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
        <motion.path d="M116 206 Q140 217 164 206" stroke={`${T.tech}44`} strokeWidth="0.7" fill="none" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} />
        {[[104,134],[176,134],[140,160],[140,176],[116,206],[164,206],[50,162],[230,162],[140,90],[140,295]].map(([x,y],i) => (
          <motion.circle key={i} cx={x} cy={y} r="2" fill={T.tech} fillOpacity="0.7"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.3 + i * 0.06, type: "spring", stiffness: 400 }} />
        ))}
        <motion.polyline points="50,162 104,134 140,90 176,134 230,162 164,206 140,295 116,206 50,162"
          stroke={`${T.tech}18`} strokeWidth="0.5" fill="none"
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 3, delay: 1.5 }} />
      </svg>
      {/* Scanning line */}
      <motion.div animate={{ top: ["8%", "84%", "8%"] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", left: "3%", right: "3%", height: 1, background: `linear-gradient(90deg, transparent, ${T.tech}, transparent)`, boxShadow: `0 0 8px rgba(47,111,100,0.4)`, pointerEvents: "none" }}
      />
    </div>
  );
}

// ─── STATUS badge ─────────────────────────────────────────────────────────────
const STATUS_CLR: Record<string, string> = {
  Excellent: "#2F6F64", Good: "#7A9388", Moderate: "#B79B7B", Attention: "#C7C1FF",
};

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export function CaseDetail({ data, onClose }: { data: CaseData; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);
  useEffect(() => { ref.current?.scrollTo({ top: 0 }); }, [data.caseNum]);

  const SECTIONS = ["Cover", "Concern", "Structure Map", "Radar", "Diagnosis", "Priority Matrix", "Outcome Engine", "Strategy", "Validation", "Timeline", "Life After", "Similar Cases"];

  // Track scroll for active section
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const ratio = el.scrollTop / (el.scrollHeight - el.clientHeight);
      setActiveSection(Math.min(Math.floor(ratio * SECTIONS.length), SECTIONS.length - 1));
    };
    el.addEventListener("scroll", onScroll);
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div ref={ref}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{ position: "fixed", inset: 0, zIndex: 200, backgroundColor: T.bg, overflowY: "auto", overflowX: "hidden" }}
    >
      {/* ── Fixed top bar ───────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 300, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 48px", backgroundColor: "rgba(248,246,242,0.94)", backdropFilter: "blur(18px)", borderBottom: `1px solid ${T.line}` }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ fontFamily: FONT_SERIF, fontSize: "1rem", letterSpacing: "0.1em", color: T.text }}>YANORA</div>
          <div style={{ width: 1, height: 14, backgroundColor: T.line }} />
          <MonoLabel>Facial Intelligence Report · {data.caseNum}</MonoLabel>
        </div>
        <div style={{ display: "flex", gap: 28 }}>
          {["Analysis", "Cases", "Doctors", "Journey"].map(item => (
            <button key={item} style={{ fontFamily: FONT_MONO, fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase", color: T.text, opacity: 0.4, background: "none", border: "none", cursor: "pointer", transition: "opacity 0.3s" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "0.4")}
            >{item}</button>
          ))}
        </div>
        <button onClick={onClose} style={{ fontFamily: FONT_MONO, fontSize: "0.58rem", letterSpacing: "0.14em", textTransform: "uppercase", color: T.text, opacity: 0.4, background: "none", border: "none", cursor: "pointer", transition: "opacity 0.3s" }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "0.4")}
        >← Back to Cases</button>
      </motion.div>

      {/* ── Sidebar outline ─────────────────────────────────────────────── */}
      <div style={{ position: "fixed", right: 24, top: "50%", transform: "translateY(-50%)", zIndex: 200, display: "flex", flexDirection: "column", gap: 5 }}>
        {SECTIONS.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }}
            onClick={() => { ref.current?.scrollTo({ top: (ref.current.scrollHeight / SECTIONS.length) * i, behavior: "smooth" }); }}
          >
            <div style={{ width: activeSection === i ? 20 : 6, height: 1, backgroundColor: activeSection === i ? T.tech : T.line, transition: "all 0.4s ease" }} />
            {activeSection === i && (
              <div style={{ fontFamily: FONT_MONO, fontSize: "0.46rem", letterSpacing: "0.12em", textTransform: "uppercase", color: T.tech, whiteSpace: "nowrap" }}>{s}</div>
            )}
          </div>
        ))}
      </div>

      {/* ── COVER ───────────────────────────────────────────────────────── */}
      <CoverSection data={data} onClose={onClose} />

      {/* ── BODY sections ───────────────────────────────────────────────── */}
      <div style={{ maxWidth: 1060, margin: "0 auto", padding: "0 60px" }}>

        <S02InitialConcern data={data} />
        <S03StructureMap data={data} />
        <S04Radar data={data} />
        <S05Diagnosis data={data} />
        <S06Matrix data={data} />
        <S07Predictive data={data} />
        <S08Strategy data={data} />
        <S09Validation data={data} />
        <S10Timeline data={data} />
        <S11LifeAfter data={data} />
        <S12Similar data={data} />
        <S13CTA onClose={onClose} />

      </div>
    </motion.div>
  );
}

// ─── COVER PAGE ───────────────────────────────────────────────────────────────
function CoverSection({ data, onClose }: { data: CaseData; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const fade  = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  return (
    <div ref={ref} style={{ height: "100vh", minHeight: 680, position: "relative", overflow: "hidden", backgroundColor: T.dark, display: "flex" }}>
      {/* Portrait */}
      <motion.div style={{ y: imgY, position: "absolute", inset: 0 }}>
        <img src={data.heroImage} alt="" style={{ width: "100%", height: "115%", objectFit: "cover", objectPosition: "top", filter: "saturate(0.4) brightness(0.28)" }} />
      </motion.div>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(13,20,16,0.97) 50%, rgba(13,20,16,0.55) 100%)" }} />

      {/* Scan lines */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", opacity: 0.06 }} preserveAspectRatio="xMidYMid slice">
        {[15, 32, 50, 67, 83].map((y, i) => (
          <motion.line key={i} x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`}
            stroke={T.tech} strokeWidth="0.6"
            animate={{ pathLength: [0, 1, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 12, delay: i * 2, repeat: Infinity }}
          />
        ))}
      </svg>

      {/* Content */}
      <motion.div style={{ opacity: fade, position: "relative", zIndex: 10, width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", padding: "80px 80px 60px", marginTop: 56, gap: 80, alignItems: "center" }}>

        {/* LEFT — report metadata */}
        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }}>
          {/* Report ID top bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
            <div style={{ height: 1, width: 28, backgroundColor: T.tech }} />
            <MonoLabel color={`${T.tech}`}>Confidential · {data.caseNum} · AI + Doctor Validated</MonoLabel>
          </div>

          {/* Large case title */}
          <div style={{ fontFamily: FONT_MONO, fontSize: "0.58rem", letterSpacing: "0.22em", color: "rgba(248,246,242,0.3)", textTransform: "uppercase", marginBottom: 14 }}>
            Facial Intelligence Report
          </div>
          <h1 style={{ fontFamily: FONT_SERIF, fontSize: "clamp(2.4rem, 4vw, 4rem)", color: "#F8F6F2", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-0.01em", marginBottom: 8 }}>
            {data.concern}
          </h1>
          <div style={{ fontFamily: FONT_SERIF, fontSize: "clamp(1rem, 1.6vw, 1.4rem)", color: "rgba(248,246,242,0.35)", fontWeight: 400, fontStyle: "italic", marginBottom: 48 }}>
            {data.direction}
          </div>

          {/* Metadata table */}
          <div style={{ borderTop: "1px solid rgba(248,246,242,0.1)" }}>
            {[
              { label: "Client Age", value: `${data.age} years` },
              { label: "Primary Concern", value: data.primaryComplaint },
              { label: "Report Type", value: data.reportType },
              { label: "Region", value: data.region },
              { label: "Status", value: "Completed · Validated" },
            ].map((row, i) => (
              <motion.div key={row.label}
                initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                style={{ display: "grid", gridTemplateColumns: "140px 1fr", borderBottom: "1px solid rgba(248,246,242,0.06)", padding: "14px 0" }}
              >
                <MonoLabel color="rgba(248,246,242,0.28)">{row.label}</MonoLabel>
                <div style={{ fontFamily: FONT_SANS, fontSize: "0.85rem", color: "rgba(248,246,242,0.75)", fontWeight: 300 }}>{row.value}</div>
              </motion.div>
            ))}
          </div>

          {/* Issue date */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
            style={{ marginTop: 36, display: "flex", gap: 24 }}
          >
            <div>
              <MonoLabel color="rgba(248,246,242,0.2)">Issued</MonoLabel>
              <div style={{ fontFamily: FONT_MONO, fontSize: "0.68rem", color: "rgba(248,246,242,0.5)", marginTop: 4 }}>2024.11.15</div>
            </div>
            <div>
              <MonoLabel color="rgba(248,246,242,0.2)">Report ID</MonoLabel>
              <div style={{ fontFamily: FONT_MONO, fontSize: "0.68rem", color: "rgba(248,246,242,0.5)", marginTop: 4 }}>YNR-{data.caseNum.replace("Case #", "")}-AI</div>
            </div>
            <div>
              <MonoLabel color="rgba(248,246,242,0.2)">Version</MonoLabel>
              <div style={{ fontFamily: FONT_MONO, fontSize: "0.68rem", color: "rgba(248,246,242,0.5)", marginTop: 4 }}>Final v2.1</div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT — Digital twin + score summary */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 1.2 }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}
        >
          <DigitalTwin />

          {/* Metric score strip */}
          <div style={{ width: "100%", border: "1px solid rgba(248,246,242,0.08)", backgroundColor: "rgba(248,246,242,0.02)" }}>
            {data.metrics.map((m, i) => (
              <div key={m.label} style={{ display: "grid", gridTemplateColumns: "1fr auto 80px", alignItems: "center", gap: 12, padding: "10px 16px", borderBottom: i < data.metrics.length - 1 ? "1px solid rgba(248,246,242,0.05)" : "none" }}>
                <MonoLabel color="rgba(248,246,242,0.3)">{m.label}</MonoLabel>
                <div style={{ height: 1, width: 60, backgroundColor: "rgba(248,246,242,0.06)", position: "relative", overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${m.score}%` }} transition={{ duration: 1.2, delay: 1.2 + i * 0.1 }}
                    style={{ position: "absolute", inset: 0, backgroundColor: T.tech, opacity: 0.5 }}
                  />
                </div>
                <div style={{ fontFamily: FONT_MONO, fontSize: "0.72rem", color: T.tech, textAlign: "right" }}>
                  <CountUp to={m.score} duration={1.4 + i * 0.1} />
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontFamily: FONT_MONO, fontSize: "0.5rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(248,246,242,0.2)", textAlign: "center" }}>
            Facial Digital Twin · AI Scan Active
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}
      >
        <motion.div animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }}
          style={{ width: 1, height: 40, background: `linear-gradient(to bottom, ${T.tech}, transparent)`, transformOrigin: "top" }}
        />
        <MonoLabel color="rgba(248,246,242,0.25)">Scroll to read report</MonoLabel>
      </motion.div>
    </div>
  );
}

// ─── shared section wrapper ───────────────────────────────────────────────────
function Sec({ children, bg = T.bg, py = 96 }: { children: React.ReactNode; bg?: string; py?: number }) {
  return (
    <section style={{ backgroundColor: bg, margin: "0 -60px", padding: `${py}px 60px` }}>
      {children}
    </section>
  );
}

// ─── 02 Initial Concern ───────────────────────────────────────────────────────
function S02InitialConcern({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0" }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 02 · Client Perspective" title="What The Client Thought" subtitle="Perceived concerns before structural analysis" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
        <div>
          {/* Belief rows */}
          <div style={{ border: `1px solid ${T.line}` }}>
            {data.initialBeliefs.map((b, i) => (
              <motion.div key={b}
                initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + i * 0.1 }}
                style={{ display: "grid", gridTemplateColumns: "40px 1fr auto", alignItems: "center", padding: "16px 20px", borderBottom: i < data.initialBeliefs.length - 1 ? `1px solid ${T.line}` : "none", gap: 16 }}
              >
                <MonoLabel color={T.muted}>0{i + 1}</MonoLabel>
                <span style={{ fontFamily: FONT_SERIF, fontSize: "1.1rem", color: T.text, fontStyle: "italic", fontWeight: 400 }}>{b}</span>
                <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: T.line }} />
              </motion.div>
            ))}
          </div>

          {/* Insight callout */}
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
            style={{ marginTop: 24, padding: "20px 22px", borderLeft: `2px solid ${T.tech}`, backgroundColor: `${T.tech}06` }}
          >
            <MonoLabel color={T.tech}>YANORA Structural Insight</MonoLabel>
            <p style={{ fontFamily: FONT_SANS, fontSize: "0.85rem", color: T.text, opacity: 0.6, lineHeight: 1.7, fontWeight: 300, marginTop: 8 }}>
              The visible concern is rarely the root cause. Understanding the structural origin changes everything about how improvement is approached.
            </p>
          </motion.div>
        </div>

        {/* Lifestyle photo */}
        <motion.div initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }} animate={inView ? { opacity: 1, clipPath: "inset(0% 0 0 0)" } : {}}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          style={{ position: "relative", overflow: "hidden", backgroundColor: "#D9D2C7", aspectRatio: "3/4" }}
        >
          <img src={data.lifestyleImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", filter: "saturate(0.8) brightness(0.93)" }} />
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px 20px", background: "linear-gradient(to top, rgba(13,20,16,0.55), transparent)" }}>
            <MonoLabel color="rgba(248,246,242,0.5)">{data.region} · {data.caseNum}</MonoLabel>
          </div>
        </motion.div>
      </div>

      <SectionFooter caseNum={data.caseNum} sectionId="S02" />
    </section>
  );
}

// ─── 03 Structure Map ─────────────────────────────────────────────────────────
function S03StructureMap({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hov, setHov] = useState<string | null>(null);

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 03 · Zone Assessment" title="Facial Structure Map" subtitle="Status assessment across six anatomical zones" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>
        {/* Zone table */}
        <div>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", padding: "8px 16px", backgroundColor: T.paper, borderBottom: `1px solid ${T.line}` }}>
            <MonoLabel>Zone</MonoLabel>
            <MonoLabel>Status</MonoLabel>
          </div>
          <div style={{ border: `1px solid ${T.line}`, borderTop: "none" }}>
            {data.structureZones.map((z, i) => (
              <motion.div key={z.label}
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.15 + i * 0.08 }}
                onMouseEnter={() => setHov(z.label)} onMouseLeave={() => setHov(null)}
                style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", padding: "14px 16px", borderBottom: i < data.structureZones.length - 1 ? `1px solid ${T.faint}` : "none", backgroundColor: hov === z.label ? `${T.faint}` : "transparent", cursor: "default", transition: "background 0.25s" }}
              >
                <div style={{ fontFamily: FONT_SANS, fontSize: "0.88rem", color: T.text, fontWeight: 300 }}>{z.label}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: STATUS_CLR[z.status] }} />
                  <div style={{ fontFamily: FONT_MONO, fontSize: "0.58rem", letterSpacing: "0.12em", color: STATUS_CLR[z.status] }}>{z.status}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
            {["Excellent", "Good", "Moderate", "Attention"].map(s => (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <div style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: STATUS_CLR[s] }} />
                <MonoLabel color={T.muted}>{s}</MonoLabel>
              </div>
            ))}
          </div>

          {/* Attention boxes */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 28 }}>
            {[
              { label: "Primary Attention", value: data.primaryAttention, c: STATUS_CLR["Attention"] },
              { label: "Secondary Attention", value: data.secondaryAttention, c: STATUS_CLR["Moderate"] },
            ].map(item => (
              <div key={item.label} style={{ padding: "14px 16px", border: `1px solid ${item.c}33`, backgroundColor: `${item.c}08` }}>
                <MonoLabel color={item.c}>{item.label}</MonoLabel>
                <div style={{ fontFamily: FONT_SANS, fontSize: "0.85rem", color: T.text, fontWeight: 300, marginTop: 6 }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Abstract face diagram */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }} style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ position: "relative", width: 240 }}>
            <svg viewBox="0 0 240 340" style={{ width: "100%", height: "auto" }} fill="none">
              <motion.ellipse cx="120" cy="168" rx="95" ry="150" stroke={T.line} strokeWidth="0.8" fill={`${T.bg}cc`}
                initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ duration: 2 }} />
              {data.structureZones.map((z, i) => {
                const tops =    [10, 48, 72, 92, 114, 130];
                const heights = [30, 26, 22, 22, 16,  22];
                const isH = hov === z.label;
                return (
                  <motion.rect key={z.label} x="32" y={tops[i] + 5} width="176" height={heights[i]} rx="2"
                    fill={STATUS_CLR[z.status]} fillOpacity={isH ? 0.22 : 0.07}
                    stroke={isH ? STATUS_CLR[z.status] : "none"} strokeWidth="0.7"
                    style={{ transition: "all 0.3s" }}
                  />
                );
              })}
              <ellipse cx="90" cy="122" rx="16" ry="8" stroke={T.line} strokeWidth="0.6" fill="none" />
              <ellipse cx="150" cy="122" rx="16" ry="8" stroke={T.line} strokeWidth="0.6" fill="none" />
              <path d="M120 133 L114 154 Q120 158 126 154" stroke={T.line} strokeWidth="0.6" fill="none" />
              <path d="M100 180 Q120 190 140 180" stroke={T.line} strokeWidth="0.6" fill="none" />
            </svg>
          </div>
        </motion.div>
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S03" />
    </section>
  );
}

// ─── 04 Radar ─────────────────────────────────────────────────────────────────
function S04Radar({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 04 · Multi-Dimensional Analysis" title="Aesthetic Performance Radar" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 1, delay: 0.2 }}>
          <RadarChart data={data.radar} inView={inView} />
        </motion.div>

        <div>
          {/* Score table */}
          <div style={{ border: `1px solid ${T.line}`, marginBottom: 28 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", padding: "8px 16px", backgroundColor: T.paper, borderBottom: `1px solid ${T.line}` }}>
              <MonoLabel>Dimension</MonoLabel>
              <MonoLabel>Score</MonoLabel>
              <MonoLabel>Bar</MonoLabel>
            </div>
            {data.radar.map((d, i) => (
              <motion.div key={d.label}
                initial={{ opacity: 0, x: 16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 + i * 0.08 }}
                style={{ display: "grid", gridTemplateColumns: "1fr 40px 80px", alignItems: "center", gap: 12, padding: "11px 16px", borderBottom: i < data.radar.length - 1 ? `1px solid ${T.faint}` : "none" }}
              >
                <div style={{ fontFamily: FONT_SANS, fontSize: "0.85rem", color: T.text, fontWeight: 300 }}>{d.label}</div>
                <div style={{ fontFamily: FONT_MONO, fontSize: "0.7rem", color: T.tech, textAlign: "right" }}>{d.score}</div>
                <div style={{ height: 1.5, backgroundColor: T.line, position: "relative", overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={inView ? { width: `${d.score}%` } : {}} transition={{ duration: 1.1, delay: 0.5 + i * 0.08 }}
                    style={{ position: "absolute", inset: 0, backgroundColor: T.tech, opacity: 0.65 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.blockquote initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }}
            style={{ borderLeft: `2px solid ${T.line}`, paddingLeft: 18, margin: 0 }}
          >
            <p style={{ fontFamily: FONT_SERIF, fontSize: "0.95rem", color: T.text, opacity: 0.5, lineHeight: 1.75, fontStyle: "italic", fontWeight: 400 }}>
              "Beauty is not one score. It is a balance of structure, light and identity."
            </p>
          </motion.blockquote>
        </div>
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S04" />
    </section>
  );
}

// ─── 05 Diagnosis ─────────────────────────────────────────────────────────────
function S05Diagnosis({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const impactClr: Record<string, string> = { High: T.ai, "Medium-High": T.gold, Medium: T.tech };

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 05 · AI Structural Diagnosis" title="Root Cause Diagnosis" subtitle="Identified causes ranked by AI confidence score" />
      </motion.div>

      <div style={{ display: "flex", flexDirection: "column", gap: 0, border: `1px solid ${T.line}` }}>
        {/* Table head */}
        <div style={{ display: "grid", gridTemplateColumns: "80px 1fr 2.5fr 90px 90px", gap: 0, backgroundColor: T.paper, padding: "10px 20px", borderBottom: `1px solid ${T.line}` }}>
          {["Rank", "Cause", "Description", "Confidence", "Impact"].map(h => (
            <MonoLabel key={h}>{h}</MonoLabel>
          ))}
        </div>

        {data.diagnoses.map((d, i) => (
          <motion.div key={d.cause}
            initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 + i * 0.14 }}
            style={{ display: "grid", gridTemplateColumns: "80px 1fr 2.5fr 90px 90px", gap: 0, padding: "22px 20px", borderBottom: i < data.diagnoses.length - 1 ? `1px solid ${T.faint}` : "none", alignItems: "start", transition: "background 0.25s" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.backgroundColor = T.faint)}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.backgroundColor = "transparent")}
          >
            <div style={{ fontFamily: FONT_MONO, fontSize: "0.58rem", color: T.tech }}>{d.rank}</div>
            <div style={{ fontFamily: FONT_SERIF, fontSize: "1rem", color: T.text, fontWeight: 400, paddingRight: 16 }}>{d.cause}</div>
            <div style={{ fontFamily: FONT_SANS, fontSize: "0.82rem", color: T.text, opacity: 0.5, lineHeight: 1.6, fontWeight: 300, paddingRight: 16 }}>{d.desc}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: "0.85rem", color: T.tech, fontWeight: 400 }}>
              {inView ? <CountUp to={d.confidence} suffix="%" duration={1.3 + i * 0.1} /> : "0%"}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: "0.56rem", letterSpacing: "0.1em", color: impactClr[d.impact] ?? T.gold, border: `1px solid ${(impactClr[d.impact] ?? T.gold)}44`, padding: "3px 8px", display: "inline-block" }}>
              {d.impact}
            </div>
          </motion.div>
        ))}
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S05" />
    </section>
  );
}

// ─── 06 Priority Matrix ───────────────────────────────────────────────────────
function S06Matrix({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 06 · Priority System" title="Improvement Priority Matrix" subtitle="AI-ranked treatment sequence by impact and urgency" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
        {/* Scatter plot */}
        <div>
          <div style={{ position: "relative", paddingBottom: "100%", border: `1px solid ${T.line}`, backgroundColor: T.paper }}>
            <div style={{ position: "absolute", inset: 0 }}>
              <div style={{ position: "absolute", left: "50%", top: 0, bottom: 0, width: 1, backgroundColor: T.line, opacity: 0.5 }} />
              <div style={{ position: "absolute", top: "50%", left: 0, right: 0, height: 1, backgroundColor: T.line, opacity: 0.5 }} />
              <div style={{ position: "absolute", bottom: -22, left: "50%", transform: "translateX(-50%)" }}><MonoLabel>High Impact →</MonoLabel></div>
              <div style={{ position: "absolute", left: -48, top: "50%", transform: "translateY(-50%) rotate(-90deg)" }}><MonoLabel>Priority →</MonoLabel></div>

              {data.matrixNodes.map((n, i) => (
                <motion.div key={n.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={inView ? { scale: 1, opacity: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 260 }}
                  style={{ position: "absolute", left: `${n.x}%`, top: `${100 - n.y}%`, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}
                >
                  <motion.div
                    animate={{ boxShadow: [`0 0 0 0 ${T.tech}44`, `0 0 0 10px ${T.tech}00`] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.35 }}
                    style={{ width: 26, height: 26, borderRadius: "50%", backgroundColor: T.tech, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}
                  >
                    <span style={{ fontFamily: FONT_MONO, fontSize: "0.55rem", color: "#F8F6F2" }}>{n.id}</span>
                  </motion.div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: "0.48rem", letterSpacing: "0.08em", color: T.muted, backgroundColor: T.bg, padding: "1px 5px", whiteSpace: "nowrap" }}>
                    {n.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Priority list as table */}
        <div>
          <div style={{ border: `1px solid ${T.line}` }}>
            <div style={{ display: "grid", gridTemplateColumns: "36px 1fr", gap: 0, backgroundColor: T.paper, padding: "8px 16px", borderBottom: `1px solid ${T.line}` }}>
              <MonoLabel>#</MonoLabel>
              <MonoLabel>AI-Recommended Priority</MonoLabel>
            </div>
            {data.priorities.map((p, i) => (
              <motion.div key={p.step}
                initial={{ opacity: 0, x: 16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                style={{ display: "grid", gridTemplateColumns: "36px 1fr", alignItems: "center", padding: "16px", borderBottom: i < data.priorities.length - 1 ? `1px solid ${T.faint}` : "none" }}
              >
                <div style={{ fontFamily: FONT_MONO, fontSize: "0.65rem", color: T.tech }}>{p.step}</div>
                <div style={{ fontFamily: FONT_SERIF, fontSize: "1rem", color: T.text, fontWeight: 400 }}>{p.title}</div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
            style={{ marginTop: 20, padding: "14px 16px", backgroundColor: T.paper, border: `1px solid ${T.line}` }}
          >
            <MonoLabel color={T.tech}>AI Auto-Sort Basis</MonoLabel>
            <p style={{ fontFamily: FONT_SANS, fontSize: "0.82rem", color: T.muted, lineHeight: 1.6, fontWeight: 300, marginTop: 8 }}>
              Priority order is determined by structural impact level, recovery timeline, and interdependency between treatment areas.
            </p>
          </motion.div>
        </div>
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S06" />
    </section>
  );
}

// ─── 07 Predictive Engine ─────────────────────────────────────────────────────
function S07Predictive({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 07 · Predictive Outcome Engine" title="Projected Improvement" subtitle="Current state → AI projection → Potential result" />
      </motion.div>

      {/* Column headers */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 80px 80px 100px", gap: "0 16px", padding: "8px 20px", backgroundColor: T.paper, border: `1px solid ${T.line}`, borderBottom: "none" }}>
        <MonoLabel>Metric</MonoLabel>
        <MonoLabel>Current</MonoLabel>
        <MonoLabel>Gain</MonoLabel>
        <MonoLabel>Projected</MonoLabel>
        <MonoLabel>Progress</MonoLabel>
      </div>

      <div style={{ border: `1px solid ${T.line}` }}>
        {data.predictive.map((d, i) => (
          <motion.div key={d.label}
            initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.12 + i * 0.1 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 80px 80px 80px 100px", gap: "0 16px", padding: "18px 20px", alignItems: "center", borderBottom: i < data.predictive.length - 1 ? `1px solid ${T.faint}` : "none" }}
          >
            <div style={{ fontFamily: FONT_SANS, fontSize: "0.9rem", color: T.text, fontWeight: 300 }}>{d.label}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: "1rem", color: "rgba(23,33,29,0.3)", fontWeight: 400 }}>{d.current}</div>
            <div style={{ fontFamily: FONT_MONO, fontSize: "0.78rem", color: T.tech }}>
              +{d.projected - d.current}
            </div>
            <div style={{ fontFamily: FONT_MONO, fontSize: "1rem", color: T.tech, fontWeight: 400 }}>
              {inView ? <AnimFrom from={d.current} to={d.projected} inView={inView} /> : d.current}
            </div>
            {/* Progress bar */}
            <div style={{ height: 2, backgroundColor: T.line, position: "relative", overflow: "hidden" }}>
              <motion.div initial={{ width: 0 }} animate={inView ? { width: `${d.projected}%` } : {}} transition={{ duration: 1.4, delay: 0.4 + i * 0.1 }}
                style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, rgba(47,111,100,0.4), ${T.tech})` }}
              />
              <motion.div initial={{ width: 0 }} animate={inView ? { width: `${d.current}%` } : {}} transition={{ duration: 0.8 }}
                style={{ position: "absolute", inset: 0, width: `${d.current}%`, backgroundColor: "rgba(23,33,29,0.15)" }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
        style={{ marginTop: 20, display: "flex", gap: 16 }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 24, height: 2, backgroundColor: "rgba(23,33,29,0.15)" }} /><MonoLabel>Current baseline</MonoLabel></div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}><div style={{ width: 24, height: 2, backgroundColor: T.tech }} /><MonoLabel color={T.tech}>AI projection</MonoLabel></div>
      </motion.div>
      <SectionFooter caseNum={data.caseNum} sectionId="S07" />
    </section>
  );
}

// ─── 08 Strategy ──────────────────────────────────────────────────────────────
function S08Strategy({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 08 · Treatment Strategy" title="YANORA Strategy" subtitle="Four strategic directions — no procedures named, no prices listed" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
        {data.strategies.map((s, i) => (
          <motion.div key={s.num}
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 + i * 0.1 }}
            style={{ padding: "36px 32px", border: `1px solid ${T.line}`, backgroundColor: i % 2 === 0 ? T.bg : T.paper, cursor: "default" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = T.tech + "55")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = T.line)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div style={{ fontFamily: FONT_MONO, fontSize: "0.65rem", color: T.tech }}>{s.num}</div>
              <div style={{ width: 1, height: 32, backgroundColor: T.line }} />
              <div style={{ fontFamily: FONT_MONO, fontSize: "0.52rem", letterSpacing: "0.12em", color: T.muted, textTransform: "uppercase", maxWidth: 110, textAlign: "right" }}>{s.subtitle}</div>
            </div>
            <div style={{ fontFamily: FONT_SERIF, fontSize: "1.2rem", color: T.text, fontWeight: 400, marginBottom: 10 }}>{s.title}</div>
            <Divider my={14} />
            <div style={{ fontFamily: FONT_SANS, fontSize: "0.83rem", color: T.text, opacity: 0.5, lineHeight: 1.65, fontWeight: 300 }}>{s.desc}</div>
          </motion.div>
        ))}
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S08" />
    </section>
  );
}

// ─── 09 Validation ────────────────────────────────────────────────────────────
function S09Validation({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 09 · Multi-Doctor Validation" title="AI + Doctor Validation Layer" subtitle="Five-stage review process from AI analysis to final consensus" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        {/* Validation path — vertical */}
        <div>
          {data.validationPath.map((step, i) => (
            <motion.div key={step}
              initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 + i * 0.15 }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                {/* Node */}
                <motion.div
                  initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ delay: 0.2 + i * 0.15, type: "spring" }}
                  style={{ width: 36, height: 36, borderRadius: "50%", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${i === 0 ? T.ai : i === data.validationPath.length - 1 ? T.tech : T.line}`, backgroundColor: i === data.validationPath.length - 1 ? T.tech : T.bg, position: "relative" }}
                >
                  {(i === 0 || i === data.validationPath.length - 1) && (
                    <motion.div animate={{ scale: [1, 1.6], opacity: [0.5, 0] }} transition={{ duration: 2.2, repeat: Infinity }}
                      style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `1px solid ${i === 0 ? T.ai : T.tech}` }}
                    />
                  )}
                  <MonoLabel color={i === data.validationPath.length - 1 ? "#F8F6F2" : i === 0 ? T.ai : T.muted}>{String(i + 1).padStart(2, "0")}</MonoLabel>
                </motion.div>
                <div style={{ fontFamily: FONT_SANS, fontSize: "0.88rem", color: T.text, fontWeight: 300 }}>{step}</div>
              </div>
              {i < data.validationPath.length - 1 && (
                <motion.div
                  initial={{ scaleY: 0 }} animate={inView ? { scaleY: 1 } : {}} transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                  style={{ marginLeft: 18, width: 1, height: 28, background: `linear-gradient(to bottom, rgba(47,111,100,0.3), rgba(47,111,100,0.05))`, transformOrigin: "top" }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Consensus score + note */}
        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}
          style={{ textAlign: "center" }}
        >
          <MonoLabel>Consensus Score</MonoLabel>
          <div style={{ fontFamily: FONT_SERIF, fontSize: "6rem", color: T.tech, fontWeight: 400, lineHeight: 1, margin: "12px 0" }}>
            {inView ? <CountUp to={data.consensusScore} suffix="%" duration={1.8} /> : "0%"}
          </div>
          <Divider my={24} />
          <p style={{ fontFamily: FONT_SANS, fontSize: "0.85rem", color: T.muted, lineHeight: 1.75, fontWeight: 300, maxWidth: 300, margin: "0 auto" }}>
            The final direction is not decided by AI alone. It is reviewed through a multi-specialist system.
          </p>
        </motion.div>
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S09" />
    </section>
  );
}

// ─── 10 Timeline ──────────────────────────────────────────────────────────────
function S10Timeline({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 10 · Recovery Timeline" title="Expected Transformation Timeline" />
      </motion.div>

      <div style={{ overflowX: "auto" }}>
        <div style={{ position: "relative", minWidth: 720 }}>
          {/* Track */}
          <div style={{ position: "absolute", top: 18, left: 0, right: 0, height: 1, backgroundColor: T.line }}>
            <motion.div initial={{ width: 0 }} animate={inView ? { width: "100%" } : {}} transition={{ duration: 2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${T.tech}, rgba(47,111,100,0.2))` }}
            />
          </div>

          <div style={{ display: "flex" }}>
            {data.timeline.map((item, i) => (
              <div key={item.time} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
                {/* Node */}
                <motion.div
                  initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ delay: 0.5 + i * 0.2, type: "spring" }}
                  style={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: i === 0 ? T.tech : T.bg, border: `1px solid ${i === 0 ? T.tech : T.line}`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", zIndex: 1, flexShrink: 0 }}
                >
                  {i === 0 && <motion.div animate={{ scale: [1, 1.6], opacity: [0.4, 0] }} transition={{ duration: 2, repeat: Infinity }} style={{ position: "absolute", inset: 0, borderRadius: "50%", border: `1px solid ${T.tech}` }} />}
                  <MonoLabel color={i === 0 ? "#F8F6F2" : T.muted}>{String(i + 1).padStart(2, "0")}</MonoLabel>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 8 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.65 + i * 0.2 }}
                  style={{ marginTop: 16, textAlign: "center", padding: "0 8px" }}
                >
                  <div style={{ fontFamily: FONT_MONO, fontSize: "0.6rem", letterSpacing: "0.12em", color: T.tech, marginBottom: 5 }}>{item.time}</div>
                  <div style={{ fontFamily: FONT_SERIF, fontSize: "0.9rem", color: T.text, fontWeight: 400, marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontFamily: FONT_SANS, fontSize: "0.75rem", color: T.muted, fontWeight: 300, lineHeight: 1.5 }}>{item.desc}</div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S10" />
    </section>
  );
}

// ─── 11 Life After ────────────────────────────────────────────────────────────
function S11LifeAfter({ data }: { data: CaseData }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 11 · Result Experience" title="Life After Improvement" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 3, height: 480 }}>
        {/* Image */}
        <div style={{ overflow: "hidden", position: "relative", backgroundColor: "#D9D2C7" }}>
          <motion.img src={data.afterImage} alt="" style={{ width: "100%", height: "115%", objectFit: "cover", objectPosition: "center", filter: "saturate(0.75) brightness(0.85)", y: imgY }} />
        </div>

        {/* Text panel */}
        <motion.div initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.25 }}
          style={{ backgroundColor: T.paper, border: `1px solid ${T.line}`, padding: "44px 40px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}
        >
          <div>
            <MonoLabel>Improvement Qualities</MonoLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 0, marginTop: 24 }}>
              {data.outcomes.map((o, i) => (
                <motion.div key={o} initial={{ opacity: 0, x: 16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.4 + i * 0.12 }}
                  style={{ padding: "16px 0", borderBottom: `1px solid ${T.faint}`, display: "flex", alignItems: "center", gap: 14 }}
                >
                  <div style={{ width: 5, height: 5, borderRadius: "50%", backgroundColor: T.tech, flexShrink: 0 }} />
                  <div style={{ fontFamily: FONT_SERIF, fontSize: "1.4rem", color: T.text, fontWeight: 400 }}>{o}</div>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.85 }}
            style={{ marginTop: 32, paddingTop: 24, borderTop: `1px solid ${T.line}` }}
          >
            <p style={{ fontFamily: FONT_SERIF, fontSize: "0.88rem", color: T.muted, lineHeight: 1.75, fontStyle: "italic" }}>
              "{data.chineseQuote}"
            </p>
          </motion.div>
        </motion.div>
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S11" />
    </section>
  );
}

// ─── 12 Similar Cases ─────────────────────────────────────────────────────────
function S12Similar({ data }: { data: CaseData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "96px 0", borderTop: `1px solid ${T.line}` }}>
      <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }}>
        <ChapterHeader num="Section 12 · Related Cases" title="Cases With Similar Structure" subtitle="Structural similarity matched by AI facial mapping" />
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2 }}>
        {data.similarCases.map((sc, i) => (
          <motion.div key={sc.caseNum}
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.1 + i * 0.12 }}
            style={{ border: `1px solid ${T.line}`, overflow: "hidden", cursor: "pointer" }}
            onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = T.tech + "55")}
            onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = T.line)}
          >
            <div style={{ height: 260, overflow: "hidden", position: "relative", backgroundColor: "#D9D2C7" }}>
              <img src={sc.image} alt={sc.concern} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top", transition: "transform 0.9s cubic-bezier(0.16,1,0.3,1), filter 0.5s", filter: "saturate(0.82)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1.05)"; (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.95)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = "scale(1)"; (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.82)"; }}
              />
            </div>
            <div style={{ padding: "18px 18px", backgroundColor: T.bg }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto", marginBottom: 6 }}>
                <MonoLabel>{sc.caseNum}</MonoLabel>
                <div style={{ fontFamily: FONT_MONO, fontSize: "0.65rem", color: T.tech }}>{sc.similarity}% match</div>
              </div>
              <div style={{ fontFamily: FONT_SANS, fontSize: "0.88rem", color: T.text, fontWeight: 300 }}>{sc.concern}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <SectionFooter caseNum={data.caseNum} sectionId="S12" />
    </section>
  );
}

// ─── 13 Final CTA ─────────────────────────────────────────────────────────────
function S13CTA({ onClose }: { onClose: () => void }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ padding: "120px 0 160px", borderTop: `1px solid ${T.line}`, textAlign: "center" }}>
      <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.8 }}>
        <MonoLabel>End of Report · YANORA Facial Intelligence · Understand Before You Change</MonoLabel>
      </motion.div>

      <div style={{ fontFamily: FONT_SERIF, fontSize: "clamp(2.2rem, 4.5vw, 4.2rem)", color: T.text, fontWeight: 400, lineHeight: 1.08, letterSpacing: "-0.015em", marginTop: 32, marginBottom: 24 }}>
        {["Beautiful Results", "Start With", "Understanding."].map((line, i) => (
          <div key={i} style={{ overflow: "hidden" }}>
            <motion.div initial={{ y: "110%" }} animate={inView ? { y: "0%" } : {}} transition={{ duration: 1.1, delay: 0.1 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
              style={{ fontStyle: i === 2 ? "italic" : "normal" }}
            >{line}</motion.div>
          </div>
        ))}
      </div>

      <Divider my={32} />

      <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }}
        style={{ fontFamily: FONT_SANS, fontSize: "0.9rem", color: T.muted, lineHeight: 1.85, fontWeight: 300, marginBottom: 44 }}
      >
        Before changing anything, understand your face.
      </motion.p>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.75 }}
        style={{ display: "flex", gap: 10, justifyContent: "center" }}
      >
        <motion.button whileHover={{ scale: 1.02 }}
          style={{ fontFamily: FONT_MONO, fontSize: "0.65rem", letterSpacing: "0.16em", textTransform: "uppercase", color: "#F8F6F2", backgroundColor: T.text, border: "none", padding: "16px 40px", cursor: "pointer" }}
        >
          Start Your Own Analysis
        </motion.button>
        <motion.button whileHover={{ scale: 1.02 }} onClick={onClose}
          style={{ fontFamily: FONT_MONO, fontSize: "0.65rem", letterSpacing: "0.16em", textTransform: "uppercase", color: T.text, backgroundColor: "transparent", border: `1px solid ${T.line}`, padding: "16px 32px", cursor: "pointer" }}
        >
          ← Back to Cases
        </motion.button>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 1.1 }}
        style={{ marginTop: 80, display: "flex", justifyContent: "space-between", alignItems: "center" }}
      >
        <div style={{ fontFamily: FONT_SERIF, fontSize: "0.95rem", letterSpacing: "0.08em", color: T.text }}>YANORA</div>
        <MonoLabel>Facial Intelligence Library · 2024 · All rights reserved</MonoLabel>
        <MonoLabel>Privacy · Terms · Contact</MonoLabel>
      </motion.div>
    </section>
  );
}
