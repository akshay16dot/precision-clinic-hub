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
    title: "Dental Implants & All-on-4 in Hamilton, NJ | Dr. Akshay Parmar, Prosthodontist",
    description: "Board-certified prosthodontist providing dental implants, All-on-4 and All-on-X full-arch rehabilitation, porcelain veneers, full-mouth reconstruction and maxillofacial prosthetics in Hamilton Township, New Jersey.",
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
