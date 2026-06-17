'use client';
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import { useLocale } from "next-intl";

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [hovered, setHovered] = useState(false);
  const locale = useLocale();

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden" style={{ background: "#F8F6F2" }}>
      <div className="absolute inset-0 pointer-events-none">
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "80vw", height: "80vw", background: "radial-gradient(ellipse, rgba(183,155,121,0.08) 0%, transparent 70%)", borderRadius: "50%" }} />
      </div>
      <motion.div className="absolute inset-0 pointer-events-none" animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.8 }}
        style={{ background: "radial-gradient(ellipse at 50% 60%, rgba(183,155,121,0.15) 0%, transparent 60%)" }} />

      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 1 }} className="flex items-center justify-center gap-4 mb-20">
          <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
          <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.35em" }}>09 / BEGIN</span>
          <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ color: "#17211D", fontFamily: "'Noto Serif SC', serif", fontWeight: 500, fontSize: "clamp(2rem, 4.5vw, 4rem)", lineHeight: 1.5, letterSpacing: "0.02em", marginBottom: "2rem" }}
        >
          真正高级的医美，<br />
          从来不是单一项目。
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ color: "#17211D", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "clamp(1rem, 1.6vw, 1.2rem)", lineHeight: 2, opacity: 0.5, marginBottom: "4rem" }}
        >
          而是多个专业判断之后，<br />
          建立出的面部秩序。
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.8 }}>
          <Link href={`/${locale}/register`}>
            <motion.button
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              style={{
                position: "relative",
                border: `1px solid ${hovered ? "#B79B79" : "rgba(23,33,29,0.25)"}`,
                background: hovered ? "#17211D" : "transparent",
                color: hovered ? "#F8F6F2" : "#17211D",
                fontFamily: "'Raleway', sans-serif",
                fontWeight: 400,
                fontSize: "0.78rem",
                letterSpacing: "0.28em",
                padding: "18px 52px",
                cursor: "pointer",
                transition: "all 0.6s ease",
                overflow: "hidden",
              }}
            >
              START FACIAL ANALYSIS
            </motion.button>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 1, delay: 1.2 }}
          className="mt-32"
          style={{ color: "rgba(23,33,29,0.1)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "clamp(3rem, 8vw, 7rem)", letterSpacing: "0.6em", userSelect: "none", fontStyle: "italic" }}
        >
          YANORA
        </motion.div>
      </div>
    </section>
  );
}
