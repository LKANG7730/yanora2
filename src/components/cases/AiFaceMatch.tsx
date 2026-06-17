'use client';

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";

const MOCK_RESULT = {
  caseNumber: "Case #021",
  similarity: 92,
  concern: "Midface Support Loss",
  direction: "Structural Volume Restoration",
  photoUrl:
    "https://images.unsplash.com/photo-1727975735175-2520e2024b20?w=400&h=560&fit=crop&auto=format",
};

const ANALYSIS_STEPS = [
  "Mapping facial landmarks…",
  "Measuring bone structure…",
  "Analyzing soft tissue…",
  "Comparing case library…",
  "Match found.",
];

export function AiFaceMatch() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [stage, setStage] = useState<"idle" | "analyzing" | "result">("idle");
  const [activeTab, setActiveTab] = useState<"front" | "profile">("front");
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const handleUpload = useCallback(() => {
    setStage("analyzing");
    setStepIndex(0);
    setProgress(0);

    let p = 0;
    const interval = setInterval(() => {
      p += 1.6;
      setProgress(Math.min(p, 100));
      setStepIndex(Math.floor((p / 100) * (ANALYSIS_STEPS.length - 1)));
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setStage("result"), 500);
      }
    }, 38);
  }, []);

  const handleReset = () => {
    setStage("idle");
    setProgress(0);
    setStepIndex(0);
  };

  return (
    <section ref={ref} style={{ backgroundColor: "#F8F6F2", padding: "140px 0" }}>
      <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: 40 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              height: 1,
              backgroundColor: "#B79B79",
              margin: "0 auto 1.8rem",
            }}
          />
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.22em",
              color: "#B79B79",
              textTransform: "uppercase",
              marginBottom: "1.6rem",
            }}
          >
            AI-Powered Matching
          </div>
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
              color: "#17211D",
              fontWeight: 400,
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              marginBottom: "1.4rem",
            }}
          >
            Find Cases Similar To You
          </h2>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "1rem",
              color: "#17211D",
              opacity: 0.55,
              lineHeight: 1.75,
              fontWeight: 300,
              maxWidth: 440,
              margin: "0 auto",
            }}
          >
            Upload your photo and discover cases with similar facial structures.
          </p>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "relative",
            borderRadius: 2,
            overflow: "hidden",
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.65) 0%, rgba(217,210,199,0.25) 100%)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(23,33,29,0.08)",
            boxShadow:
              "0 32px 80px rgba(23,33,29,0.07), 0 4px 16px rgba(23,33,29,0.04)",
            padding: "60px 56px",
          }}
        >
          {/* Top shimmer line */}
          <motion.div
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", repeatDelay: 2 }}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 1,
              background:
                "linear-gradient(90deg, transparent, rgba(183,155,121,0.6), transparent)",
              pointerEvents: "none",
              width: "40%",
            }}
          />

          <AnimatePresence mode="wait">
            {stage === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5 }}
              >
                {/* View tabs */}
                <div className="flex justify-center gap-1 mb-10">
                  {(["front", "profile"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.68rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        padding: "9px 24px",
                        border: "1px solid",
                        borderColor:
                          activeTab === tab ? "#17211D" : "rgba(23,33,29,0.15)",
                        color:
                          activeTab === tab ? "#17211D" : "rgba(23,33,29,0.4)",
                        backgroundColor:
                          activeTab === tab ? "rgba(23,33,29,0.04)" : "transparent",
                        cursor: "pointer",
                        transition: "all 0.3s",
                      }}
                    >
                      {tab === "front" ? "Front View" : "45° Profile"}
                    </button>
                  ))}
                </div>

                {/* Upload zone with corner accents */}
                <motion.div
                  onClick={handleUpload}
                  whileHover={{ borderColor: "rgba(183,155,121,0.7)" }}
                  style={{
                    border: "1px dashed rgba(23,33,29,0.2)",
                    borderRadius: 2,
                    padding: "80px 40px",
                    textAlign: "center",
                    cursor: "pointer",
                    position: "relative",
                    overflow: "hidden",
                    transition: "background 0.3s",
                  }}
                >
                  {/* Corner accents */}
                  {[
                    { top: 14, left: 14, borderTop: "1px solid #B79B79", borderLeft: "1px solid #B79B79" },
                    { top: 14, right: 14, borderTop: "1px solid #B79B79", borderRight: "1px solid #B79B79" },
                    { bottom: 14, left: 14, borderBottom: "1px solid #B79B79", borderLeft: "1px solid #B79B79" },
                    { bottom: 14, right: 14, borderBottom: "1px solid #B79B79", borderRight: "1px solid #B79B79" },
                  ].map((style, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 0.6, scale: 1 }}
                      transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                      style={{ position: "absolute", width: 20, height: 20, ...style }}
                    />
                  ))}

                  {/* Hover background pulse */}
                  <motion.div
                    animate={{ opacity: [0.02, 0.05, 0.02] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "radial-gradient(ellipse at center, rgba(183,155,121,1) 0%, transparent 70%)",
                      pointerEvents: "none",
                    }}
                  />

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    style={{
                      width: 48,
                      height: 48,
                      border: "1px solid rgba(23,33,29,0.15)",
                      borderRadius: "50%",
                      margin: "0 auto 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#17211D" strokeWidth="1.2" strokeOpacity="0.5">
                      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                      <polyline points="17 8 12 3 7 8" />
                      <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                  </motion.div>

                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.95rem",
                      color: "#17211D",
                      opacity: 0.6,
                      marginBottom: 8,
                      fontWeight: 300,
                    }}
                  >
                    Upload your photo
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.62rem",
                      letterSpacing: "0.15em",
                      color: "#17211D",
                      opacity: 0.3,
                      textTransform: "uppercase",
                    }}
                  >
                    JPG · PNG · HEIC
                  </div>
                </motion.div>

                <p
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.78rem",
                    color: "#17211D",
                    opacity: 0.3,
                    textAlign: "center",
                    marginTop: 24,
                    lineHeight: 1.6,
                    fontWeight: 300,
                  }}
                >
                  Your photo is processed locally and never stored.
                </p>
              </motion.div>
            )}

            {stage === "analyzing" && (
              <motion.div
                key="analyzing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center py-16"
              >
                {/* Face outline with scanning line */}
                <div style={{ position: "relative", width: 140, height: 180, marginBottom: 36 }}>
                  {/* Face outline SVG */}
                  <svg viewBox="0 0 140 180" width="140" height="180" fill="none">
                    <motion.ellipse
                      cx="70" cy="90" rx="55" ry="72"
                      stroke="rgba(23,33,29,0.1)"
                      strokeWidth="1"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                    {/* Eyes */}
                    <motion.ellipse cx="48" cy="75" rx="8" ry="4"
                      stroke="rgba(23,33,29,0.12)" strokeWidth="0.8"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.4 }}
                    />
                    <motion.ellipse cx="92" cy="75" rx="8" ry="4"
                      stroke="rgba(23,33,29,0.12)" strokeWidth="0.8"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.4 }}
                    />
                    {/* Nose */}
                    <motion.path d="M70 80 L65 105 Q70 108 75 105"
                      stroke="rgba(23,33,29,0.1)" strokeWidth="0.8" fill="none"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: 0.7, duration: 0.4 }}
                    />
                    {/* Mouth */}
                    <motion.path d="M55 122 Q70 132 85 122"
                      stroke="rgba(23,33,29,0.1)" strokeWidth="0.8" fill="none"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ delay: 0.8, duration: 0.4 }}
                    />
                    {/* Landmark dots */}
                    {[[48,75],[92,75],[70,90],[70,108],[55,122],[85,122],[35,90],[105,90]].map(([x,y], i) => (
                      <motion.circle key={i} cx={x} cy={y} r="2"
                        fill="#B79B79"
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.7 }}
                        transition={{ delay: 1.0 + i * 0.08, duration: 0.3 }}
                      />
                    ))}
                  </svg>

                  {/* Scanning line */}
                  <motion.div
                    animate={{ top: ["10%", "90%", "10%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      height: 1,
                      background: "linear-gradient(90deg, transparent, #B79B79, transparent)",
                      boxShadow: "0 0 8px rgba(183,155,121,0.5)",
                    }}
                  />
                </div>

                {/* Step text */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stepIndex}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35 }}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "0.9rem",
                      color: "#17211D",
                      opacity: 0.5,
                      fontWeight: 300,
                      marginBottom: 24,
                    }}
                  >
                    {ANALYSIS_STEPS[Math.min(stepIndex, ANALYSIS_STEPS.length - 1)]}
                  </motion.div>
                </AnimatePresence>

                {/* Progress bar */}
                <div
                  style={{
                    width: 240,
                    height: 1,
                    backgroundColor: "rgba(23,33,29,0.1)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <motion.div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: `${progress}%`,
                      backgroundColor: "#B79B79",
                    }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    color: "#B79B79",
                    marginTop: 10,
                  }}
                >
                  {Math.round(progress)}%
                </div>
              </motion.div>
            )}

            {stage === "result" && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col md:flex-row gap-12 items-center"
              >
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <motion.div
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0% 0 0 0)" }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      width: 220,
                      height: 300,
                      overflow: "hidden",
                      backgroundColor: "#D9D2C7",
                    }}
                  >
                    <img
                      src={MOCK_RESULT.photoUrl}
                      alt="Matched case"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6, type: "spring" }}
                    style={{
                      position: "absolute",
                      bottom: -16,
                      right: -16,
                      backgroundColor: "#17211D",
                      color: "#F8F6F2",
                      padding: "12px 18px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.8rem",
                        fontWeight: 400,
                        lineHeight: 1,
                        color: "#B79B79",
                      }}
                    >
                      {MOCK_RESULT.similarity}%
                    </div>
                    <div
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "0.58rem",
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        opacity: 0.55,
                        marginTop: 4,
                      }}
                    >
                      Similar
                    </div>
                  </motion.div>
                </div>

                <div style={{ flex: 1, paddingLeft: 16 }}>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.65rem",
                      letterSpacing: "0.2em",
                      color: "#B79B79",
                      textTransform: "uppercase",
                      marginBottom: "1.4rem",
                    }}
                  >
                    {MOCK_RESULT.caseNumber}
                  </motion.div>
                  <motion.h3
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4, duration: 0.7 }}
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "2rem",
                      color: "#17211D",
                      fontWeight: 400,
                      lineHeight: 1.15,
                      marginBottom: "1.2rem",
                    }}
                  >
                    {MOCK_RESULT.concern}
                  </motion.h3>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                    style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "2.4rem" }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: 28 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                      style={{ height: 1, backgroundColor: "#7A9388" }}
                    />
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.85rem",
                        color: "#7A9388",
                        fontWeight: 300,
                      }}
                    >
                      {MOCK_RESULT.direction}
                    </span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="flex gap-3"
                  >
                    <button
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.78rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#F8F6F2",
                        backgroundColor: "#17211D",
                        border: "none",
                        padding: "13px 28px",
                        cursor: "pointer",
                        transition: "opacity 0.3s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.75")}
                      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                    >
                      View Similar Cases
                    </button>
                    <button
                      onClick={handleReset}
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "0.78rem",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#17211D",
                        backgroundColor: "transparent",
                        border: "1px solid rgba(23,33,29,0.2)",
                        padding: "13px 24px",
                        cursor: "pointer",
                        transition: "border-color 0.3s",
                      }}
                    >
                      Try Again
                    </button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
