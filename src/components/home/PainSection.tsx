'use client';
import { useRef, useEffect, useState } from "react";
import { motion } from "motion/react";

const painCards = [
  {
    id: 1,
    zh: "越填越肿",
    en: "Over-filled, under-seen",
    desc: "Filler without structure analysis creates puffiness — not refinement.",
    accent: "#2F6F64",
  },
  {
    id: 2,
    zh: "做完像别人",
    en: "Lost her own face",
    desc: "Template aesthetics erased what made her beautiful in the first place.",
    accent: "#B79A7B",
  },
  {
    id: 3,
    zh: "项目做了很多，\n但状态没有变好",
    en: "More procedures, less confidence",
    desc: "Multiple treatments. No cohesive vision. The face became a patchwork.",
    accent: "#2F6F64",
  },
  {
    id: 4,
    zh: "医生只推荐\n最赚钱的项目",
    en: "Profit over person",
    desc: "She came for advice. She left with an invoice.",
    accent: "#B79A7B",
  },
  {
    id: 5,
    zh: "没有人真正\n分析你的脸",
    en: "Nobody actually looked",
    desc: "Every consultation. Same questions. Never the right answers.",
    accent: "#C7C1FF",
  },
];

const CARD_W = 380;
const GAP = 20;

export function PainSection() {
  const [offset, setOffset] = useState(0);
  const animRef = useRef<number>(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const total = (CARD_W + GAP) * painCards.length;
    let pos = 0;
    const speed = 0.5;

    const tick = () => {
      if (!pausedRef.current) {
        pos += speed;
        if (pos >= total) pos -= total;
        setOffset(pos);
      }
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <section
      className="yanora-pain"
      style={{
        background: "#F8F6F2",
        padding: "88px 0 96px",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Flowing ambient light */}
      <motion.div
        animate={{
          background: [
            "radial-gradient(ellipse 70% 50% at 20% 50%, rgba(47,111,100,0.05) 0%, transparent 65%)",
            "radial-gradient(ellipse 70% 50% at 80% 50%, rgba(183,154,123,0.05) 0%, transparent 65%)",
            "radial-gradient(ellipse 70% 50% at 20% 50%, rgba(47,111,100,0.05) 0%, transparent 65%)",
          ],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      />

      {/* Title */}
      <div
        className="yanora-pain-header"
        style={{ maxWidth: 1280, margin: "0 auto", padding: "0 80px", marginBottom: 48 }}
      >
        <motion.div
          initial={false}
          animate={{ opacity: 1, width: 32 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ height: 1, background: "#B79A7B", marginBottom: 32, overflow: "hidden" }}
        />
        <motion.h2
          initial={false}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
            fontSize: "clamp(30px, 4vw, 62px)",
            fontWeight: 400,
            lineHeight: 1.4,
            color: "#17211D",
            margin: 0,
            maxWidth: 680,
          }}
        >
          很多人不是不好看，
          <br />
          只是一直在错误地改善自己。
        </motion.h2>
      </div>

      {/* Auto-scroll track */}
      <div
        className="yanora-pain-track"
        style={{ position: "relative", overflow: "hidden" }}
        onMouseEnter={() => (pausedRef.current = true)}
        onMouseLeave={() => (pausedRef.current = false)}
      >
        <div
          className="yanora-pain-rail"
          style={{
            display: "flex",
            gap: GAP,
            transform: `translateX(-${offset}px)`,
            willChange: "transform",
            paddingLeft: 80,
          }}
        >
          {[...painCards, ...painCards, ...painCards].map((card, i) => (
            <PainCard key={`${card.id}-${i}`} card={card} />
          ))}
        </div>

        {/* Edge fades */}
        <div
          className="yanora-pain-fade yanora-pain-fade-left"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            bottom: 0,
            width: 100,
            background: "linear-gradient(to right, #F8F6F2, transparent)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
        <div
          className="yanora-pain-fade yanora-pain-fade-right"
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: 160,
            background: "linear-gradient(to left, #F8F6F2, transparent)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      </div>
      <style>{`
        @media (max-width: 760px) {
          .yanora-pain {
            padding: 78px 0 82px !important;
            background: linear-gradient(180deg, #F8F6F2 0%, #F1EDE5 100%) !important;
          }

          .yanora-pain-header {
            padding: 0 20px !important;
            margin-bottom: 28px !important;
          }

          .yanora-pain-header h2 {
            font-size: clamp(30px, 9vw, 42px) !important;
            line-height: 1.28 !important;
            max-width: 340px !important;
          }

          .yanora-pain-track {
            overflow-x: auto !important;
            overflow-y: hidden !important;
            padding: 0 0 8px !important;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }

          .yanora-pain-track::-webkit-scrollbar {
            display: none;
          }

          .yanora-pain-rail {
            transform: none !important;
            padding-left: 20px !important;
            padding-right: 20px !important;
            width: max-content !important;
            gap: 14px !important;
          }

          .yanora-pain-card {
            width: min(78vw, 304px) !important;
            height: 318px !important;
            padding: 32px 26px !important;
            background: rgba(255,255,255,0.48) !important;
            box-shadow: 0 18px 50px rgba(23,33,29,0.07) !important;
          }

          .yanora-pain-card-title {
            font-size: clamp(24px, 7.2vw, 31px) !important;
            line-height: 1.36 !important;
          }

          .yanora-pain-card-index {
            top: 30px !important;
            right: 26px !important;
          }

          .yanora-pain-fade {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}

function PainCard({ card }: { card: (typeof painCards)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="yanora-pain-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: CARD_W,
        height: 340,
        flexShrink: 0,
        background: hovered
          ? "rgba(248,246,242,0.95)"
          : "rgba(242,239,233,0.65)",
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        border: "1px solid rgba(23,33,29,0.07)",
        borderTop: hovered
          ? `1px solid ${card.accent}`
          : "1px solid rgba(23,33,29,0.07)",
        padding: "48px 44px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition: "border-color 0.4s ease, background 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease",
        transform: hovered ? "translateY(-4px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 16px 48px rgba(23,33,29,0.06)"
          : "0 2px 8px rgba(23,33,29,0.03)",
      }}
    >
      {/* Glow on hover */}
      <div
        className="yanora-pain-card-title"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 80,
          background: hovered
            ? `linear-gradient(to bottom, ${card.accent}10, transparent)`
            : "transparent",
          transition: "background 0.5s ease",
          pointerEvents: "none",
        }}
      />

      <div
        className="yanora-pain-card-index"
        style={{
          fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
          fontSize: "clamp(24px, 2.8vw, 34px)",
          fontWeight: 400,
          lineHeight: 1.45,
          color: "#17211D",
          whiteSpace: "pre-line",
          position: "relative",
        }}
      >
        {card.zh}
      </div>

      <div>
        <div
          style={{
            width: 24,
            height: 1,
            background: card.accent,
            opacity: hovered ? 1 : 0.4,
            marginBottom: 16,
            transition: "opacity 0.4s ease",
          }}
        />
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 12,
            fontStyle: "italic",
            color: card.accent,
            marginBottom: 10,
            transition: "color 0.3s ease",
          }}
        >
          {card.en}
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 12,
            fontWeight: 300,
            lineHeight: 1.75,
            color: "rgba(23,33,29,0.78)",
          }}
        >
          {card.desc}
        </div>
      </div>

      {/* Index */}
      <div
        style={{
          position: "absolute",
          top: 48,
          right: 44,
          fontFamily: "'Playfair Display', serif",
          fontSize: 11,
          color: "rgba(23,33,29,0.18)",
          letterSpacing: "0.1em",
        }}
      >
        0{((painCards.findIndex((c) => c.id === card.id) % painCards.length) + 1)}
      </div>
    </div>
  );
}
