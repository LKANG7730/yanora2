"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { normalizeLocale } from "@/lib/uiText";

type StepId = "account" | "photos" | "profile" | "preview" | "payment";
type PhotoSlotId = "front" | "angle45" | "side90" | "upward";
type SurgeryOptionId = "not_sure_yet" | "non_surgical" | "open_to_surgery" | "only_if_necessary";

const steps: { id: StepId; number: string }[] = [
  { id: "account", number: "01" },
  { id: "photos", number: "02" },
  { id: "profile", number: "03" },
  { id: "preview", number: "04" },
  { id: "payment", number: "05" },
];

const photoSlots: { id: PhotoSlotId; guide: string }[] = [
  { id: "front", guide: "/booking-guides/front.png" },
  { id: "angle45", guide: "/booking-guides/angle-45.png" },
  { id: "side90", guide: "/booking-guides/side-90.png" },
  { id: "upward", guide: "/booking-guides/upward.png" },
] as const;

const surgeryOptions: SurgeryOptionId[] = ["not_sure_yet", "non_surgical", "open_to_surgery", "only_if_necessary"];

const bookingText = {
  zh: {
    steps: { account: "账户", photos: "照片", profile: "资料", preview: "确认", payment: "支付" },
    common: { back: "返回", continue: "继续", submitting: "提交中", submitRequest: "提交预约", selected: "已选", add: "+", missing: "未上传" },
    account: {
      eyebrow: "账户确认",
      title: "改变之前，先理解自己。",
      copy: "一次私密的分析预约，会从安全账户开始。请先登录或注册，再进入资料填写流程。",
      existing: "已有账户",
      signIn: "登录后继续",
      signInCopy: "上传个人照片前，请先使用 Yanora 安全账户。",
      newClient: "新用户",
      create: "创建账户",
      createCopy: "先完成注册，再回到这个引导式分析流程。",
      ready: "我已完成账户登录或注册，希望开始提交分析预约。",
    },
    photos: {
      eyebrow: "面部照片",
      title: "四个安静角度。",
      copy: "上传四张清晰面部照片。不同角度会帮助我们更克制地判断比例、侧面、下颌线与软组织结构。",
      slots: {
        front: { label: "正面", detail: "正面照片", hint: "请正对镜头，保持自然放松的表情。" },
        angle45: { label: "45 度侧面", detail: "侧面 45°", hint: "轻轻转向，露出颧骨到下颌的过渡。" },
        side90: { label: "90 度侧面", detail: "侧面 90°", hint: "保持完整侧面轮廓，从额头到下巴清晰可见。" },
        upward: { label: "仰拍角度", detail: "仰拍", hint: "微微抬起下巴，让下颌与颈部线条可见。" },
      },
    },
    profile: {
      eyebrow: "基础资料",
      title: "信息越少，判断越清楚。",
      copy: "只填写准备人工审阅所需的关键资料，让视觉分析之前的判断更平静、更具体。",
      intake: "私密资料",
      intakeCopy: "你的面部资料只在本次分析路径中停留，被安静地看见，也被克制地保存。",
      phone: "手机号码",
      country: "国家 / 地区",
      age: "年龄",
      surgeryPreference: "手术倾向",
      concern: "你希望改善什么？",
      concernPlaceholder: "告诉我们你想理解或改善的问题，再做任何决定之前先看清楚。",
    },
    surgeryOptions: {
      not_sure_yet: "还不确定",
      non_surgical: "倾向非手术",
      open_to_surgery: "可以考虑手术",
      only_if_necessary: "仅在必要时考虑",
    },
    preview: {
      eyebrow: "预约确认",
      title: "最后安静确认一次。",
      copy: "付款前请确认核心信息。你的分析预约会专注于理解，而不是制造压力。",
      client: "客户",
      phonePending: "手机号待填写",
      countryPending: "地区待填写",
      preference: "倾向",
      noConcern: "尚未填写关注问题。",
      photos: "照片",
    },
    payment: {
      eyebrow: "安全支付",
      title: "预留本次分析。",
      copy: "这里已准备好前端支付步骤，后续可接入真实支付网关；整体体验保持安静、私密。",
      fee: "分析费用",
      success: "预约已保存。接入真实支付网关前，付款状态会标记为待确认。",
      error: "提交失败，请检查必填信息后重试。",
      methodLabels: {
        stripe: "Stripe / 银行卡",
        paypal: "PayPal",
        apple_pay: "Apple Pay",
        alipay: "Alipay 支付宝",
        wechat_pay: "WeChat Pay 微信",
        bank: "银行转账",
      },
      methods: {
        stripe: "加密银行卡支付",
        paypal: "PayPal 账户支付",
        apple_pay: "快速私密支付",
        alipay: "支付宝国际支付",
        wechat_pay: "微信移动支付",
        bank: "人工确认转账",
      },
    },
  },
  en: {
    steps: { account: "Account", photos: "Photos", profile: "Profile", preview: "Preview", payment: "Payment" },
    common: { back: "Back", continue: "Continue", submitting: "Submitting", submitRequest: "Submit Request", selected: "OK", add: "+", missing: "Missing" },
    account: {
      eyebrow: "Account Gate",
      title: "Understand Before You Change.",
      copy: "A private analysis request begins with a secure account. Sign in or create one first, then continue into the clinical intake.",
      existing: "Existing client",
      signIn: "Sign in to continue",
      signInCopy: "Use your secure Yanora access before uploading personal images.",
      newClient: "New client",
      create: "Create account",
      createCopy: "Register first, then return to this guided analysis flow.",
      ready: "I have completed account access and want to begin the analysis request.",
    },
    photos: {
      eyebrow: "Facial Inputs",
      title: "Four quiet angles.",
      copy: "Upload four clear facial views. Each angle helps us read proportion, profile, jawline and soft-tissue structure with more restraint.",
      slots: {
        front: { label: "Front Face", detail: "Front Face", hint: "Face the camera with a neutral expression." },
        angle45: { label: "45 Degree", detail: "45 Degree", hint: "Turn gently to show cheekbone and jaw transition." },
        side90: { label: "90 Degree Side", detail: "90 Degree Side", hint: "Keep a clean side profile from forehead to chin." },
        upward: { label: "Upward View", detail: "Upward View", hint: "Lift the chin slightly so the jaw and neck line are visible." },
      },
    },
    profile: {
      eyebrow: "Clinical Context",
      title: "Minimal data, maximum clarity.",
      copy: "Share only the essentials needed to prepare a calm, human review before the visual analysis.",
      intake: "Private Intake",
      intakeCopy: "Your facial materials stay only inside this analysis path, quietly reviewed and carefully stored.",
      phone: "Phone Number",
      country: "Country",
      age: "Age",
      surgeryPreference: "Surgical Preference",
      concern: "What would you like to improve?",
      concernPlaceholder: "Tell us what you want to understand or improve before making any decision.",
    },
    surgeryOptions: {
      not_sure_yet: "Not sure yet",
      non_surgical: "Prefer non-surgical",
      open_to_surgery: "Open to surgery",
      only_if_necessary: "Only if necessary",
    },
    preview: {
      eyebrow: "Request Preview",
      title: "One last quiet review.",
      copy: "Confirm the essentials before payment. Your analysis request stays focused on understanding, not pressure.",
      client: "Client",
      phonePending: "Phone pending",
      countryPending: "Country pending",
      preference: "Preference",
      noConcern: "No concern provided.",
      photos: "Photos",
    },
    payment: {
      eyebrow: "Secure Payment",
      title: "Reserve the analysis.",
      copy: "A symbolic front-end payment step is ready for your gateway integration. The visual language stays calm and private.",
      fee: "Analysis Fee",
      success: "Request saved. Payment is marked as pending until live gateway confirmation is connected.",
      error: "Submission failed. Please check the required information and try again.",
      methodLabels: {
        stripe: "Stripe / Cards",
        paypal: "PayPal",
        apple_pay: "Apple Pay",
        alipay: "Alipay",
        wechat_pay: "WeChat Pay",
        bank: "Bank Transfer",
      },
      methods: {
        stripe: "Encrypted card checkout",
        paypal: "PayPal account payment",
        apple_pay: "Fast private payment",
        alipay: "Alipay international checkout",
        wechat_pay: "WeChat mobile payment",
        bank: "Manual confirmation",
      },
    },
  },
} as const;

type WidenStrings<T> = T extends string ? string : T extends object ? { readonly [K in keyof T]: WidenStrings<T[K]> } : T;
type BookingText = WidenStrings<typeof bookingText.en>;

type Profile = {
  phone: string;
  country: string;
  age: string;
  concern: string;
  surgeryPreference: SurgeryOptionId;
};

type PhotoUpload = {
  name: string;
  dataUrl?: string;
};

const initialProfile: Profile = {
  phone: "",
  country: "",
  age: "",
  concern: "",
  surgeryPreference: "not_sure_yet",
};

export function BookAnalysisFlow({ locale }: { locale: string }) {
  const safeLocale = normalizeLocale(locale);
  const text = safeLocale === "zh" ? bookingText.zh : bookingText.en;
  const [currentStep, setCurrentStep] = useState(() => {
    if (typeof window === "undefined") return 0;
    const requestedStep = steps.findIndex((step) => window.location.hash === `#${step.id}`);
    return requestedStep >= 0 ? requestedStep : 0;
  });
  const [accountReady, setAccountReady] = useState(false);
  const [photos, setPhotos] = useState<Record<string, PhotoUpload>>({});
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [paymentMethod, setPaymentMethod] = useState("stripe");
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    function syncStepFromHash() {
      const requestedStep = steps.findIndex((step) => window.location.hash === `#${step.id}`);
      if (requestedStep >= 0) setCurrentStep(requestedStep);
    }

    const initialSync = window.setTimeout(syncStepFromHash, 0);
    window.addEventListener("hashchange", syncStepFromHash);
    return () => {
      window.clearTimeout(initialSync);
      window.removeEventListener("hashchange", syncStepFromHash);
    };
  }, []);

  const progress = ((currentStep + 1) / steps.length) * 100;
  const canContinue = useMemo(() => {
    if (currentStep === 0) return accountReady;
    if (currentStep === 1) return photoSlots.every((slot) => photos[slot.id]);
    if (currentStep === 2) return profile.phone && profile.country && profile.age && profile.concern;
    return true;
  }, [accountReady, currentStep, photos, profile]);

  function updatePhoto(slot: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotos((prev) => ({
        ...prev,
        [slot]: {
          name: file.name,
          dataUrl: typeof reader.result === "string" ? reader.result : undefined,
        },
      }));
    };
    reader.readAsDataURL(file);
  }

  function nextStep() {
    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  }

  function previousStep() {
    setCurrentStep((step) => Math.max(step - 1, 0));
  }

  async function submitAnalysis() {
    setSubmitStatus("submitting");
    const response = await fetch("/api/analysis-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        profile: {
          ...profile,
          surgeryPreference: text.surgeryOptions[profile.surgeryPreference],
        },
        photos: photoSlots.map((slot) => ({
          slot: slot.id,
          name: photos[slot.id]?.name,
          dataUrl: photos[slot.id]?.dataUrl,
        })),
        paymentProvider: paymentMethod,
      }),
    });

    setSubmitStatus(response.ok ? "success" : "error");
  }

  return (
    <main style={{ minHeight: "100vh", background: "#F8F6F2", color: "#17211D", overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Inter:wght@200;300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        body { background: #F8F6F2; }
        button, input, select, textarea { font: inherit; }
        .booking-input {
          width: 100%;
          border: 0;
          border-bottom: 1px solid rgba(23,33,29,0.16);
          background: transparent;
          color: #17211D;
          padding: 15px 0;
          outline: none;
          font-size: 0.92rem;
          font-weight: 300;
          transition: border-color 0.35s ease;
        }
        .booking-input:focus { border-color: rgba(47,111,100,0.72); }
        .booking-label {
          display: block;
          margin-bottom: 8px;
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(23,33,29,0.42);
        }
        @media (max-width: 980px) {
          .booking-shell { grid-template-columns: 1fr !important; gap: 34px !important; }
          .booking-copy { max-width: 640px !important; }
          .booking-glass { padding: 28px !important; }
          .booking-photo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .booking-profile-grid { grid-template-columns: 1fr !important; }
          .booking-profile-wide { grid-column: auto !important; }
        }
        @media (max-width: 720px) {
          .booking-progress { top: 64px !important; padding: 14px 22px !important; }
          .booking-step { justify-content: center !important; gap: 0 !important; }
          .booking-step-label { display: none !important; }
          .booking-stage { padding: 184px 22px 34px !important; align-items: flex-start !important; flex-direction: column !important; }
          .booking-title { font-size: clamp(2.7rem, 13vw, 4.8rem) !important; }
          .booking-actions { position: relative !important; left: auto !important; right: auto !important; bottom: auto !important; margin-top: 30px; width: 100%; }
          .booking-actions button { min-width: 0 !important; flex: 1; }
          .booking-photo-grid { grid-template-columns: 1fr !important; }
          .booking-guide-card { min-height: auto !important; }
          .booking-guide-image { aspect-ratio: 4 / 3 !important; }
        }
      `}</style>

      <ProgressHeader currentStep={currentStep} progress={progress} text={text} />
      <AmbientField />

      <section className="booking-stage" style={{
        position: "relative",
        minHeight: "100vh",
        padding: "150px clamp(24px, 6vw, 88px) 64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={steps[currentStep].id}
            initial={{ opacity: 0, y: 32, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -22, filter: "blur(10px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: "100%", maxWidth: 1180 }}
          >
            {currentStep === 0 && (
              <AccountStep locale={safeLocale} text={text} accountReady={accountReady} setAccountReady={setAccountReady} />
            )}
            {currentStep === 1 && (
              <PhotosStep text={text} photos={photos} updatePhoto={updatePhoto} />
            )}
            {currentStep === 2 && (
              <ProfileStep text={text} profile={profile} setProfile={setProfile} />
            )}
            {currentStep === 3 && (
              <PreviewStep text={text} photos={photos} profile={profile} />
            )}
            {currentStep === 4 && (
              <PaymentStep text={text} paymentMethod={paymentMethod} setPaymentMethod={setPaymentMethod} submitStatus={submitStatus} />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="booking-actions" style={{
          position: "fixed",
          left: "clamp(24px, 6vw, 88px)",
          right: "clamp(24px, 6vw, 88px)",
          bottom: 28,
          zIndex: 80,
          display: "flex",
          justifyContent: "space-between",
          pointerEvents: "none",
        }}>
          <button
            onClick={previousStep}
            disabled={currentStep === 0}
            style={navButtonStyle(currentStep === 0)}
          >
            {text.common.back}
          </button>
          <button
            onClick={currentStep === steps.length - 1 ? submitAnalysis : nextStep}
            disabled={!canContinue || submitStatus === "submitting"}
            style={primaryButtonStyle(!canContinue || submitStatus === "submitting")}
          >
            {currentStep === steps.length - 1 ? submitStatus === "submitting" ? text.common.submitting : text.common.submitRequest : text.common.continue}
          </button>
        </div>
      </section>
    </main>
  );
}

function ProgressHeader({ currentStep, progress, text }: { currentStep: number; progress: number; text: BookingText }) {
  return (
    <div className="booking-progress" style={{
      position: "fixed",
      top: 68,
      left: 0,
      right: 0,
      zIndex: 90,
      padding: "18px clamp(24px, 6vw, 88px)",
      background: "rgba(248,246,242,0.72)",
      backdropFilter: "blur(26px)",
      borderBottom: "1px solid rgba(23,33,29,0.08)",
    }}>
      <div style={{ position: "relative", height: 2, background: "rgba(217,210,199,0.7)", marginBottom: 20 }}>
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            height: "100%",
            background: "linear-gradient(90deg, #2F6F64, #B79B7B, #C7C1FF)",
            boxShadow: "0 0 22px rgba(199,193,255,0.7)",
          }}
        />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, minmax(0, 1fr))", gap: 16 }}>
        {steps.map((step, index) => {
          const isActive = index === currentStep;
          const isDone = index < currentStep;
          return (
            <motion.div
              key={step.id}
              animate={{ opacity: isActive || isDone ? 1 : 0.42, y: isActive ? -2 : 0 }}
              transition={{ duration: 0.45 }}
              className="booking-step"
              style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}
            >
              <span className="booking-step-marker" style={{
                width: 25,
                height: 25,
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                border: `1px solid ${isActive ? "#2F6F64" : isDone ? "#B79B7B" : "rgba(23,33,29,0.18)"}`,
                background: isDone ? "#2F6F64" : isActive ? "rgba(47,111,100,0.08)" : "transparent",
                color: isDone ? "#F8F6F2" : "#17211D",
                fontSize: 10,
                letterSpacing: 0,
                flexShrink: 0,
              }}>
                {isDone ? text.common.selected : step.number}
              </span>
              <span className="booking-step-label" style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 10,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: isActive ? "#2F6F64" : "#17211D",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}>
                {text.steps[step.id]}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function AmbientField() {
  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <motion.div
        animate={{ opacity: [0.18, 0.34, 0.18], scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: "48vw",
          height: "48vw",
          left: "-16vw",
          top: "12vh",
          background: "radial-gradient(circle, rgba(47,111,100,0.15), transparent 62%)",
          filter: "blur(10px)",
        }}
      />
      <motion.div
        animate={{ opacity: [0.16, 0.38, 0.16], y: [0, -28, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        style={{
          position: "absolute",
          width: "42vw",
          height: "42vw",
          right: "-14vw",
          bottom: "-6vw",
          background: "radial-gradient(circle, rgba(199,193,255,0.32), transparent 60%)",
          filter: "blur(14px)",
        }}
      />
    </div>
  );
}

function Shell({ eyebrow, title, copy, children }: {
  eyebrow: string;
  title: string;
  copy: string;
  children: React.ReactNode;
}) {
  return (
    <div className="booking-shell" style={{ display: "grid", gridTemplateColumns: "minmax(0, 0.85fr) minmax(320px, 1.15fr)", gap: "clamp(36px, 7vw, 96px)", alignItems: "center" }}>
      <div>
        <div style={{ fontSize: 11, letterSpacing: "0.28em", textTransform: "uppercase", color: "#B79B7B", marginBottom: 22 }}>
          {eyebrow}
        </div>
        <h1 className="booking-title" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "clamp(3.1rem, 7vw, 7.4rem)",
          fontWeight: 400,
          letterSpacing: 0,
          lineHeight: 0.95,
          margin: 0,
          maxWidth: 680,
        }}>
          {title}
        </h1>
        <p className="booking-copy" style={{
          margin: "28px 0 0",
          maxWidth: 450,
          color: "rgba(23,33,29,0.56)",
          fontSize: "clamp(0.98rem, 1.4vw, 1.16rem)",
          fontWeight: 200,
          lineHeight: 1.9,
        }}>
          {copy}
        </p>
      </div>
      <div className="booking-glass" style={glassStyle}>
        {children}
      </div>
    </div>
  );
}

function AccountStep({ locale, text, accountReady, setAccountReady }: {
  locale: string;
  text: BookingText;
  accountReady: boolean;
  setAccountReady: (value: boolean) => void;
}) {
  return (
    <Shell
      eyebrow={text.account.eyebrow}
      title={text.account.title}
      copy={text.account.copy}
    >
      <div style={{ display: "grid", gap: 16 }}>
        <Link href={`/${locale}/login`} style={accountCardStyle}>
          <span style={cardKickerStyle}>{text.account.existing}</span>
          <strong style={cardTitleStyle}>{text.account.signIn}</strong>
          <span style={cardCopyStyle}>{text.account.signInCopy}</span>
        </Link>
        <Link href={`/${locale}/register`} style={accountCardStyle}>
          <span style={cardKickerStyle}>{text.account.newClient}</span>
          <strong style={cardTitleStyle}>{text.account.create}</strong>
          <span style={cardCopyStyle}>{text.account.createCopy}</span>
        </Link>
        <label style={{
          marginTop: 8,
          display: "flex",
          gap: 12,
          alignItems: "center",
          color: "rgba(23,33,29,0.66)",
          fontSize: "0.85rem",
          lineHeight: 1.6,
          cursor: "pointer",
        }}>
          <input
            type="checkbox"
            checked={accountReady}
            onChange={(event) => setAccountReady(event.target.checked)}
            style={{ accentColor: "#2F6F64", width: 16, height: 16 }}
          />
          {text.account.ready}
        </label>
      </div>
    </Shell>
  );
}

function PhotosStep({ text, photos, updatePhoto }: {
  text: BookingText;
  photos: Record<string, PhotoUpload>;
  updatePhoto: (slot: string, event: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <Shell
      eyebrow={text.photos.eyebrow}
      title={text.photos.title}
      copy={text.photos.copy}
    >
      <div className="booking-photo-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 14 }}>
        {photoSlots.map((slot) => {
          const slotText = text.photos.slots[slot.id];
          return (
            <label key={slot.id} className="booking-guide-card" style={{
              minHeight: 330,
              border: "1px solid rgba(23,33,29,0.11)",
              background: photos[slot.id] ? "rgba(47,111,100,0.08)" : "rgba(248,246,242,0.42)",
              display: "flex",
              flexDirection: "column",
              padding: 12,
              cursor: "pointer",
              transition: "background 0.35s ease, border-color 0.35s ease",
            }}>
              <input type="file" accept="image/*" onChange={(event) => updatePhoto(slot.id, event)} style={{ display: "none" }} />
              <div className="booking-guide-image" style={{ position: "relative", aspectRatio: "1 / 1", overflow: "hidden", background: "#F2EFE9", marginBottom: 14 }}>
                <Image
                  src={slot.guide}
                  alt={slotText.label}
                  fill
                  sizes="(max-width: 720px) 100vw, (max-width: 980px) 50vw, 25vw"
                  style={{ objectFit: "cover", display: "block", filter: "saturate(0.88) contrast(1.02)" }}
                />
                <span style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  border: "1px solid rgba(248,246,242,0.78)",
                  background: photos[slot.id] ? "rgba(47,111,100,0.88)" : "rgba(248,246,242,0.72)",
                  backdropFilter: "blur(12px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: photos[slot.id] ? "#F8F6F2" : "#2F6F64",
                  fontSize: 13,
                }}>
                  {photos[slot.id] ? text.common.selected : text.common.add}
                </span>
              </div>
              <span style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#B79B7B", marginBottom: 5 }}>{slotText.label}</span>
              <strong style={{ fontFamily: "'Noto Serif SC', serif", fontSize: 16, fontWeight: 400, color: "#17211D", marginBottom: 8 }}>{slotText.detail}</strong>
              <span style={{ color: "rgba(23,33,29,0.52)", fontSize: "0.76rem", lineHeight: 1.55 }}>
                {photos[slot.id]?.name ?? slotText.hint}
              </span>
            </label>
          );
        })}
      </div>
    </Shell>
  );
}
function ProfileStep({ text, profile, setProfile }: {
  text: BookingText;
  profile: Profile;
  setProfile: (profile: Profile) => void;
}) {
  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    setProfile({ ...profile, [key]: value });
  }

  return (
    <Shell
      eyebrow={text.profile.eyebrow}
      title={text.profile.title}
      copy={text.profile.copy}
    >
      <div style={{
        border: "1px solid rgba(47,111,100,0.14)",
        background: "linear-gradient(135deg, rgba(47,111,100,0.05), rgba(183,155,123,0.04))",
        padding: "16px 18px",
        marginBottom: 28,
      }}>
        <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#2F6F64", marginBottom: 8 }}>
          {text.profile.intake}
        </div>
        <div style={{ fontFamily: "'Noto Serif SC', serif", fontSize: 14, lineHeight: 1.8, color: "rgba(23,33,29,0.68)" }}>
          {text.profile.intakeCopy}
        </div>
      </div>
      <div className="booking-profile-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "28px 22px" }}>
        <div>
          <label className="booking-label">{text.profile.phone}</label>
          <input className="booking-input" value={profile.phone} onChange={(event) => update("phone", event.target.value)} inputMode="tel" />
        </div>
        <div>
          <label className="booking-label">{text.profile.country}</label>
          <input className="booking-input" value={profile.country} onChange={(event) => update("country", event.target.value)} />
        </div>
        <div>
          <label className="booking-label">{text.profile.age}</label>
          <input className="booking-input" value={profile.age} onChange={(event) => update("age", event.target.value)} inputMode="numeric" />
        </div>
        <div>
          <label className="booking-label">{text.profile.surgeryPreference}</label>
          <select className="booking-input" value={profile.surgeryPreference} onChange={(event) => update("surgeryPreference", event.target.value as SurgeryOptionId)}>
            {surgeryOptions.map((option) => <option key={option} value={option}>{text.surgeryOptions[option]}</option>)}
          </select>
        </div>
        <div className="booking-profile-wide" style={{ gridColumn: "1 / -1" }}>
          <label className="booking-label">{text.profile.concern}</label>
          <textarea className="booking-input" value={profile.concern} onChange={(event) => update("concern", event.target.value)} rows={4} placeholder={text.profile.concernPlaceholder} />
        </div>
      </div>
    </Shell>
  );
}

function PreviewStep({ text, photos, profile }: { text: BookingText; photos: Record<string, PhotoUpload>; profile: Profile }) {
  return (
    <Shell
      eyebrow={text.preview.eyebrow}
      title={text.preview.title}
      copy={text.preview.copy}
    >
      <div style={{ display: "grid", gap: 20 }}>
        <div style={previewBlockStyle}>
          <span style={previewLabelStyle}>{text.preview.client}</span>
          <strong style={previewValueStyle}>{profile.phone || text.preview.phonePending}</strong>
          <span style={cardCopyStyle}>{profile.age || "--"} · {profile.country || text.preview.countryPending}</span>
        </div>
        <div style={previewBlockStyle}>
          <span style={previewLabelStyle}>{text.preview.preference}</span>
          <strong style={previewValueStyle}>{text.surgeryOptions[profile.surgeryPreference]}</strong>
          <span style={cardCopyStyle}>{profile.concern || text.preview.noConcern}</span>
        </div>
        <div style={previewBlockStyle}>
          <span style={previewLabelStyle}>{text.preview.photos}</span>
          <div style={{ display: "grid", gap: 10 }}>
            {photoSlots.map((slot) => (
              <span key={slot.id} style={{ color: "rgba(23,33,29,0.62)", fontSize: "0.86rem" }}>
                {text.photos.slots[slot.id].label}: {photos[slot.id]?.name || text.common.missing}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Shell>
  );
}

const paymentMethods = [
  { id: "stripe" },
  { id: "paypal" },
  { id: "apple_pay" },
  { id: "alipay" },
  { id: "wechat_pay" },
  { id: "bank" },
] as const;

function PaymentStep({ text, paymentMethod, setPaymentMethod, submitStatus }: {
  text: BookingText;
  paymentMethod: string;
  setPaymentMethod: (method: string) => void;
  submitStatus: "idle" | "submitting" | "success" | "error";
}) {
  return (
    <Shell
      eyebrow={text.payment.eyebrow}
      title={text.payment.title}
      copy={text.payment.copy}
    >
      <div style={{ display: "grid", gap: 18 }}>
        <div style={{
          padding: "24px 0",
          borderTop: "1px solid rgba(23,33,29,0.1)",
          borderBottom: "1px solid rgba(23,33,29,0.1)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}>
          <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(23,33,29,0.48)" }}>{text.payment.fee}</span>
          <strong style={{ fontFamily: "'Playfair Display', serif", fontSize: "3rem", fontWeight: 400 }}>$180</strong>
        </div>
        {paymentMethods.map((method) => (
          <button
            key={method.id}
            onClick={() => setPaymentMethod(method.id)}
            style={{
              ...accountCardStyle,
              borderColor: paymentMethod === method.id ? "rgba(47,111,100,0.56)" : "rgba(23,33,29,0.1)",
              color: paymentMethod === method.id ? "#2F6F64" : "#17211D",
            }}
          >
            <span style={cardKickerStyle}>{text.payment.methodLabels[method.id]}</span>
            <strong style={cardTitleStyle}>{text.payment.methods[method.id]}</strong>
          </button>
        ))}
        {submitStatus === "success" && (
          <div style={{ ...previewBlockStyle, color: "#2F6F64" }}>
            {text.payment.success}
          </div>
        )}
        {submitStatus === "error" && (
          <div style={{ ...previewBlockStyle, color: "#8F3F3F" }}>
            {text.payment.error}
          </div>
        )}
      </div>
    </Shell>
  );
}

const glassStyle = {
  position: "relative" as const,
  padding: "clamp(28px, 4vw, 48px)",
  border: "1px solid rgba(255,255,255,0.68)",
  background: "linear-gradient(135deg, rgba(255,255,255,0.48), rgba(248,246,242,0.2))",
  backdropFilter: "blur(28px)",
  boxShadow: "0 28px 90px rgba(23,33,29,0.08), inset 0 1px 0 rgba(255,255,255,0.7)",
};

const accountCardStyle = {
  display: "grid",
  gap: 8,
  padding: "22px 24px",
  border: "1px solid rgba(23,33,29,0.1)",
  background: "rgba(248,246,242,0.36)",
  color: "#17211D",
  textDecoration: "none",
  textAlign: "left" as const,
  cursor: "pointer",
};

const cardKickerStyle = {
  fontSize: 10,
  letterSpacing: "0.22em",
  textTransform: "uppercase" as const,
  color: "#B79B7B",
};

const cardTitleStyle = {
  fontFamily: "'Playfair Display', serif",
  fontSize: "1.42rem",
  fontWeight: 400,
};

const cardCopyStyle = {
  color: "rgba(23,33,29,0.5)",
  fontSize: "0.84rem",
  lineHeight: 1.65,
  fontWeight: 300,
};

const previewBlockStyle = {
  padding: "20px 0",
  borderBottom: "1px solid rgba(23,33,29,0.1)",
  display: "grid",
  gap: 8,
};

const previewLabelStyle = {
  fontSize: 10,
  letterSpacing: "0.22em",
  textTransform: "uppercase" as const,
  color: "#2F6F64",
};

const previewValueStyle = {
  fontFamily: "'Playfair Display', serif",
  fontSize: "1.8rem",
  fontWeight: 400,
};

function navButtonStyle(disabled: boolean) {
  return {
    pointerEvents: disabled ? "none" as const : "auto" as const,
    opacity: disabled ? 0.25 : 1,
    border: "1px solid rgba(23,33,29,0.16)",
    background: "rgba(248,246,242,0.72)",
    backdropFilter: "blur(16px)",
    color: "#17211D",
    padding: "14px 24px",
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    fontSize: 10,
    cursor: disabled ? "default" : "pointer",
  };
}

function primaryButtonStyle(disabled: boolean) {
  return {
    pointerEvents: disabled ? "none" as const : "auto" as const,
    opacity: disabled ? 0.42 : 1,
    border: "1px solid rgba(47,111,100,0.24)",
    background: disabled ? "rgba(217,210,199,0.45)" : "#17211D",
    color: disabled ? "rgba(23,33,29,0.42)" : "#F8F6F2",
    padding: "14px 28px",
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    fontSize: 10,
    cursor: disabled ? "default" : "pointer",
    boxShadow: disabled ? "none" : "0 14px 38px rgba(23,33,29,0.16)",
  };
}

