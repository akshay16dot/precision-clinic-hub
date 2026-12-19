import GoogleReviewSection from "@/components/GoogleReviewSection";
import SiteNavigation from "@/components/SiteNavigation";
import HeroSection from "@/components/HeroSection";
import CredentialStrip from "@/components/CredentialStrip";
import QuoteBand from "@/components/QuoteBand";
import MaxfacStrip from "@/components/MaxfacStrip";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import FooterSection from "@/components/FooterSection";
import LocationsSection from "@/components/LocationsSection";
import { usePageSEO } from "@/hooks/usePageSEO";

const Index = () => {
  usePageSEO({
    title: "Meraki | Dr. Akshay Parmar, Prosthodontist in Hamilton, NJ",
    description: "Dental exams, advanced implants, full-arch reconstruction and maxillofacial prosthetics after cancer treatment with Dr. Akshay Parmar in Hamilton, NJ.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />
      <HeroSection />
      <MaxfacStrip />
      <QuoteBand />
      <GoogleReviewSection limit={2} />
      <ServicesSection />
      <GallerySection />
      <CredentialStrip />
      <LocationsSection />
      <FooterSection />
    </main>
  );
};

export default Index;
