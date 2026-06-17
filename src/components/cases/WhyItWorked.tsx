'use client';

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const TRADITIONAL = [
  "Treat the symptom",
  "Fill more volume",
  "Follow current trends",
  "Project-driven approach",
  "Surface-level results",
];

const YANORA_APPROACH = [
  "Identify the root cause",
  "Restore structural balance",
  "Preserve personal identity",
  "Structure-driven analysis",
  "Results that feel like you",
];

export function WhyItWorked() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: "#0D1410",
        padding: "160px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Slow rotating ambient orb */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100vw",
          height: "100vw",
          borderRadius: "50%",
          background:
            "conic-gradient(from 0deg, rgba(122,147,136,0.04) 0%, transparent 30%, rgba(183,155,121,0.03) 60%, transparent 100%)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* Horizontal lines across */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 79px, rgba(248,246,242,0.02) 80px)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-24"
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              color: "#7A9388",
              textTransform: "uppercase",
              marginBottom: "1.6rem",
            }}
          >
            Philosophy
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 3.5vw, 3.2rem)",
              color: "#F8F6F2",
              fontWeight: 400,
              lineHeight: 1.15,
              letterSpacing: "-0.01em",
            }}
          >
            Why Some Results Feel<br />
            <em>More Natural</em>
          </h2>
        </motion.div>

        {/* Three-column comparison */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            gap: "0 48px",
            alignItems: "center",
          }}
        >
          {/* Traditional */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.62rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "rgba(248,246,242,0.22)",
                marginBottom: 36,
              }}
            >
              Traditional Approach
            </motion.div>

            <div className="flex flex-col gap-5">
              {TRADITIONAL.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: "flex", alignItems: "center", gap: 14 }}
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                    style={{ width: 16, height: 1, backgroundColor: "rgba(248,246,242,0.12)", flexShrink: 0, transformOrigin: "left" }}
                  />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.92rem",
                      color: "rgba(248,246,242,0.28)",
                      fontWeight: 300,
                      lineHeight: 1.5,
                      textDecoration: "line-through",
                      textDecorationColor: "rgba(248,246,242,0.1)",
                    }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* VS divider with animated lines */}
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={inView ? { opacity: 1, scaleY: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
            style={{ transformOrigin: "center" }}
          >
            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: 90 } : {}}
              transition={{ duration: 0.9, delay: 0.5 }}
              style={{ width: 1, backgroundColor: "rgba(122,147,136,0.2)" }}
            />

            {/* VS with glow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.6 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.7, type: "spring" }}
              style={{ position: "relative" }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(3rem, 5vw, 5.5rem)",
                  color: "rgba(248,246,242,0.05)",
                  fontWeight: 400,
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                VS
              </div>
              {/* Glow behind VS */}
              <motion.div
                animate={{ opacity: [0.3, 0.7, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                style={{
                  position: "absolute",
                  inset: "-20px",
                  background: "radial-gradient(ellipse, rgba(122,147,136,0.07) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />
            </motion.div>

            <motion.div
              initial={{ height: 0 }}
              animate={inView ? { height: 90 } : {}}
              transition={{ duration: 0.9, delay: 0.5 }}
              style={{ width: 1, backgroundColor: "rgba(122,147,136,0.2)" }}
            />
          </motion.div>

          {/* YANORA */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.62rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#7A9388",
                marginBottom: 36,
              }}
            >
              YANORA Approach
            </motion.div>

            <div className="flex flex-col gap-5">
              {YANORA_APPROACH.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 24 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.35 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: "flex", alignItems: "center", gap: 14 }}
                >
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                    style={{ width: 16, height: 1, backgroundColor: "#7A9388", flexShrink: 0, transformOrigin: "left" }}
                  />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.92rem",
                      color: "rgba(248,246,242,0.82)",
                      fontWeight: 300,
                      lineHeight: 1.5,
                    }}
                  >
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
