'use client';
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1674932668403-33398b81c92f?w=1000&h=1300&fit=crop&auto=format&q=90";

const PARTICLES = [
  { id: 0, x: 15, y: 17, size: 2.4, duration: 9, delay: 0.4, color: "#B79A7B" },
  { id: 1, x: 24, y: 79, size: 2.7, duration: 12, delay: 1.2, color: "#2F6F64" },
  { id: 2, x: 68, y: 56, size: 2.2, duration: 10, delay: 2.1, color: "#C7C1FF" },
  { id: 3, x: 27, y: 68, size: 2.2, duration: 14, delay: 3.4, color: "#B79A7B" },
  { id: 4, x: 13, y: 70, size: 1.7, duration: 11, delay: 0.9, color: "#2F6F64" },
  { id: 5, x: 34, y: 37, size: 2.7, duration: 13, delay: 4.2, color: "#C7C1FF" },
  { id: 6, x: 29, y: 63, size: 2.1, duration: 8, delay: 1.8, color: "#B79A7B" },
  { id: 7, x: 84, y: 74, size: 2, duration: 15, delay: 2.8, color: "#2F6F64" },
  { id: 8, x: 14, y: 30, size: 1.8, duration: 9, delay: 0.2, color: "#C7C1FF" },
  { id: 9, x: 41, y: 50, size: 1.5, duration: 12, delay: 3.1, color: "#B79A7B" },
  { id: 10, x: 26, y: 66, size: 1.1, duration: 10, delay: 1.6, color: "#2F6F64" },
  { id: 11, x: 48, y: 20, size: 1.7, duration: 13, delay: 2.6, color: "#C7C1FF" },
  { id: 12, x: 91, y: 90, size: 1.7, duration: 8, delay: 4.6, color: "#B79A7B" },
  { id: 13, x: 78, y: 18, size: 1.1, duration: 11, delay: 0.7, color: "#2F6F64" },
  { id: 14, x: 43, y: 12, size: 2.4, duration: 14, delay: 3.8, color: "#C7C1FF" },
  { id: 15, x: 31, y: 8, size: 2.8, duration: 12, delay: 2.2, color: "#B79A7B" },
  { id: 16, x: 38, y: 11, size: 2.6, duration: 9, delay: 1.1, color: "#2F6F64" },
  { id: 17, x: 33, y: 18, size: 1.6, duration: 15, delay: 4.9, color: "#C7C1FF" },
];

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      className="yanora-hero"
      ref={ref}
      id="analysis"
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "#F8F6F2",
        display: "flex",
        alignItems: "stretch",
        overflow: "hidden",
      }}
    >
      {/* Background ambient layers */}
      <AmbientBackground />
      <FloatingParticles />

      <div
        className="yanora-hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          width: "100%",
          minHeight: "100vh",
        }}
      >
        {/* ─── LEFT: Text column ─── */}
        <motion.div className="yanora-hero-copy" style={{ y: textY, opacity: textOpacity }}>
          <div
            className="yanora-hero-copy-inner"
            style={{
              padding: "0 64px 0 80px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              minHeight: "100vh",
              paddingTop: 140,
              paddingBottom: 80,
            }}
          >
            {/* Eyebrow */}
            <motion.div
              className="yanora-hero-eyebrow"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                marginBottom: 52,
              }}
            >
              <div style={{ width: 32, height: 1, background: "#2F6F64" }} />
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 10,
                  fontWeight: 300,
                  letterSpacing: "0.35em",
                  color: "#2F6F64",
                }}
              >
                AI FACIAL INTELLIGENCE PLATFORM
              </span>
            </motion.div>

            {/* Hero headline */}
            <div style={{ overflow: "hidden", marginBottom: 12 }}>
              <motion.h1
                className="yanora-hero-title"
                style={{
                  fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
                  fontSize: "clamp(48px, 5.5vw, 88px)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  color: "#17211D",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                不是所有人，
              </motion.h1>
            </div>
            <div style={{ overflow: "hidden", marginBottom: 48 }}>
              <motion.h1
                className="yanora-hero-title"
                style={{
                  fontFamily: "'Noto Serif SC', 'Playfair Display', serif",
                  fontSize: "clamp(48px, 5.5vw, 88px)",
                  fontWeight: 400,
                  lineHeight: 1.2,
                  color: "#17211D",
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                都需要改变五官。
              </motion.h1>
            </div>

            {/* Sub line */}
            <motion.p
              className="yanora-hero-subtitle"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 300,
                lineHeight: 1.9,
                color: "rgba(23,33,29,0.82)",
                margin: "0 0 12px",
                maxWidth: 400,
              }}
            >
              真正高级的医美，是先理解结构与气质。
            </motion.p>

            {/* Social proof */}
            <motion.div
              className="yanora-hero-proof"
              style={{ marginBottom: 60 }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "12px 20px",
                  border: "1px solid rgba(47,111,100,0.2)",
                  background: "rgba(47,111,100,0.03)",
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#2F6F64",
                    animation: "pulse 2s infinite",
                  }}
                />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12,
                    fontWeight: 300,
                    color: "#2F6F64",
                    letterSpacing: "0.05em",
                  }}
                >
                  超过 20,000+ 用户，在做决定前先通过 YANORA 看懂自己的脸
                </span>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              className="yanora-hero-actions"
              style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 80 }}
            >
              <PrimaryButton>Start Facial Analysis</PrimaryButton>
              <GhostButton>Explore Real Cases</GhostButton>
            </motion.div>

            {/* Trust micro-stats */}
            <motion.div
              className="yanora-hero-stats"
              style={{ display: "flex", gap: 40 }}
            >
              {[
                { n: "20k+", label: "Analyses" },
                { n: "50+", label: "Doctors" },
                { n: "12", label: "Countries" },
              ].map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: 22,
                      fontWeight: 500,
                      color: "#17211D",
                      lineHeight: 1,
                      marginBottom: 4,
                    }}
                  >
                    {s.n}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 9,
                      letterSpacing: "0.22em",
                      color: "#3D3D30",
                    }}
                  >
                    {s.label.toUpperCase()}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* ─── RIGHT: Portrait column ─── */}
        <div
          className="yanora-hero-portrait"
          style={{
            position: "relative",
            overflow: "hidden",
            background: "#E8E4DD",
          }}
        >
          <motion.div
            className="yanora-hero-image-wrap"
            style={{
              width: "100%",
              height: "110%",
              position: "absolute",
              top: "-5%",
              y: imgY,
              scale: imgScale,
            }}
          >
            <img
              src={HERO_IMG}
              alt="Editorial portrait — AI facial analysis"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center 15%",
                filter: "saturate(0.78) contrast(1.04) brightness(0.98)",
                display: "block",
              }}
            />
          </motion.div>

          {/* Tonal overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(170deg, rgba(47,111,100,0.06) 0%, transparent 45%, rgba(183,154,123,0.08) 100%)",
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
          {/* Left vignette blend into ivory */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              bottom: 0,
              width: 80,
              background: "linear-gradient(to right, #F8F6F2, transparent)",
              pointerEvents: "none",
              zIndex: 2,
            }}
          />

          {/* AI scan line */}
          <AIScanLine />

          {/* Floating analysis tags */}
          <FloatingTag
            className="yanora-floating-tag yanora-floating-tag-primary"
            label="FACIAL HARMONY"
            value="92"
            unit="score"
            top="20%"
            right="40px"
            delay={1.7}
          />
          <FloatingTag
            className="yanora-floating-tag yanora-floating-tag-midface"
            label="MIDFACE STRUCTURE"
            value="Stable"
            top="44%"
            right="24px"
            delay={1.9}
          />
          <FloatingTag
            className="yanora-floating-tag yanora-floating-tag-natural"
            label="NATURAL AESTHETIC"
            value="Recommended"
            top="66%"
            right="48px"
            delay={2.1}
          />

          {/* Corner bracket decoration */}
          <div
            style={{
              position: "absolute",
              bottom: 32,
              left: 32,
              zIndex: 3,
            }}
          >
            <div
              style={{
                width: 20,
                height: 20,
                borderLeft: "1px solid rgba(183,154,123,0.5)",
                borderBottom: "1px solid rgba(183,154,123,0.5)",
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              top: 80,
              right: 180,
              zIndex: 3,
            }}
          >
            <div
              style={{
                width: 16,
                height: 16,
                borderRight: "1px solid rgba(183,154,123,0.35)",
                borderTop: "1px solid rgba(183,154,123,0.35)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        className="yanora-scroll-cue"
        style={{
          position: "absolute",
          bottom: 36,
          left: 80,
          display: "flex",
          alignItems: "center",
          gap: 12,
          zIndex: 10,
        }}
      >
        <motion.div
          animate={{ scaleY: [1, 0.4, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: 1,
            height: 32,
            background: "linear-gradient(to bottom, #2F6F64, transparent)",
            transformOrigin: "top",
          }}
        />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 9,
            letterSpacing: "0.3em",
            color: "rgba(23,33,29,0.6)",
          }}
        >
          SCROLL
        </span>
      </motion.div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.85); }
        }

        @keyframes yanoraTagFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            box-shadow: 0 10px 28px rgba(23,33,29,0.08);
          }
          50% {
            transform: translate3d(0, -7px, 0);
            box-shadow: 0 18px 42px rgba(23,33,29,0.12);
          }
        }

        @keyframes yanoraTagGlow {
          0%, 100% { opacity: 0.32; transform: translateX(-20%); }
          50% { opacity: 0.78; transform: translateX(120%); }
        }

        @media (max-width: 760px) {
          .yanora-hero {
            min-height: auto !important;
            overflow: hidden !important;
            background:
              linear-gradient(180deg, #F8F6F2 0%, #F4F0E8 58%, #E8E4DD 100%) !important;
          }

          .yanora-hero-grid {
            display: grid !important;
            grid-template-columns: 1fr !important;
            min-height: auto !important;
            padding: 92px 18px 34px !important;
            gap: 20px !important;
          }

          .yanora-hero-portrait {
            order: 2 !important;
            height: clamp(330px, 104vw, 470px) !important;
            min-height: 330px !important;
            margin-top: 0 !important;
            overflow: hidden !important;
            border: 1px solid rgba(23,33,29,0.08) !important;
            box-shadow: 0 24px 70px rgba(23,33,29,0.12) !important;
            background: #DFD9CF !important;
          }

          .yanora-hero-image-wrap {
            height: 112% !important;
            top: -8% !important;
          }

          .yanora-hero-portrait img {
            object-position: center 18% !important;
          }

          .yanora-hero-copy {
            order: 1 !important;
            transform: none !important;
            opacity: 1 !important;
            position: relative !important;
            z-index: 4 !important;
          }

          .yanora-hero-copy-inner {
            min-height: auto !important;
            padding: 0 !important;
            justify-content: flex-start !important;
          }

          .yanora-hero-eyebrow {
            gap: 12px !important;
            margin-bottom: 20px !important;
          }

          .yanora-hero-eyebrow span {
            font-size: 9px !important;
            letter-spacing: 0.24em !important;
            line-height: 1.7 !important;
            max-width: 230px !important;
          }

          .yanora-hero-title {
            font-size: clamp(38px, 11vw, 52px) !important;
            line-height: 1.12 !important;
            letter-spacing: 0 !important;
          }

          .yanora-hero-subtitle {
            font-size: 14px !important;
            line-height: 1.85 !important;
            margin-top: -18px !important;
            max-width: 310px !important;
          }

          .yanora-hero-proof {
            margin-bottom: 22px !important;
          }

          .yanora-hero-proof > div {
            width: 100% !important;
            align-items: flex-start !important;
            padding: 12px 14px !important;
            background: rgba(255,255,255,0.42) !important;
            backdrop-filter: blur(18px) !important;
          }

          .yanora-hero-proof span {
            font-size: 11px !important;
            line-height: 1.7 !important;
            letter-spacing: 0.04em !important;
          }

          .yanora-hero-actions {
            display: grid !important;
            grid-template-columns: 1fr !important;
            gap: 12px !important;
            margin-bottom: 24px !important;
          }

          .yanora-hero-actions a {
            width: 100% !important;
            justify-content: center !important;
            padding: 15px 18px !important;
            font-size: 10px !important;
            letter-spacing: 0.18em !important;
          }

          .yanora-hero-stats {
            justify-content: space-between !important;
            gap: 16px !important;
            padding: 16px 0 0 !important;
            border-top: 1px solid rgba(23,33,29,0.09) !important;
          }

          .yanora-hero-stats > div {
            flex: 1 1 0 !important;
          }

          .yanora-hero-portrait::after {
            content: "AI STRUCTURAL MAP";
            position: absolute;
            left: 16px;
            bottom: 16px;
            z-index: 8;
            padding: 8px 10px;
            border: 1px solid rgba(248,246,242,0.42);
            background: rgba(23,33,29,0.22);
            color: rgba(248,246,242,0.88);
            font-family: 'Inter', sans-serif;
            font-size: 9px;
            letter-spacing: 0.22em;
            backdrop-filter: blur(14px);
          }

          .yanora-floating-tag {
            display: block !important;
            top: auto !important;
            min-width: 104px !important;
            padding: 8px 10px !important;
            border-color: rgba(248,246,242,0.42) !important;
            background: rgba(248,246,242,0.68) !important;
            backdrop-filter: blur(18px) saturate(1.18) !important;
            -webkit-backdrop-filter: blur(18px) saturate(1.18) !important;
            box-shadow: 0 10px 28px rgba(23,33,29,0.08) !important;
            overflow: hidden !important;
            animation: yanoraTagFloat 5.8s ease-in-out infinite !important;
          }

          .yanora-floating-tag::after {
            content: "";
            position: absolute;
            top: 0;
            bottom: 0;
            left: -40%;
            width: 42%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.54), transparent);
            animation: yanoraTagGlow 4.8s ease-in-out infinite;
            pointer-events: none;
          }

          .yanora-floating-tag > div:first-child {
            font-size: 6px !important;
            letter-spacing: 0.18em !important;
            margin-bottom: 5px !important;
          }

          .yanora-floating-tag > div:last-child > div:first-child {
            font-size: 15px !important;
          }

          .yanora-floating-tag > div:last-child > div:last-child {
            font-size: 6px !important;
          }

          .yanora-floating-tag-primary {
            top: 14px !important;
            left: 14px !important;
            right: auto !important;
            bottom: auto !important;
            animation-delay: 0s !important;
          }

          .yanora-floating-tag-midface {
            top: 14px !important;
            right: 14px !important;
            bottom: auto !important;
            animation-delay: 0.9s !important;
          }

          .yanora-floating-tag-natural {
            top: auto !important;
            right: 14px !important;
            bottom: 14px !important;
            animation-delay: 1.8s !important;
          }

          .yanora-scroll-cue {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}

function AmbientBackground() {
  return (
    <motion.div
      animate={{
        background: [
          "radial-gradient(ellipse 55% 45% at 75% 35%, rgba(47,111,100,0.055) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 25% 70%, rgba(183,154,123,0.04) 0%, transparent 70%)",
          "radial-gradient(ellipse 60% 50% at 78% 40%, rgba(47,111,100,0.07) 0%, transparent 70%), radial-gradient(ellipse 45% 45% at 20% 65%, rgba(183,154,123,0.05) 0%, transparent 70%)",
          "radial-gradient(ellipse 55% 45% at 75% 35%, rgba(47,111,100,0.055) 0%, transparent 70%), radial-gradient(ellipse 40% 50% at 25% 70%, rgba(183,154,123,0.04) 0%, transparent 70%)",
        ],
      }}
      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0 }}
    />
  );
}

function FloatingParticles() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 0 }}>
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          animate={{ y: [0, -28, 0], opacity: [0, 0.25, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: p.color,
          }}
        />
      ))}
    </div>
  );
}

function AIScanLine() {
  return (
    <motion.div
      animate={{ top: ["12%", "88%", "12%"] }}
      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        height: 1,
        zIndex: 5,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(199,193,255,0.3) 15%, rgba(47,111,100,0.85) 50%, rgba(199,193,255,0.3) 85%, transparent 100%)",
          boxShadow:
            "0 0 8px rgba(47,111,100,0.5), 0 0 24px rgba(47,111,100,0.2), 0 0 1px rgba(199,193,255,0.6)",
        }}
      />
    </motion.div>
  );
}

function FloatingTag({
  className,
  label,
  value,
  unit,
  top,
  right,
  delay,
}: {
  className?: string;
  label: string;
  value: string;
  unit?: string;
  top: string;
  right: string;
  delay: number;
}) {
  return (
    <motion.div
      className={className}
      style={{
        position: "absolute",
        top,
        right,
        background: "rgba(248,246,242,0.92)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(183,154,123,0.22)",
        padding: "12px 18px",
        zIndex: 10,
        minWidth: 140,
        boxShadow: "0 4px 24px rgba(23,33,29,0.06)",
        transitionDelay: `${delay}s`,
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 8,
          letterSpacing: "0.22em",
          color: "#3D3D30",
          marginBottom: 6,
        }}
      >
        {label}
      </div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: value.length > 6 ? 13 : 20,
            fontWeight: 500,
            color: "#17211D",
            lineHeight: 1,
          }}
        >
          {value}
        </div>
        {unit && (
          <div
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 8,
              color: "#B79A7B",
              letterSpacing: "0.12em",
            }}
          >
            {unit}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function PrimaryButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        fontWeight: 400,
        letterSpacing: "0.22em",
        padding: "16px 40px",
        textDecoration: "none",
        color: "#F8F6F2",
        background: "#17211D",
        border: "1px solid #17211D",
        overflow: "hidden",
        transition: "background 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "#2F6F64";
        e.currentTarget.style.borderColor = "#2F6F64";
        e.currentTarget.style.boxShadow = "0 0 48px rgba(47,111,100,0.2)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "#17211D";
        e.currentTarget.style.borderColor = "#17211D";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {children}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      </svg>
    </a>
  );
}

function GhostButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        fontFamily: "'Inter', sans-serif",
        fontSize: 11,
        fontWeight: 300,
        letterSpacing: "0.22em",
        padding: "15px 32px",
        textDecoration: "none",
        color: "#17211D",
        background: "transparent",
        border: "1px solid rgba(23,33,29,0.28)",
        overflow: "hidden",
        transition: "border-color 0.4s ease, color 0.4s ease, background 0.4s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#2F6F64";
        e.currentTarget.style.color = "#2F6F64";
        e.currentTarget.style.background = "rgba(47,111,100,0.03)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(23,33,29,0.28)";
        e.currentTarget.style.color = "#17211D";
        e.currentTarget.style.background = "transparent";
      }}
    >
      {children}
    </a>
  );
}
