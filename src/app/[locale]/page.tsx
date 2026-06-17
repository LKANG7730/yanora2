import { HeroSection } from '@/components/home/HeroSection';
import { PainSection } from '@/components/home/PainSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { FaceIntelligenceSection } from '@/components/home/FaceIntelligenceSection';
import { ComparisonSection } from '@/components/home/ComparisonSection';
import { CaseSection } from '@/components/home/CaseSection';
import { JourneySection } from '@/components/home/JourneySection';
import { TrustSection } from '@/components/home/TrustSection';
import { CTASection } from '@/components/home/CTASection';
import { Footer } from '@/components/home/Footer';

export default async function HomePage() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Inter:wght@200;300;400;500&family=Noto+Serif+SC:wght@300;400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #F8F6F2; color: #17211D; font-family: 'Inter', sans-serif; font-weight: 300; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
        ::selection { background: rgba(47,111,100,0.18); color: #17211D; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #F8F6F2; }
        ::-webkit-scrollbar-thumb { background: rgba(47,111,100,0.3); border-radius: 2px; }
        h1, h2, h3 { font-weight: 400; line-height: 1.3; }
        a { color: inherit; }
        img { display: block; max-width: 100%; }
      `}</style>

      <div style={{ background: "#F8F6F2", overflowX: "hidden" }}>
        <HeroSection />
        <PainSection />
        <PhilosophySection />
        <FaceIntelligenceSection />
        <ComparisonSection />
        <CaseSection />
        <JourneySection />
        <TrustSection />
        <CTASection />
        <Footer />
      </div>
    </>
  );
}
