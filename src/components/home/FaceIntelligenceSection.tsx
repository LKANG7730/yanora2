'use client';

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const FACE_IMAGE = "/generated/yanora-face-intelligence-clean.png";

const metrics = [
  { label: "对称度", value: "92" },
  { label: "比例", value: "88" },
  { label: "结构", value: "91" },
  { label: "肌质", value: "89" },
  { label: "动态", value: "87" },
];

const insights = [
  {
    label: "中面支撑",
    en: "Midface Support",
    score: 78,
    desc: "判断面部年轻感、立体度与疲惫感的结构基础。",
  },
  {
    label: "软组织分布",
    en: "Soft Tissue Distribution",
    score: 85,
    desc: "观察容量、松弛与阴影之间的真实关系。",
  },
  {
    label: "轮廓流畅度",
    en: "Contour Fluidity",
    score: 91,
    desc: "分析下颌、颈部、颧部之间的过渡是否自然。",
  },
  {
    label: "五官比例",
    en: "Feature Proportion",
    score: 88,
    desc: "不是单看一个部位，而是判断整体比例是否协调。",
  },
];

export function FaceIntelligenceSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-1%", "1%"]);

  return (
    <section className="yanora-face-intel" ref={ref} id="method">
      <div className="face-intel-shell">
        <motion.div
          className="face-intel-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>FACE INTELLIGENCE</p>
          <h2>
            真正的问题，
            <br />
            往往不是用户以为的问题。
          </h2>
        </motion.div>

        <div className="face-intel-body">
          <motion.div
            className="face-intel-card"
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div className="face-intel-photo" style={{ y: imageY }} />

            <div className="face-card-label">
              <span>YANORA</span>
              <span>FACIAL INTELLIGENCE</span>
            </div>

            <div className="face-card-metrics">
              {metrics.map((item, index) => (
                <motion.div
                  className="face-card-metric"
                  key={item.label}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: 0.28 + index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                >
                  <i />
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="face-card-bars">
              <i />
              <i />
              <i />
            </div>

            <motion.div
              className="face-card-note"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="face-note-icon" aria-hidden="true">
                <span />
              </div>
              <p>基于结构、比例、肌质与动态的多维分析，为你呈现更接近真实的自己。</p>
              <b>›</b>
            </motion.div>
          </motion.div>

          <motion.div
            className="face-insight-panel"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="face-panel-copy">
              YANORA 先理解面部结构、比例与气质关系，再判断用户真正需要被解决的核心。
            </p>

            <div className="face-insight-list">
              {insights.map((item, index) => (
                <motion.div
                  className="face-insight-item"
                  key={item.en}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.72, delay: 0.24 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div>
                    <strong>{item.label}</strong>
                    <em>{item.en}</em>
                    <small>{item.desc}</small>
                  </div>
                  <span>{item.score}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>

      <style>{`
        .yanora-face-intel {
          position: relative;
          overflow: hidden;
          padding: 86px 48px 88px;
          background:
            linear-gradient(90deg, rgba(19,32,27,0.052) 1px, transparent 1px),
            radial-gradient(circle at 55% 14%, rgba(255,255,255,0.82), transparent 34%),
            #F6F3EE;
          background-size: 33.333% 100%, auto, auto;
          color: #13201B;
        }

        .face-intel-shell {
          width: min(1180px, 100%);
          margin: 0 auto;
        }

        .face-intel-heading {
          margin-bottom: 42px;
        }

        .face-intel-heading p {
          margin: 0 0 24px;
          font-family: Inter, sans-serif;
          font-size: 12px;
          letter-spacing: 0.36em;
          color: #7A9388;
        }

        .face-intel-heading h2 {
          margin: 0;
          max-width: 860px;
          font-family: "Noto Serif SC", "Songti SC", serif;
          font-size: clamp(38px, 4.1vw, 62px);
          font-weight: 400;
          line-height: 1.34;
          letter-spacing: 0;
          color: #13201B;
        }

        .face-intel-body {
          display: grid;
          grid-template-columns: minmax(360px, 520px) minmax(320px, 1fr);
          gap: clamp(42px, 5vw, 84px);
          align-items: center;
        }

        .face-intel-card {
          position: relative;
          width: min(520px, 100%);
          aspect-ratio: 797 / 1305;
          overflow: hidden;
          border-radius: 38px;
          isolation: isolate;
          box-shadow: 0 28px 74px rgba(19,32,27,0.13);
        }

        .face-intel-photo {
          position: absolute;
          inset: -1.2%;
          z-index: 1;
          background: url("${FACE_IMAGE}") center / cover no-repeat;
          transform: scale(1.012);
        }

        .face-intel-card::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 2;
          background:
            linear-gradient(90deg, rgba(19,32,27,0.18), transparent 40%, rgba(246,243,238,0.06)),
            linear-gradient(180deg, rgba(246,243,238,0.02), transparent 64%, rgba(19,32,27,0.08));
          pointer-events: none;
        }

        .face-intel-card::after {
          content: "";
          position: absolute;
          inset: 18px;
          z-index: 8;
          border: 1px solid rgba(255,255,255,0.44);
          border-radius: 28px;
          pointer-events: none;
        }

        .face-card-label {
          position: absolute;
          top: 48px;
          left: 48px;
          z-index: 10;
          display: grid;
          gap: 10px;
          font-family: Inter, sans-serif;
          font-size: 10px;
          letter-spacing: 0.32em;
          color: rgba(255,255,255,0.78);
        }

        .face-card-metrics {
          position: absolute;
          left: 48px;
          top: 222px;
          z-index: 10;
          display: grid;
          gap: 18px;
          color: rgba(255,255,255,0.88);
        }

        .face-card-metric {
          display: grid;
          grid-template-columns: 7px 1fr;
          gap: 13px;
          align-items: start;
        }

        .face-card-metric i {
          width: 5px;
          height: 5px;
          margin-top: 8px;
          border-radius: 50%;
          background: #FFF2CC;
          box-shadow: 0 0 14px rgba(255,239,198,0.85);
        }

        .face-card-metric span {
          display: block;
          margin-bottom: 5px;
          font-family: "Noto Serif SC", "Songti SC", serif;
          font-size: 13px;
          color: rgba(255,255,255,0.78);
        }

        .face-card-metric strong {
          display: block;
          font-family: "Playfair Display", serif;
          font-size: 27px;
          font-weight: 400;
          line-height: 1;
          color: rgba(255,248,229,0.94);
        }

        .face-card-bars {
          position: absolute;
          left: 48px;
          bottom: 178px;
          z-index: 10;
          display: flex;
          gap: 10px;
        }

        .face-card-bars i {
          width: 30px;
          height: 3px;
          border-radius: 999px;
          background: rgba(255,255,255,0.34);
        }

        .face-card-bars i:first-child {
          background: rgba(255,239,198,0.95);
          box-shadow: 0 0 12px rgba(255,239,198,0.45);
        }

        .face-card-note {
          position: absolute;
          left: 42px;
          right: 42px;
          bottom: 44px;
          z-index: 10;
          display: grid;
          grid-template-columns: 54px 1fr 14px;
          gap: 16px;
          align-items: center;
          padding: 18px 18px;
          border: 1px solid rgba(255,255,255,0.62);
          border-radius: 24px;
          background: rgba(246,243,238,0.44);
          backdrop-filter: blur(20px);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,0.2);
        }

        .face-note-icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.55);
          display: grid;
          place-items: center;
          background: rgba(19,32,27,0.16);
          box-shadow: inset 0 0 0 6px rgba(255,255,255,0.08);
        }

        .face-note-icon span {
          position: relative;
          width: 17px;
          height: 20px;
          border: 1px solid rgba(255,255,255,0.86);
          border-radius: 50% 50% 42% 42%;
        }

        .face-note-icon span::before,
        .face-note-icon span::after {
          content: "";
          position: absolute;
          width: 8px;
          height: 8px;
          border-color: rgba(255,255,255,0.86);
        }

        .face-note-icon span::before {
          left: -11px;
          top: -8px;
          border-left: 1px solid;
          border-top: 1px solid;
        }

        .face-note-icon span::after {
          right: -11px;
          bottom: -8px;
          border-right: 1px solid;
          border-bottom: 1px solid;
        }

        .face-card-note p {
          margin: 0;
          font-family: "Noto Serif SC", "Songti SC", serif;
          font-size: 13px;
          font-weight: 400;
          line-height: 1.68;
          color: rgba(19,32,27,0.68);
        }

        .face-card-note b {
          font-family: "Playfair Display", serif;
          font-size: 27px;
          font-weight: 300;
          color: rgba(19,32,27,0.56);
        }

        .face-insight-panel {
          align-self: center;
        }

        .face-panel-copy {
          margin: 0 0 34px;
          max-width: 460px;
          font-family: Inter, sans-serif;
          font-size: 15px;
          font-weight: 300;
          line-height: 2;
          color: rgba(19,32,27,0.68);
        }

        .face-insight-list {
          border-top: 1px solid rgba(19,32,27,0.12);
        }

        .face-insight-item {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 28px;
          align-items: start;
          padding: 22px 0;
          border-bottom: 1px solid rgba(19,32,27,0.12);
        }

        .face-insight-item strong {
          display: block;
          margin-bottom: 6px;
          font-family: "Noto Serif SC", "Songti SC", serif;
          font-size: 20px;
          font-weight: 400;
          color: #13201B;
        }

        .face-insight-item em {
          display: block;
          margin-bottom: 12px;
          font-family: Inter, sans-serif;
          font-size: 10px;
          font-style: normal;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: #7A9388;
        }

        .face-insight-item small {
          display: block;
          max-width: 420px;
          font-family: Inter, sans-serif;
          font-size: 12px;
          font-weight: 300;
          line-height: 1.75;
          color: rgba(19,32,27,0.62);
        }

        .face-insight-item > span {
          font-family: "Playfair Display", serif;
          font-size: 32px;
          font-weight: 400;
          line-height: 1;
          color: #B89B79;
        }

        @media (max-width: 900px) {
          .face-intel-body {
            grid-template-columns: 1fr;
          }

          .face-intel-card {
            margin: 0 auto;
          }
        }

        @media (max-width: 760px) {
          .yanora-face-intel {
            padding: 78px 31px 76px;
            background-size: 50% 100%, auto, auto;
          }

          .face-intel-heading {
            margin-bottom: 34px;
          }

          .face-intel-heading p {
            margin-bottom: 26px;
            font-size: 12px;
          }

          .face-intel-heading h2 {
            font-size: clamp(24px, 6.7vw, 32px);
            line-height: 1.42;
          }

          .face-intel-card {
            width: 100%;
            border-radius: 30px;
          }

          .face-intel-card::after {
            inset: 15px;
            border-radius: 22px;
          }

          .face-card-label {
            top: 44px;
            left: 44px;
            font-size: 9px;
          }

          .face-card-metrics {
            left: 44px;
            top: 190px;
            gap: 15px;
          }

          .face-card-bars {
            left: 44px;
            bottom: 154px;
          }

          .face-card-note {
            left: 36px;
            right: 36px;
            bottom: 38px;
            grid-template-columns: 48px 1fr 12px;
            gap: 14px;
            padding: 17px 16px;
            border-radius: 22px;
          }

          .face-insight-panel {
            padding-top: 4px;
          }

          .face-panel-copy {
            margin-bottom: 24px;
            font-size: 14px;
            line-height: 1.9;
          }

          .face-insight-list {
            display: flex;
            gap: 14px;
            overflow-x: auto;
            padding: 2px 2px 10px;
            border-top: 0;
            scroll-snap-type: x mandatory;
          }

          .face-insight-list::-webkit-scrollbar {
            display: none;
          }

          .face-insight-item {
            min-width: 238px;
            grid-template-columns: 1fr;
            gap: 16px;
            padding: 20px;
            border: 1px solid rgba(19,32,27,0.12);
            background: rgba(255,255,255,0.36);
            backdrop-filter: blur(14px);
            scroll-snap-align: start;
          }

        }

        @media (max-width: 390px) {
          .yanora-face-intel {
            padding-left: 24px;
            padding-right: 24px;
          }

          .face-card-note {
            left: 28px;
            right: 28px;
          }

          .face-card-note p {
            font-size: 12px;
          }
        }
      `}</style>
    </section>
  );
}
