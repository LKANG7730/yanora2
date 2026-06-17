'use client';
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden" style={{ background: "#17211D" }}>
      <style>{`
        @media (max-width: 640px) {
          .doctors-hero-copy {
            width: 100% !important;
            max-width: 100% !important;
            padding-left: 24px !important;
            padding-right: 24px !important;
          }
          .doctors-hero-ornament,
          .doctors-hero-meta,
          .doctors-hero-scroll {
            display: none !important;
          }
          .doctors-hero-kicker {
            gap: 12px !important;
            margin-bottom: 28px !important;
          }
          .doctors-hero-title {
            font-size: clamp(2.25rem, 10vw, 3.35rem) !important;
            line-height: 1.22 !important;
            margin-bottom: 1.35rem !important;
          }
          .doctors-hero-line {
            flex-wrap: wrap !important;
            gap: 10px !important;
            font-size: 0.86rem !important;
          }
        }
      `}</style>
      <motion.div className="absolute inset-0 will-change-transform" style={{ y: imageY }}>
        <img
          src="https://images.unsplash.com/photo-1759262151080-e05ba1c6294f?w=2400&h=1600&fit=crop&auto=format"
          alt="YANORA luxury medical center"
          className="w-full object-cover object-center"
          style={{ height: "115%", filter: "brightness(0.42)" }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(23,33,29,0.88) 0%, rgba(23,33,29,0.35) 60%, transparent 100%)" }} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(23,33,29,0.6) 0%, transparent 50%)" }} />
      </motion.div>

      <div className="doctors-hero-ornament absolute top-0 right-0 w-1/2 h-full pointer-events-none overflow-hidden">
        <motion.svg viewBox="0 0 600 800" className="w-full h-full opacity-20" initial={{ opacity: 0 }} animate={{ opacity: 0.2 }} transition={{ duration: 2 }}>
          <motion.line x1="150" y1="0" x2="600" y2="400" stroke="#B79B79" strokeWidth="0.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.5, delay: 0.5 }} />
          <motion.line x1="300" y1="0" x2="600" y2="200" stroke="#B79B79" strokeWidth="0.3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.5, delay: 0.8 }} />
          <motion.line x1="0" y1="200" x2="600" y2="600" stroke="#D9D2C7" strokeWidth="0.3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, delay: 1 }} />
          <motion.circle cx="420" cy="280" r="120" stroke="#B79B79" strokeWidth="0.5" fill="none" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 3, delay: 1.2 }} />
          <motion.circle cx="420" cy="280" r="80" stroke="#7A9388" strokeWidth="0.3" fill="none" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 3, delay: 1.5 }} />
          <motion.line x1="420" y1="160" x2="420" y2="400" stroke="#B79B79" strokeWidth="0.4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 1.8 }} />
          <motion.line x1="300" y1="280" x2="540" y2="280" stroke="#B79B79" strokeWidth="0.4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, delay: 2 }} />
        </motion.svg>
      </div>

      <motion.div className="doctors-hero-copy absolute left-0 top-0 h-full flex flex-col justify-center px-16 md:px-24 max-w-3xl" style={{ y: textY, opacity }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.6 }} className="doctors-hero-kicker flex items-center gap-4 mb-12">
          <div style={{ width: "40px", height: "1px", background: "#B79B79" }} />
          <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.68rem", letterSpacing: "0.3em" }}>
            DOCTORS & MEDICAL NETWORK
          </span>
        </motion.div>

        <motion.h1
          className="doctors-hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ color: "#F8F6F2", fontFamily: "'Noto Serif SC', serif", fontWeight: 400, fontSize: "clamp(2.4rem, 4.5vw, 4.4rem)", lineHeight: 1.4, letterSpacing: "0.01em", marginBottom: "2rem" }}
        >
          真正复杂的脸，<br />
          从来不是<br />
          一个人的判断。
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{ color: "rgba(248,246,242,0.65)", fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: "0.92rem", lineHeight: 1.9, letterSpacing: "0.02em", maxWidth: "400px", marginBottom: "3rem" }}
        >
          YANORA 采用多医生协同系统，<br />
          由不同专项医生共同参与面部判断。
        </motion.p>

        <motion.div
          className="doctors-hero-line"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          style={{ color: "#B79B79", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "1.05rem", letterSpacing: "0.25em", display: "flex", alignItems: "center", gap: "16px", fontStyle: "italic" }}
        >
          <span>One Face.</span>
          <div style={{ width: "40px", height: "1px", background: "#B79B79", opacity: 0.5 }} />
          <span>Multiple Specialists.</span>
        </motion.div>
      </motion.div>

      <motion.div className="doctors-hero-meta absolute bottom-10 right-16" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 2 }}
        style={{ color: "rgba(248,246,242,0.25)", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.65rem", letterSpacing: "0.25em" }}>
        01 / HERO
      </motion.div>

      <motion.div className="doctors-hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 2.2 }}>
        <motion.div style={{ width: "1px", height: "60px", background: "linear-gradient(to bottom, transparent, #B79B79)", transformOrigin: "top" }} animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }} />
        <span style={{ color: "rgba(248,246,242,0.35)", fontFamily: "'Raleway', sans-serif", fontWeight: 300, fontSize: "0.6rem", letterSpacing: "0.3em" }}>SCROLL</span>
      </motion.div>
    </section>
  );
}
