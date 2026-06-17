'use client';

import { motion } from "motion/react";
import Link from "next/link";
import { casesText, normalizeLocale } from "@/lib/uiText";

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1773393766341-27a8d58069b5?w=760&h=1200&fit=crop&auto=format&q=86",
    position: "center top",
  },
  {
    src: "https://images.unsplash.com/photo-1618247899387-dfac6c4f14ed?w=760&h=1200&fit=crop&auto=format&q=86",
    position: "center center",
  },
  {
    src: "https://images.unsplash.com/photo-1727975735175-2520e2024b20?w=880&h=1200&fit=crop&auto=format&q=86",
    position: "center center",
  },
  {
    src: "https://images.unsplash.com/photo-1727975738259-1f0143350bba?w=760&h=1200&fit=crop&auto=format&q=86",
    position: "center center",
  },
  {
    src: "https://images.unsplash.com/photo-1560953663-c3500a667b34?w=760&h=1200&fit=crop&auto=format&q=86",
    position: "center top",
  },
];

const statValues = ["882", "97%", "64"];

export function CasesHero({ locale }: { locale: string }) {
  const safeLocale = normalizeLocale(locale);
  const text = casesText[safeLocale];

  return (
    <section className="cases-hero">
      <div className="cases-hero-grid" aria-hidden="true">
        {heroImages.map((image, index) => (
          <motion.div
            className="cases-hero-panel"
            key={image.src}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={image.src} alt="" style={{ objectPosition: image.position }} />
          </motion.div>
        ))}
      </div>

      <div className="cases-hero-shade" />

      <motion.div
        className="cases-hero-content"
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="cases-hero-kicker">
          <span />
          {text.kicker}
          <span />
        </div>

        <h1>
          {text.titleLine1}
          <br />
          <em>{text.titleLine2}</em>
        </h1>

        <p>{text.subtitle}</p>

        <div className="cases-hero-actions">
          <Link href="#case-collection">{text.exploreCases}</Link>
          <Link href={`/${safeLocale}/book-analysis`}>{text.startAnalysis}</Link>
        </div>
      </motion.div>

      <motion.div
        className="cases-hero-stats"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
      >
        {text.stats.map((label, index) => (
          <div key={label}>
            <strong>{statValues[index]}</strong>
            <span>{label}</span>
          </div>
        ))}
      </motion.div>

      <div className="cases-hero-scroll">{text.scroll}</div>

      <style>{`
        .cases-hero {
          position: relative;
          min-height: 92vh;
          overflow: hidden;
          background: #17211D;
          color: #F8F6F2;
        }

        .cases-hero-grid {
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-columns: 1.08fr 0.9fr 1.15fr 0.92fr 1.08fr;
        }

        .cases-hero-panel {
          position: relative;
          min-width: 0;
          overflow: hidden;
          border-right: 3px solid rgba(248,246,242,0.62);
          background: #D9D2C7;
        }

        .cases-hero-panel img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: saturate(0.62) contrast(0.95) brightness(0.76);
          transform: scale(1.04);
        }

        .cases-hero-panel:nth-child(1) img {
          filter: saturate(0.48) contrast(0.96) brightness(0.88);
        }

        .cases-hero-panel:nth-child(4) img {
          filter: sepia(0.18) saturate(0.5) contrast(0.92) brightness(0.72);
        }

        .cases-hero-panel:nth-child(5) {
          border-right: 0;
        }

        .cases-hero-shade {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(23,33,29,0.22), rgba(23,33,29,0.04) 28%, rgba(23,33,29,0.18) 72%, rgba(23,33,29,0.46)),
            linear-gradient(180deg, rgba(23,33,29,0.08), rgba(23,33,29,0.34) 100%);
          pointer-events: none;
        }

        .cases-hero-content {
          position: relative;
          z-index: 2;
          min-height: 92vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 150px 32px 170px;
          text-align: center;
        }

        .cases-hero-kicker {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-bottom: 44px;
          font-family: "DM Mono", monospace;
          font-size: 0.7rem;
          letter-spacing: 0.38em;
          color: rgba(248,246,242,0.72);
        }

        .cases-hero-kicker span {
          width: 54px;
          height: 1px;
          background: rgba(184,155,121,0.78);
        }

        .cases-hero h1 {
          margin: 0;
          font-family: "Playfair Display", serif;
          font-size: clamp(5.6rem, 10vw, 10.2rem);
          font-weight: 400;
          line-height: 0.94;
          letter-spacing: -0.035em;
          color: #F8F6F2;
          text-shadow: 0 28px 72px rgba(23,33,29,0.36);
        }

        .cases-hero h1 em {
          font-style: italic;
          font-weight: 400;
        }

        .cases-hero-content p {
          margin: 52px 0 34px;
          font-family: "DM Sans", sans-serif;
          font-size: 1rem;
          font-weight: 300;
          line-height: 1.65;
          color: rgba(248,246,242,0.76);
        }

        .cases-hero-actions {
          display: flex;
          justify-content: center;
          gap: 18px;
        }

        .cases-hero-actions a {
          min-width: 210px;
          padding: 19px 28px;
          font-family: "DM Mono", monospace;
          font-size: 0.72rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          text-decoration: none;
          transition: transform 0.35s ease, background 0.35s ease, color 0.35s ease, border-color 0.35s ease;
        }

        .cases-hero-actions a:first-child {
          background: #F8F6F2;
          color: #17211D;
          border: 1px solid #F8F6F2;
        }

        .cases-hero-actions a:last-child {
          color: #F8F6F2;
          border: 1px solid rgba(248,246,242,0.38);
          background: rgba(23,33,29,0.12);
          backdrop-filter: blur(12px);
        }

        .cases-hero-actions a:hover {
          transform: translateY(-3px);
        }

        .cases-hero-stats {
          position: absolute;
          z-index: 3;
          left: 50%;
          bottom: 28px;
          display: grid;
          grid-template-columns: repeat(3, minmax(120px, 1fr));
          gap: 58px;
          transform: translateX(-50%);
          text-align: center;
          color: rgba(248,246,242,0.86);
        }

        .cases-hero-stats strong {
          display: block;
          font-family: "Playfair Display", serif;
          font-size: 1.5rem;
          font-weight: 400;
          line-height: 1;
        }

        .cases-hero-stats span {
          display: block;
          margin-top: 8px;
          font-family: "DM Mono", monospace;
          font-size: 0.58rem;
          letter-spacing: 0.18em;
          color: rgba(248,246,242,0.5);
        }

        .cases-hero-scroll {
          position: absolute;
          z-index: 3;
          right: 28px;
          top: 54%;
          writing-mode: vertical-rl;
          font-family: "DM Mono", monospace;
          font-size: 0.58rem;
          letter-spacing: 0.22em;
          color: rgba(248,246,242,0.38);
        }

        @media (max-width: 900px) {
          .cases-hero {
            min-height: 760px;
          }

          .cases-hero-grid {
            grid-template-columns: 1fr 1fr 1fr;
          }

          .cases-hero-panel:nth-child(4),
          .cases-hero-panel:nth-child(5) {
            display: none;
          }

          .cases-hero-content {
            min-height: 760px;
            padding: 130px 24px 142px;
          }

          .cases-hero h1 {
            font-size: clamp(4.2rem, 15vw, 7.2rem);
          }
        }

        @media (max-width: 640px) {
          .cases-hero {
            min-height: 720px;
          }

          .cases-hero-grid {
            grid-template-columns: 1fr 1fr;
          }

          .cases-hero-panel:nth-child(3) {
            display: none;
          }

          .cases-hero-panel {
            border-right-width: 2px;
          }

          .cases-hero-content {
            min-height: 720px;
            padding: 108px 24px 132px;
          }

          .cases-hero-kicker {
            gap: 12px;
            margin-bottom: 32px;
            font-size: 0.58rem;
            letter-spacing: 0.26em;
          }

          .cases-hero-kicker span {
            width: 30px;
          }

          .cases-hero h1 {
            font-size: clamp(3.55rem, 18vw, 5.2rem);
          }

          .cases-hero-content p {
            margin: 34px 0 28px;
            font-size: 0.92rem;
          }

          .cases-hero-content p br {
            display: none;
          }

          .cases-hero-actions {
            flex-direction: column;
            width: min(280px, 100%);
          }

          .cases-hero-actions a {
            min-width: 0;
            width: 100%;
            padding: 17px 22px;
          }

          .cases-hero-stats {
            bottom: 24px;
            gap: 18px;
            grid-template-columns: repeat(3, 1fr);
            width: calc(100% - 48px);
          }

          .cases-hero-stats strong {
            font-size: 1.18rem;
          }

          .cases-hero-stats span {
            font-size: 0.48rem;
            letter-spacing: 0.12em;
          }

          .cases-hero-scroll {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
