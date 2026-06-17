'use client';
import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1561489411-c0ce86e994bb?w=1600&h=1000&fit=crop&auto=format", label: "International Symposium", sub: "Annual Aesthetic Medicine Forum · 2024", stat: "320 Participants", aspect: "wide" },
  { src: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=900&h=1200&fit=crop&auto=format", label: "Keynote Lecture", sub: "Facial Structure Masterclass", stat: "48 Lectures", aspect: "tall" },
  { src: "https://images.unsplash.com/photo-1453847668862-487637052f8a?w=900&h=900&fit=crop&auto=format", label: "Anatomical Research", sub: "Structural Study Session", stat: "12 Studies", aspect: "square" },
  { src: "https://images.unsplash.com/photo-1639154968821-6dbc3efb8d23?w=900&h=700&fit=crop&auto=format", label: "Surgical Training", sub: "Advanced Technique Workshop", stat: "60+ Procedures", aspect: "wide" },
  { src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&h=600&fit=crop&auto=format", label: "Global Exchange", sub: "International Partner Conference", stat: "18 Countries", aspect: "wide" },
  { src: "https://images.unsplash.com/photo-1594122230689-45899d9e6f69?w=900&h=700&fit=crop&auto=format", label: "Case Discussion", sub: "Peer Review & Analysis", stat: "200+ Cases", aspect: "wide" },
];

const MARQUEE_ITEMS = ["Medical Education", "Case Analysis", "International Exchange", "Anatomical Research", "Aesthetic Forum", "Peer Review", "Surgical Workshop", "Clinical Study", "美学研究", "案例分析", "国际交流", "解剖研究"];
const QUOTE_WORDS = "真正的审美，来自长期的研究与交流。".split("");

function FilmCard({ img, index }: { img: typeof IMAGES[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      className="relative flex-shrink-0 overflow-hidden cursor-default"
      style={{ width: img.aspect === "tall" ? "260px" : img.aspect === "square" ? "300px" : "420px", height: "320px" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.08 }}
    >
      <motion.img src={img.src} alt={img.label} className="w-full h-full object-cover"
        animate={{ scale: hovered ? 1.06 : 1, filter: hovered ? "brightness(0.65) saturate(0.8)" : "brightness(0.42) saturate(0.6)" }}
        transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }} />
      <motion.div className="absolute top-0 left-0 right-0" style={{ height: "1px", background: "#B79B79", transformOrigin: "left" }}
        animate={{ scaleX: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }} transition={{ duration: 0.5 }} />
      <motion.div className="absolute bottom-0 left-0 right-0 p-5" style={{ background: "linear-gradient(to top, rgba(23,33,29,0.9), transparent)" }}
        animate={{ y: hovered ? 0 : 8, opacity: hovered ? 1 : 0.92 }} transition={{ duration: 0.5 }}>
        <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 200, fontSize: "0.58rem", letterSpacing: "0.3em", display: "block", marginBottom: "5px" }}>
          {img.label.toUpperCase()}
        </span>
        <p style={{ color: "rgba(248,246,242,0.85)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.72rem", letterSpacing: "0.06em" }}>{img.sub}</p>
        <motion.span animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -8 }} transition={{ duration: 0.4, delay: 0.1 }}
          style={{ display: "inline-block", marginTop: "8px", border: "1px solid rgba(183,155,121,0.4)", color: "#B79B79", fontFamily: "'DM Sans', sans-serif", fontWeight: 200, fontSize: "0.6rem", letterSpacing: "0.2em", padding: "3px 10px" }}>
          {img.stat}
        </motion.span>
      </motion.div>
      <div style={{ position: "absolute", top: "12px", right: "14px", color: "rgba(248,246,242,0.15)", fontFamily: "'Raleway', sans-serif", fontWeight: 100, fontSize: "0.65rem", letterSpacing: "0.2em" }}>
        {String(index + 1).padStart(2, "0")}
      </div>
    </motion.div>
  );
}

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden relative" style={{ height: "36px" }}>
      <motion.div className="flex gap-10 absolute whitespace-nowrap" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} style={{ width: "max-content" }}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-10" style={{ color: i % 2 === 0 ? "rgba(248,246,242,0.55)" : "rgba(183,155,121,0.80)", fontFamily: "'Raleway', sans-serif", fontWeight: 200, fontSize: "0.62rem", letterSpacing: "0.28em" }}>
            {item.toUpperCase()}
            <span style={{ color: "#B79B79", opacity: 0.3, fontSize: "0.4rem" }}>◆</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function FeaturedImage({ isInView }: { isInView: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const stats = [{ value: "2024", label: "Current Year" }, { value: "320+", label: "Attendees" }, { value: "18", label: "Countries" }];

  return (
    <div ref={ref} className="relative overflow-hidden" style={{ height: "520px" }}>
      <motion.img src="https://images.unsplash.com/photo-1773828755374-0ee802d9f44b?w=2000&h=1000&fit=crop&auto=format" alt="Keynote lecture"
        className="absolute inset-0 w-full object-cover object-center will-change-transform"
        style={{ y, height: "125%" }}
        initial={{ filter: "brightness(0.3) saturate(0.5)" }}
        whileInView={{ filter: "brightness(0.45) saturate(0.7)" }}
        viewport={{ once: true }} transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }} />
      <motion.div className="absolute left-0 right-0 pointer-events-none z-10"
        style={{ height: "1px", background: "linear-gradient(90deg, transparent 0%, #B79B79 40%, #B79B79 60%, transparent 100%)", opacity: 0.4 }}
        animate={{ top: ["0%", "100%", "0%"] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(23,33,29,0.85) 0%, rgba(23,33,29,0.2) 60%, transparent 100%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(23,33,29,0.7) 0%, transparent 50%)" }} />
      <div className="absolute left-12 top-1/2 -translate-y-1/2 max-w-sm">
        <motion.h3 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1, delay: 0.35 }}
          style={{ color: "#F8F6F2", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3vw, 3rem)", letterSpacing: "0.04em", lineHeight: 1.2 }}>
          International<br />Facial Aesthetics<br />Forum
        </motion.h3>
      </div>
      <div className="absolute right-12 bottom-10 flex gap-10">
        {stats.map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.5 + i * 0.12 }} className="text-right">
            <div style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 100, fontSize: "2rem", letterSpacing: "-0.01em", lineHeight: 1 }}>{s.value}</div>
            <div style={{ color: "rgba(248,246,242,0.70)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.62rem", letterSpacing: "0.2em", marginTop: "4px" }}>{s.label.toUpperCase()}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function AcademicSection() {
  const ref = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });
  const isQuoteInView = useInView(quoteRef, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="relative overflow-hidden" style={{ background: "#17211D" }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16 pt-32 pb-16">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.9 }} className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
              <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 200, fontSize: "0.62rem", letterSpacing: "0.35em" }}>05 / ACADEMIC & AESTHETIC RESEARCH</span>
            </div>
            <h2 style={{ color: "#F8F6F2", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(2.6rem, 5vw, 5.5rem)", letterSpacing: "0.03em", lineHeight: 1.0 }}>
              Medical &<br />Aesthetic<br />Symposiums
            </h2>
          </div>
          <div style={{ maxWidth: "300px" }}>
            <p style={{ color: "rgba(248,246,242,0.72)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.82rem", lineHeight: 2, letterSpacing: "0.04em" }}>
              Where clinical precision<br />meets aesthetic intelligence.<br />Every year. Every discipline.
            </p>
          </div>
        </motion.div>
      </div>

      <div style={{ borderTop: "1px solid rgba(248,246,242,0.06)", borderBottom: "1px solid rgba(248,246,242,0.06)", padding: "12px 0", marginBottom: "4px" }}>
        <Marquee />
      </div>

      <div className="py-8 px-8 md:px-16 overflow-x-auto">
        <div className="flex gap-3" style={{ width: "max-content" }}>
          {IMAGES.map((img, i) => <FilmCard key={img.label} img={img} index={i} />)}
        </div>
      </div>

      <div className="mt-px">
        <FeaturedImage isInView={isInView} />
      </div>

      <div ref={quoteRef} className="py-32 px-8" style={{ borderTop: "1px solid rgba(248,246,242,0.06)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex flex-wrap justify-center">
            {QUOTE_WORDS.map((char, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                animate={isQuoteInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ duration: 0.6, delay: 0.05 + i * 0.04, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{ color: "#F8F6F2", fontFamily: "'Noto Serif SC', serif", fontWeight: 500, fontSize: "clamp(1.6rem, 3vw, 2.8rem)", lineHeight: 1.8, display: "inline-block" }}>
                {char}
              </motion.span>
            ))}
          </div>
          <motion.div initial={{ scaleX: 0, opacity: 0 }} animate={isQuoteInView ? { scaleX: 1, opacity: 1 } : {}} transition={{ duration: 1.6, delay: 1.2 }}
            style={{ height: "1px", background: "linear-gradient(to right, transparent, #B79B79, transparent)", margin: "3rem auto", maxWidth: "200px", transformOrigin: "center" }} />
          <motion.div className="flex flex-wrap justify-center gap-6" initial={{ opacity: 0, y: 10 }} animate={isQuoteInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 1.6 }}>
            {["长期研究", "美学交流", "临床精进", "国际视野"].map(tag => (
              <span key={tag} style={{ color: "rgba(248,246,242,0.65)", fontFamily: "'Noto Serif SC', serif", fontWeight: 300, fontSize: "0.8rem", letterSpacing: "0.15em" }}>{tag}</span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
