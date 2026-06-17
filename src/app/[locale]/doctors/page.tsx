import { HeroSection } from "@/components/doctors/HeroSection";
import { PhilosophySection } from "@/components/doctors/PhilosophySection";
import { MultiDoctorSection } from "@/components/doctors/MultiDoctorSection";
import { HospitalSection } from "@/components/doctors/HospitalSection";
import { AcademicSection } from "@/components/doctors/AcademicSection";
import { GlobalSection } from "@/components/doctors/GlobalSection";
import { JourneySection } from "@/components/doctors/JourneySection";
import { NumbersSection } from "@/components/doctors/NumbersSection";
import { CTASection } from "@/components/doctors/CTASection";

export default function DoctorsPage() {
  return (
    <main>
      <HeroSection />
      <PhilosophySection />
      <MultiDoctorSection />
      <HospitalSection />
      <AcademicSection />
      <GlobalSection />
      <JourneySection />
      <NumbersSection />
      <CTASection />
    </main>
  );
}
