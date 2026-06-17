'use client';

import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { casesText, normalizeLocale } from "@/lib/uiText";

const concernCounts = [84, 67, 52, 91, 38, 73, 49, 61, 29, 115, 44, 88];

export function BrowseByConcern({ locale }: { locale: string }) {
  const safeLocale = normalizeLocale(locale);
  const text = casesText[safeLocale];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [active, setActive] = useState<string | null>(null);

  return (
    <section
      ref={ref}
      style={{
        backgroundColor: "#17211D",
        padding: "140px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(ellipse at 20% 80%, rgba(122,147,136,0.07) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(183,155,121,0.05) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20"
        >
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              color: "#7A9388",
              textTransform: "uppercase",
              marginBottom: "1.4rem",
            }}
          >
            {text.caseIndex}
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.6rem)",
              color: "#F8F6F2",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              maxWidth: 500,
            }}
          >
            {text.browseTitleLine1}<br />
            <em>{text.browseTitleLine2}</em>
          </h2>
        </motion.div>

        {/* Tag wall */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="flex flex-wrap gap-3"
        >
          {text.concernLabels.map((label, i) => {
            const isActive = active === label;
            return (
              <motion.button
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.4 + i * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setActive(isActive ? null : label)}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(0.85rem, 1.4vw, 1.1rem)",
                  fontWeight: 300,
                  letterSpacing: "0.02em",
                  padding: "14px 28px",
                  border: "1px solid",
                  borderColor: isActive
                    ? "#B79B79"
                    : "rgba(248,246,242,0.12)",
                  color: isActive ? "#B79B79" : "rgba(248,246,242,0.7)",
                  backgroundColor: isActive
                    ? "rgba(183,155,121,0.06)"
                    : "transparent",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  transition: "all 0.35s ease",
                  borderRadius: 0,
                }}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <span>{label}</span>
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "0.62rem",
                    letterSpacing: "0.1em",
                    color: isActive ? "#B79B79" : "rgba(248,246,242,0.3)",
                    transition: "color 0.35s",
                  }}
                >
                  {concernCounts[i]}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Active filter result hint */}
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              marginTop: 48,
              paddingTop: 40,
              borderTop: "1px solid rgba(248,246,242,0.06)",
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.62rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#7A9388",
              }}
            >
              {text.showingCasesFor}
            </span>
            <span
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.05rem",
                color: "#F8F6F2",
                fontWeight: 400,
                fontStyle: "italic",
              }}
            >
              {active}
            </span>
            <button
              onClick={() => setActive(null)}
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.6rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "rgba(248,246,242,0.3)",
                background: "none",
                border: "none",
                cursor: "pointer",
                marginLeft: "auto",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(248,246,242,0.7)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(248,246,242,0.3)")}
            >
              {text.clear} ×
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
