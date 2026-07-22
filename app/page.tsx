import Header from "@/components/sections/Header";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import FeatureGrid from "@/components/sections/FeatureGrid";
import ToolsCarousel from "@/components/sections/ToolsCarousel";
import TemplateShowcase from "@/components/sections/TemplateShowcase";
import DomainSearch from "@/components/sections/DomainSearch";
import ClientGallery from "@/components/sections/ClientGallery";
import HowItWorks from "@/components/sections/HowItWorks";
import Faq from "@/components/sections/Faq";
import Support from "@/components/sections/Support";
import FinalCta from "@/components/sections/FinalCta";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <FeatureGrid />
        <ToolsCarousel />
        <TemplateShowcase />
        <DomainSearch />
        <ClientGallery />
        <HowItWorks />
        <Faq />
        <Support />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
