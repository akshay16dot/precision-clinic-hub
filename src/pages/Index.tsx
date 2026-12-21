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
    description: "Book a dental exam in Hamilton, NJ, or see Dr. Akshay Parmar for Advanced Implants, All-on-4, veneers, second opinions and maxillofacial prosthetics.",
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
