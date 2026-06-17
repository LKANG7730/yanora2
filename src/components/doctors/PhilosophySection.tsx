'use client';
import { useRef } from "react";
import { motion, useInView } from "motion/react";

const specialties = ["Facial Rejuvenation", "Facial Harmony", "Structural Revision", "Aesthetic Balance"];

export function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{ background: "#F8F6F2" }}>
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full opacity-[0.04]" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={i * 130} y1="0" x2={i * 130} y2="900" stroke="#17211D" strokeWidth="1" />)}
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1="0" y1={i * 130} x2="1440" y2={i * 130} stroke="#17211D" strokeWidth="1" />)}
        </svg>
      </div>

      <div className="relative z-10 px-8 text-center max-w-5xl mx-auto py-32">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="flex items-center justify-center gap-4 mb-20">
          <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
          <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.35em" }}>02 / PHILOSOPHY</span>
          <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ color: "#17211D", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.5vw, 3.4rem)", lineHeight: 1.7, letterSpacing: "0.02em", marginBottom: "5rem" }}
        >
          "一个医生会做很多项目，<br />
          并不代表他真正<br />
          擅长所有结构。"
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-x-16 gap-y-6 mt-8">
          {specialties.map((s, i) => (
            <motion.div key={s} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.6 + i * 0.15 }} className="flex items-center gap-4">
              <div style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#B79B79" }} />
              <span style={{ color: "#17211D", fontFamily: "'Raleway', sans-serif", fontWeight: 400, fontSize: "0.78rem", letterSpacing: "0.18em", opacity: 0.75 }}>
                {s.toUpperCase()}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.5, delay: 1.2 }}
          style={{ width: "1px", height: "80px", background: "linear-gradient(to bottom, #B79B79, transparent)", margin: "5rem auto 0", transformOrigin: "top" }}
        />
      </div>
    </section>
  );
}
