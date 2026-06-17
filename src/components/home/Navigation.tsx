'use client';

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { languageNames, locales, navText, normalizeLocale, type Locale } from "@/lib/uiText";

const navItems = [
  { key: "analysis", href: "#analysis" },
  { key: "method", href: "#method" },
  { key: "journey", href: "solutions" },
] as const;

const mobileMenuLinkStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  minHeight: 58,
  borderBottom: "1px solid rgba(23,33,29,0.08)",
  color: "#17211D",
  textDecoration: "none",
  fontFamily: "'Playfair Display', serif",
  fontSize: 30,
  fontWeight: 400,
  letterSpacing: 0,
};

const mobileMenuIndexStyle = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 9,
  letterSpacing: "0.22em",
  color: "rgba(122,147,136,0.72)",
};

const mobileSmallLinkStyle = {
  minHeight: 50,
  border: "1px solid rgba(23,33,29,0.16)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: "#17211D",
  textDecoration: "none",
  fontFamily: "'Inter', sans-serif",
  fontSize: 10,
  letterSpacing: "0.22em",
  textTransform: "uppercase" as const,
};

export function Navigation({ locale }: { locale: string }) {
  const safeLocale = normalizeLocale(locale);
  const text = navText[safeLocale];
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  function openLang() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setLangOpen(true);
  }

  function closeLang() {
    closeTimer.current = setTimeout(() => setLangOpen(false), 120);
  }

  function hrefFor(item: { href: string }) {
    return item.href.startsWith("#") ? item.href : `/${safeLocale}/${item.href}`;
  }

  function switchLocale(nextLocale: Locale) {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    router.push(segments.join("/") || `/${nextLocale}`);
  }

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const docH = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? y / docH : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.7s ease, backdrop-filter 0.7s ease, border-color 0.7s ease",
        background: scrolled ? "rgba(248,246,242,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(24px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(23,33,29,0.07)" : "1px solid transparent",
      }}
    >
      <style>{`
        @media (max-width: 900px) {
          .yanora-nav-inner { height: 66px !important; padding: 0 18px !important; }
          .yanora-nav-links { display: none !important; }
          .yanora-nav-lang, .yanora-nav-divider, .yanora-login { display: none !important; }
          .yanora-nav-actions { gap: 10px !important; }
          .yanora-book {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            min-height: 36px !important;
            padding: 0 14px !important;
            font-size: 8px !important;
            letter-spacing: 0.15em !important;
            white-space: nowrap !important;
            background: rgba(248,246,242,0.56) !important;
            backdrop-filter: blur(16px) !important;
          }
          .yanora-mobile-toggle { display: inline-flex !important; }
        }
        .yanora-mobile-toggle { display: none; }
        .yanora-mobile-overlay { opacity: 0; pointer-events: none; transition: opacity 0.38s ease; }
        .yanora-mobile-overlay[data-open="true"] { opacity: 1; pointer-events: auto; }
        .yanora-mobile-drawer { transform: translateX(102%); transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1); }
        .yanora-mobile-drawer[data-open="true"] { transform: translateX(0); }
        @media (max-width: 420px) {
          .yanora-mobile-menu-link { min-height: 54px !important; font-size: 28px !important; }
          .yanora-mobile-drawer { width: min(88vw, 360px) !important; padding: 24px 22px 26px !important; }
        }
      `}</style>

      <div className="yanora-nav-inner" style={{ maxWidth: 1440, margin: "0 auto", padding: "0 80px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href={`/${safeLocale}`} style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 500, letterSpacing: "0.14em", color: "#17211D", textDecoration: "none" }}>
          YANORA
        </Link>

        <div className="yanora-nav-links" style={{ display: "flex", gap: 44 }}>
          {navItems.map((item) => (
            item.href.startsWith("#") ? (
              <a key={item.key} href={item.href} style={navLinkStyle}>
                {text[item.key].toUpperCase()}
              </a>
            ) : (
              <Link key={item.key} href={hrefFor(item)} style={navLinkStyle}>
                {text[item.key].toUpperCase()}
              </Link>
            )
          ))}
          <Link href={`/${safeLocale}/cases`} style={navLinkStyle}>{text.cases.toUpperCase()}</Link>
          <Link href={`/${safeLocale}/doctors`} style={navLinkStyle}>{text.doctors.toUpperCase()}</Link>
        </div>

        <div className="yanora-nav-actions" style={{ display: "flex", gap: 20, alignItems: "center" }}>
          <div className="yanora-nav-lang" style={{ position: "relative" }} onMouseEnter={openLang} onMouseLeave={closeLang}>
            <button type="button" style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: "'Inter', sans-serif", fontSize: 10, letterSpacing: "0.18em", color: "#17211D", background: "transparent", border: "none", cursor: "pointer", opacity: 0.88 }}>
              {languageNames[safeLocale].short}
              <svg width="8" height="5" viewBox="0 0 8 5" fill="none" style={{ transition: "transform 0.3s ease", transform: langOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
                <path d="M1 1l3 3 3-3" stroke="#17211D" strokeWidth="1" strokeLinecap="round" />
              </svg>
            </button>
            {langOpen && (
              <div style={{ position: "absolute", top: "calc(100% + 4px)", right: 0, background: "rgba(248,246,242,0.97)", backdropFilter: "blur(20px)", border: "1px solid rgba(23,33,29,0.08)", boxShadow: "0 8px 32px rgba(23,33,29,0.08)", minWidth: 132, zIndex: 200 }}>
                {locales.map((item) => (
                  <button key={item} type="button" onClick={() => { switchLocale(item); setLangOpen(false); }} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "12px 18px", fontFamily: "'Inter', sans-serif", fontSize: 10, letterSpacing: "0.12em", color: item === safeLocale ? "#2F6F64" : "rgba(23,33,29,0.62)", background: "transparent", border: "none", borderBottom: "1px solid rgba(23,33,29,0.05)", cursor: "pointer" }}>
                    {languageNames[item].label}
                    {item === safeLocale && <span style={{ width: 4, height: 4, borderRadius: "50%", background: "#2F6F64" }} />}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="yanora-nav-divider" style={{ width: 1, height: 16, background: "rgba(23,33,29,0.15)" }} />

          <Link className="yanora-login" href={`/${safeLocale}/login`} style={navLinkStyle}>
            {text.login.toUpperCase()}
          </Link>
          <Link className="yanora-book" href={`/${safeLocale}/book-analysis`} style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 400, letterSpacing: "0.22em", color: "#17211D", border: "1px solid rgba(23,33,29,0.32)", padding: "10px 22px", textDecoration: "none", transition: "border-color 0.35s ease, color 0.35s ease" }}>
            {text.bookAnalysis.toUpperCase()}
          </Link>
          <button className="yanora-mobile-toggle" type="button" aria-label={text.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)} style={{ width: 42, height: 42, border: "1px solid rgba(23,33,29,0.18)", background: "rgba(248,246,242,0.58)", backdropFilter: "blur(18px)", color: "#17211D", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 5, cursor: "pointer" }}>
            <span style={{ width: 16, height: 1, background: "#17211D", display: "block" }} />
            <span style={{ width: 16, height: 1, background: "#17211D", display: "block" }} />
          </button>
        </div>
      </div>

      <div className="yanora-mobile-overlay" data-open={menuOpen} onClick={() => setMenuOpen(false)} style={{ position: "fixed", inset: 0, zIndex: 210, background: "rgba(19,32,27,0.34)", backdropFilter: "blur(8px)" }} />

      <aside className="yanora-mobile-drawer" data-open={menuOpen} aria-hidden={!menuOpen} style={{ position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 220, width: "min(86vw, 380px)", background: "linear-gradient(160deg, rgba(248,246,242,0.98) 0%, rgba(242,239,233,0.95) 54%, rgba(217,210,199,0.88) 100%)", borderLeft: "1px solid rgba(23,33,29,0.1)", boxShadow: "-28px 0 80px rgba(19,32,27,0.18)", backdropFilter: "blur(26px)", padding: "26px 24px 30px", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 42, position: "relative", zIndex: 2 }}>
          <Link onClick={() => setMenuOpen(false)} href={`/${safeLocale}`} style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 500, letterSpacing: "0.14em", color: "#17211D", textDecoration: "none" }}>
            YANORA
          </Link>
          <button type="button" aria-label={text.close} onClick={() => setMenuOpen(false)} style={{ width: 42, height: 42, border: "1px solid rgba(23,33,29,0.14)", background: "transparent", color: "#17211D", display: "grid", placeItems: "center", cursor: "pointer", fontSize: 22, lineHeight: 1 }}>
            ×
          </button>
        </div>

        <div style={{ position: "relative", zIndex: 2, borderTop: "1px solid rgba(23,33,29,0.1)", borderBottom: "1px solid rgba(255,255,255,0.54)", padding: "18px 0", marginBottom: 28 }}>
          <div style={{ fontSize: 9, letterSpacing: "0.3em", textTransform: "uppercase", color: "#7A9388", marginBottom: 8 }}>{text.menu}</div>
          <div style={{ fontFamily: "'Noto Serif SC', 'Playfair Display', serif", fontSize: 18, lineHeight: 1.55, color: "rgba(23,33,29,0.62)" }}>{text.menuSubtitle}</div>
        </div>

        <div style={{ display: "grid", gap: 0, position: "relative", zIndex: 2 }}>
          {navItems.map((item, index) => (
            item.href.startsWith("#") ? (
              <a key={item.key} className="yanora-mobile-menu-link" href={item.href} onClick={() => setMenuOpen(false)} style={mobileMenuLinkStyle}>
                {text[item.key]} <span style={mobileMenuIndexStyle}>0{index + 1}</span>
              </a>
            ) : (
              <Link key={item.key} className="yanora-mobile-menu-link" href={hrefFor(item)} onClick={() => setMenuOpen(false)} style={mobileMenuLinkStyle}>
                {text[item.key]} <span style={mobileMenuIndexStyle}>0{index + 1}</span>
              </Link>
            )
          ))}
          <Link className="yanora-mobile-menu-link" href={`/${safeLocale}/cases`} onClick={() => setMenuOpen(false)} style={mobileMenuLinkStyle}>{text.cases}<span style={mobileMenuIndexStyle}>04</span></Link>
          <Link className="yanora-mobile-menu-link" href={`/${safeLocale}/doctors`} onClick={() => setMenuOpen(false)} style={mobileMenuLinkStyle}>{text.doctors}<span style={mobileMenuIndexStyle}>05</span></Link>
        </div>

        <div style={{ marginTop: "auto", display: "grid", gap: 12, position: "relative", zIndex: 2 }}>
          <div style={{ display: "grid", gap: 10, paddingBottom: 6 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontFamily: "'Inter', sans-serif", fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", color: "rgba(23,33,29,0.48)" }}>
              <span>{text.language}</span>
              <span style={{ color: "#2F6F64" }}>{languageNames[safeLocale].label}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", border: "1px solid rgba(23,33,29,0.12)" }}>
              {locales.map((item) => {
                const isActive = item === safeLocale;
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      switchLocale(item);
                      setMenuOpen(false);
                    }}
                    style={{
                      minHeight: 42,
                      border: 0,
                      borderRight: item === locales[locales.length - 1] ? "none" : "1px solid rgba(23,33,29,0.09)",
                      background: isActive ? "#17211D" : "rgba(248,246,242,0.34)",
                      color: isActive ? "#F8F6F2" : "rgba(23,33,29,0.72)",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 10,
                      letterSpacing: "0.14em",
                      cursor: isActive ? "default" : "pointer",
                    }}
                  >
                    {languageNames[item].short}
                  </button>
                );
              })}
            </div>
          </div>
          <Link href={`/${safeLocale}/login`} onClick={() => setMenuOpen(false)} style={{ ...mobileSmallLinkStyle, borderColor: "rgba(23,33,29,0.12)" }}>
            {text.login}
          </Link>
          <Link href={`/${safeLocale}/book-analysis`} onClick={() => setMenuOpen(false)} style={{ ...mobileSmallLinkStyle, background: "#17211D", color: "#F8F6F2", borderColor: "#17211D" }}>
            {text.bookAnalysis}
          </Link>
        </div>
      </aside>

      <div style={{ position: "absolute", bottom: 0, left: 0, height: "1px", width: `${scrollProgress * 100}%`, background: "linear-gradient(90deg, #2F6F64, #B79A7B)", transition: "width 0.1s linear", opacity: scrolled ? 1 : 0 }} />
    </motion.nav>
  );
}

const navLinkStyle = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 10,
  fontWeight: 300,
  letterSpacing: "0.22em",
  color: "#17211D",
  textDecoration: "none",
  opacity: 0.82,
  transition: "opacity 0.3s ease",
};
