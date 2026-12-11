import { ApproachSection } from "@/components/home/ApproachSection";
import { ContactSection } from "@/components/home/ContactSection";
import { EducationSection } from "@/components/home/EducationSection";
import { Hero } from "@/components/home/Hero";
import { ProjectsSection } from "@/components/home/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ApproachSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
