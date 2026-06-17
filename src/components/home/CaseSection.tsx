'use client';
/* eslint-disable react/no-unescaped-entities */
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

const CASE_IMG =
  "https://images.unsplash.com/photo-1625585675064-7b8cdcd0ca49?w=900&h=1100&fit=crop&auto=format";

export function CaseSection() {
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView = useInView(textRef, { once: true, margin: "-15%" });

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section
      className="yanora-case"
      ref={ref}
      id="cases"
      style={{
        background: "#F8F6F2",
        padding: "160px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        className="yanora-case-grid"
        style={{
          maxWidth: 1440,
          margin: "0 auto",
          padding: "0 48px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 80,
          alignItems: "center",
        }}
      >
        {/* Left: Full-bleed image */}
        <div
          className="yanora-case-visual"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#D9D2C7",
            aspectRatio: "3/4",
          }}
        >
          <motion.img
            src={CASE_IMG}
            alt="Natural lifestyle portrait showing authentic beauty"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              filter: "saturate(0.82) contrast(1.02)",
              display: "block",
              scale: imgScale,
              y: imgY,
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to bottom, transparent 60%, rgba(15,26,21,0.3) 100%)",
              pointerEvents: "none",
            }}
          />

          {/* Case label */}
          <div
            style={{
              position: "absolute",
              bottom: 40,
              left: 40,
            }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 9,
                letterSpacing: "0.25em",
                color: "rgba(248,246,242,0.6)",
                marginBottom: 8,
              }}
            >
              CLIENT CASE — SHANGHAI
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <CaseTag label="问题" value="疲惫感明显" />
              <CaseTag label="分析" value="中面结构流失" />
              <CaseTag label="方向" value="恢复轻盈与精神感" />
            </div>
          </div>
        </div>

        {/* Right: Emotional copy */}
        <div ref={textRef} className="yanora-case-copy">
          <motion.div
            className="yanora-case-copy-inner"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                letterSpacing: "0.3em",
                color: "#2F6F64",
                marginBottom: 48,
              }}
            >
              CASE STUDY
            </div>

            <blockquote
              className="yanora-case-quote"
              style={{
                fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
                fontSize: "clamp(22px, 2.5vw, 36px)",
                fontWeight: 400,
                lineHeight: 1.6,
                color: "#17211D",
                margin: "0 0 48px 0",
              }}
            >
              "真正高级的改变，
              <br />
              不是突然变成另一个人。
              <br />
              <br />
              而是某一天，
              <br />
              你重新开始喜欢
              <br />
              镜子里的自己。"
            </blockquote>

            <div
              style={{
                width: 40,
                height: 1,
                background: "#B79A7B",
                marginBottom: 32,
              }}
            />

            <motion.p
              className="yanora-case-desc"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1.0, delay: 0.6 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 13,
                fontWeight: 300,
                lineHeight: 1.9,
                color: "#3D3D30",
                margin: 0,
                maxWidth: 400,
              }}
            >
              After a 3-week analysis and two consultations with our partner
              physicians in Shanghai, her treatment plan focused on midface
              support — not volume. The result was structural, not cosmetic.
            </motion.p>
          </motion.div>
        </div>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .yanora-case {
            padding: 82px 20px 88px !important;
          }

          .yanora-case-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 34px !important;
            padding: 0 !important;
          }

          .yanora-case-visual {
            width: 100% !important;
            aspect-ratio: 4 / 5 !important;
            order: 1 !important;
            box-shadow: 0 22px 60px rgba(23,33,29,0.11) !important;
          }

          .yanora-case-copy {
            order: 2 !important;
          }

          .yanora-case-copy-inner,
          .yanora-case-desc {
            opacity: 1 !important;
            transform: none !important;
          }

          .yanora-case-copy-inner > div:first-child {
            margin-bottom: 24px !important;
          }

          .yanora-case-quote {
            font-size: clamp(24px, 7vw, 32px) !important;
            line-height: 1.48 !important;
            margin-bottom: 32px !important;
          }

          .yanora-case-desc {
            font-size: 13px !important;
            line-height: 1.82 !important;
          }
        }
      `}</style>
    </section>
  );
}

function CaseTag({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "baseline" }}>
      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 9,
          letterSpacing: "0.2em",
          color: "rgba(248,246,242,0.72)",
          minWidth: 28,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: "'Noto Serif SC', serif",
          fontSize: 13,
          color: "rgba(248,246,242,0.9)",
          fontWeight: 300,
        }}
      >
        {value}
      </span>
    </div>
  );
}
