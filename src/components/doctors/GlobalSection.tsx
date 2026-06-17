'use client';
import { useRef } from "react";
import { motion, useInView } from "motion/react";

const cities = [
  { name: "Shanghai", cx: 72.8, cy: 37.2, primary: true },
  { name: "Dubai", cx: 56.0, cy: 42.0, primary: false },
  { name: "Kuala Lumpur", cx: 69.2, cy: 54.8, primary: false },
  { name: "Ho Chi Minh", cx: 70.8, cy: 51.5, primary: false },
  { name: "Jeddah", cx: 53.2, cy: 44.5, primary: false },
];

const CONTINENTS = [
  { id: "north-america", d: "M 132 60 L 155 52 L 178 55 L 195 62 L 205 75 L 218 72 L 228 78 L 232 92 L 240 98 L 242 112 L 236 125 L 228 138 L 218 148 L 210 165 L 200 178 L 192 192 L 182 198 L 170 205 L 162 212 L 155 222 L 148 232 L 140 228 L 130 218 L 122 205 L 115 192 L 112 178 L 108 162 L 105 148 L 100 135 L 98 120 L 100 108 L 105 95 L 110 82 L 120 70 Z" },
  { id: "south-america", d: "M 195 225 L 208 218 L 222 222 L 232 230 L 240 242 L 245 258 L 248 275 L 248 292 L 245 308 L 240 325 L 232 340 L 222 355 L 210 368 L 200 378 L 192 385 L 185 378 L 180 365 L 175 348 L 172 332 L 170 315 L 168 298 L 168 280 L 170 262 L 175 245 L 182 232 Z" },
  { id: "europe", d: "M 455 52 L 468 48 L 482 50 L 495 55 L 505 62 L 512 72 L 515 82 L 510 92 L 502 98 L 492 102 L 480 105 L 468 108 L 458 112 L 450 118 L 442 112 L 438 102 L 440 90 L 445 78 L 450 65 Z" },
  { id: "africa", d: "M 455 135 L 472 132 L 488 135 L 502 142 L 512 152 L 518 165 L 522 180 L 525 198 L 525 215 L 522 232 L 518 248 L 512 265 L 505 282 L 495 298 L 482 312 L 468 322 L 455 328 L 442 322 L 430 312 L 420 298 L 412 282 L 408 265 L 405 248 L 405 232 L 408 215 L 412 198 L 418 180 L 425 165 L 432 152 L 442 142 Z" },
  { id: "asia-main", d: "M 522 52 L 548 45 L 575 42 L 605 40 L 638 38 L 668 40 L 698 45 L 722 52 L 742 60 L 758 70 L 768 82 L 772 95 L 768 108 L 760 120 L 748 130 L 735 138 L 720 145 L 705 150 L 688 155 L 672 158 L 655 160 L 638 162 L 620 162 L 602 160 L 585 155 L 568 148 L 552 140 L 538 130 L 528 118 L 520 105 L 518 90 L 520 75 Z" },
  { id: "southeast-asia", d: "M 688 155 L 702 160 L 712 170 L 718 182 L 718 195 L 712 205 L 702 212 L 692 215 L 682 210 L 678 200 L 678 188 L 682 175 Z" },
  { id: "australia", d: "M 748 298 L 768 290 L 792 288 L 815 292 L 832 302 L 842 315 L 845 330 L 842 345 L 832 358 L 818 368 L 800 375 L 782 378 L 765 375 L 750 365 L 740 352 L 735 338 L 735 322 L 740 308 Z" },
];

function WorldMap({ isInView }: { isInView: boolean }) {
  return (
    <svg viewBox="0 0 1000 500" className="w-full h-full" style={{ overflow: "visible" }}>
      <defs>
        <filter id="cityGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="cityGlowStrong" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {CONTINENTS.map((c, i) => (
        <motion.path key={c.id} d={c.d} fill="#D9D2C7" opacity={0}
          animate={isInView ? { opacity: 0.18 } : { opacity: 0 }} transition={{ duration: 1.2, delay: 0.3 + i * 0.06 }} />
      ))}
      {CONTINENTS.map((c, i) => (
        <motion.path key={`stroke-${c.id}`} d={c.d} fill="none" stroke="#D9D2C7" strokeWidth="0.6" opacity={0}
          animate={isInView ? { opacity: 0.35 } : { opacity: 0 }} transition={{ duration: 1.4, delay: 0.5 + i * 0.06 }} />
      ))}
      {cities.slice(1).map((city, i) => {
        const shanghai = cities[0];
        const x1 = shanghai.cx * 10, y1 = shanghai.cy * 5;
        const x2 = city.cx * 10, y2 = city.cy * 5;
        const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 30;
        return (
          <motion.path key={`line-${city.name}`} d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
            fill="none" stroke="#B79B79" strokeWidth="0.5" strokeDasharray="3 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={isInView ? { pathLength: 1, opacity: 0.5 } : {}}
            transition={{ duration: 1.8, delay: 1.0 + i * 0.25, ease: "easeInOut" }} />
        );
      })}
      {cities.map((city, i) => {
        const cx = city.cx * 10, cy = city.cy * 5;
        return (
          <g key={city.name}>
            <motion.circle cx={cx} cy={cy} r={city.primary ? 18 : 12} fill="none"
              stroke={city.primary ? "#B79B79" : "#7A9388"} strokeWidth="0.6"
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: [0, 0.5, 0], scale: [0.5, 2, 0.5] } : { opacity: 0 }}
              transition={{ duration: 3, repeat: Infinity, delay: 1.2 + i * 0.3 }}
              style={{ transformOrigin: `${cx}px ${cy}px` }} />
            <motion.circle cx={cx} cy={cy} r={city.primary ? 4 : 2.5}
              fill={city.primary ? "#B79B79" : "#7A9388"}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.9 + i * 0.15 }}
              filter={`url(#${city.primary ? "cityGlowStrong" : "cityGlow"})`} />
            <motion.text x={cx + (city.primary ? 8 : 6)} y={cy - (city.primary ? 8 : 6)}
              fill={city.primary ? "#B79B79" : "#D9D2C7"} fontSize={city.primary ? "8" : "6.5"}
              fontFamily="'Raleway', sans-serif" fontWeight="300" letterSpacing="2"
              initial={{ opacity: 0 }} animate={isInView ? { opacity: city.primary ? 1 : 0.75 } : {}}
              transition={{ duration: 0.6, delay: 1.3 + i * 0.15 }}>
              {city.name.toUpperCase()}
            </motion.text>
          </g>
        );
      })}
    </svg>
  );
}

export function GlobalSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="relative py-32 overflow-hidden" style={{ background: "#F8F6F2" }}>
      <div className="max-w-7xl mx-auto px-8 md:px-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1 }} className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <div style={{ width: "30px", height: "1px", background: "#B79B79" }} />
            <span style={{ color: "#B79B79", fontFamily: "'Raleway', sans-serif", fontWeight: 200, fontSize: "0.65rem", letterSpacing: "0.35em" }}>06 / GLOBAL PARTNER NETWORK</span>
          </div>
          <h2 style={{ color: "#17211D", fontFamily: "'Cormorant Garamond', serif", fontWeight: 400, fontSize: "clamp(1.8rem, 3.2vw, 3.5rem)", letterSpacing: "0.02em", lineHeight: 1.35, maxWidth: "680px" }}>
            If you can't come to China,<br />YANORA can still connect you.
          </h2>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 1.2, delay: 0.2 }}
          className="relative w-full overflow-hidden"
          style={{ height: "clamp(280px, 45vw, 520px)", background: "#17211D" }}>
          <motion.div className="absolute pointer-events-none"
            style={{ top: "30%", left: "65%", width: "300px", height: "200px", transform: "translate(-50%, -50%)", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(183,155,121,0.12) 0%, transparent 70%)" }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
          <div className="absolute inset-6">
            <WorldMap isInView={isInView} />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12 items-start">
          <div className="flex flex-wrap gap-x-10 gap-y-4">
            {cities.map((city, i) => (
              <motion.div key={city.name} initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 1.4 + i * 0.1 }} className="flex items-center gap-3">
                <div style={{ width: city.primary ? "7px" : "5px", height: city.primary ? "7px" : "5px", borderRadius: "50%", background: city.primary ? "#B79B79" : "#7A9388", boxShadow: city.primary ? "0 0 8px #B79B7980" : "none", flexShrink: 0 }} />
                <span style={{ color: "#17211D", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.82rem", letterSpacing: "0.1em", opacity: city.primary ? 1 : 0.65 }}>
                  {city.name}
                  {city.primary && <span style={{ color: "#B79B79", fontSize: "0.62rem", marginLeft: "8px", letterSpacing: "0.2em" }}>HQ</span>}
                </span>
              </motion.div>
            ))}
          </div>
          <motion.p initial={{ opacity: 0, y: 12 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 1.6 }}
            style={{ color: "#17211D", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, fontSize: "0.85rem", lineHeight: 2, opacity: 0.6 }}>
            YANORA 提供国际合作医疗资源，<br />帮助用户在不同地区获得支持。
          </motion.p>
        </div>
      </div>
    </section>
  );
}
