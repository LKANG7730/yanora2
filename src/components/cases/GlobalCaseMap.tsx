'use client';

import { useRef, useEffect, useState } from "react";
import { motion, useInView, animate } from "motion/react";

const CITIES = [
  { name: "Shanghai", country: "China", count: 247, x: 78, y: 38 },
  { name: "Dubai", country: "UAE", count: 183, x: 58, y: 44 },
  { name: "Kuala Lumpur", country: "Malaysia", count: 121, x: 73, y: 52 },
  { name: "Ho Chi Minh City", country: "Vietnam", count: 98, x: 75, y: 50 },
  { name: "Jeddah", country: "Saudi Arabia", count: 144, x: 54, y: 46 },
  { name: "Seoul", country: "South Korea", count: 89, x: 80, y: 36 },
];

function AnimatedCount({ target, inView }: { target: number; inView: boolean }) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const ctrl = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return ctrl.stop;
  }, [inView, target]);
  return <>{val}</>;
}

function PulsingDot({ cx, cy, delay, inView }: { cx: number; cy: number; delay: number; inView: boolean }) {
  return (
    <g>
      {/* Outer ripple 1 */}
      <motion.circle
        cx={cx} cy={cy} r={0}
        fill="none"
        stroke="#B79B79"
        strokeWidth="0.6"
        initial={{ r: 4, opacity: 0 }}
        animate={inView ? { r: [4, 22], opacity: [0.5, 0] } : {}}
        transition={{ duration: 2.4, delay, repeat: Infinity, ease: "easeOut", repeatDelay: 0.5 }}
      />
      {/* Outer ripple 2 */}
      <motion.circle
        cx={cx} cy={cy} r={0}
        fill="none"
        stroke="#B79B79"
        strokeWidth="0.4"
        initial={{ r: 4, opacity: 0 }}
        animate={inView ? { r: [4, 34], opacity: [0.3, 0] } : {}}
        transition={{ duration: 2.8, delay: delay + 0.3, repeat: Infinity, ease: "easeOut", repeatDelay: 0.5 }}
      />
      {/* Inner glow */}
      <circle cx={cx} cy={cy} r="6" fill="rgba(183,155,121,0.08)" />
      <circle cx={cx} cy={cy} r="3" fill="rgba(183,155,121,0.25)" stroke="#B79B79" strokeWidth="0.6" />
      <circle cx={cx} cy={cy} r="1.5" fill="#B79B79" />
    </g>
  );
}

export function GlobalCaseMap() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{ backgroundColor: "#17211D", padding: "140px 0", position: "relative", overflow: "hidden" }}
    >
      {/* Ambient glow */}
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: "40%",
          left: "55%",
          width: "60vw",
          height: "60vw",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(122,147,136,0.05) 0%, transparent 70%)",
          transform: "translate(-30%, -50%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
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
            Global Presence
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3.6rem)",
              color: "#F8F6F2",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              marginBottom: "1.2rem",
            }}
          >
            Faces Around<br /><em>The World</em>
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.9rem",
              color: "rgba(248,246,242,0.4)",
              fontWeight: 300,
              lineHeight: 1.7,
            }}
          >
            Real clients from different countries and backgrounds.
          </p>
        </motion.div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{ position: "relative", width: "100%", paddingBottom: "46%" }}
        >
          <svg
            viewBox="0 0 1000 460"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            fill="none"
          >
            {/* Animated grid lines */}
            {[0, 20, 40, 60, 80, 100].map((pct, i) => (
              <motion.line
                key={`h${pct}`}
                x1="0" y1={pct * 4.6} x2="1000" y2={pct * 4.6}
                stroke="rgba(248,246,242,0.04)" strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.1 + i * 0.08 }}
              />
            ))}
            {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((pct, i) => (
              <motion.line
                key={`v${pct}`}
                x1={pct * 10} y1="0" x2={pct * 10} y2="460"
                stroke="rgba(248,246,242,0.04)" strokeWidth="0.5"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 1.5, delay: 0.1 + i * 0.05 }}
              />
            ))}

            {/* Landmasses — animated fill */}
            {[
              "M470 80 L510 70 L540 85 L550 110 L520 125 L490 120 L470 100 Z",
              "M530 130 L580 120 L600 145 L590 175 L560 180 L535 160 Z",
              "M680 100 L780 90 L810 120 L800 160 L760 170 L720 155 L690 130 Z",
              "M770 70 L830 60 L850 90 L840 115 L800 120 L770 100 Z",
              "M460 150 L520 140 L540 180 L530 240 L490 260 L450 240 L440 200 Z",
              "M150 80 L220 70 L240 120 L220 180 L180 200 L140 170 L130 130 Z",
            ].map((d, i) => (
              <motion.path
                key={i}
                d={d}
                fill="rgba(248,246,242,0.04)"
                stroke="rgba(248,246,242,0.07)"
                strokeWidth="0.5"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1.0, delay: 0.5 + i * 0.12 }}
              />
            ))}

            {/* Connecting lines between cities */}
            {CITIES.slice(0, -1).map((city, i) => {
              const next = CITIES[i + 1];
              const x1 = (city.x / 100) * 1000;
              const y1 = (city.y / 100) * 460;
              const x2 = (next.x / 100) * 1000;
              const y2 = (next.y / 100) * 460;
              return (
                <motion.line
                  key={i}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="rgba(183,155,121,0.12)"
                  strokeWidth="0.6"
                  strokeDasharray="3 6"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 1.5, delay: 1.0 + i * 0.2, ease: "easeInOut" }}
                />
              );
            })}

            {/* Pulsing city dots */}
            {CITIES.map((city, i) => {
              const cx = (city.x / 100) * 1000;
              const cy = (city.y / 100) * 460;
              return (
                <g key={city.name}>
                  <PulsingDot cx={cx} cy={cy} delay={1.2 + i * 0.2} inView={inView} />
                  <motion.text
                    x={cx + 12}
                    y={cy - 8}
                    fill="rgba(248,246,242,0.65)"
                    style={{
                      fontSize: 9,
                      fontFamily: "'DM Mono', monospace",
                      letterSpacing: "0.1em",
                    }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.4 + i * 0.2, duration: 0.6 }}
                  >
                    {city.name.toUpperCase()}
                  </motion.text>
                  <motion.text
                    x={cx + 12}
                    y={cy + 4}
                    fill="rgba(183,155,121,0.5)"
                    style={{ fontSize: 7.5, fontFamily: "'DM Mono', monospace" }}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 1.55 + i * 0.2, duration: 0.6 }}
                  >
                    {city.count} cases
                  </motion.text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Stats row with animated counters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5 }}
          style={{
            marginTop: 60,
            paddingTop: 48,
            borderTop: "1px solid rgba(248,246,242,0.06)",
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
          }}
        >
          {CITIES.slice(0, 6).map((city, i) => (
            <motion.div
              key={city.name}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 + i * 0.08, duration: 0.7 }}
              style={{
                padding: "24px 28px",
                borderRight: "1px solid rgba(248,246,242,0.06)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.7rem",
                  color: "#F8F6F2",
                  fontWeight: 400,
                  lineHeight: 1,
                  marginBottom: 8,
                }}
              >
                <AnimatedCount target={city.count} inView={inView} />
              </div>
              <div
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.6rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "rgba(248,246,242,0.35)",
                  marginBottom: 3,
                }}
              >
                {city.name}
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.72rem",
                  color: "rgba(248,246,242,0.2)",
                  fontWeight: 300,
                }}
              >
                {city.country}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
