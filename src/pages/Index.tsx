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
    description: "Routine dental exams, implants, full-mouth reconstruction and maxillofacial care in Hamilton, NJ with board-certified prosthodontist Dr. Akshay Parmar and team.",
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
