export interface CaseData {
  caseNum: string;
  concern: string;
  direction: string;
  image: string;
  heroImage: string;
  lifestyleImage: string;
  afterImage: string;
  region: string;
  age: number;
  primaryComplaint: string;
  reportType: string;
  // Section data
  initialBeliefs: string[];
  structureZones: { label: string; status: "Excellent" | "Good" | "Moderate" | "Attention" }[];
  primaryAttention: string;
  secondaryAttention: string;
  radar: { label: string; score: number }[];
  diagnoses: { rank: string; cause: string; confidence: number; impact: string; desc: string }[];
  matrixNodes: { id: string; label: string; x: number; y: number }[];
  priorities: { step: string; title: string }[];
  predictive: { label: string; current: number; projected: number }[];
  strategies: { num: string; title: string; subtitle: string; desc: string }[];
  validationPath: string[];
  consensusScore: number;
  timeline: { time: string; label: string; desc: string }[];
  outcomes: string[];
  chineseQuote: string;
  similarCases: { caseNum: string; similarity: number; image: string; concern: string }[];
  metrics: { label: string; score: number }[];
}

export const CASE_DATA: Record<string, CaseData> = {
  "Case #028": {
    caseNum: "Case #028",
    concern: "Heavy Lower Face",
    direction: "Facial De-bulking Strategy",
    image: "https://images.unsplash.com/photo-1773393766341-27a8d58069b5?w=500&h=700&fit=crop&auto=format",
    heroImage: "https://images.unsplash.com/photo-1614204424926-196a80bf0be8?w=900&h=1200&fit=crop&auto=format",
    lifestyleImage: "https://images.unsplash.com/photo-1773824666545-7c3168dc1940?w=800&h=600&fit=crop&auto=format",
    afterImage: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=1400&h=900&fit=crop&auto=format",
    region: "Shanghai", age: 31, primaryComplaint: "Heavy, unrefined lower face",
    reportType: "AI + Doctor Validation",
    initialBeliefs: ["Chubby cheeks", "Undefined jawline", "Round face shape", "Loss of facial sharpness"],
    structureZones: [
      { label: "Forehead", status: "Good" },
      { label: "Midface", status: "Moderate" },
      { label: "Nasolabial Area", status: "Attention" },
      { label: "Jawline", status: "Attention" },
      { label: "Chin", status: "Moderate" },
      { label: "Neck", status: "Good" },
    ],
    primaryAttention: "Masseter & Lower Face",
    secondaryAttention: "Midface Projection",
    radar: [
      { label: "Symmetry", score: 88 },
      { label: "Youthfulness", score: 82 },
      { label: "Harmony", score: 79 },
      { label: "Projection", score: 84 },
      { label: "Definition", score: 71 },
      { label: "Skin Quality", score: 90 },
    ],
    diagnoses: [
      { rank: "Primary", cause: "Masseter Hypertrophy", confidence: 94, impact: "High", desc: "Enlarged jaw muscle creating significant width imbalance in lower third." },
      { rank: "Secondary", cause: "Buccal Volume Excess", confidence: 88, impact: "Medium-High", desc: "Excess fat deposit in the cheek corridor reducing facial sharpness." },
      { rank: "Tertiary", cause: "Mandible Definition Loss", confidence: 83, impact: "Medium", desc: "Blurred lower facial border reducing perceived elegance." },
    ],
    matrixNodes: [
      { id: "01", label: "Masseter Reduction", x: 78, y: 82 },
      { id: "02", label: "Lower Face Contour", x: 65, y: 70 },
      { id: "03", label: "Skin Quality", x: 40, y: 45 },
      { id: "04", label: "Buccal Refinement", x: 55, y: 58 },
    ],
    priorities: [
      { step: "01", title: "Reduce Masseter Volume" },
      { step: "02", title: "Refine Lower Face Contour" },
      { step: "03", title: "Define Mandibular Border" },
      { step: "04", title: "Harmonize Facial Thirds" },
    ],
    predictive: [
      { label: "Facial Harmony", current: 79, projected: 91 },
      { label: "Contour Definition", current: 71, projected: 88 },
      { label: "Youthfulness", current: 82, projected: 91 },
      { label: "Naturalness", current: 85, projected: 94 },
    ],
    strategies: [
      { num: "01", title: "Structural Slimming", subtitle: "Precision neuromodulation", desc: "Masseter architecture reduction through calibrated neuromodulator protocol." },
      { num: "02", title: "Facial Rejuvenation", subtitle: "Volume repositioning", desc: "Lift vectors restoring upper facial dominance and youthful proportion." },
      { num: "03", title: "Contour Refinement", subtitle: "Jawline definition", desc: "Micro-precision mandibular sculpting for a clean, elegant border." },
      { num: "04", title: "Skin Revitalization", subtitle: "Surface texture", desc: "Biostimulator protocol for luminosity and porcelain finish." },
    ],
    validationPath: ["AI Recommendation", "Facial Harmony Specialist", "Contouring Specialist", "Medical Review", "Final Consensus"],
    consensusScore: 96,
    timeline: [
      { time: "Week 0", label: "Current State", desc: "Baseline assessment & mapping" },
      { time: "Week 2", label: "Early Recovery", desc: "Initial neuromodulator onset" },
      { time: "Month 1", label: "Contour Refinement", desc: "Visible jaw slimming" },
      { time: "Month 3", label: "Final Balance", desc: "Full structural harmony" },
      { time: "Month 6", label: "Stable Result", desc: "Natural, lasting refinement" },
    ],
    outcomes: ["More Refined", "More Sculpted", "More Balanced", "More Natural"],
    chineseQuote: "真正好的改变，不是让别人发现你做了什么，而是让人觉得你的状态变好了。",
    similarCases: [
      { caseNum: "Case #041", similarity: 94, image: "https://images.unsplash.com/photo-1604235534663-a4078103eafc?w=400&h=560&fit=crop&auto=format", concern: "Facial Asymmetry" },
      { caseNum: "Case #034", similarity: 89, image: "https://images.unsplash.com/photo-1774706607175-84f061f4326a?w=400&h=560&fit=crop&auto=format", concern: "Nasolabial Fold" },
      { caseNum: "Case #052", similarity: 85, image: "https://images.unsplash.com/photo-1727975731131-81b113549655?w=400&h=560&fit=crop&auto=format", concern: "Midface Volume Loss" },
    ],
    metrics: [
      { label: "Facial Harmony", score: 87 },
      { label: "Structural Balance", score: 88 },
      { label: "Symmetry", score: 91 },
      { label: "Aging Index", score: 84 },
      { label: "Skin Quality", score: 90 },
    ],
  },

  "Case #034": {
    caseNum: "Case #034",
    concern: "Nasolabial Fold",
    direction: "Deep Support Restoration",
    image: "https://images.unsplash.com/photo-1774706607175-84f061f4326a?w=500&h=700&fit=crop&auto=format",
    heroImage: "https://images.unsplash.com/photo-1611451444023-7fe9d86fe1d0?w=900&h=1200&fit=crop&auto=format",
    lifestyleImage: "https://images.unsplash.com/photo-1727975731131-81b113549655?w=800&h=600&fit=crop&auto=format",
    afterImage: "https://images.unsplash.com/photo-1666813721996-42956e40788e?w=1400&h=900&fit=crop&auto=format",
    region: "Dubai", age: 38, primaryComplaint: "Deep nasolabial lines, tired appearance",
    reportType: "AI + Doctor Validation",
    initialBeliefs: ["Deep smile lines", "Nasolabial fold", "Facial fatigue", "Older appearance than age"],
    structureZones: [
      { label: "Forehead", status: "Good" },
      { label: "Midface", status: "Attention" },
      { label: "Nasolabial Area", status: "Attention" },
      { label: "Jawline", status: "Moderate" },
      { label: "Chin", status: "Good" },
      { label: "Neck", status: "Good" },
    ],
    primaryAttention: "Midface Support",
    secondaryAttention: "Lower Face Definition",
    radar: [
      { label: "Symmetry", score: 89 },
      { label: "Youthfulness", score: 78 },
      { label: "Harmony", score: 83 },
      { label: "Projection", score: 81 },
      { label: "Definition", score: 76 },
      { label: "Skin Quality", score: 88 },
    ],
    diagnoses: [
      { rank: "Primary", cause: "Midface Support Loss", confidence: 92, impact: "High", desc: "Structural bone resorption reducing scaffold, causing nasolabial shadow deepening." },
      { rank: "Secondary", cause: "Soft Tissue Descent", confidence: 87, impact: "Medium-High", desc: "Volume migration lowering the visual center of the face." },
      { rank: "Tertiary", cause: "Jawline Definition Reduction", confidence: 82, impact: "Medium", desc: "Border blurring reducing facial lightness and elegance perception." },
    ],
    matrixNodes: [
      { id: "01", label: "Midface Support", x: 82, y: 88 },
      { id: "02", label: "Nasolabial Shadow", x: 70, y: 74 },
      { id: "03", label: "Skin Quality", x: 38, y: 42 },
      { id: "04", label: "Lower Face", x: 58, y: 62 },
    ],
    priorities: [
      { step: "01", title: "Restore Midface Support" },
      { step: "02", title: "Rebuild Facial Light Structure" },
      { step: "03", title: "Improve Lower Face Definition" },
      { step: "04", title: "Enhance Skin Quality" },
    ],
    predictive: [
      { label: "Facial Harmony", current: 83, projected: 96 },
      { label: "Contour Definition", current: 76, projected: 91 },
      { label: "Youthfulness", current: 78, projected: 92 },
      { label: "Naturalness", current: 85, projected: 95 },
    ],
    strategies: [
      { num: "01", title: "Structural Restoration", subtitle: "Deep periosteal placement", desc: "Filler at the zygoma and periosteum to rebuild the midface scaffold." },
      { num: "02", title: "Facial Rejuvenation", subtitle: "Sequential volume restoration", desc: "Fat compartment restoration across all anatomical layers." },
      { num: "03", title: "Contour Optimization", subtitle: "Shadow elimination", desc: "Precise light vector control to remove nasolabial shadow corridor." },
      { num: "04", title: "Skin Revitalization", subtitle: "Biostimulator protocol", desc: "PRF and biostimulator for dermal thickness and tissue regeneration." },
    ],
    validationPath: ["AI Recommendation", "Facial Rejuvenation Specialist", "Facial Harmony Specialist", "Medical Review", "Final Consensus"],
    consensusScore: 94,
    timeline: [
      { time: "Week 0", label: "Current State", desc: "Full facial mapping & analysis" },
      { time: "Week 2", label: "Early Response", desc: "Initial volume integration" },
      { time: "Month 1", label: "Midface Lift", desc: "Support structure established" },
      { time: "Month 3", label: "Final Balance", desc: "All layers harmonized" },
      { time: "Month 6", label: "Stable Result", desc: "Natural youthful appearance" },
    ],
    outcomes: ["More Refined", "More Rested", "More Balanced", "More Natural"],
    chineseQuote: "真正好的改变，不是让别人发现你做了什么，而是让人觉得你的状态变好了。",
    similarCases: [
      { caseNum: "Case #021", similarity: 92, image: "https://images.unsplash.com/photo-1727975735175-2520e2024b20?w=400&h=560&fit=crop&auto=format", concern: "Midface Support Loss" },
      { caseNum: "Case #052", similarity: 89, image: "https://images.unsplash.com/photo-1727975731131-81b113549655?w=400&h=560&fit=crop&auto=format", concern: "Midface Volume Loss" },
      { caseNum: "Case #067", similarity: 85, image: "https://images.unsplash.com/photo-1560953663-c3500a667b34?w=400&h=560&fit=crop&auto=format", concern: "Overfilled Face" },
    ],
    metrics: [
      { label: "Facial Harmony", score: 91 },
      { label: "Structural Balance", score: 88 },
      { label: "Symmetry", score: 89 },
      { label: "Aging Index", score: 84 },
      { label: "Skin Quality", score: 90 },
    ],
  },

  "Case #041": {
    caseNum: "Case #041",
    concern: "Facial Asymmetry",
    direction: "Bilateral Correction Plan",
    image: "https://images.unsplash.com/photo-1604235534663-a4078103eafc?w=500&h=700&fit=crop&auto=format",
    heroImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&h=1200&fit=crop&auto=format",
    lifestyleImage: "https://images.unsplash.com/photo-1604235534663-a4078103eafc?w=800&h=600&fit=crop&auto=format",
    afterImage: "https://images.unsplash.com/photo-1672664958665-5d6c04c8c675?w=1400&h=900&fit=crop&auto=format",
    region: "Kuala Lumpur", age: 29, primaryComplaint: "Noticeable left-right asymmetry",
    reportType: "AI + Doctor Validation",
    initialBeliefs: ["One side higher cheek", "Uneven smile", "Different eye levels", "Jaw imbalance"],
    structureZones: [
      { label: "Forehead", status: "Moderate" },
      { label: "Midface", status: "Attention" },
      { label: "Nasolabial Area", status: "Good" },
      { label: "Jawline", status: "Attention" },
      { label: "Chin", status: "Good" },
      { label: "Neck", status: "Excellent" },
    ],
    primaryAttention: "Bilateral Volume Balance",
    secondaryAttention: "Orbital & Brow Level",
    radar: [
      { label: "Symmetry", score: 72 },
      { label: "Youthfulness", score: 91 },
      { label: "Harmony", score: 78 },
      { label: "Projection", score: 86 },
      { label: "Definition", score: 83 },
      { label: "Skin Quality", score: 93 },
    ],
    diagnoses: [
      { rank: "Primary", cause: "Bilateral Volume Asymmetry", confidence: 95, impact: "High", desc: "Right-dominant volume in cheek complex creating visual imbalance across facial midline." },
      { rank: "Secondary", cause: "Mandibular Deviation", confidence: 88, impact: "Medium-High", desc: "Subtle jaw offset creating compound lower-face asymmetry." },
      { rank: "Tertiary", cause: "Orbital Rim Asymmetry", confidence: 80, impact: "Medium", desc: "Differential infraorbital support affecting perceived eye level balance." },
    ],
    matrixNodes: [
      { id: "01", label: "Volume Symmetry", x: 85, y: 90 },
      { id: "02", label: "Jaw Axis", x: 68, y: 72 },
      { id: "03", label: "Brow Level", x: 52, y: 60 },
      { id: "04", label: "Skin Quality", x: 35, y: 38 },
    ],
    priorities: [
      { step: "01", title: "Correct Volume Asymmetry" },
      { step: "02", title: "Level the Orbital Framework" },
      { step: "03", title: "Harmonize the Jawline" },
      { step: "04", title: "Refine Brow Position" },
    ],
    predictive: [
      { label: "Facial Harmony", current: 78, projected: 93 },
      { label: "Symmetry Score", current: 72, projected: 91 },
      { label: "Youthfulness", current: 91, projected: 95 },
      { label: "Naturalness", current: 87, projected: 94 },
    ],
    strategies: [
      { num: "01", title: "Bilateral Correction", subtitle: "Differential protocol", desc: "Asymmetric dosing calibrated to precise facial mapping analysis." },
      { num: "02", title: "Framework Restoration", subtitle: "Periorbital support", desc: "Infraorbital structural support to equalize visual eye level." },
      { num: "03", title: "Axis Harmonization", subtitle: "Vertical correction", desc: "Full facial axis correction across upper, mid and lower thirds." },
      { num: "04", title: "Micro-Refinement", subtitle: "Sub-millimeter precision", desc: "Final balance adjustments with advanced precision dosing." },
    ],
    validationPath: ["AI Recommendation", "Facial Symmetry Specialist", "Revision Specialist", "Medical Review", "Final Consensus"],
    consensusScore: 97,
    timeline: [
      { time: "Week 0", label: "Current State", desc: "3D asymmetry mapping" },
      { time: "Week 2", label: "Initial Result", desc: "Bilateral correction onset" },
      { time: "Month 1", label: "Mid Review", desc: "Secondary refinement if needed" },
      { time: "Month 3", label: "Full Balance", desc: "Structural symmetry achieved" },
      { time: "Month 6", label: "Stable Result", desc: "Long-term facial harmony" },
    ],
    outcomes: ["More Symmetric", "More Harmonious", "More Balanced", "More Confident"],
    chineseQuote: "真正好的改变，不是让别人发现你做了什么，而是让人觉得你的状态变好了。",
    similarCases: [
      { caseNum: "Case #028", similarity: 88, image: "https://images.unsplash.com/photo-1773393766341-27a8d58069b5?w=400&h=560&fit=crop&auto=format", concern: "Heavy Lower Face" },
      { caseNum: "Case #085", similarity: 84, image: "https://images.unsplash.com/photo-1681860317538-12f5b396c1bf?w=400&h=560&fit=crop&auto=format", concern: "Nose Harmony" },
      { caseNum: "Case #073", similarity: 80, image: "https://images.unsplash.com/photo-1727975738259-1f0143350bba?w=400&h=560&fit=crop&auto=format", concern: "Skin Aging" },
    ],
    metrics: [
      { label: "Facial Harmony", score: 83 },
      { label: "Structural Balance", score: 81 },
      { label: "Symmetry", score: 72 },
      { label: "Aging Index", score: 92 },
      { label: "Skin Quality", score: 93 },
    ],
  },

  "Case #052": {
    caseNum: "Case #052",
    concern: "Midface Volume Loss",
    direction: "Structural Support Recovery",
    image: "https://images.unsplash.com/photo-1727975731131-81b113549655?w=500&h=700&fit=crop&auto=format",
    heroImage: "https://images.unsplash.com/photo-1533933269825-da140ad3132f?w=900&h=1200&fit=crop&auto=format",
    lifestyleImage: "https://images.unsplash.com/photo-1561132669-a87da5502336?w=800&h=600&fit=crop&auto=format",
    afterImage: "https://images.unsplash.com/photo-1759221778524-69d10f928aed?w=1400&h=900&fit=crop&auto=format",
    region: "Ho Chi Minh City", age: 36, primaryComplaint: "Sunken cheeks, tired eyes, aged appearance",
    reportType: "AI + Doctor Validation",
    initialBeliefs: ["Lost youthful volume", "Sunken cheeks", "Tired eyes", "Premature aging"],
    structureZones: [
      { label: "Forehead", status: "Good" },
      { label: "Midface", status: "Attention" },
      { label: "Nasolabial Area", status: "Attention" },
      { label: "Jawline", status: "Moderate" },
      { label: "Chin", status: "Moderate" },
      { label: "Neck", status: "Good" },
    ],
    primaryAttention: "Deep Fat Compartments",
    secondaryAttention: "Infraorbital Hollowing",
    radar: [
      { label: "Symmetry", score: 91 },
      { label: "Youthfulness", score: 74 },
      { label: "Harmony", score: 82 },
      { label: "Projection", score: 76 },
      { label: "Definition", score: 79 },
      { label: "Skin Quality", score: 85 },
    ],
    diagnoses: [
      { rank: "Primary", cause: "Deep Fat Compartment Loss", confidence: 93, impact: "High", desc: "Deflation of deep medial cheek fat pad causing midface collapse." },
      { rank: "Secondary", cause: "Malar Eminence Reduction", confidence: 88, impact: "Medium-High", desc: "Bone resorption reducing cheekbone projection and facial highlight." },
      { rank: "Tertiary", cause: "Infraorbital Hollowing", confidence: 84, impact: "Medium", desc: "Tear trough formation from midface descent creating tired appearance." },
    ],
    matrixNodes: [
      { id: "01", label: "Midface Volume", x: 84, y: 86 },
      { id: "02", label: "Infraorbital", x: 72, y: 76 },
      { id: "03", label: "Perioral Area", x: 56, y: 60 },
      { id: "04", label: "Skin Quality", x: 40, y: 44 },
    ],
    priorities: [
      { step: "01", title: "Restore Deep Volume Framework" },
      { step: "02", title: "Lift Infraorbital Region" },
      { step: "03", title: "Reposition Malar Volume" },
      { step: "04", title: "Treat Perioral Area" },
    ],
    predictive: [
      { label: "Facial Harmony", current: 82, projected: 94 },
      { label: "Contour Definition", current: 76, projected: 90 },
      { label: "Youthfulness", current: 74, projected: 91 },
      { label: "Naturalness", current: 86, projected: 95 },
    ],
    strategies: [
      { num: "01", title: "Structural Restoration", subtitle: "Layered reconstruction", desc: "Deep-to-superficial volume reconstruction protocol." },
      { num: "02", title: "Facial Rejuvenation", subtitle: "Fat compartment restoration", desc: "Sequential restoration across all anatomical fat compartments." },
      { num: "03", title: "Light Optimization", subtitle: "Highlight restoration", desc: "Cheek apex rebuild restoring the youthful triangle of light." },
      { num: "04", title: "Skin Revitalization", subtitle: "Biostimulator protocol", desc: "Dermal thickness and elasticity enhancement for radiant finish." },
    ],
    validationPath: ["AI Recommendation", "Facial Rejuvenation Specialist", "Structural Specialist", "Medical Review", "Final Consensus"],
    consensusScore: 95,
    timeline: [
      { time: "Week 0", label: "Current State", desc: "Volume mapping & assessment" },
      { time: "Week 2", label: "Early Response", desc: "Deep layer integration begins" },
      { time: "Month 1", label: "Volume Lift", desc: "Midface architecture established" },
      { time: "Month 3", label: "Full Harmony", desc: "All layers balanced" },
      { time: "Month 6", label: "Stable Result", desc: "Lasting youthful radiance" },
    ],
    outcomes: ["More Youthful", "More Rested", "More Radiant", "More Natural"],
    chineseQuote: "真正好的改变，不是让别人发现你做了什么，而是让人觉得你的状态变好了。",
    similarCases: [
      { caseNum: "Case #034", similarity: 91, image: "https://images.unsplash.com/photo-1774706607175-84f061f4326a?w=400&h=560&fit=crop&auto=format", concern: "Nasolabial Fold" },
      { caseNum: "Case #073", similarity: 87, image: "https://images.unsplash.com/photo-1727975738259-1f0143350bba?w=400&h=560&fit=crop&auto=format", concern: "Skin Aging" },
      { caseNum: "Case #079", similarity: 83, image: "https://images.unsplash.com/photo-1635617210213-d21faf453751?w=400&h=560&fit=crop&auto=format", concern: "Temporal Hollowing" },
    ],
    metrics: [
      { label: "Facial Harmony", score: 88 },
      { label: "Structural Balance", score: 85 },
      { label: "Symmetry", score: 91 },
      { label: "Aging Index", score: 81 },
      { label: "Skin Quality", score: 87 },
    ],
  },
};

export function getCaseData(caseNum: string): CaseData {
  return CASE_DATA[caseNum] ?? CASE_DATA["Case #034"];
}
