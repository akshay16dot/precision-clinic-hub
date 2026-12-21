import { Link } from "react-router-dom";
import BrandLockup from "@/components/BrandLockup";
import InstagramLinks from "@/components/InstagramLinks";

const professionalLinks = [
  {
    name: "Decoded Weekly",
    description: "Professional Newsletter",
    url: "https://substack.com/@decodedweekly",
  },
];

const PageFooter = () => {
  return (
    <footer className="py-12 md:py-16 px-6 md:px-8 bg-navy">
      <div className="luxury-container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 items-start">
          {/* Logo & Contact */}
          <div className="text-center md:text-left">
            <Link to="/" className="inline-flex mb-6">
              <BrandLockup inverted size="footer" />
            </Link>
            <p className="font-body text-xs tracking-[0.12em] uppercase text-primary-foreground/85 mb-3">
              Board-Certified Prosthodontist
            </p>
            <a
              href="mailto:drparmardds@gmail.com"
              className="block font-body text-sm text-primary-foreground/85 font-light hover:text-primary-foreground transition-colors mb-3"
            >
              drparmardds@gmail.com
            </a>
            <div className="font-body text-xs text-primary-foreground/75 space-y-3 leading-relaxed">
              <p>Dr. Akshay Parmar · 1544 Kuser Road, Suite C3, Hamilton, NJ 08619<br /><a href="tel:+16095851616" className="underline">(609) 585-1616</a> · <Link to="/locations/hamilton/" className="underline">Location details</Link></p>
              <p><Link className="underline" to="/new-patients-hamilton-nj/">New patients</Link> · <Link className="underline" to="/dental-exams-hamilton-nj/">Exams &amp; cleanings</Link></p>
              <p className="italic text-primary-foreground/60">Considering CareCredit or Cherry? Call to confirm current availability before applying.</p>
            </div>
            <div className="mx-auto mt-6 max-w-md text-left md:mx-0">
              <p className="mb-3 font-body text-xs uppercase tracking-[0.12em] text-primary-foreground/85">Follow on Instagram</p>
              <InstagramLinks onDark />
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-2.5">
            <p className="font-body text-xs tracking-[0.12em] uppercase text-primary-foreground/85 mb-4">
              Explore
            </p>
            <Link to="/dental-implants-new-jersey" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">Advanced Implants</Link>
            <Link to="/full-arch-implants-new-jersey" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">Full-Arch Rehabilitation</Link>
            <Link to="/veneers-aesthetic-reconstruction/" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">Aesthetic Dentistry</Link>
            <Link to="/maxillofacial-rehabilitation" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">Maxillofacial Rehabilitation</Link>
            <Link to="/refer-a-patient/" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">Refer a Patient</Link>
            <Link to="/traveling-for-care" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">Travel from NJ, NYC, PA &amp; Maryland</Link>
            <Link to="/professional-education" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">STABLE Academy</Link>
            <Link to="/testimonials/" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground">Patient Reviews</Link>
            <Link to="/about" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">About</Link>
            <Link to="/contact/" className="block font-body text-xs text-primary-foreground/85 hover:text-primary-foreground tracking-wide transition-colors">Hamilton office &amp; appointments</Link>
          </div>

          {/* Professional Links */}
          <div>
            <p className="font-body text-xs tracking-[0.12em] uppercase text-primary-foreground/85 mb-4">
              Professional Platforms
            </p>
            <div className="space-y-4">
              {professionalLinks.map((link, i) => (
                <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="block group">
                  <p className="font-body text-xs text-primary-foreground/85 group-hover:text-primary-foreground tracking-wide transition-colors">{link.name}</p>
                  <p className="font-body text-xs text-primary-foreground/85 mt-0.5">{link.description}</p>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-primary-foreground/15">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2">
            <p className="font-body text-xs text-primary-foreground/85 tracking-wide">© {new Date().getFullYear()} Meraki Prosthodontics · Dr. Akshay Parmar, Prosthodontist</p>
            <p className="font-body text-xs text-primary-foreground/85">Clinical photographs are original images of our own patients. Individual results differ.</p>
            <p className="font-body text-xs text-primary-foreground/85">All rights reserved.</p>
          </div>
          <p className="mt-3 font-body text-xs leading-relaxed text-primary-foreground/80">Meraki Prosthodontics is a registered alternate name of House of Prosthodontics LLC.</p>
        </div>
      </div>
    </footer>
  );
};

export default PageFooter;
