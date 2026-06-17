'use client';

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

const FEATURED = [
  {
    id: "F01",
    image: "https://images.unsplash.com/photo-1618247899387-dfac6c4f14ed?w=800&h=1100&fit=crop&auto=format",
    keyword: "Midface Volume Loss",
    direction: "Structural Support Recovery",
    size: "large",
    caseNum: "Case #047",
  },
  {
    id: "F02",
    image: "https://images.unsplash.com/photo-1661912495504-d74a16637bb1?w=600&h=800&fit=crop&auto=format",
    keyword: "Facial Asymmetry",
    direction: "Bilateral Balance Protocol",
    size: "medium",
    caseNum: "Case #033",
  },
  {
    id: "F03",
    image: "https://images.unsplash.com/photo-1773393766341-27a8d58069b5?w=700&h=900&fit=crop&auto=format",
    keyword: "Heavy Lower Face",
    direction: "Facial De-bulking Strategy",
    size: "medium",
    caseNum: "Case #028",
  },
];

export function FeaturedCases() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ backgroundColor: "#F8F6F2", padding: "140px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 flex items-end justify-between"
        >
          <div>
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                letterSpacing: "0.22em",
                color: "#B79B79",
                textTransform: "uppercase",
                marginBottom: "1.4rem",
              }}
            >
              Editorial Selection
            </div>
            <h2
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3.6rem)",
                color: "#17211D",
                fontWeight: 400,
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
              }}
            >
              Featured<br /><em>Analysis</em>
            </h2>
          </div>
          <motion.button
            whileHover={{ x: 4 }}
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#17211D",
              opacity: 0.45,
              background: "none",
              border: "none",
              cursor: "pointer",
              paddingBottom: 4,
              borderBottom: "1px solid rgba(23,33,29,0.2)",
              whiteSpace: "nowrap",
              transition: "opacity 0.3s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.45")}
          >
            View All Cases →
          </motion.button>
        </motion.div>

        {/* Asymmetric editorial grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gridTemplateRows: "auto auto",
            gap: "3px",
          }}
        >
          {/* Large left — spans 2 rows, parallax */}
          <ParallaxCard item={FEATURED[0]} inView={inView} delay={0.1} gridRow="1 / 3" minHeight={640} />

          {/* Top right */}
          <ParallaxCard item={FEATURED[1]} inView={inView} delay={0.2} minHeight={320} />

          {/* Bottom right */}
          <ParallaxCard item={FEATURED[2]} inView={inView} delay={0.3} minHeight={310} />
        </div>
      </div>
    </section>
  );
}

function ParallaxCard({
  item,
  inView,
  delay,
  gridRow,
  minHeight,
}: {
  item: (typeof FEATURED)[0];
  inView: boolean;
  delay: number;
  gridRow?: string;
  minHeight: number;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
      animate={inView ? { opacity: 1, clipPath: "inset(0% 0 0 0)" } : {}}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        gridRow,
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#D9D2C7",
        minHeight,
        cursor: "pointer",
      }}
    >
      {/* Parallax image */}
      <motion.img
        src={item.image}
        alt={item.keyword}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "116%",
          objectFit: "cover",
          objectPosition: "top center",
          y: imgY,
          transition: "filter 0.6s",
        }}
        whileHover={{ filter: "brightness(0.75) contrast(0.95)" }}
      />

      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to top, rgba(23,33,29,0.78) 0%, transparent 55%)",
        }}
      />

      {/* Hover shimmer line */}
      <motion.div
        initial={{ x: "-100%" }}
        whileHover={{ x: "200%" }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "40%",
          height: "100%",
          background: "linear-gradient(90deg, transparent, rgba(248,246,242,0.06), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Label */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "28px 28px" }}>
        <div
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.62rem",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(248,246,242,0.5)",
            marginBottom: 8,
          }}
        >
          {item.caseNum}
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "1.2rem",
            color: "#F8F6F2",
            fontWeight: 400,
            lineHeight: 1.2,
            marginBottom: 8,
          }}
        >
          {item.keyword}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: 20 } : {}}
            transition={{ delay: delay + 0.7, duration: 0.5 }}
            style={{ height: 1, backgroundColor: "#B79B79", flexShrink: 0 }}
          />
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.78rem",
              color: "#B79B79",
              fontWeight: 300,
            }}
          >
            {item.direction}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
