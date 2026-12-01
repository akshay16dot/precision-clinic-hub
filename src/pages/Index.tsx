import GoogleReviewSection from "@/components/GoogleReviewSection";
import SiteNavigation from "@/components/SiteNavigation";
import HeroSection from "@/components/HeroSection";
import CredentialStrip from "@/components/CredentialStrip";
import HowItWorks from "@/components/HowItWorks";
import MaxfacStrip from "@/components/MaxfacStrip";
import AuthoritySection from "@/components/AuthoritySection";
import ServicesSection from "@/components/ServicesSection";
import GallerySection from "@/components/GallerySection";
import CTASection from "@/components/CTASection";
import FooterSection from "@/components/FooterSection";
import RegionalReach from "@/components/RegionalReach";
import LocationsSection from "@/components/LocationsSection";
import { usePageSEO } from "@/hooks/usePageSEO";

const Index = () => {
  usePageSEO({
    title: "Dr. Akshay Parmar | Prosthodontist in Hamilton & Jersey City, NJ",
    description: "Board-certified prosthodontist providing dental implants, All-on-4 and All-on-X full-arch rehabilitation, porcelain veneers, full-mouth reconstruction and maxillofacial prosthetics in Hamilton Township, New Jersey.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />
      <HeroSection />
      <CredentialStrip />
      <LocationsSection />
      <ServicesSection />
      <GallerySection />
      <MaxfacStrip />
      <AuthoritySection />
      <HowItWorks />
      <GoogleReviewSection />
      <CTASection />
      <RegionalReach />
      <FooterSection />
    </main>
  );
};

export default Index;
