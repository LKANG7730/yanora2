'use client';

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const WORDS_L1 = ["Most", "People", "Improve"];
const WORDS_L2 = ["The", "Wrong", "Thing"];
const WORDS_L3 = ["First."];

export function CaseInsight() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: "#F8F6F2",
        padding: "180px 40px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated structural lines */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
        }}
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {[
          { cx: 720, cy: 300, rx: 600, ry: 200, delay: 0 },
          { cx: 720, cy: 300, rx: 450, ry: 150, delay: 0.15 },
          { cx: 720, cy: 300, rx: 300, ry: 100, delay: 0.3 },
          { cx: 720, cy: 300, rx: 150, ry: 50, delay: 0.45 },
        ].map(({ cx, cy, rx, ry, delay }) => (
          <motion.ellipse
            key={`${rx}`}
            cx={cx} cy={cy} rx={rx} ry={ry}
            stroke="#17211D"
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 0.04 } : {}}
            transition={{ duration: 2.5, delay: 0.3 + delay, ease: "easeInOut" }}
          />
        ))}
        <motion.line
          x1="720" y1="0" x2="720" y2="600"
          stroke="#17211D" strokeWidth="0.4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 0.04 } : {}}
          transition={{ duration: 1.5, delay: 0.2 }}
        />
        <motion.line
          x1="0" y1="300" x2="1440" y2="300"
          stroke="#17211D" strokeWidth="0.4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={inView ? { pathLength: 1, opacity: 0.04 } : {}}
          transition={{ duration: 1.5, delay: 0.2 }}
        />
      </svg>

      <div style={{ maxWidth: 860, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.22em",
            color: "#B79B79",
            textTransform: "uppercase",
            marginBottom: "3rem",
          }}
        >
          Case Insight
        </motion.div>

        {/* Word-by-word staggered reveal */}
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.4rem, 5vw, 4.8rem)",
            color: "#17211D",
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
            marginBottom: "3.2rem",
          }}
        >
          {[WORDS_L1, WORDS_L2, WORDS_L3].map((words, li) => (
            <div key={li} style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.3em", overflow: "hidden" }}>
              {words.map((word, wi) => (
                <div key={wi} style={{ overflow: "hidden" }}>
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={inView ? { y: "0%" } : {}}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + li * 0.18 + wi * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{
                      display: "inline-block",
                      fontStyle: li === 2 ? "italic" : "normal",
                    }}
                  >
                    {word}
                  </motion.span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Animated divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: 48,
            height: 1,
            backgroundColor: "#B79B79",
            margin: "0 auto 2.8rem",
            transformOrigin: "left",
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.0, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(0.95rem, 1.5vw, 1.1rem)",
            color: "#17211D",
            opacity: 0.5,
            lineHeight: 1.9,
            fontWeight: 300,
            maxWidth: 520,
            margin: "0 auto",
          }}
        >
          A beautiful result starts with understanding priority,
          <br />
          not procedures.
        </motion.p>
      </div>
    </section>
  );
}
