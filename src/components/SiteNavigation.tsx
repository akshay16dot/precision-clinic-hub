import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BrandLockup from "@/components/BrandLockup";

interface NavLink {
  to: string;
  label: string;
  isAnchor?: boolean;
  hash?: string;
}

interface NavItem {
  label: string;
  to?: string;
  links?: NavLink[];
}

const navItems: NavItem[] = [
  {
    label: "Implants",
    links: [
      { to: "/dental-implants-new-jersey", label: "Dental Implants" },
      { to: "/immediate-implant-rehabilitation", label: "Immediate & Same-Day Implants" },
      { to: "/front-tooth-implant-new-jersey", label: "Front Tooth Implants" },
      { to: "/full-arch-implants-new-jersey", label: "All-on-4 & Full Arch" },
      { to: "/all-on-4-cost-new-jersey", label: "All-on-4 Cost in New Jersey" },
      { to: "/all-on-4-vs-all-on-6", label: "All-on-4 vs All-on-6" },
      { to: "/failed-dental-implant-revision", label: "Failed Implants & Revision" },
      { to: "/prosthodontist-vs-oral-surgeon", label: "Which Specialist Do I Need?" },
      { to: "/clinical-cases", label: "Clinical Cases" },
    ],
  },
  {
    label: "Aesthetics",
    links: [
      { to: "/veneers-aesthetic-reconstruction", label: "Porcelain Veneers" },
      { to: "/smile-design", label: "Digital Smile Design" },
      { to: "/front-tooth-implant-new-jersey", label: "Front Tooth Aesthetics" },
      { to: "/teeth-whitening", label: "Teeth Whitening" },
      { to: "/full-mouth-reconstruction-new-jersey", label: "Full Mouth Reconstruction" },
      { to: "/tooth-wear-rehabilitation", label: "Worn Teeth & Bite Reconstruction" },
    ],
  },
  {
    label: "Maxillofacial",
    links: [
      { to: "/maxillofacial-rehabilitation", label: "Maxillofacial Prosthodontics" },
      { to: "/nasal-prosthesis", label: "Nasal Prosthesis" },
      { to: "/auricular-prosthesis", label: "Auricular (Ear) Prosthesis" },
      { to: "/orbital-prosthesis", label: "Orbital (Eye) Prosthesis" },
      { to: "/facial-prosthesis-insurance-coverage", label: "Insurance & Medicare Coverage" },
    ],
  },
  {
    label: "Patients",
    links: [
      { to: "/clinical-assessment", label: "Clinical Self-Assessment" },
      { to: "/testimonials", label: "Patient Testimonials" },
      { to: "/leave-review", label: "Leave a Review" },
      { to: "/patient-questions", label: "Questions Answered" },
      { to: "/virtual-consultation", label: "Virtual Consultation" },
      { to: "/traveling-for-care", label: "Travel from NJ, NYC & Philadelphia" },
      { to: "/patients-traveling-to-hamilton", label: "Hamilton Travel Guide" },
      { to: "/contact", label: "Locations & Appointments" },
    ],
  },
  {
    label: "Education",
    links: [
      { to: "/professional-education", label: "STABLE Academy" },
      { to: "/stable-protocol", label: "The STABLE Protocol™" },
      { to: "/professional-testimonials", label: "Peer Feedback" },
    ],
  },
  {
    label: "About",
    links: [
      { to: "/about", label: "About Dr. Parmar" },
    ],
  },
  {
    label: "Locations",
    to: "/contact",
  },
];

const megaMenuSections: { title: string; links: NavLink[] }[] = [
  {
    title: "Implants",
    links: [
      { to: "/dental-implants-new-jersey", label: "Dental Implants" },
      { to: "/immediate-implant-rehabilitation", label: "Immediate & Same-Day Implants" },
      { to: "/front-tooth-implant-new-jersey", label: "Front Tooth Implants" },
      { to: "/failed-dental-implant-revision", label: "Failed Implants & Revision" },
      { to: "/prosthodontist-vs-oral-surgeon", label: "Which Specialist Do I Need?" },
    ],
  },
  {
    title: "Full Arch",
    links: [
      { to: "/full-arch-implants-new-jersey", label: "All-on-4 & Full-Arch Implants" },
      { to: "/all-on-4-cost-new-jersey", label: "All-on-4 Cost in New Jersey" },
      { to: "/all-on-4-vs-all-on-6", label: "All-on-4 vs All-on-6" },
    ],
  },
  {
    title: "Aesthetics",
    links: [
      { to: "/veneers-aesthetic-reconstruction", label: "Porcelain Veneers" },
      { to: "/smile-design", label: "Digital Smile Design" },
      { to: "/front-tooth-implant-new-jersey", label: "Front Tooth Aesthetics" },
      { to: "/teeth-whitening", label: "Teeth Whitening" },
    ],
  },
  {
    title: "Reconstruction",
    links: [
      { to: "/full-mouth-reconstruction-new-jersey", label: "Full Mouth Reconstruction" },
      { to: "/tooth-wear-rehabilitation", label: "Worn Teeth & Bite Reconstruction" },
      { to: "/clinical-cases", label: "Before & After Cases" },
    ],
  },
  {
    title: "Maxillofacial",
    links: [
      { to: "/maxillofacial-rehabilitation", label: "Maxillofacial Prosthodontics" },
      { to: "/nasal-prosthesis", label: "Nasal Prosthesis" },
      { to: "/auricular-prosthesis", label: "Auricular (Ear) Prosthesis" },
      { to: "/orbital-prosthesis", label: "Orbital (Eye) Prosthesis" },
      { to: "/facial-prosthesis-insurance-coverage", label: "Insurance & Medicare Coverage" },
    ],
  },
  {
    title: "Patients",
    links: [
      { to: "/clinical-assessment", label: "Clinical Self-Assessment" },
      { to: "/virtual-consultation", label: "Virtual Consultation" },
      { to: "/traveling-for-care", label: "Travel from NJ, NYC & Philadelphia" },
      { to: "/patients-traveling-to-hamilton", label: "Hamilton Travel Guide" },
      { to: "/testimonials", label: "Patient Testimonials" },
      { to: "/leave-review", label: "Leave a Review" },
      { to: "/patient-questions", label: "Questions Answered" },
      { to: "/contact", label: "Locations & Appointments" },
    ],
  },
  {
    title: "For Dentists",
    links: [
      { to: "/professional-education", label: "STABLE Academy" },
      { to: "/stable-protocol", label: "The STABLE Protocol™" },
      { to: "/professional-testimonials", label: "Peer Feedback" },
      { to: "/prosthodontist-vs-oral-surgeon", label: "Referral Guidance" },
    ],
  },
  {
    title: "About & Contact",
    links: [
      { to: "/about", label: "About Dr. Parmar" },
      { to: "/about", label: "Treatment Philosophy", hash: "#philosophy" },
      { to: "/contact", label: "Locations" },
    ],
  },
];

const SiteNavigation = ({ dark = false }: { dark?: boolean }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();

  const navText = dark ? "text-white/85 hover:text-white" : "text-navy/80 hover:text-navy";
  const monogramFilter = dark ? "brightness(0) invert(1)" : "brightness(0) saturate(100%) invert(16%) sepia(18%) saturate(1704%) hue-rotate(178deg) brightness(88%) contrast(91%)";

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const handleAnchorClick = (anchor: string) => {
    setMenuOpen(false);
    setActiveDropdown(null);
    if (location.pathname === "/") {
      const el = document.querySelector(anchor);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "/" + anchor;
    }
  };

  const handleDropdownEnter = (label: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(label);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`sticky top-0 z-50 border-b pt-[env(safe-area-inset-top)] ${dark ? "border-white/15 bg-navy text-white" : "border-divider bg-background text-navy"}`}
      >
        <div className="luxury-container relative grid min-h-[76px] grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2 px-3 py-2 sm:px-6 xl:grid-cols-[168px_minmax(0,1fr)_44px] xl:gap-4 xl:px-10">
          <Link
            to="/"
            className="flex justify-start transition-opacity duration-300 hover:opacity-80 xl:hidden"
            aria-label="AP implant monogram, home"
          >
            <img
              src="/ap-implant-mark.svg?v=13"
              alt=""
              aria-hidden="true"
              width="508"
              height="501"
              className="h-9 w-9 object-contain sm:h-10 sm:w-10"
              style={{ filter: monogramFilter }}
            />
          </Link>

          <Link
            to="/"
            className="flex min-w-0 justify-center transition-opacity duration-300 hover:opacity-80 xl:justify-start"
          >
            <BrandLockup inverted={dark} />
          </Link>

          {/* Desktop nav items */}
          <div className="hidden items-center justify-center xl:flex">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.links && handleDropdownEnter(item.label)}
                onMouseLeave={handleDropdownLeave}
              >
                {item.to && !item.links ? (
                  <Link
                    to={item.to}
                    className={`inline-flex items-center leading-none px-2.5 xl:px-3.5 py-2 font-body text-[9px] xl:text-[10.5px] tracking-[0.18em] uppercase transition-colors duration-300 ${navText}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-expanded={activeDropdown === item.label}
                    onClick={() => handleDropdownEnter(item.label)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setActiveDropdown(null);
                    }}
                    className={`inline-flex items-center leading-none px-2.5 xl:px-3.5 py-2 font-body text-[9px] xl:text-[10.5px] tracking-[0.18em] uppercase transition-colors duration-300 ${navText}`}
                  >
                    {item.label}
                  </button>
                )}

                {/* Dropdown */}
                <AnimatePresence>
                  {item.links && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.2 }}
                      className={`absolute top-full mt-1 w-[260px] max-h-[calc(100dvh-6rem)] overflow-y-auto bg-background border border-border/60 rounded-sm shadow-lg z-[70] py-4 px-1 ${item.label === "About" ? "right-0" : "left-0"}`}
                    >
                      {item.links.map((link) =>
                        link.isAnchor ? (
                          <button
                            key={link.label}
                            onClick={() => handleAnchorClick(link.to.replace("/", ""))}
                            className="block w-full text-left px-5 py-3 font-body text-[11px] tracking-[0.15em] uppercase text-navy/70 hover:text-navy hover:bg-muted/40 transition-colors duration-200"
                          >
                            {link.label}
                          </button>
                        ) : (
                          <Link
                            key={link.label}
                            to={link.to + (link.hash || "")}
                            className="block px-5 py-3 font-body text-[11px] tracking-[0.15em] uppercase text-navy/70 hover:text-navy hover:bg-muted/40 transition-colors duration-200"
                          >
                            {link.label}
                          </Link>
                        )
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Desktop signature mark, deliberately separated from the wordmark. */}
          <Link
            to="/"
            className="hidden justify-end transition-opacity duration-300 hover:opacity-80 xl:flex"
            aria-label="AP implant monogram, home"
          >
            <img
              src="/ap-implant-mark.svg?v=13"
              alt=""
              aria-hidden="true"
              width="508"
              height="501"
              className="h-10 w-10 object-contain xl:h-11 xl:w-11"
              style={{ filter: monogramFilter }}
            />
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`justify-self-end grid h-11 w-11 place-items-center rounded-sm xl:hidden ${navText}`}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} strokeWidth={1.2} /> : <Menu size={24} strokeWidth={1.2} />}
          </button>
        </div>
      </nav>

      {/* Full overlay mega menu with brighter navy */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-x-0 top-0 z-[60] flex h-[100dvh] flex-col pt-[env(safe-area-inset-top)]"
            style={{ backgroundColor: "hsl(220 36% 26% / 0.98)" }}
          >
            {/* Close button */}
            <div className="luxury-container flex w-full shrink-0 justify-end pt-3 px-6 md:px-10">
              <button
                onClick={() => setMenuOpen(false)}
                className="p-3 -mr-3 text-primary-foreground/60 hover:text-primary-foreground transition-all duration-300 hover:bg-primary-foreground/8 rounded-sm"
                aria-label="Close menu"
              >
                <X size={24} strokeWidth={1.2} />
              </button>
            </div>

            {/* Menu content */}
            <div className="luxury-container w-full min-h-0 flex-1 overflow-y-auto px-6 md:px-10 pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                {megaMenuSections.map((section, si) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + si * 0.06, duration: 0.5, ease: "easeOut" }}
                  >
                    <p className="font-body text-[10px] tracking-[0.25em] uppercase text-primary-foreground/45 mb-7">
                      {section.title}
                    </p>
                    <div className="space-y-4 sm:space-y-5">
                      {section.links.map((link) =>
                        link.isAnchor ? (
                          <button
                            key={link.label}
                            onClick={() => handleAnchorClick(link.to.replace("/", ""))}
                            className="block font-body text-[12px] sm:text-[13px] tracking-[0.02em] text-primary-foreground/75 hover:text-primary-foreground transition-colors duration-300 min-h-[44px] flex items-center"
                          >
                            {link.label}
                          </button>
                        ) : (
                          <Link
                            key={link.label}
                            to={link.to + (link.hash || "")}
                            onClick={() => setMenuOpen(false)}
                            className="block font-body text-[12px] sm:text-[13px] tracking-[0.02em] text-primary-foreground/75 hover:text-primary-foreground transition-colors duration-300 min-h-[44px] flex items-center"
                          >
                            {link.label}
                          </Link>
                        )
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom line */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.4 }}
                className="mt-24 pt-6 border-t border-primary-foreground/12"
              >
                <p className="font-body text-[10px] tracking-[0.15em] uppercase text-primary-foreground/45">
                  Board-Certified Prosthodontist · New Jersey
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SiteNavigation;
