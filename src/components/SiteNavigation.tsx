import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import BrandLockup from "@/components/BrandLockup";
import { practiceLocations } from "@/data/practiceLocations";

const hamilton = practiceLocations[0];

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

const navItems = [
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
] satisfies NavItem[];

const [implants, aesthetics, maxillofacial, patients] = navItems;

const mobileTreatmentGroups = [
  { title: "Implants and full-arch treatment", links: implants.links?.filter(({ to }) => to !== "/clinical-cases") ?? [] },
  { title: "Smile and bite restoration", links: aesthetics.links ?? [] },
  { title: "Oral and facial prosthetics", links: maxillofacial.links ?? [] },
];

const mobileQuickLinks = [
  { to: "/clinical-cases/#featured-cases", label: "Before & After" },
  { to: "/patient-questions", label: "Patient Questions" },
  { to: "/contact", label: "Locations" },
];

const mobileResources = patients.links?.filter(({ to }) => to !== "/patient-questions" && to !== "/contact") ?? [];

const SiteNavigation = ({ dark = false }: { dark?: boolean }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const dropdownTimeout = useRef<NodeJS.Timeout | null>(null);
  const location = useLocation();
  const mobileMenu = useRef<HTMLDialogElement>(null);

  const navText = dark ? "text-white/85 hover:text-white" : "text-navy/80 hover:text-navy";
  const monogramFilter = dark ? "brightness(0) invert(1)" : "brightness(0) saturate(100%) invert(16%) sepia(18%) saturate(1704%) hue-rotate(178deg) brightness(88%) contrast(91%)";

  useEffect(() => {
    mobileMenu.current?.close();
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
        <div className="luxury-container relative grid min-h-[76px] grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2 px-3 py-2 sm:px-6 xl:grid-cols-[168px_minmax(0,1fr)_auto] xl:gap-4 xl:px-10">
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
            {navItems.map((item: NavItem) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.links && handleDropdownEnter(item.label)}
                onMouseLeave={handleDropdownLeave}
              >
                {item.to && !item.links ? (
                  <Link
                    to={item.to}
                    className={`inline-flex items-center leading-none px-2.5 xl:px-3.5 py-2 font-body text-xs xl:text-xs tracking-[0.08em] uppercase transition-colors duration-300 ${navText}`}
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
                    className={`inline-flex items-center leading-none px-2.5 xl:px-3.5 py-2 font-body text-xs xl:text-xs tracking-[0.08em] uppercase transition-colors duration-300 ${navText}`}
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
                            className="block w-full text-left px-5 py-3 font-body text-xs tracking-[0.08em] uppercase text-navy/85 hover:text-navy hover:bg-muted/40 transition-colors duration-200"
                          >
                            {link.label}
                          </button>
                        ) : (
                          <Link
                            key={link.label}
                            to={link.to + (link.hash || "")}
                            className="block px-5 py-3 font-body text-xs tracking-[0.08em] uppercase text-navy/85 hover:text-navy hover:bg-muted/40 transition-colors duration-200"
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

          {/* Desktop phone and signature mark. */}
          <div className="hidden items-center justify-end gap-5 xl:flex">
          <a
            href={hamilton.telephone}
            className={`inline-flex items-center gap-2 whitespace-nowrap font-body text-sm font-medium ${dark ? "text-white" : "text-navy"} hover:underline underline-offset-4`}
          >
            <Phone aria-hidden="true" size={15} strokeWidth={1.8} />
            {hamilton.phone}
          </a>
          <Link
            to="/"
            className="flex justify-end transition-opacity duration-300 hover:opacity-80"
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
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => {
              mobileMenu.current?.showModal();
              setMenuOpen(true);
            }}
            className={`justify-self-end grid h-11 w-11 place-items-center rounded-sm xl:hidden ${navText}`}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            aria-controls="mobile-site-menu"
          >
            <Menu size={24} strokeWidth={1.6} />
          </button>
        </div>
      </nav>

      {/* Phone and tablet: call or book from anywhere on the page. */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-divider bg-background/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur xl:hidden">
        <a href={hamilton.telephone} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-navy font-body text-sm font-medium text-navy">
          <Phone aria-hidden="true" size={16} strokeWidth={1.8} />
          Call {hamilton.phone}
        </a>
        <Link to="/contact" className="inline-flex min-h-12 items-center justify-center rounded-sm bg-navy font-body text-sm font-medium text-primary-foreground">
          Book a consultation
        </Link>
      </div>

      <dialog
        ref={mobileMenu}
        id="mobile-site-menu"
        aria-labelledby="mobile-menu-heading"
        onClose={(event) => {
          event.currentTarget.querySelectorAll<HTMLDetailsElement>("details[open]").forEach((group) => { group.open = false; });
          setMenuOpen(false);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-navy p-0 text-white"
      >
        <div className="flex h-full flex-col pt-[env(safe-area-inset-top)]">
          <div className="flex shrink-0 items-center justify-between border-b border-white/15 px-5 py-3 sm:px-8">
            <h2 id="mobile-menu-heading" className="font-display text-2xl">Menu</h2>
            <button
              type="button"
              onClick={() => mobileMenu.current?.close()}
              className="grid h-11 w-11 place-items-center rounded-sm hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={1.6} />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-4 sm:px-8">
            <nav aria-label="Mobile navigation" className="mx-auto max-w-xl divide-y divide-white/15">
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between py-3 font-display text-2xl leading-tight [&::-webkit-details-marker]:hidden">
                  Treatments
                  <ChevronDown aria-hidden="true" className="h-5 w-5 group-open:rotate-180" />
                </summary>
                <div className="space-y-5 pb-5 pl-3">
                  {mobileTreatmentGroups.map(({ title, links }) => (
                    <div key={title}>
                      <h3 className="mb-1 font-body text-sm font-medium text-white">{title}</h3>
                      {links.map(({ to, label }) => (
                        <Link key={to} to={to} onClick={() => mobileMenu.current?.close()} className="flex min-h-11 items-center py-2 font-body text-sm text-white/85 underline-offset-4 hover:underline">
                          {label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </details>
              {mobileQuickLinks.map(({ to, label }) => {
                const className = "flex min-h-14 items-center py-3 font-display text-2xl leading-tight underline-offset-4 hover:underline";
                const closeMenu = () => mobileMenu.current?.close();
                return to.includes("#") ? (
                  <a key={to} href={to} onClick={closeMenu} className={className}>{label}</a>
                ) : (
                  <Link key={to} to={to} onClick={closeMenu} className={className}>{label}</Link>
                );
              })}
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between py-3 font-body text-sm [&::-webkit-details-marker]:hidden">
                  More patient resources
                  <ChevronDown aria-hidden="true" className="h-4 w-4 group-open:rotate-180" />
                </summary>
                <div className="pb-3 pl-3">
                  {mobileResources.map(({ to, label }) => (
                    <Link key={to} to={to} onClick={() => mobileMenu.current?.close()} className="flex min-h-11 items-center py-2 font-body text-sm text-white/85 underline-offset-4 hover:underline">
                      {label}
                    </Link>
                  ))}
                </div>
              </details>
              <Link to="/about" onClick={() => mobileMenu.current?.close()} className="flex min-h-12 items-center font-body text-sm underline-offset-4 hover:underline">
                About Dr. Parmar
              </Link>
              <Link to="/professional-education" onClick={() => mobileMenu.current?.close()} className="flex min-h-12 items-center font-body text-sm underline-offset-4 hover:underline">
                Professional Education
              </Link>
            </nav>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default SiteNavigation;
