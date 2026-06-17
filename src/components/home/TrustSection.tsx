'use client';
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";

const stats = [
  { target: 20000, display: "20k+", label: "Facial Analyses", zh: "面部分析案例" },
  { target: 50, display: "50+", label: "Partner Doctors", zh: "合作医生" },
  { target: 12, display: "12", label: "Countries", zh: "全球客户来源国" },
  { target: 98, display: "98%", label: "Satisfaction Rate", zh: "客户满意度" },
];

function useCountUp(target: number, duration: number, active: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!active) return;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setV(Math.round(eased * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, duration]);
  return v;
}

function Stat({ s, delay }: { s: (typeof stats)[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const count = useCountUp(s.target, 2600, inView);

  const display =
    s.target === 20000
      ? `${Math.round(count / 1000)}k+`
      : s.target === 50
      ? `${count}+`
      : s.target === 98
      ? `${count}%`
      : `${count}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: "center" }}
    >
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(52px, 6.5vw, 96px)",
          fontWeight: 400,
          color: "#17211D",
          lineHeight: 1,
          marginBottom: 18,
          letterSpacing: "-0.01em",
        }}
      >
        {display}
      </div>
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 10,
          letterSpacing: "0.24em",
          color: "#3D3D30",
          marginBottom: 8,
        }}
      >
        {s.label.toUpperCase()}
      </div>
      <div
        style={{
          fontFamily: "'Noto Serif SC', serif",
          fontSize: 11,
          color: "#B79A7B",
          fontWeight: 300,
          letterSpacing: "0.06em",
        }}
      >
        {s.zh}
      </div>
    </motion.div>
  );
}

export function TrustSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      ref={ref}
      style={{
        background: "#F2EFE9",
        padding: "180px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Watermark */}
      <div
        style={{
          position: "absolute",
          bottom: -60,
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(100px, 16vw, 220px)",
          fontWeight: 500,
          color: "rgba(23,33,29,0.035)",
          whiteSpace: "nowrap",
          pointerEvents: "none",
          userSelect: "none",
          lineHeight: 1,
          letterSpacing: "-0.02em",
        }}
      >
        TRUST
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: "center",
            fontFamily: "'Inter', sans-serif",
            fontSize: 9,
            letterSpacing: "0.32em",
            color: "#2F6F64",
            marginBottom: 100,
          }}
        >
          NUMBERS THAT MATTER
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 40,
            alignItems: "center",
          }}
        >
          {stats.map((s, i) => (
            <Stat key={s.label} s={s} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
