'use client';
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";

const hospitals = [
  {
    id: "01", name: "Qimei Medical Center", chinese: "奇美医疗中心",
    desc: "Focused on advanced facial rejuvenation and structural aesthetics.",
    tags: ["Face Lift", "Anti-aging", "Structural Tightening"],
    img: "https://images.unsplash.com/photo-1560087542-435cccba352e?w=1400&h=900&fit=crop&auto=format",
    location: "Jing'an District, Shanghai",
  },
  {
    id: "02", name: "Xing International Aesthetic Center", chinese: "兴国际美学中心",
    desc: "Specialized in refined facial harmony and natural aesthetics.",
    tags: ["Nose", "Contour", "Facial Balance"],
    img: "https://images.unsplash.com/photo-1648775507324-b48dd3791fa5?w=1400&h=900&fit=crop&auto=format",
    location: "Huangpu District, Shanghai",
  },
  {
    id: "03", name: "Shanghai Reconstructive Medical Institute", chinese: "上海修复医学研究所",
    desc: "Focused on complex revisions and reconstructive solutions.",
    tags: ["Revision", "Reconstruction", "Complex Cases"],
    img: "https://images.unsplash.com/photo-1769698678497-c41f0ab47c3e?w=1400&h=900&fit=crop&auto=format",
    location: "Xuhui District, Shanghai",
  },
];

export function HospitalSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" style={{ background: "#F8F6F2" }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1 }} className="mb-24">
          <div className="flex items-center gap-4 mb-8">
            <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
            <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.35em" }}>
              04 / SHANGHAI MEDICAL NETWORK
            </span>
          </div>
          <div className="flex items-end justify-between flex-wrap gap-8">
            <h2 style={{ color: "#17211D", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.4rem, 5vw, 5rem)", letterSpacing: "0.03em", lineHeight: 1.05 }}>
              Shanghai<br />Medical Network
            </h2>
            <p style={{ color: "#17211D", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.85rem", letterSpacing: "0.04em", opacity: 0.55, maxWidth: "280px", lineHeight: 1.9 }}>
              Three specialized institutions,<br />one coordinated system.
            </p>
          </div>
        </motion.div>

        <div className="flex flex-col gap-0">
          {hospitals.map((h, i) => (
            <motion.div
              key={h.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: i * 0.2 }}
              onMouseEnter={() => setHoveredId(h.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative overflow-hidden cursor-default"
              style={{ borderTop: "1px solid rgba(23,33,29,0.1)" }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                <div className="relative overflow-hidden" style={{ height: hoveredId === h.id ? "420px" : "280px", transition: "height 0.8s cubic-bezier(0.4,0,0.2,1)" }}>
                  <img src={h.img} alt={h.name} className="w-full h-full object-cover"
                    style={{ filter: hoveredId === h.id ? "brightness(0.75)" : "brightness(0.6) saturate(0.8)", transform: hoveredId === h.id ? "scale(1.04)" : "scale(1)", transition: "all 1s cubic-bezier(0.4,0,0.2,1)" }} />
                  <div className="absolute bottom-6 left-6" style={{ color: "rgba(248,246,242,0.18)", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, fontSize: "5rem", lineHeight: 1, letterSpacing: "0.05em" }}>
                    {h.id}
                  </div>
                </div>
                <div className="flex flex-col justify-center px-10 md:px-16 py-12">
                  <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.3em", display: "block", marginBottom: "1.5rem" }}>
                    HOSPITAL {h.id}
                  </span>
                  <h3 style={{ color: "#17211D", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.4rem, 2.2vw, 2.1rem)", letterSpacing: "0.02em", lineHeight: 1.3, marginBottom: "0.5rem" }}>
                    {h.name}
                  </h3>
                  <p style={{ color: "#17211D", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "0.85rem", opacity: 0.4, marginBottom: "1.5rem" }}>
                    {h.chinese}
                  </p>
                  <p style={{ color: "#17211D", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.85rem", lineHeight: 1.9, opacity: 0.65, marginBottom: "2rem" }}>
                    "{h.desc}"
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {h.tags.map(tag => (
                      <span key={tag} style={{ border: "1px solid rgba(23,33,29,0.18)", color: "#17211D", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.65rem", letterSpacing: "0.18em", padding: "4px 12px", opacity: 0.65 }}>
                        {tag.toUpperCase()}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <div style={{ width: "20px", height: "1px", background: "#B79B79" }} />
                    <span style={{ color: "#B79B79", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.72rem", letterSpacing: "0.12em" }}>
                      {h.location}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
          <div style={{ borderTop: "1px solid rgba(23,33,29,0.1)" }} />
        </div>
      </div>
    </section>
  );
}
