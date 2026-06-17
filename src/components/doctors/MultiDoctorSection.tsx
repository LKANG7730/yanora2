'use client';
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const specialties = [
  { id: "rejuvenation", number: "01", title: "Facial Rejuvenation", chinese: "面部年轻化", desc: "SMAS 面部提升 · 深层年轻化", zone: "upper", doctor: "Dr. Chen Wei", credential: "SMAS Lift Specialist · 18 years", color: "#B79B79" },
  { id: "harmony", number: "02", title: "Facial Harmony", chinese: "面部协调", desc: "鼻部 · 轮廓 · 比例协调", zone: "middle", doctor: "Dr. Zhang Lin", credential: "Rhinoplasty & Contour · 14 years", color: "#7A9388" },
  { id: "revision", number: "03", title: "Reconstructive Revision", chinese: "修复重建", desc: "修复 · 感染 · 复杂调整", zone: "lower", doctor: "Dr. Liu Fang", credential: "Revision Surgery · 20 years", color: "#D9D2C7" },
];

function FaceDiagram({ activeZone }: { activeZone: string | null }) {
  return (
    <svg viewBox="0 0 300 420" className="w-full h-full" style={{ maxHeight: "600px" }}>
      <defs>
        <radialGradient id="upperGlow" cx="50%" cy="25%" r="40%">
          <stop offset="0%" stopColor="#B79B79" stopOpacity={activeZone === "upper" ? 0.3 : 0} />
          <stop offset="100%" stopColor="#B79B79" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="middleGlow" cx="50%" cy="50%" r="40%">
          <stop offset="0%" stopColor="#7A9388" stopOpacity={activeZone === "middle" ? 0.3 : 0} />
          <stop offset="100%" stopColor="#7A9388" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lowerGlow" cx="50%" cy="75%" r="40%">
          <stop offset="0%" stopColor="#D9D2C7" stopOpacity={activeZone === "lower" ? 0.5 : 0} />
          <stop offset="100%" stopColor="#D9D2C7" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <rect x="0" y="0" width="300" height="140" fill="url(#upperGlow)" style={{ transition: "all 0.8s ease" }} />
      <rect x="0" y="130" width="300" height="160" fill="url(#middleGlow)" style={{ transition: "all 0.8s ease" }} />
      <rect x="0" y="270" width="300" height="150" fill="url(#lowerGlow)" style={{ transition: "all 0.8s ease" }} />
      <path d="M150,30 C190,30 230,60 235,110 C240,160 235,210 225,250 C215,280 200,310 185,340 C175,360 162,375 150,380 C138,375 125,360 115,340 C100,310 85,280 75,250 C65,210 60,160 65,110 C70,60 110,30 150,30 Z"
        fill="none" stroke={activeZone ? specialties.find(s => s.zone === activeZone)?.color || "#F8F6F2" : "rgba(248,246,242,0.4)"} strokeWidth="1" style={{ transition: "stroke 0.8s ease" }} filter={activeZone ? "url(#glow)" : undefined} />
      <line x1="75" y1="155" x2="225" y2="155" stroke="rgba(248,246,242,0.15)" strokeWidth="0.5" strokeDasharray="4,4" />
      <line x1="70" y1="270" x2="230" y2="270" stroke="rgba(248,246,242,0.15)" strokeWidth="0.5" strokeDasharray="4,4" />
      <ellipse cx="115" cy="135" rx="18" ry="8" fill="none" stroke={activeZone === "upper" ? "#B79B79" : "rgba(248,246,242,0.25)"} strokeWidth="1" style={{ transition: "all 0.6s ease" }} filter={activeZone === "upper" ? "url(#glow)" : undefined} />
      <ellipse cx="185" cy="135" rx="18" ry="8" fill="none" stroke={activeZone === "upper" ? "#B79B79" : "rgba(248,246,242,0.25)"} strokeWidth="1" style={{ transition: "all 0.6s ease" }} filter={activeZone === "upper" ? "url(#glow)" : undefined} />
      <path d="M145,175 L140,220 L130,235 M155,175 L160,220 L170,235 M130,235 C140,245 160,245 170,235" fill="none" stroke={activeZone === "middle" ? "#7A9388" : "rgba(248,246,242,0.2)"} strokeWidth="1" style={{ transition: "all 0.6s ease" }} filter={activeZone === "middle" ? "url(#glow)" : undefined} />
      <path d="M120,295 C130,285 145,282 150,285 C155,282 170,285 180,295 M120,295 C130,308 145,315 150,312 C155,315 170,308 180,295" fill="none" stroke={activeZone === "lower" ? "#D9D2C7" : "rgba(248,246,242,0.2)"} strokeWidth="1" style={{ transition: "all 0.6s ease" }} filter={activeZone === "lower" ? "url(#glow)" : undefined} />
      <line x1="150" y1="55" x2="150" y2="375" stroke="rgba(248,246,242,0.08)" strokeWidth="0.3" strokeDasharray="3,6" />
    </svg>
  );
}

export function MultiDoctorSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [activeZone, setActiveZone] = useState<string | null>(null);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" style={{ background: "#17211D" }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg className="w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 20 }).map((_, i) => <line key={`v${i}`} x1={i * 80} y1="0" x2={i * 80} y2="900" stroke="#F8F6F2" strokeWidth="1" />)}
          {Array.from({ length: 12 }).map((_, i) => <line key={`h${i}`} x1="0" y1={i * 80} x2="1440" y2={i * 80} stroke="#F8F6F2" strokeWidth="1" />)}
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1 }} className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
            <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.35em" }}>03 / MULTI-DOCTOR SYSTEM</span>
          </div>
          <h2 style={{ color: "#F8F6F2", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 3rem)", lineHeight: 1.55, letterSpacing: "0.01em" }}>
            不同的问题，<br />需要不同的专项医生。
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 1.2, delay: 0.3 }} className="flex justify-center">
            <div style={{ width: "100%", maxWidth: "380px" }}>
              <FaceDiagram activeZone={activeZone} />
            </div>
          </motion.div>

          <div className="flex flex-col gap-0">
            {specialties.map((spec, i) => (
              <motion.div
                key={spec.id}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.4 + i * 0.15 }}
                onMouseEnter={() => setActiveZone(spec.zone)}
                onMouseLeave={() => setActiveZone(null)}
                className="group relative cursor-default"
                style={{ borderTop: "1px solid rgba(248,246,242,0.08)", padding: "2rem 0", transition: "all 0.5s ease" }}
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                  style={{ background: `linear-gradient(90deg, ${spec.color}08, transparent)` }} />
                <div className="relative flex items-start gap-8">
                  <span style={{ color: spec.color, fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1rem", letterSpacing: "0.12em", paddingTop: "4px", opacity: 0.7 }}>
                    {spec.number}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-baseline gap-4 mb-2">
                      <h3 style={{ color: activeZone === spec.zone ? spec.color : "#F8F6F2", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.3rem", letterSpacing: "0.04em", transition: "color 0.5s ease" }}>
                        {spec.title}
                      </h3>
                      <span style={{ color: "rgba(248,246,242,0.35)", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "0.82rem" }}>
                        {spec.chinese}
                      </span>
                    </div>
                    <p style={{ color: "rgba(248,246,242,0.5)", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.82rem", letterSpacing: "0.04em", marginBottom: "1rem" }}>
                      {spec.desc}
                    </p>
                    <motion.div
                      initial={false}
                      animate={{ height: activeZone === spec.zone ? "auto" : 0, opacity: activeZone === spec.zone ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="flex items-center gap-3 pt-2">
                        <div style={{ width: "24px", height: "1px", background: spec.color, opacity: 0.5 }} />
                        <span style={{ color: spec.color, fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.78rem", letterSpacing: "0.08em" }}>
                          {spec.doctor}
                        </span>
                        <span style={{ color: "rgba(248,246,242,0.35)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.72rem" }}>
                          · {spec.credential}
                        </span>
                      </div>
                    </motion.div>
                  </div>
                  <motion.div animate={{ x: activeZone === spec.zone ? 4 : 0, opacity: activeZone === spec.zone ? 1 : 0.2 }} transition={{ duration: 0.4 }}
                    style={{ color: spec.color, fontSize: "0.8rem", paddingTop: "4px" }}>
                    →
                  </motion.div>
                </div>
              </motion.div>
            ))}
            <div style={{ borderTop: "1px solid rgba(248,246,242,0.08)" }} />
          </div>
        </div>
      </div>
    </section>
  );
}
