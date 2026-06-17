'use client';
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

export function CTASection() {
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView = useInView(textRef, { once: true, margin: "-15%" });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const glowScale = useTransform(scrollYProgress, [0.2, 0.6], [0.8, 1.2]);

  return (
    <section
      ref={ref}
      id="cta"
      style={{
        background: "#F8F6F2",
        padding: "220px 48px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Breathing ambient glow */}
      <motion.div
        animate={{
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <motion.div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: "60vw",
            height: "60vw",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(47,111,100,0.06) 0%, rgba(183,154,123,0.04) 40%, transparent 70%)",
            scale: glowScale,
          }}
        />
      </motion.div>

      {/* Fine grid lines */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.04 }}>
        <svg width="100%" height="100%">
          {Array.from({ length: 6 }).map((_, i) => (
            <line
              key={i}
              x1={`${(i + 1) * (100 / 7)}%`}
              y1="0"
              x2={`${(i + 1) * (100 / 7)}%`}
              y2="100%"
              stroke="#17211D"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>

      <div ref={textRef} style={{ position: "relative", zIndex: 1, maxWidth: 720, margin: "0 auto" }}>
        {/* Animate in the gold line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: 64,
            height: 1,
            background: "linear-gradient(90deg, transparent, #B79A7B, transparent)",
            margin: "0 auto 72px",
            transformOrigin: "center",
          }}
        />

        {/* Headline lines — masked reveal */}
        <div style={{ overflow: "hidden", marginBottom: 12 }}>
          <motion.h2
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
              fontSize: "clamp(34px, 4.5vw, 72px)",
              fontWeight: 400,
              lineHeight: 1.3,
              color: "#17211D",
              margin: 0,
            }}
          >
            先理解你的脸，
          </motion.h2>
        </div>
        <div style={{ overflow: "hidden", marginBottom: 56 }}>
          <motion.h2
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
              fontSize: "clamp(34px, 4.5vw, 72px)",
              fontWeight: 400,
              lineHeight: 1.3,
              color: "#17211D",
              margin: 0,
            }}
          >
            再决定如何改变它。
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 14,
            fontWeight: 300,
            lineHeight: 2.1,
            color: "rgba(23,33,29,0.78)",
            margin: "0 auto 8px",
            maxWidth: 400,
          }}
        >
          真正好的医美，不应该从项目开始。
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 14,
            fontStyle: "italic",
            lineHeight: 2.1,
            color: "#B79A7B",
            margin: "0 auto 80px",
            maxWidth: 400,
          }}
        >
          而应该从理解开始。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}
        >
          <CTAButton />
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 10,
              letterSpacing: "0.15em",
              color: "rgba(23,33,29,0.3)",
            }}
          >
            Free · Confidential · No commitment
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTAButton() {
  return (
    <a
      href="#"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        fontWeight: 400,
        letterSpacing: "0.24em",
        padding: "20px 72px",
        textDecoration: "none",
        color: "#F8F6F2",
        background: "#17211D",
        border: "1px solid #17211D",
        position: "relative",
        overflow: "hidden",
        transition:
          "background 0.55s ease, border-color 0.55s ease, box-shadow 0.55s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#2F6F64";
        e.currentTarget.style.borderColor = "#2F6F64";
        e.currentTarget.style.boxShadow =
          "0 0 80px rgba(47,111,100,0.22), 0 0 24px rgba(47,111,100,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "#17211D";
        e.currentTarget.style.borderColor = "#17211D";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      START YOUR ANALYSIS
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path
          d="M1 7h12M8 2l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </a>
  );
}
