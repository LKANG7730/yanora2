'use client';

import { useRef } from "react";
import { motion, useInView } from "motion/react";

const CASES = [
  {
    caseNum: "Case #028",
    concern: "Heavy Lower Face",
    direction: "Facial De-bulking Strategy",
    image: "https://images.unsplash.com/photo-1773393766341-27a8d58069b5?w=500&h=700&fit=crop&auto=format",
    region: "Shanghai",
  },
  {
    caseNum: "Case #034",
    concern: "Nasolabial Fold",
    direction: "Deep Support Restoration",
    image: "https://images.unsplash.com/photo-1774706607175-84f061f4326a?w=500&h=700&fit=crop&auto=format",
    region: "Dubai",
  },
  {
    caseNum: "Case #041",
    concern: "Facial Asymmetry",
    direction: "Bilateral Correction Plan",
    image: "https://images.unsplash.com/photo-1604235534663-a4078103eafc?w=500&h=700&fit=crop&auto=format",
    region: "Kuala Lumpur",
  },
  {
    caseNum: "Case #052",
    concern: "Midface Volume Loss",
    direction: "Structural Support Recovery",
    image: "https://images.unsplash.com/photo-1727975731131-81b113549655?w=500&h=700&fit=crop&auto=format",
    region: "Ho Chi Minh City",
  },
  {
    caseNum: "Case #061",
    concern: "Poor Jawline Definition",
    direction: "Contour Enhancement Protocol",
    image: "https://images.unsplash.com/photo-1618247899387-dfac6c4f14ed?w=500&h=700&fit=crop&auto=format",
    region: "Jeddah",
  },
  {
    caseNum: "Case #067",
    concern: "Overfilled Face",
    direction: "Volume Correction & Rebalance",
    image: "https://images.unsplash.com/photo-1560953663-c3500a667b34?w=500&h=700&fit=crop&auto=format",
    region: "Shanghai",
  },
  {
    caseNum: "Case #073",
    concern: "Skin Aging",
    direction: "Collagen Architecture Renewal",
    image: "https://images.unsplash.com/photo-1727975738259-1f0143350bba?w=500&h=700&fit=crop&auto=format",
    region: "Dubai",
  },
  {
    caseNum: "Case #079",
    concern: "Temporal Hollowing",
    direction: "Frame Restoration Strategy",
    image: "https://images.unsplash.com/photo-1635617210213-d21faf453751?w=500&h=700&fit=crop&auto=format",
    region: "Singapore",
  },
  {
    caseNum: "Case #085",
    concern: "Nose Harmony",
    direction: "Proportional Axis Refinement",
    image: "https://images.unsplash.com/photo-1681860317538-12f5b396c1bf?w=500&h=700&fit=crop&auto=format",
    region: "Jeddah",
  },
];

interface Props {
  onCaseClick: (caseNum: string) => void;
}

export function CaseCollection({ onCaseClick }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="case-collection" ref={ref} style={{ backgroundColor: "#EFECE6", padding: "140px 0" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-20 flex items-end justify-between"
        >
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.22em", color: "#B79B79", textTransform: "uppercase", marginBottom: "1.4rem" }}>
              Intelligence Collection
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3.6rem)", color: "#17211D", fontWeight: 400, lineHeight: 1.1, letterSpacing: "-0.01em" }}>
              Case Intelligence<br /><em>Collection</em>
            </h2>
          </div>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.15em", textTransform: "uppercase", color: "#17211D", opacity: 0.35 }}>
            {CASES.length} Cases
          </div>
        </motion.div>

        {/* Helper label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.58rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(23,33,29,0.3)", marginBottom: 24, display: "flex", alignItems: "center", gap: 10 }}
        >
          <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }}>●</motion.div>
          Click any case to open full intelligence report
        </motion.div>

        {/* 3-col magazine grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "2px" }}>
          {CASES.map((item, i) => (
            <CaseCard
              key={item.caseNum}
              item={item}
              index={i}
              inView={inView}
              onClick={() => onCaseClick(item.caseNum)}
            />
          ))}
        </div>

        {/* Load more */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex justify-center mt-20"
        >
          <button
            style={{
              fontFamily: "'DM Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.2em",
              textTransform: "uppercase", color: "#17211D", backgroundColor: "transparent",
              border: "1px solid rgba(23,33,29,0.2)", padding: "15px 48px", cursor: "pointer", transition: "all 0.35s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#17211D"; e.currentTarget.style.color = "#F8F6F2"; e.currentTarget.style.borderColor = "#17211D"; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = "#17211D"; e.currentTarget.style.borderColor = "rgba(23,33,29,0.2)"; }}
          >
            Load More Cases
          </button>
        </motion.div>
      </div>
    </section>
  );
}

function CaseCard({ item, index, inView, onClick }: { item: typeof CASES[0]; index: number; inView: boolean; onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1 + index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      onClick={onClick}
      style={{ position: "relative", overflow: "hidden", cursor: "pointer", backgroundColor: "#D9D2C7" }}
    >
      {/* Image */}
      <div style={{ position: "relative", overflow: "hidden", height: 360 }}>
        <img
          src={item.image}
          alt={item.concern}
          style={{
            width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center",
            transition: "transform 0.9s cubic-bezier(0.16, 1, 0.3, 1), filter 0.6s",
            filter: "saturate(0.88) contrast(0.95)",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1.06)";
            (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.95) contrast(0.9)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.88) contrast(0.95)";
          }}
        />

        {/* Region tag */}
        <div style={{ position: "absolute", top: 16, right: 16, backgroundColor: "rgba(23,33,29,0.6)", backdropFilter: "blur(8px)", padding: "5px 10px" }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.56rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(248,246,242,0.7)" }}>
            {item.region}
          </span>
        </div>

        {/* View report hover label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          style={{
            position: "absolute", inset: 0,
            background: "rgba(23,33,29,0.45)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "#F8F6F2", border: "1px solid rgba(248,246,242,0.35)", padding: "10px 22px" }}>
            View Report →
          </div>
        </motion.div>
      </div>

      {/* Info */}
      <div style={{ padding: "24px 24px 28px", backgroundColor: "#F8F6F2" }}>
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#B79B79", marginBottom: 10 }}>
          {item.caseNum}
        </div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", color: "#17211D", fontWeight: 400, lineHeight: 1.25, marginBottom: 10 }}>
          {item.concern}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 16, height: 1, backgroundColor: "#7A9388", flexShrink: 0 }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", color: "#7A9388", fontWeight: 300, lineHeight: 1.4 }}>
            {item.direction}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
