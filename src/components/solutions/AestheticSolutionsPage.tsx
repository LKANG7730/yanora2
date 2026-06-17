"use client";

import Link from "next/link";
import { motion } from "motion/react";

const palette = {
  bg: "#F6F3EE",
  text: "#13201B",
  accent: "#7A9388",
  gold: "#B89B79",
  gray: "#D9D2C7",
};

const harmony = ["Nose Design", "Eye Design", "Jawline", "Cheekbone", "Lip Design", "Ear Aesthetics"];
const rejuvenation = ["9D Lift", "Mini Lift", "SMAS Lift", "Facelift", "Neck Lift", "Injectables", "Collagen Stimulation"];
const body = ["Liposuction", "Breast Augmentation", "Breast Reduction", "Fat Transfer", "Body Contouring"];
const revision = ["Nose Revision", "Eyelid Revision", "Facelift Revision", "Filler Correction", "Complex Reconstruction"];
const ages = ["30+", "40+", "50+", "60+"];
const matrix = [
  { title: "Facial Harmony", copy: "Feature relationships, light, profile and proportion.", index: "01", image: "/generated/face-analysis-luxury-3d.png" },
  { title: "Facial Rejuvenation", copy: "Aging pattern, support layers and tissue movement.", index: "02", image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&h=1200&fit=crop&auto=format&q=86" },
  { title: "Body Sculpting", copy: "Silhouette balance, ratio and natural contour logic.", index: "03", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=900&h=1200&fit=crop&auto=format&q=86" },
  { title: "Revision", copy: "Root cause analysis before any corrective strategy.", index: "04", image: "/booking-guides/side-90.png" },
];

const solutionImages: Record<string, string> = {
  "Facial Harmony": "/generated/face-analysis-luxury-3d.png",
  "Body Sculpting": "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&h=1500&fit=crop&auto=format&q=86",
};

export function AestheticSolutionsPage({ locale }: { locale: string }) {
  return (
    <main className="solutions-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Noto+Serif+SC:wght@300;400;500&display=swap');

        .solutions-page {
          background: ${palette.bg};
          color: ${palette.text};
          overflow: hidden;
          font-family: 'Inter', sans-serif;
          font-weight: 300;
        }

        .solutions-section {
          position: relative;
          padding: 150px clamp(32px, 6vw, 88px);
        }

        .solutions-inner {
          max-width: 1360px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .solutions-kicker {
          font-size: 10px;
          letter-spacing: 0.32em;
          text-transform: uppercase;
          color: ${palette.accent};
          margin-bottom: 28px;
        }

        .solutions-title {
          font-family: 'Playfair Display', 'Noto Serif SC', serif;
          font-size: clamp(48px, 7vw, 112px);
          line-height: 0.98;
          font-weight: 400;
          letter-spacing: 0;
          margin: 0;
        }

        .solutions-serif {
          font-family: 'Noto Serif SC', 'Playfair Display', serif;
        }

        .solutions-copy {
          max-width: 520px;
          color: rgba(19,32,27,0.62);
          font-size: 15px;
          line-height: 1.9;
          margin: 30px 0 0;
        }

        .solutions-grid {
          display: grid;
          gap: 28px;
        }

        .solutions-card {
          border: 1px solid rgba(19,32,27,0.09);
          background: rgba(255,255,255,0.3);
          backdrop-filter: blur(20px);
          transition: transform 0.45s ease, border-color 0.45s ease, background 0.45s ease;
        }

        .solutions-card:hover {
          transform: translateY(-6px);
          border-color: rgba(122,147,136,0.34);
          background: rgba(255,255,255,0.46);
        }

        .solutions-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 0 24px;
          border: 1px solid rgba(19,32,27,0.22);
          color: ${palette.text};
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          transition: background 0.35s ease, color 0.35s ease, border-color 0.35s ease;
        }

        .solutions-button.primary {
          background: ${palette.text};
          color: ${palette.bg};
          border-color: ${palette.text};
        }

        .solutions-button:hover {
          border-color: ${palette.accent};
          color: ${palette.accent};
        }

        .solutions-button.primary:hover {
          background: ${palette.accent};
          color: ${palette.bg};
          border-color: ${palette.accent};
        }

        .solutions-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(19,32,27,0.1);
          padding: 14px 16px;
          color: rgba(19,32,27,0.74);
          background: rgba(255,255,255,0.22);
          font-size: 12px;
          letter-spacing: 0.08em;
        }

        .solutions-image-frame {
          position: relative;
          overflow: hidden;
          min-height: 420px;
          border: 1px solid rgba(19,32,27,0.09);
          background: ${palette.gray};
          box-shadow: 0 28px 80px rgba(19,32,27,0.08);
        }

        .solutions-image-frame img {
          width: 100%;
          height: 100%;
          min-height: inherit;
          object-fit: cover;
          display: block;
          filter: saturate(0.82) contrast(1.03);
          transition: transform 1.2s ease, filter 0.8s ease;
        }

        .solutions-image-frame:hover img {
          transform: scale(1.045);
          filter: saturate(0.92) contrast(1.05);
        }

        .solutions-image-frame::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(180deg, rgba(19,32,27,0.02), rgba(19,32,27,0.22)),
            radial-gradient(circle at 78% 18%, rgba(246,243,238,0.2), transparent 28%);
          pointer-events: none;
        }

        .solutions-image-label {
          position: absolute;
          left: 22px;
          bottom: 22px;
          z-index: 2;
          color: rgba(246,243,238,0.88);
          font-size: 9px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          border: 1px solid rgba(246,243,238,0.32);
          padding: 10px 12px;
          backdrop-filter: blur(14px);
          background: rgba(19,32,27,0.18);
        }

        .solutions-mobile-scroll {
          scrollbar-width: none;
        }

        .solutions-mobile-scroll::-webkit-scrollbar {
          display: none;
        }

        @keyframes sculptureRotate {
          0% { transform: rotateY(-16deg) rotateX(4deg); }
          50% { transform: rotateY(16deg) rotateX(-2deg); }
          100% { transform: rotateY(-16deg) rotateX(4deg); }
        }

        @keyframes softDrift {
          0%, 100% { transform: translate3d(0,0,0); opacity: 0.55; }
          50% { transform: translate3d(24px,-18px,0); opacity: 0.86; }
        }

        @media (max-width: 900px) {
          .solutions-section { padding: 104px 24px; }
          .solutions-title { font-size: clamp(42px, 10vw, 72px); line-height: 1.06; }
          .solutions-copy { font-size: 14px; }
          .solutions-hero-grid,
          .solutions-split,
          .solutions-philosophy-grid,
          .solutions-age-grid,
          .solutions-intelligence-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 640px) {
          .solutions-section { padding: 84px 24px; }
          .solutions-hero { padding-top: 104px !important; }
          .solutions-title { font-size: clamp(40px, 12vw, 58px); }
          .solutions-kicker { font-size: 9px; letter-spacing: 0.26em; }
          .solutions-mobile-scroll {
            display: flex !important;
            overflow-x: auto !important;
            gap: 14px !important;
            margin-left: -24px;
            margin-right: -24px;
            padding: 0 24px 6px;
            scroll-snap-type: x mandatory;
          }
          .solutions-mobile-scroll > * {
            min-width: 76vw;
            scroll-snap-align: start;
          }
          .solutions-button { width: 100%; }
          .solutions-hero-actions { grid-template-columns: 1fr !important; }
          .solutions-sculpture-wrap { min-height: 420px !important; }
          .solutions-image-frame { min-height: 300px; }
        }
      `}</style>

      <Hero locale={locale} />
      <Philosophy />
      <Harmony />
      <Rejuvenation />
      <BodySculpting />
      <Revision />
      <Intelligence />
      <SolutionMatrix />
      <FinalCta locale={locale} />
    </main>
  );
}

function Hero({ locale }: { locale: string }) {
  return (
    <section className="solutions-section solutions-hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 130 }}>
      <Ambient />
      <div className="solutions-inner solutions-hero-grid" style={{ display: "grid", gridTemplateColumns: "0.92fr 1.08fr", gap: "clamp(42px, 8vw, 110px)", alignItems: "center" }}>
        <motion.div initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <div className="solutions-kicker">YANORA / Understand Before You Change.</div>
          <h1 className="solutions-title">
            Beauty Is Never About One Feature.
          </h1>
          <h2 className="solutions-serif" style={{ fontSize: "clamp(32px, 4.8vw, 72px)", lineHeight: 1.18, fontWeight: 300, margin: "34px 0 0" }}>
            美，<br />从来不是某一个部位。<br />而是整体结构的协调。
          </h2>
          <p className="solutions-copy">
            Every concern requires a different solution. The goal is not change. The goal is harmony.
          </p>
          <div className="solutions-hero-actions" style={{ display: "grid", gridTemplateColumns: "max-content max-content", gap: 14, marginTop: 38 }}>
            <Link href={`/${locale}/book-analysis`} className="solutions-button primary">Start Analysis</Link>
            <a href="#solution-matrix" className="solutions-button">Explore Solutions</a>
          </div>
        </motion.div>
        <DigitalSculpture />
      </div>
    </section>
  );
}

function DigitalSculpture() {
  const labels = [
    { text: "Harmony", top: "16%", left: "9%" },
    { text: "Balance", top: "35%", right: "8%" },
    { text: "Identity", bottom: "20%", left: "5%" },
    { text: "Proportion", bottom: "8%", right: "12%" },
  ];

  return (
    <motion.div className="solutions-sculpture-wrap" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.2 }} style={{ position: "relative", minHeight: 620, perspective: 1200 }}>
      <div style={{ position: "absolute", inset: "8% 6%", background: `radial-gradient(circle at 50% 35%, rgba(122,147,136,0.28), transparent 42%), radial-gradient(circle at 54% 68%, rgba(184,155,121,0.18), transparent 35%)`, filter: "blur(28px)", animation: "softDrift 8s ease-in-out infinite" }} />
      <div style={{ position: "absolute", inset: "4% 10%", border: "1px solid rgba(19,32,27,0.08)", background: "linear-gradient(145deg, rgba(255,255,255,0.32), rgba(217,210,199,0.16))", backdropFilter: "blur(18px)" }} />
      <div className="solutions-image-frame" style={{ position: "absolute", inset: "14% 22% 8% 8%", minHeight: 0, opacity: 0.58 }}>
        <img src="/generated/face-analysis-luxury-3d.png" alt="YANORA AI facial analysis visual" />
      </div>
      <div style={{ position: "absolute", inset: "10% 18%", transformStyle: "preserve-3d", animation: "sculptureRotate 12s ease-in-out infinite" }}>
        <svg viewBox="0 0 360 520" style={{ width: "100%", height: "100%", filter: "drop-shadow(0 36px 80px rgba(19,32,27,0.18))" }}>
          <defs>
            <linearGradient id="glassFace" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.72)" />
              <stop offset="42%" stopColor="rgba(122,147,136,0.25)" />
              <stop offset="100%" stopColor="rgba(184,155,121,0.22)" />
            </linearGradient>
            <linearGradient id="lineTone" x1="0" x2="1">
              <stop offset="0%" stopColor="#7A9388" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#B89B79" stopOpacity="0.38" />
            </linearGradient>
          </defs>
          <path d="M181 34 C258 35 311 98 312 184 C313 257 276 331 226 382 C217 418 197 462 174 483 C143 458 124 423 115 382 C66 331 39 260 45 188 C52 99 105 33 181 34Z" fill="url(#glassFace)" opacity="0.72" />
          <path d="M181 34 C258 35 311 98 312 184 C313 257 276 331 226 382 C217 418 197 462 174 483 C143 458 124 423 115 382 C66 331 39 260 45 188 C52 99 105 33 181 34Z" fill="none" stroke="rgba(19,32,27,0.16)" strokeWidth="1.2" />
          {[92, 130, 168, 206, 244, 282, 320, 358].map((y) => (
            <path key={y} d={`M78 ${y} C126 ${y - 12} 224 ${y - 12} 278 ${y}`} fill="none" stroke="url(#lineTone)" strokeWidth="0.9" />
          ))}
          {[104, 140, 176, 212, 248].map((x) => (
            <path key={x} d={`M${x} 54 C${x - 20} 164 ${x - 16} 310 ${x + 24} 440`} fill="none" stroke="rgba(19,32,27,0.08)" strokeWidth="0.8" />
          ))}
          <path d="M124 210 C151 198 174 202 194 218 C207 232 224 246 248 252" fill="none" stroke="rgba(19,32,27,0.22)" strokeWidth="1.4" />
          <path d="M132 304 C160 319 199 320 229 303" fill="none" stroke="rgba(19,32,27,0.18)" strokeWidth="1.2" />
          <circle cx="132" cy="186" r="5" fill="#7A9388" opacity="0.52" />
          <circle cx="226" cy="188" r="5" fill="#7A9388" opacity="0.52" />
          <path d="M180 196 C172 236 164 254 176 270 C186 276 199 270 207 260" fill="none" stroke="rgba(19,32,27,0.14)" strokeWidth="1.1" />
        </svg>
      </div>
      {labels.map((label) => (
        <div key={label.text} style={{ position: "absolute", ...label, border: "1px solid rgba(19,32,27,0.1)", background: "rgba(246,243,238,0.58)", backdropFilter: "blur(16px)", padding: "12px 14px", fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: palette.text }}>
          {label.text}
        </div>
      ))}
    </motion.div>
  );
}

function Philosophy() {
  return (
    <section className="solutions-section" style={{ background: "#FBF9F5" }}>
      <div className="solutions-inner">
        <div className="solutions-kicker">Philosophy</div>
        <h2 className="solutions-title" style={{ maxWidth: 920 }}>We Do Not Start With Procedures. We Start With Structure.</h2>
        <EditorialImage
          src="/booking-guides/front.png"
          label="STRUCTURE BEFORE PROCEDURE"
          style={{ marginTop: 64, minHeight: 520 }}
        />
        <div className="solutions-philosophy-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginTop: 78 }}>
          <FlowCard title="Traditional" steps={["Feature", "Procedure"]} muted />
          <FlowCard title="YANORA" steps={["Analysis", "Structure", "Proportion", "Solution"]} />
        </div>
      </div>
    </section>
  );
}

function FlowCard({ title, steps, muted = false }: { title: string; steps: string[]; muted?: boolean }) {
  return (
    <div className="solutions-card" style={{ minHeight: 420, padding: "clamp(28px, 4vw, 56px)", background: muted ? "rgba(217,210,199,0.18)" : "rgba(255,255,255,0.42)" }}>
      <div style={{ fontSize: 10, letterSpacing: "0.28em", textTransform: "uppercase", color: muted ? "rgba(19,32,27,0.42)" : palette.accent, marginBottom: 48 }}>{title}</div>
      <div style={{ display: "grid", gap: 22 }}>
        {steps.map((step, index) => (
          <div key={step}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(30px, 4vw, 54px)", color: muted ? "rgba(19,32,27,0.45)" : palette.text }}>{step}</div>
            {index < steps.length - 1 && <div style={{ color: palette.gold, marginTop: 14, fontSize: 22 }}>↓</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Harmony() {
  return (
    <SolutionSection
      kicker="Section 03"
      title="Facial Harmony"
      sub="A beautiful face is built on proportion."
      items={harmony}
      focus={["Structure", "Balance", "Proportion", "Light & Shadow"]}
    />
  );
}

function Rejuvenation() {
  return (
    <section className="solutions-section">
      <div className="solutions-inner">
        <div className="solutions-kicker">Section 04</div>
        <div className="solutions-split" style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 70 }}>
          <div>
            <h2 className="solutions-title">Facial Rejuvenation</h2>
            <p className="solutions-copy">Aging is more than wrinkles. YANORA reads ligaments, fat compartments, SMAS, skin and bone support before a path is considered.</p>
            <EditorialImage
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&h=1500&fit=crop&auto=format&q=86"
              label="AGING PATTERN / SUPPORT LAYERS"
              style={{ marginTop: 42, minHeight: 520 }}
            />
          </div>
          <div>
            <div className="solutions-mobile-scroll" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 14 }}>
              {rejuvenation.map((item) => <MiniCard key={item} title={item} copy="Layer, movement and support." />)}
            </div>
            <div className="solutions-age-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 28 }}>
              {ages.map((age) => (
                <div key={age} style={{ borderTop: `1px solid ${palette.gold}`, paddingTop: 18 }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 42 }}>{age}</div>
                  <div style={{ fontSize: 11, letterSpacing: "0.16em", color: "rgba(19,32,27,0.52)", textTransform: "uppercase" }}>Strategy</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BodySculpting() {
  return (
    <SolutionSection
      kicker="Section 05"
      title="Body Sculpting"
      sub="Shape is defined by proportion. Not size. Not volume."
      items={body}
      focus={["Waist-To-Hip Ratio", "Shoulder-To-Waist Ratio", "Body Balance", "Body Harmony"]}
      dark
    />
  );
}

function Revision() {
  return (
    <section className="solutions-section">
      <div className="solutions-inner">
        <div className="solutions-kicker">Section 06</div>
        <h2 className="solutions-title" style={{ maxWidth: 900 }}>Revision & Reconstruction</h2>
        <p className="solutions-copy">Complex cases require deeper understanding.</p>
        <div className="solutions-split" style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 34, marginTop: 56, alignItems: "stretch" }}>
          <EditorialImage src="/booking-guides/side-90.png" label="PROFILE ROOT CAUSE" />
          <EditorialImage src="/booking-guides/angle-45.png" label="REVISION ANALYSIS ANGLE" />
        </div>
        <div className="solutions-mobile-scroll" style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12, marginTop: 50 }}>
          {revision.map((item) => <MiniCard key={item} title={item} copy="Correction begins with root cause." />)}
        </div>
        <div style={{ marginTop: 70, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "rgba(19,32,27,0.1)" }}>
          {["Previous Treatment", "Analysis", "Root Cause", "Reconstruction Strategy"].map((step) => (
            <div key={step} style={{ background: palette.bg, padding: "34px 24px", minHeight: 150 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 30 }}>{step}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Intelligence() {
  return (
    <section className="solutions-section" style={{ background: "#111D18", color: palette.bg }}>
      <div className="solutions-inner solutions-intelligence-grid" style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 80, alignItems: "center" }}>
        <div>
          <div className="solutions-kicker" style={{ color: palette.gold }}>Aesthetic Intelligence</div>
          <h2 className="solutions-title">Every Solution Starts With Analysis.</h2>
          <EditorialImage
            src="/generated/face-analysis-luxury.png"
            label="AI FACIAL INTELLIGENCE"
            style={{ marginTop: 46, minHeight: 500 }}
          />
        </div>
        <div style={{ border: "1px solid rgba(246,243,238,0.12)", padding: "clamp(28px, 4vw, 56px)", background: "radial-gradient(circle at 80% 20%, rgba(122,147,136,0.18), transparent 32%), rgba(246,243,238,0.03)" }}>
          {["Upload Photos", "AI Analysis", "Doctor Review", "Solution Path"].map((step, i) => (
            <div key={step} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 20, padding: "24px 0", borderBottom: i < 3 ? "1px solid rgba(246,243,238,0.08)" : "none" }}>
              <div style={{ color: palette.gold, fontFamily: "'Playfair Display', serif", fontSize: 34 }}>{String(i + 1).padStart(2, "0")}</div>
              <div style={{ fontSize: 24, fontFamily: "'Playfair Display', serif" }}>{step}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionMatrix() {
  return (
    <section id="solution-matrix" className="solutions-section">
      <div className="solutions-inner">
        <div className="solutions-kicker">Section 08</div>
        <h2 className="solutions-title">Explore Treatment Paths.</h2>
        <div className="solutions-mobile-scroll" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 62 }}>
          {matrix.map((item) => (
            <div key={item.title} className="solutions-card" style={{ minHeight: 390, padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div className="solutions-image-frame" style={{ minHeight: 210, margin: "-28px -28px 26px" }}>
                <img src={item.image} alt={`${item.title} visual`} />
              </div>
              <div style={{ color: palette.gold, fontSize: 11, letterSpacing: "0.22em" }}>{item.index}</div>
              <div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 34, fontWeight: 400, margin: "0 0 18px" }}>{item.title}</h3>
                <p style={{ color: "rgba(19,32,27,0.58)", lineHeight: 1.8, margin: 0 }}>{item.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ locale }: { locale: string }) {
  return (
    <section className="solutions-section" style={{ textAlign: "center", paddingBottom: 180 }}>
      <div className="solutions-inner">
        <div className="solutions-kicker">YANORA</div>
        <h2 className="solutions-title" style={{ maxWidth: 980, margin: "0 auto" }}>Understand Your Structure Before Choosing A Procedure.</h2>
        <p className="solutions-copy" style={{ marginLeft: "auto", marginRight: "auto" }}>The most effective solution starts with the right diagnosis.</p>
        <div style={{ marginTop: 42 }}>
          <Link href={`/${locale}/book-analysis`} className="solutions-button primary">Start Facial Analysis</Link>
        </div>
      </div>
    </section>
  );
}

function SolutionSection({ kicker, title, sub, items, focus, dark = false }: { kicker: string; title: string; sub: string; items: string[]; focus: string[]; dark?: boolean }) {
  const image = solutionImages[title];

  return (
    <section className="solutions-section" style={{ background: dark ? "#13201B" : palette.bg, color: dark ? palette.bg : palette.text }}>
      <div className="solutions-inner">
        <div className="solutions-kicker" style={{ color: dark ? palette.gold : palette.accent }}>{kicker}</div>
        <div className="solutions-split" style={{ display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 70 }}>
          <div>
            <h2 className="solutions-title">{title}</h2>
            <p className="solutions-copy" style={{ color: dark ? "rgba(246,243,238,0.66)" : undefined }}>{sub}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 34 }}>
              {focus.map((item) => <span key={item} className="solutions-pill" style={{ color: dark ? "rgba(246,243,238,0.8)" : undefined, borderColor: dark ? "rgba(246,243,238,0.14)" : undefined }}>{item}</span>)}
            </div>
            {image && (
              <EditorialImage
                src={image}
                label={title}
                style={{ marginTop: 42, minHeight: 520 }}
              />
            )}
          </div>
          <div className="solutions-mobile-scroll" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 14 }}>
            {items.map((item) => <MiniCard key={item} title={item} copy="Structure · Balance · Proportion" dark={dark} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

function EditorialImage({ src, label, style }: { src: string; label: string; style?: React.CSSProperties }) {
  return (
    <div className="solutions-image-frame" style={style}>
      <img src={src} alt={`${label} visual`} />
      <div className="solutions-image-label">{label}</div>
    </div>
  );
}

function MiniCard({ title, copy, dark = false }: { title: string; copy: string; dark?: boolean }) {
  return (
    <div className="solutions-card" style={{ padding: 24, minHeight: 190, background: dark ? "rgba(246,243,238,0.04)" : undefined, borderColor: dark ? "rgba(246,243,238,0.1)" : undefined }}>
      <div style={{ height: 1, width: 28, background: palette.gold, marginBottom: 28 }} />
      <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 400, margin: "0 0 16px", color: dark ? palette.bg : palette.text }}>{title}</h3>
      <p style={{ margin: 0, color: dark ? "rgba(246,243,238,0.56)" : "rgba(19,32,27,0.56)", lineHeight: 1.7, fontSize: 12 }}>{copy}</p>
    </div>
  );
}

function Ambient() {
  return (
    <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: "44vw", height: "44vw", right: "-14vw", top: "8vh", background: "radial-gradient(circle, rgba(122,147,136,0.18), transparent 62%)", filter: "blur(14px)", animation: "softDrift 10s ease-in-out infinite" }} />
      <div style={{ position: "absolute", width: "34vw", height: "34vw", left: "-12vw", bottom: "10vh", background: "radial-gradient(circle, rgba(184,155,121,0.13), transparent 62%)", filter: "blur(14px)", animation: "softDrift 12s ease-in-out infinite reverse" }} />
    </div>
  );
}
