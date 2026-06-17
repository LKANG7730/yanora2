'use client';
import { useRef } from "react";
import { motion, useInView } from "motion/react";

const traditional = [
  { zh: "快速推荐项目", en: "Quick upsell" },
  { zh: "模板化审美标准", en: "Cookie-cutter aesthetics" },
  { zh: "过度填充注射", en: "Over-injection" },
  { zh: "一次性成交逻辑", en: "Transactional" },
  { zh: "流水线方案执行", en: "Assembly-line care" },
];

const yanora = [
  { zh: "先分析再改善", en: "Analyse, then act" },
  { zh: "保留个人气质", en: "Preserve what's yours" },
  { zh: "自然结构平衡", en: "Natural equilibrium" },
  { zh: "长期恢复逻辑", en: "Long-term thinking" },
  { zh: "个性化美学判断", en: "Bespoke aesthetic logic" },
];

export function ComparisonSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section
      className="yanora-comparison"
      ref={ref}
      style={{
        background: "#0D1A15",
        padding: "180px 80px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient sage glow */}
      <motion.div
        animate={{
          opacity: [0.6, 1, 0.6],
          background: [
            "radial-gradient(ellipse 50% 60% at 15% 50%, rgba(47,111,100,0.14) 0%, transparent 65%)",
            "radial-gradient(ellipse 50% 60% at 85% 50%, rgba(47,111,100,0.10) 0%, transparent 65%)",
            "radial-gradient(ellipse 50% 60% at 15% 50%, rgba(47,111,100,0.14) 0%, transparent 65%)",
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />

      {/* Horizontal rule */}
      <motion.div
        className="yanora-comparison-rule"
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: "absolute",
          top: "50%",
          left: 80,
          right: 80,
          height: "0.5px",
          background: "rgba(47,111,100,0.12)",
          transformOrigin: "left",
        }}
      />

      <div style={{ maxWidth: 1280, margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 9,
            letterSpacing: "0.35em",
            color: "#2F6F64",
            textAlign: "center",
            marginBottom: 28,
          }}
        >
          THE DIFFERENCE
        </motion.div>

        <motion.h2
          className="yanora-comparison-title"
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
            fontSize: "clamp(26px, 3.2vw, 50px)",
            fontWeight: 400,
            lineHeight: 1.4,
            color: "#F8F6F2",
            textAlign: "center",
            margin: "0 auto 100px",
            maxWidth: 560,
          }}
        >
          不同的理念，
          <br />
          会得到完全不同的结果。
        </motion.h2>

        {/* Compare grid */}
        <div
          className="yanora-comparison-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 120px 1fr",
            gap: 0,
            alignItems: "center",
          }}
        >
          {/* Left — Traditional */}
          <motion.div
            className="yanora-comparison-side yanora-comparison-traditional"
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="yanora-comparison-label"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 9,
                letterSpacing: "0.28em",
                color: "rgba(248,246,242,0.55)",
                marginBottom: 44,
                textAlign: "right",
                paddingRight: 32,
              }}
            >
              TRADITIONAL CLINICS
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {traditional.map((item, i) => (
                <motion.div
                  className="yanora-comparison-item yanora-comparison-item-left"
                  key={item.zh}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.08 }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    paddingRight: 32,
                    paddingBottom: 32,
                    borderBottom:
                      i < traditional.length - 1
                        ? "1px solid rgba(248,246,242,0.04)"
                        : "none",
                    paddingTop: i > 0 ? 32 : 0,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Noto Serif SC', serif",
                      fontSize: 16,
                      fontWeight: 300,
                      color: "rgba(248,246,242,0.65)",
                    }}
                  >
                    {item.zh}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.1em",
                      color: "rgba(248,246,242,0.18)",
                      marginTop: 4,
                    }}
                  >
                    {item.en}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Center VS */}
          <motion.div
            className="yanora-comparison-vs"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.0, delay: 0.4 }}
            style={{ textAlign: "center", position: "relative" }}
          >
            <div
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(56px, 7vw, 108px)",
                fontWeight: 400,
                fontStyle: "italic",
                color: "rgba(47,111,100,0.14)",
                lineHeight: 1,
                position: "relative",
                zIndex: 1,
              }}
            >
              VS
            </div>
            {/* Vertical line through VS */}
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                width: "0.5px",
                height: 320,
                background:
                  "linear-gradient(to bottom, transparent, rgba(47,111,100,0.35), transparent)",
              }}
            />
          </motion.div>

          {/* Right — YANORA */}
          <motion.div
            className="yanora-comparison-side yanora-comparison-yanora"
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="yanora-comparison-label"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 9,
                letterSpacing: "0.28em",
                color: "#2F6F64",
                marginBottom: 44,
                paddingLeft: 32,
              }}
            >
              YANORA
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {yanora.map((item, i) => (
                <motion.div
                  className="yanora-comparison-item yanora-comparison-item-right"
                  key={item.zh}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.5 + i * 0.08 }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    paddingLeft: 32,
                    paddingBottom: 32,
                    borderBottom:
                      i < yanora.length - 1
                        ? "1px solid rgba(47,111,100,0.08)"
                        : "none",
                    paddingTop: i > 0 ? 32 : 0,
                    borderLeft: "1px solid rgba(47,111,100,0.12)",
                    position: "relative",
                  }}
                >
                  {/* Accent dot */}
                  <div
                    style={{
                      position: "absolute",
                      left: -3,
                      top: i > 0 ? 42 : 10,
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#2F6F64",
                    }}
                  />
                  <div
                    style={{
                      fontFamily: "'Noto Serif SC', serif",
                      fontSize: 16,
                      fontWeight: 400,
                      color: "#F8F6F2",
                    }}
                  >
                    {item.zh}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.1em",
                      color: "rgba(248,246,242,0.65)",
                      marginTop: 4,
                    }}
                  >
                    {item.en}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .yanora-comparison {
            padding: 88px 20px !important;
            background:
              radial-gradient(circle at 100% 12%, rgba(47,111,100,0.2), transparent 34%),
              #0D1A15 !important;
          }

          .yanora-comparison-rule {
            display: none !important;
          }

          .yanora-comparison-title {
            font-size: clamp(30px, 8.8vw, 42px) !important;
            line-height: 1.28 !important;
            margin: 0 0 44px !important;
            text-align: left !important;
            max-width: 350px !important;
            opacity: 1 !important;
            transform: none !important;
            color: #F8F6F2 !important;
          }

          .yanora-comparison-grid {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }

          .yanora-comparison-grid > *,
          .yanora-comparison-side,
          .yanora-comparison-vs,
          .yanora-comparison-item {
            opacity: 1 !important;
            transform: none !important;
          }

          .yanora-comparison-side {
            padding: 24px 20px !important;
            border: 1px solid rgba(248,246,242,0.08) !important;
            background: rgba(248,246,242,0.035) !important;
          }

          .yanora-comparison-yanora {
            border-color: rgba(47,111,100,0.32) !important;
            background: linear-gradient(145deg, rgba(47,111,100,0.16), rgba(248,246,242,0.035)) !important;
          }

          .yanora-comparison-label {
            text-align: left !important;
            padding: 0 !important;
            margin-bottom: 18px !important;
          }

          .yanora-comparison-item {
            align-items: flex-start !important;
            padding: 16px 0 16px 18px !important;
            border-left: 1px solid rgba(248,246,242,0.1) !important;
            text-align: left !important;
          }

          .yanora-comparison-item-left {
            border-left-color: rgba(248,246,242,0.08) !important;
          }

          .yanora-comparison-item-right {
            border-left-color: rgba(47,111,100,0.42) !important;
          }

          .yanora-comparison-vs {
            order: 2 !important;
            padding: 0 !important;
          }

          .yanora-comparison-vs > div:first-child {
            font-size: 44px !important;
          }

          .yanora-comparison-vs > div:last-child {
            width: 100% !important;
            height: 1px !important;
            background: linear-gradient(to right, transparent, rgba(47,111,100,0.4), transparent) !important;
          }

          .yanora-comparison-traditional {
            order: 1 !important;
          }

          .yanora-comparison-yanora {
            order: 3 !important;
          }
        }
      `}</style>
    </section>
  );
}
