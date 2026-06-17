'use client';
import { useRef } from "react";
import { motion, useInView, useScroll } from "motion/react";

const steps = [
  {
    id: 1,
    en: "Upload Photos",
    zh: "上传照片",
    desc: "Secure, encrypted. 7 standardized angles for complete facial mapping.",
  },
  {
    id: 2,
    en: "AI Analysis",
    zh: "AI 智能分析",
    desc: "Our model processes 40+ facial dimensions within 48 hours.",
  },
  {
    id: 3,
    en: "Doctor Consultation",
    zh: "医生咨询",
    desc: "Matched with a specialist aligned to your facial profile and goals.",
  },
  {
    id: 4,
    en: "Arrival in Shanghai",
    zh: "抵达上海",
    desc: "Curated clinic network. Concierge coordination from airport to clinic.",
  },
  {
    id: 5,
    en: "Recovery Support",
    zh: "恢复支持",
    desc: "Post-procedure follow-up care coordinated across time zones.",
  },
];

export function JourneySection() {
  const ref = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, margin: "-15%" });

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  return (
    <section
      className="yanora-journey"
      ref={ref}
      id="journey"
      style={{
        background: "#F8F6F2",
        padding: "160px 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Ambient line gradient */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(23,33,29,0.1), transparent)",
        }}
      />

      <div style={{ maxWidth: 1440, margin: "0 auto" }}>
        <div ref={titleRef} className="yanora-journey-header" style={{ marginBottom: 100 }}>
          <motion.div
            className="yanora-journey-eyebrow"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 10,
              letterSpacing: "0.3em",
              color: "#2F6F64",
              marginBottom: 24,
            }}
          >
            INTERNATIONAL JOURNEY
          </motion.div>
          <motion.h2
            className="yanora-journey-title"
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
              fontSize: "clamp(28px, 3.5vw, 56px)",
              fontWeight: 400,
              lineHeight: 1.35,
              color: "#17211D",
              margin: "0 0 20px",
            }}
          >
            从第一次咨询，
            <br />
            到真正进入医院。
          </motion.h2>
          <motion.p
            className="yanora-journey-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.0, delay: 0.5 }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 300,
              lineHeight: 1.8,
              color: "#3D3D30",
              margin: 0,
              maxWidth: 480,
            }}
          >
            YANORA 不只是分析你的脸，也会接住整个过程。
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="yanora-journey-timeline" style={{ position: "relative" }}>
          {/* Timeline track */}
          <div
            className="yanora-journey-track"
            style={{
              position: "absolute",
              left: 24,
              top: 0,
              bottom: 0,
              width: 1,
              background: "rgba(23,33,29,0.1)",
            }}
          />

          {/* Animated progress */}
          <motion.div
            className="yanora-journey-progress"
            style={{
              position: "absolute",
              left: 24,
              top: 0,
              width: 1,
              background: "linear-gradient(to bottom, #2F6F64, #B79A7B)",
              scaleY: scrollYProgress,
              transformOrigin: "top",
              bottom: 0,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {steps.map((step, i) => (
              <JourneyStep
                key={step.id}
                step={step}
                index={i}
                inView={inView}
              />
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 760px) {
          .yanora-journey {
            padding: 86px 20px 92px !important;
            background: linear-gradient(180deg, #F8F6F2 0%, #F3EFE8 100%) !important;
          }

          .yanora-journey-header {
            margin-bottom: 38px !important;
          }

          .yanora-journey-eyebrow,
          .yanora-journey-title,
          .yanora-journey-copy,
          .yanora-journey-step {
            opacity: 1 !important;
            transform: none !important;
          }

          .yanora-journey-title {
            font-size: clamp(30px, 8.8vw, 42px) !important;
            line-height: 1.28 !important;
            margin-bottom: 16px !important;
          }

          .yanora-journey-copy {
            font-size: 13px !important;
            line-height: 1.8 !important;
            max-width: 330px !important;
          }

          .yanora-journey-track,
          .yanora-journey-progress {
            left: 10px !important;
          }

          .yanora-journey-step {
            grid-template-columns: 28px minmax(0, 1fr) !important;
            gap: 18px !important;
            padding: 26px 0 !important;
          }

          .yanora-journey-dot-wrap {
            padding-top: 7px !important;
          }

          .yanora-journey-dot {
            margin-left: 6px !important;
          }

          .yanora-journey-step-title {
            font-size: 19px !important;
          }
        }
      `}</style>
    </section>
  );
}

function JourneyStep({
  step,
  index,
  inView,
}: {
  step: (typeof steps)[0];
  index: number;
  inView: boolean;
}) {
  const dotRef = useRef<HTMLDivElement>(null);
  const dotInView = useInView(dotRef, { once: true, margin: "-20%" });

  return (
    <motion.div
      className="yanora-journey-step"
      initial={{ opacity: 0, x: 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 1.0, delay: 0.2 + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      style={{
        display: "grid",
        gridTemplateColumns: "64px 1fr",
        gap: 40,
        padding: "48px 0",
        borderBottom: "1px solid rgba(23,33,29,0.06)",
      }}
    >
      {/* Step dot */}
      <div ref={dotRef} className="yanora-journey-dot-wrap" style={{ position: "relative", display: "flex", alignItems: "flex-start", paddingTop: 4 }}>
        <motion.div
          className="yanora-journey-dot"
          animate={dotInView ? {
            background: "#2F6F64",
            boxShadow: "0 0 16px rgba(47,111,100,0.4)",
          } : {
            background: "rgba(23,33,29,0.15)",
            boxShadow: "none",
          }}
          transition={{ duration: 0.6, delay: index * 0.1 }}
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            border: "1px solid rgba(23,33,29,0.2)",
            position: "relative",
            zIndex: 1,
            marginLeft: "20px",
          }}
        />
      </div>

      {/* Content */}
      <div>
        <div
          className="yanora-journey-step-title"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 9,
            letterSpacing: "0.25em",
            color: "#B79A7B",
            marginBottom: 12,
          }}
        >
          {String(index + 1).padStart(2, "0")}
        </div>
        <div
          style={{
            fontFamily: "'Noto Serif SC', serif",
            fontSize: 22,
            fontWeight: 400,
            color: "#17211D",
            marginBottom: 6,
          }}
        >
          {step.zh}
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 13,
            fontStyle: "italic",
            color: "#3D3D30",
            marginBottom: 16,
          }}
        >
          {step.en}
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            fontWeight: 300,
            lineHeight: 1.8,
            color: "#3D3D30",
            maxWidth: 480,
          }}
        >
          {step.desc}
        </div>
      </div>
    </motion.div>
  );
}
