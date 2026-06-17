'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const PORTRAIT_URL =
  'https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?w=1400&h=2000&fit=crop&crop=top&auto=format&q=90';

function AnimatedStat({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = Math.ceil(target / 60);
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(t); }
      else setVal(start);
    }, 24);
    return () => clearInterval(t);
  }, [target]);
  return (
    <div>
      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: '#F8F6F2', fontWeight: 400, lineHeight: 1 }}>
        {val}{suffix}
      </div>
      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.58rem', letterSpacing: '0.16em', color: 'rgba(183,155,123,0.7)', textTransform: 'uppercase', marginTop: 6 }}>{label}</div>
    </div>
  );
}

export function AuthLeftPanel({ locale }: { locale: string }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const id = setTimeout(() => setMounted(true), 60); return () => clearTimeout(id); }, []);
  return (
    <div
      className="yanora-auth-left"
      style={{ position: 'relative', overflow: 'hidden', background: '#0A1510', flexShrink: 0 }}
    >
      <style>{`
        @keyframes orbFloat { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-40px) scale(1.06)} }
        @keyframes glyphSpin { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes shimmerAuth {
          0%{opacity:0;transform:translateX(-80%) skewX(-15deg)}
          20%{opacity:0.6} 80%{opacity:0.5}
          100%{opacity:0;transform:translateX(180%) skewX(-15deg)}
        }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        .al-logo{animation:fadeUp 1.1s cubic-bezier(0.16,1,0.3,1) 0.2s both}
        .al-tag{animation:fadeUp 1.1s cubic-bezier(0.16,1,0.3,1) 0.35s both}
        .al-h{animation:fadeUp 1.1s cubic-bezier(0.16,1,0.3,1) 0.5s both}
        .al-p{animation:fadeUp 1.1s cubic-bezier(0.16,1,0.3,1) 0.65s both}
        .al-stats{animation:fadeUp 1.1s cubic-bezier(0.16,1,0.3,1) 0.8s both}
        .al-img{animation:fadeIn 1.8s ease 0s both}
        .yanora-auth-left { width: 52%; min-height: 100vh; }
        @media (max-width: 900px) { .yanora-auth-left { display: none !important; } }
      `}</style>

      {/* Photo */}
      <img
        src={PORTRAIT_URL}
        alt=""
        className="al-img"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', filter: 'brightness(0.65) contrast(1.06) saturate(0.9)', zIndex: 1 }}
      />

      {/* Gradients */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(120deg,rgba(10,21,16,0.92) 0%,rgba(10,21,16,0.38) 50%,rgba(10,21,16,0.82) 100%)', zIndex: 2 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,21,16,1) 0%,rgba(10,21,16,0.6) 30%,transparent 60%)', zIndex: 2 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom,rgba(10,21,16,0.7) 0%,transparent 20%)', zIndex: 2 }} />

      {/* Orbs */}
      {[
        { w: 560, h: 560, top: '-15%', left: '-12%', delay: '0s', bg: 'rgba(47,111,100,0.2)' },
        { w: 380, h: 380, bottom: '10%', right: '8%', delay: '4s', bg: 'rgba(183,155,123,0.15)' },
      ].map((o, i) => (
        <div key={i} style={{
          position: 'absolute', borderRadius: '50%', pointerEvents: 'none',
          width: o.w, height: o.h, top: o.top, left: o.left, bottom: (o as any).bottom, right: (o as any).right,
          background: `radial-gradient(circle,${o.bg} 0%,transparent 70%)`,
          filter: 'blur(60px)', animation: `orbFloat 10s ease-in-out infinite`, animationDelay: o.delay, zIndex: 3,
        }} />
      ))}

      {/* Shimmer */}
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: '15%', width: 120, background: 'linear-gradient(90deg,transparent,rgba(183,155,123,0.13),transparent)', animation: 'shimmerAuth 7s ease-in-out infinite', pointerEvents: 'none', zIndex: 4 }} />

      {/* Content */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 6, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '48px 48px 48px 40px', opacity: mounted ? 1 : 0, transition: 'opacity 0.1s' }}>
        {/* Logo */}
        <Link href={`/${locale}`} className="al-logo" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none" style={{ animation: 'glyphSpin 24s linear infinite' }}>
            <circle cx="16" cy="16" r="14" stroke="#B79B7B" strokeWidth="0.8" opacity="0.7"/>
            <circle cx="16" cy="16" r="9" stroke="#B79B7B" strokeWidth="0.5" opacity="0.4"/>
            <circle cx="16" cy="16" r="2.5" fill="#B79B7B" opacity="0.9"/>
            <line x1="16" y1="2" x2="16" y2="6" stroke="#B79B7B" strokeWidth="0.8" opacity="0.6"/>
            <line x1="16" y1="26" x2="16" y2="30" stroke="#B79B7B" strokeWidth="0.8" opacity="0.6"/>
            <line x1="2" y1="16" x2="6" y2="16" stroke="#B79B7B" strokeWidth="0.8" opacity="0.6"/>
            <line x1="26" y1="16" x2="30" y2="16" stroke="#B79B7B" strokeWidth="0.8" opacity="0.6"/>
          </svg>
          <div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.1rem', letterSpacing: '0.38em', color: 'rgba(248,246,242,0.88)', textTransform: 'uppercase', display: 'block' }}>YANORA</span>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.55rem', letterSpacing: '0.22em', color: 'rgba(183,155,123,0.6)', textTransform: 'uppercase' }}>Facial Intelligence</span>
          </div>
        </Link>

        {/* Bottom content */}
        <div>
          <div className="al-tag" style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
            <div style={{ width: 36, height: 1, background: '#B79B7B', opacity: 0.5 }} />
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.2em', color: 'rgba(248,246,242,0.35)', textTransform: 'uppercase' }}>Every analysis begins with understanding</span>
          </div>

          <h2 className="al-h" style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.4rem, 4.5vw, 4.2rem)', color: '#F8F6F2', lineHeight: 1.0, letterSpacing: '-0.025em', fontWeight: 400, margin: '0 0 20px' }}>
            Your Face<br />
            <em style={{ color: '#B79B7B', fontStyle: 'italic' }}>Holds A Story.</em>
          </h2>

          <p className="al-p" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 'clamp(0.82rem, 1.1vw, 0.93rem)', color: 'rgba(248,246,242,0.55)', lineHeight: 1.8, fontWeight: 300, margin: '0 0 32px', maxWidth: 380 }}>
            YANORA combines AI intelligence and specialist review to help you discover the most suitable aesthetic path.
          </p>

          <div className="al-stats" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', paddingTop: 24, borderTop: '1px solid rgba(183,155,123,0.18)', position: 'relative' }}>
            {[0, 1].map(i => (
              <div key={i} style={{ position: 'absolute', top: 24, bottom: 0, left: `${(i + 1) * 33.33}%`, width: 1, background: 'rgba(183,155,123,0.12)' }} />
            ))}
            <div style={{ paddingRight: 20 }}><AnimatedStat target={20000} suffix="+" label="Facial Analyses" /></div>
            <div style={{ padding: '0 20px' }}><AnimatedStat target={50} suffix="+" label="Partner Specialists" /></div>
            <div style={{ paddingLeft: 20 }}><AnimatedStat target={12} suffix="" label="Countries" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}
