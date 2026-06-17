export const locales = ["zh", "en", "ar", "fr"] as const;
export type Locale = (typeof locales)[number];

export function normalizeLocale(locale?: string): Locale {
  return locales.includes(locale as Locale) ? (locale as Locale) : "zh";
}

export const languageNames: Record<Locale, { short: string; label: string }> = {
  zh: { short: "中", label: "中文" },
  en: { short: "EN", label: "English" },
  ar: { short: "AR", label: "العربية" },
  fr: { short: "FR", label: "Français" },
};

export const navText = {
  zh: {
    analysis: "分析",
    method: "方法",
    journey: "方案",
    cases: "案例",
    doctors: "医生",
    login: "登录",
    bookAnalysis: "预约分析",
    menu: "菜单",
    menuSubtitle: "改变之前，先理解自己。",
    close: "关闭",
    language: "语言",
  },
  en: {
    analysis: "Analysis",
    method: "Method",
    journey: "Solutions",
    cases: "Cases",
    doctors: "Doctors",
    login: "Login",
    bookAnalysis: "Book Analysis",
    menu: "Menu",
    menuSubtitle: "Understand before you change.",
    close: "Close",
    language: "Language",
  },
  ar: {
    analysis: "التحليل",
    method: "المنهج",
    journey: "الحلول",
    cases: "الحالات",
    doctors: "الأطباء",
    login: "تسجيل الدخول",
    bookAnalysis: "احجز التحليل",
    menu: "القائمة",
    menuSubtitle: "افهم قبل أن تغيّر.",
    close: "إغلاق",
    language: "اللغة",
  },
  fr: {
    analysis: "Analyse",
    method: "Méthode",
    journey: "Solutions",
    cases: "Cas",
    doctors: "Médecins",
    login: "Connexion",
    bookAnalysis: "Réserver",
    menu: "Menu",
    menuSubtitle: "Comprendre avant de changer.",
    close: "Fermer",
    language: "Langue",
  },
} satisfies Record<Locale, Record<string, string>>;

export const casesText = {
  zh: {
    kicker: "AI 面部智能案例库",
    titleLine1: "找到与你",
    titleLine2: "相似的脸。",
    subtitle: "探索真实面部结构、美学诉求与个性化改善策略。",
    exploreCases: "探索案例",
    startAnalysis: "开始分析",
    scroll: "滚动",
    stats: ["已分析案例", "分析准确率", "全球合作点"],
    caseIndex: "案例索引",
    browseTitleLine1: "按问题",
    browseTitleLine2: "浏览案例",
    showingCasesFor: "正在显示",
    clear: "清除",
    concernLabels: [
      "中面部容量流失",
      "面部松弛",
      "下半脸厚重",
      "法令纹",
      "过度填充",
      "下颌线不清晰",
      "面部不对称",
      "鼻部协调",
      "修复案例",
      "皮肤老化",
      "太阳穴凹陷",
      "眼下问题",
    ],
  },
  en: {
    kicker: "AI FACIAL INTELLIGENCE LIBRARY",
    titleLine1: "Find A Face",
    titleLine2: "Like Yours.",
    subtitle: "Explore real facial structures, aesthetic concerns, and personalized improvement strategies.",
    exploreCases: "Explore Cases",
    startAnalysis: "Start Analysis",
    scroll: "Scroll",
    stats: ["CASES ANALYZED", "ACCURACY RATE", "GLOBAL OUTLETS"],
    caseIndex: "Case Index",
    browseTitleLine1: "Browse By",
    browseTitleLine2: "Concern",
    showingCasesFor: "Showing cases for",
    clear: "Clear",
    concernLabels: [
      "Midface Volume Loss",
      "Facial Sagging",
      "Heavy Lower Face",
      "Nasolabial Fold",
      "Overfilled Face",
      "Poor Jawline Definition",
      "Facial Asymmetry",
      "Nose Harmony",
      "Revision Cases",
      "Skin Aging",
      "Temporal Hollowing",
      "Under-Eye Concerns",
    ],
  },
  ar: {
    kicker: "مكتبة الذكاء الجمالي للوجه",
    titleLine1: "اعثر على وجه",
    titleLine2: "يشبهك.",
    subtitle: "استكشف بنية الوجه الحقيقية والمخاوف الجمالية واستراتيجيات التحسين الشخصية.",
    exploreCases: "استكشف الحالات",
    startAnalysis: "ابدأ التحليل",
    scroll: "تمرير",
    stats: ["حالات محللة", "دقة التحليل", "نقاط عالمية"],
    caseIndex: "فهرس الحالات",
    browseTitleLine1: "تصفح حسب",
    browseTitleLine2: "المشكلة",
    showingCasesFor: "عرض الحالات لـ",
    clear: "مسح",
    concernLabels: [
      "فقدان حجم منتصف الوجه",
      "ترهل الوجه",
      "ثقل أسفل الوجه",
      "خطوط الأنف والفم",
      "امتلاء زائد",
      "ضعف تحديد خط الفك",
      "عدم تماثل الوجه",
      "تناغم الأنف",
      "حالات تصحيحية",
      "شيخوخة البشرة",
      "تجويف الصدغ",
      "مشكلات تحت العين",
    ],
  },
  fr: {
    kicker: "BIBLIOTHÈQUE D'INTELLIGENCE FACIALE IA",
    titleLine1: "Trouvez Un Visage",
    titleLine2: "Comme Le Vôtre.",
    subtitle: "Explorez des structures faciales réelles, des préoccupations esthétiques et des stratégies personnalisées.",
    exploreCases: "Explorer les cas",
    startAnalysis: "Commencer l'analyse",
    scroll: "Défiler",
    stats: ["CAS ANALYSÉS", "TAUX DE PRÉCISION", "PRÉSENCES MONDIALES"],
    caseIndex: "Index des cas",
    browseTitleLine1: "Explorer Par",
    browseTitleLine2: "Préoccupation",
    showingCasesFor: "Cas affichés pour",
    clear: "Effacer",
    concernLabels: [
      "Perte de volume médiofacial",
      "Relâchement facial",
      "Bas du visage lourd",
      "Sillon nasogénien",
      "Visage sur-rempli",
      "Mâchoire peu définie",
      "Asymétrie faciale",
      "Harmonie du nez",
      "Cas de révision",
      "Vieillissement cutané",
      "Creux temporal",
      "Préoccupations sous les yeux",
    ],
  },
} satisfies Record<
  Locale,
  {
    kicker: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    exploreCases: string;
    startAnalysis: string;
    scroll: string;
    stats: string[];
    caseIndex: string;
    browseTitleLine1: string;
    browseTitleLine2: string;
    showingCasesFor: string;
    clear: string;
    concernLabels: string[];
  }
>;
