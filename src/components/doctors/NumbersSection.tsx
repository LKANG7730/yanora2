'use client';
import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";

function useCounter(end: number, duration: number, isActive: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isActive) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(end);
    };
    requestAnimationFrame(step);
  }, [end, duration, isActive]);
  return count;
}

const stats = [
  { value: 20000, suffix: "+", label: "Facial Analysis", sublabel: "面部分析案例" },
  { value: 50, suffix: "+", label: "Partner Doctors", sublabel: "合作专项医生" },
  { value: 12, suffix: "", label: "Countries", sublabel: "全球客户来源国" },
  { value: 98, suffix: "%", label: "Client Satisfaction", sublabel: "客户满意度" },
];

function StatItem({ stat, isActive, index }: { stat: typeof stats[0]; isActive: boolean; index: number }) {
  const count = useCounter(stat.value, 2.5, isActive);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isActive ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="flex flex-col items-center text-center"
    >
      <div style={{ color: "#F8F6F2", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(3.5rem, 6vw, 6.5rem)", lineHeight: 1, letterSpacing: "-0.01em", marginBottom: "0.6rem" }}>
        {stat.value >= 1000 ? `${Math.floor(count / 1000)},${String(count % 1000).padStart(3, "0")}` : count}
        <span style={{ fontSize: "0.45em", color: "#B79B79" }}>{stat.suffix}</span>
      </div>
      <div style={{ color: "rgba(248,246,242,0.65)", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.72rem", letterSpacing: "0.22em", marginBottom: "0.5rem" }}>
        {stat.label.toUpperCase()}
      </div>
      <div style={{ color: "rgba(248,246,242,0.35)", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "0.75rem" }}>
        {stat.sublabel}
      </div>
    </motion.div>
  );
}

export function NumbersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" style={{ background: "#17211D" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(183,155,121,0.05) 0%, transparent 70%)" }} />
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 1 }} className="flex items-center justify-center gap-4 mb-20">
          <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
          <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.35em" }}>08 / TRUST & NUMBERS</span>
          <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-6">
          {stats.map((stat, i) => <StatItem key={stat.label} stat={stat} isActive={isInView} index={i} />)}
        </div>
        <motion.div initial={{ scaleX: 0 }} animate={isInView ? { scaleX: 1 } : {}} transition={{ duration: 1.5, delay: 1 }}
          style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(183,155,121,0.3), transparent)", margin: "5rem 0 0", transformOrigin: "left" }} />
      </div>
    </section>
  );
}
