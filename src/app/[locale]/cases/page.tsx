'use client';

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { useParams } from "next/navigation";
import { CasesHero } from "@/components/cases/CasesHero";
import { BrowseByConcern } from "@/components/cases/BrowseByConcern";
import { FeaturedCases } from "@/components/cases/FeaturedCases";
import { CaseCollection } from "@/components/cases/CaseCollection";
import { GlobalCaseMap } from "@/components/cases/GlobalCaseMap";
import { WhyItWorked } from "@/components/cases/WhyItWorked";
import { CaseInsight } from "@/components/cases/CaseInsight";
import { CaseDetail } from "@/components/cases/CaseDetail";
import { getCaseData } from "@/components/cases/caseData";
import { normalizeLocale } from "@/lib/uiText";

export default function CasesPage() {
  const params = useParams<{ locale?: string }>();
  const locale = normalizeLocale(params.locale);
  const [selectedCase, setSelectedCase] = useState<string | null>(null);

  return (
    <div style={{ background: "#F8F6F2", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=DM+Sans:wght@300;400&family=DM+Mono:wght@300;400&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      `}</style>

      {!selectedCase && (
        <>
          <CasesHero locale={locale} />
          <BrowseByConcern locale={locale} />
          <FeaturedCases />
          <CaseCollection onCaseClick={setSelectedCase} />
          <WhyItWorked />
          <CaseInsight />
          <GlobalCaseMap />
        </>
      )}

      <AnimatePresence>
        {selectedCase && (
          <CaseDetail
            key={selectedCase}
            data={getCaseData(selectedCase)}
            onClose={() => setSelectedCase(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
