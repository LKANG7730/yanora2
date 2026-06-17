'use client';
import { useRef } from "react";
import { motion, useInView } from "motion/react";

const steps = [
  { id: "01", label: "Online Consultation", desc: "Initial assessment via secure video",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5"><rect x="2" y="3" width="20" height="14" rx="1" /><path d="M8 21h8M12 17v4" /></svg> },
  { id: "02", label: "AI Analysis", desc: "Facial structure mapping & scoring",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" /></svg> },
  { id: "03", label: "Doctor Matching", desc: "Multi-specialist review & assignment",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg> },
  { id: "04", label: "Arrival Service", desc: "Airport transfer & concierge coordination",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg> },
  { id: "05", label: "Hospital Coordination", desc: "Seamless inter-hospital communication",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg> },
  { id: "06", label: "Recovery Support", desc: "Post-op monitoring & follow-up care",
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="w-5 h-5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg> },
];

function Step({ step, index, total, isInView }: { step: typeof steps[0]; index: number; total: number; isInView: boolean }) {
  const isLast = index === total - 1;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.3 + index * 0.12 }} className="flex gap-6 items-start">
      <div className="flex flex-col items-center" style={{ minWidth: "40px" }}>
        <motion.div initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ duration: 0.4, delay: 0.4 + index * 0.12 }}
          className="flex items-center justify-center"
          style={{ width: "36px", height: "36px", border: "1px solid #B79B79", borderRadius: "50%", color: "#B79B79", flexShrink: 0 }}>
          {step.icon}
        </motion.div>
        {!isLast && (
          <motion.div initial={{ scaleY: 0 }} animate={isInView ? { scaleY: 1 } : {}} transition={{ duration: 0.6, delay: 0.6 + index * 0.12 }}
            style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, #B79B79, rgba(183,155,121,0.1))", marginTop: "4px", transformOrigin: "top" }} />
        )}
      </div>
      <div style={{ paddingTop: "6px", paddingBottom: isLast ? 0 : "30px" }}>
        <div className="flex items-center gap-3 mb-1">
          <span style={{ color: "#B79B79", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "0.75rem", letterSpacing: "0.18em" }}>{step.id}</span>
          <span style={{ color: "#F8F6F2", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.92rem", letterSpacing: "0.04em" }}>{step.label}</span>
        </div>
        <p style={{ color: "rgba(248,246,242,0.45)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.78rem", letterSpacing: "0.04em" }}>{step.desc}</p>
      </div>
    </motion.div>
  );
}

export function JourneySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" style={{ background: "#F8F6F2" }}>
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <svg className="w-full h-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={0} y1={i * 32} x2={1440} y2={i * 32} stroke="#17211D" strokeWidth="1" />)}
        </svg>
      </div>
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-start">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1 }}>
            <div className="flex items-center gap-4 mb-8">
              <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
              <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.35em" }}>07 / INTERNATIONAL JOURNEY</span>
            </div>
            <h2 style={{ color: "#17211D", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2rem, 4vw, 3.8rem)", letterSpacing: "0.02em", lineHeight: 1.2, marginBottom: "2rem" }}>
              Beyond Surgery,<br />YANORA designs<br />the entire journey.
            </h2>
            <p style={{ color: "#17211D", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "0.95rem", lineHeight: 2, opacity: 0.55, maxWidth: "340px" }}>
              从第一次咨询，到术后恢复，<br />整个过程都有人接住你。
            </p>
          </motion.div>

          <div className="flex flex-col pt-16" style={{ background: "#17211D", padding: "3rem" }}>
            {steps.map((step, i) => <Step key={step.id} step={step} index={i} total={steps.length} isInView={isInView} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
