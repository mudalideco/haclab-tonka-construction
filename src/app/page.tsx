import { Header } from "@/components/sections/01-Header";
import { Hero } from "@/components/sections/02-Hero";
import { StatsBar } from "@/components/sections/03-StatsBar";
import { ServicesSection } from "@/components/sections/04-Services";
import { MetalWorksSection } from "@/components/sections/05-MetalWorks";
import { ProjectsSection } from "@/components/sections/06-Projects";
import { WhyTonkaSection } from "@/components/sections/07-WhyTonka";
import { AboutSection } from "@/components/sections/08-About";
import { ProcessSection } from "@/components/sections/09-Process";
import { ServiceAreasSection } from "@/components/sections/10-ServiceAreas";
import { TestimonialsSection } from "@/components/sections/11-Testimonials";
import { PartnersSection } from "@/components/sections/12-Partners";
import { FAQSection } from "@/components/sections/13-FAQ";
import { BlogSection } from "@/components/sections/14-Blog";
import { EmergencyCTASection } from "@/components/sections/15-EmergencyCTA";
import { LocationSection } from "@/components/sections/16-Location";
import { ContactFormSection } from "@/components/sections/17-ContactForm";
import { Footer } from "@/components/sections/18-Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <ServicesSection />
        <MetalWorksSection />
        <ProjectsSection />
        <WhyTonkaSection />
        <AboutSection />
        <ProcessSection />
        <ServiceAreasSection />
        <TestimonialsSection />
        <PartnersSection />
        <FAQSection />
        <BlogSection />
        <EmergencyCTASection />
        <LocationSection />
        <ContactFormSection />
      </main>
      <Footer />
    </>
  );
}
