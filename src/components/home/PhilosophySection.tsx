'use client';
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

const pillars = [
  { en: "Structure", zh: "结构" },
  { en: "Balance", zh: "平衡" },
  { en: "Identity", zh: "个性" },
];

export function PhilosophySection() {
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView = useInView(textRef, { once: true, margin: "-20%" });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const gridOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0, 0.12, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <section
      className="yanora-philosophy"
      ref={ref}
      style={{
        position: "relative",
        background: "#F8F6F2",
        padding: "200px 48px",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* Architectural grid */}
      <motion.div
        style={{ position: "absolute", inset: 0, opacity: gridOpacity, pointerEvents: "none", y: bgY }}
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={`${(i + 1) * (100 / 15)}%`}
              y1="0"
              x2={`${(i + 1) * (100 / 15)}%`}
              y2="100%"
              stroke="#17211D"
              strokeWidth="0.6"
            />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              y1={`${(i + 1) * (100 / 11)}%`}
              x2="100%"
              y2={`${(i + 1) * (100 / 11)}%`}
              stroke="#17211D"
              strokeWidth="0.6"
            />
          ))}
        </svg>
      </motion.div>

      <div ref={textRef} className="yanora-philosophy-inner" style={{ position: "relative", zIndex: 1, maxWidth: 800, margin: "0 auto" }}>
        {/* Gold separator */}
        <motion.div
          className="yanora-philosophy-line"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={inView ? { scaleX: 1, opacity: 1 } : {}}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            width: 56,
            height: 1,
            background: "linear-gradient(90deg, transparent, #B79A7B, transparent)",
            margin: "0 auto 72px",
            transformOrigin: "center",
          }}
        />

        {/* Main statement */}
        <div className="yanora-philosophy-statement" style={{ overflow: "hidden", marginBottom: 16 }}>
          <motion.p
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
              fontSize: "clamp(26px, 3.2vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.5,
              color: "#17211D",
              margin: 0,
            }}
          >
            Yanora 不卖项目，
          </motion.p>
        </div>
        <div className="yanora-philosophy-statement yanora-philosophy-statement-last" style={{ overflow: "hidden", marginBottom: 100 }}>
          <motion.p
            initial={{ y: "100%" }}
            animate={inView ? { y: 0 } : {}}
            transition={{ duration: 1.3, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
              fontSize: "clamp(26px, 3.2vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.5,
              color: "#17211D",
              margin: 0,
            }}
          >
            而是建立面部优先级。
          </motion.p>
        </div>

        {/* Three pillars */}
        <div
          className="yanora-philosophy-pillars"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 80,
            alignItems: "flex-start",
          }}
        >
          {pillars.map((p, i) => (
            <motion.div
              className="yanora-philosophy-pillar"
              key={p.en}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 1.1,
                delay: 0.6 + i * 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ textAlign: "center" }}
            >
              <div className="yanora-philosophy-pillar-index">
                0{i + 1}
              </div>
              <div
                className="yanora-philosophy-pillar-en"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(18px, 2vw, 26px)",
                  fontWeight: 400,
                  fontStyle: "italic",
                  color: "#17211D",
                  marginBottom: 8,
                }}
              >
                {p.en}
              </div>
              <div
                className="yanora-philosophy-pillar-zh"
                style={{
                  fontFamily: "'Noto Serif SC', serif",
                  fontSize: 11,
                  color: "#B79A7B",
                  fontWeight: 300,
                  letterSpacing: "0.1em",
                  marginBottom: 16,
                }}
              >
                {p.zh}
              </div>
              <div
                className="yanora-philosophy-pillar-line"
                style={{
                  width: 20,
                  height: 1,
                  background: "#B79A7B",
                  margin: "0 auto",
                  opacity: 0.6,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .yanora-philosophy-pillar-index {
          display: none;
        }

        @keyframes yanoraPhilosophySheen {
          0%, 100% { opacity: 0; transform: translateX(-45%); }
          48% { opacity: 0.62; }
          70% { opacity: 0; transform: translateX(145%); }
        }

        @keyframes yanoraPhilosophyBreath {
          0%, 100% { box-shadow: 0 16px 48px rgba(23,33,29,0.04); }
          50% { box-shadow: 0 22px 60px rgba(23,33,29,0.075); }
        }

        @media (max-width: 760px) {
          .yanora-philosophy {
            padding: 92px 20px 98px !important;
            text-align: left !important;
            background:
              linear-gradient(180deg, #F8F6F2 0%, #F1EDE5 100%) !important;
          }

          .yanora-philosophy-inner {
            max-width: none !important;
            margin: 0 !important;
            padding: 24px 0 0 !important;
          }

          .yanora-philosophy-line {
            width: 42px !important;
            margin: 0 0 32px !important;
            transform-origin: left !important;
            background: #B79A7B !important;
          }

          .yanora-philosophy-statement {
            margin-bottom: 8px !important;
          }

          .yanora-philosophy-statement-last {
            margin-bottom: 34px !important;
          }

          .yanora-philosophy-statement p {
            font-size: clamp(30px, 8.2vw, 42px) !important;
            line-height: 1.32 !important;
            letter-spacing: 0 !important;
          }

          .yanora-philosophy-pillars {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 12px !important;
            justify-content: stretch !important;
            align-items: stretch !important;
          }

          .yanora-philosophy-pillar {
            position: relative !important;
            display: grid !important;
            grid-template-columns: 42px 1fr auto !important;
            align-items: center !important;
            min-height: 86px !important;
            padding: 18px 18px 18px 0 !important;
            text-align: left !important;
            border-top: 1px solid rgba(23,33,29,0.09) !important;
            background: linear-gradient(90deg, rgba(255,255,255,0.42), rgba(255,255,255,0.14)) !important;
            backdrop-filter: blur(18px) !important;
            box-shadow: 0 16px 48px rgba(23,33,29,0.04) !important;
            overflow: hidden !important;
            animation: yanoraPhilosophyBreath 6.5s ease-in-out infinite !important;
          }

          .yanora-philosophy-pillar::before {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            bottom: 0;
            width: 2px;
            background: linear-gradient(180deg, #7A9388, #B79A7B);
            opacity: 0.72;
          }

          .yanora-philosophy-pillar::after {
            content: "";
            position: absolute;
            inset: 0;
            width: 38%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
            animation: yanoraPhilosophySheen 5.8s ease-in-out infinite;
            pointer-events: none;
          }

          .yanora-philosophy-pillar:nth-child(1) {
            animation-delay: 0s !important;
          }

          .yanora-philosophy-pillar:nth-child(1)::after {
            animation-delay: 0.2s;
          }

          .yanora-philosophy-pillar:nth-child(2) {
            animation-delay: 0.65s !important;
          }

          .yanora-philosophy-pillar:nth-child(2)::after {
            animation-delay: 1.1s;
          }

          .yanora-philosophy-pillar:nth-child(3) {
            animation-delay: 1.3s !important;
          }

          .yanora-philosophy-pillar:nth-child(3)::after {
            animation-delay: 2s;
          }

          .yanora-philosophy-pillar-index {
            display: block;
            writing-mode: vertical-rl;
            transform: rotate(180deg);
            font-family: 'Inter', sans-serif;
            font-size: 9px;
            letter-spacing: 0.24em;
            color: rgba(47,111,100,0.72);
            justify-self: center;
          }

          .yanora-philosophy-pillar-en {
            font-size: clamp(24px, 7.2vw, 32px) !important;
            margin-bottom: 0 !important;
            line-height: 1 !important;
          }

          .yanora-philosophy-pillar-zh {
            font-size: 13px !important;
            margin: 0 !important;
            color: #B79A7B !important;
            justify-self: end !important;
            align-self: center !important;
          }

          .yanora-philosophy-pillar-line {
            position: absolute !important;
            left: 42px !important;
            right: 18px !important;
            bottom: 14px !important;
            width: auto !important;
            margin: 0 !important;
            opacity: 0.22 !important;
          }
        }
      `}</style>
    </section>
  );
}
