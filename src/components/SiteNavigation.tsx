import { Link, useLocation } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, Phone, X } from "lucide-react";

import BrandLockup from "@/components/BrandLockup";
import MerakiMark from "@/components/MerakiMark";
import { practiceLocations } from "@/data/practiceLocations";

const hamilton = practiceLocations[0];

const groups = [
  ["General Dentistry", [
    ["Dental Exams & Cleanings", "dental-exams-hamilton-nj"],
    ["Teeth Cleaning & Prevention", "preventive-dental-care-hamilton-nj"],
    ["Tooth-Colored Fillings", "tooth-colored-fillings-hamilton-nj"],
    ["Your First Visit", "new-patients-hamilton-nj"],
  ]],
  ["Advanced Implants", [
    ["Implant Surgery & Restoration", "dental-implants-new-jersey"],
    ["Immediate & Same-Day Implants", "immediate-implant-rehabilitation"],
    ["Front Tooth Implants", "front-tooth-implant-new-jersey"],
    ["All-on-4 & All-on-X", "full-arch-implants-new-jersey"],
    ["All-on-4 Costs", "all-on-4-cost-new-jersey"],
    ["All-on-4 vs All-on-6", "all-on-4-vs-all-on-6"],
    ["Implant & Full-Arch Repairs", "implant-restoration-hamilton-nj"],
    ["Failed Implants & Revision", "failed-dental-implant-revision"],
    ["Choosing a Specialist", "prosthodontist-vs-oral-surgeon"],
  ]],
  ["Restorative Dentistry", [
    ["Crowns & Bridges", "dental-crowns-bridges-hamilton-nj"],
    ["Worn Teeth & Bite Restoration", "tooth-wear-rehabilitation"],
    ["Full-Mouth Rehabilitation", "full-mouth-reconstruction-new-jersey"],
    ["Existing Work & Second Opinions", "dental-second-opinion-hamilton-nj"],
  ]],
  ["Aesthetic Dentistry", [
    ["Porcelain Veneers", "veneers-aesthetic-reconstruction"],
    ["Digital Smile Design", "smile-design"],
    ["Teeth Whitening", "teeth-whitening"],
  ]],
  ["Maxillofacial Prosthetics", [
    ["Refer a Patient", "refer-a-patient"],
    ["Oral & Facial Prostheses", "maxillofacial-rehabilitation"],
    ["Nasal Prosthesis", "nasal-prosthesis"],
    ["Ear Prosthesis", "auricular-prosthesis"],
    ["Orbital Prosthesis", "orbital-prosthesis"],
    ["Insurance & Medicare Coverage", "facial-prosthesis-insurance-coverage"],
  ]],
  ["Our Practice", [
    ["Meet Dr. Parmar", "about"],
    ["Clinical Gallery", "clinical-cases"],
    ["Patient Reviews", "testimonials"],
    ["Hamilton Office & Directions", "locations/hamilton"],
    ["Professional Education", "professional-education"],
    ["Leave a Review", "leave-review"],
  ]],
  ["New Patients", [
    ["Plan Your First Visit", "new-patients-hamilton-nj"],
    ["Choose Your Appointment", "contact"],
    ["Existing Work & Second Opinions", "dental-second-opinion-hamilton-nj"],
    ["Patient Questions", "patient-questions"],
    ["Virtual Consultation", "virtual-consultation"],
    ["Clinical Self-Assessment", "clinical-assessment"],
    ["Traveling for Care", "traveling-for-care"],
    ["Hamilton Travel Guide", "patients-traveling-to-hamilton"],
  ]],
] as const;

function CareMenu({mobile = false, onSelect}: {mobile?: boolean; onSelect: () => void}) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const closeOutside = (event: Event) => {
      if (!host.current?.contains(event.target as Node)) {
        host.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(el => el.open = false);
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, []);
  return <div ref={host} className={mobile ? "divide-y divide-white/20" : "mx-auto hidden max-w-[1400px] justify-between gap-2 px-10 xl:flex"}>
    {groups.map(([group, links],index) => (
      <details key={group} className="group relative [&:not([open])>div]:hidden" name={mobile ? "mobile-care" : "desktop-care"}
        onKeyDown={e=>{
          if(e.key==="Escape" && e.currentTarget.open) {
            e.preventDefault();
            e.currentTarget.open=false;
            e.currentTarget.querySelector("summary")?.focus();
          }
        }}>
        <summary className={`flex cursor-pointer list-none items-center justify-between gap-1.5 [&::-webkit-details-marker]:hidden ${mobile ? "min-h-14 font-display text-2xl" : "min-h-12 whitespace-nowrap font-body text-[14px] font-medium hover:underline underline-offset-4"}`}>
          {group}<ChevronDown aria-hidden className="shrink-0 transition-transform group-open:rotate-180" size={mobile ? 18 : 14} />
        </summary>
        <div className={mobile ? "pb-3 pl-3" : `absolute top-full z-50 max-h-[calc(100dvh-9rem)] w-[272px] overflow-y-auto rounded-b-sm border border-divider bg-background px-2 py-2 text-navy shadow-lg ${index>4?"right-0":"left-0"}`}>
          {links.map(([name,path]) => (
            <Link key={path} to={"/"+path+"/"} onClick={e=>{ e.currentTarget.closest("details")?.removeAttribute("open"); onSelect(); }}
              className={`flex min-h-11 items-center px-3 py-2 font-body text-sm ${mobile ? "text-white/90 hover:underline" : "hover:bg-muted focus:bg-muted"}`}>
              {name}
            </Link>
          ))}
        </div>
      </details>
    ))}
  </div>;
}

const SiteNavigation = ({ dark = true }: { dark?: boolean }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const mobileMenu = useRef<HTMLDialogElement>(null);

  const navText = dark ? "text-white/85 hover:text-white" : "text-navy/80 hover:text-navy";

  useEffect(() => {
    mobileMenu.current?.close();
  }, [location.pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const returnToVisitChoices = () => {
    if (/^\/contact\/?$/.test(location.pathname)) window.scrollTo(0, 0);
  };

  return (
    <>
      <nav
        aria-label="Main navigation"
        className={`sticky top-0 z-50 border-b pt-[env(safe-area-inset-top)] ${dark ? "border-white/15 bg-navy text-white" : "border-divider bg-background text-navy"}`}
      >
        <div className="mx-auto max-w-[1400px] relative grid min-h-[76px] grid-cols-[44px_minmax(0,1fr)_44px] items-center gap-2 px-3 py-2 sm:px-6 xl:grid-cols-[380px_minmax(0,1fr)_auto] xl:gap-8 xl:px-10">
          <Link
            to="/"
            className="flex justify-start transition-opacity duration-300 hover:opacity-80 xl:hidden"
            aria-label="Meraki, home"
          >
            <MerakiMark inverted={dark} animate className="h-10 w-auto" />
          </Link>

          <Link
            to="/"
            className="flex min-w-0 justify-center transition-opacity duration-300 hover:opacity-80 xl:justify-start"
          >
            <BrandLockup inverted={dark} />
          </Link>

          <Link to="/locations/hamilton/" className={`hidden justify-self-end text-sm underline-offset-4 hover:underline xl:block ${navText}`}>
            Hamilton, NJ · 1544 Kuser Road, Suite C3
          </Link>
          {/* Desktop phone and signature mark. */}
          <div className="hidden items-center justify-end gap-5 xl:flex">
          <a
            href={hamilton.telephone}
            className={`inline-flex items-center gap-2 whitespace-nowrap font-body text-sm font-medium ${dark ? "text-white" : "text-navy"} hover:underline underline-offset-4`}
          >
            <Phone aria-hidden="true" size={15} strokeWidth={1.8} />
            {hamilton.phone}
          </a>
          <Link to="/contact/" onClick={returnToVisitChoices} className="inline-flex min-h-11 items-center rounded-sm bg-moss px-5 font-body text-sm font-semibold text-navy hover:brightness-95">
            Appointments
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
        <div className={dark ? "hidden border-t border-white/15 xl:block" : "hidden border-t border-divider xl:block"}>
          <CareMenu onSelect={()=>window.scrollTo(0,0)} />
        </div>
      </nav>

      {/* Phone and tablet: call or book from anywhere on the page. */}
      {location.pathname.replace(/\/$/, "") !== "/contact" && (
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-divider bg-background px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] xl:hidden">
        <a href={hamilton.telephone} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-navy font-body text-sm font-medium text-navy">
          <Phone aria-hidden="true" size={16} strokeWidth={1.8} />
          <span className="hidden min-[370px]:inline">Call</span> {hamilton.phone}
        </a>
        <Link to="/contact/" onClick={returnToVisitChoices} className="inline-flex min-h-12 items-center justify-center rounded-sm bg-moss px-1 text-center font-body text-xs min-[390px]:text-sm font-semibold text-navy">
          Appointments
        </Link>
      </div>
      )}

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
              <CareMenu mobile onSelect={()=>mobileMenu.current?.close()} />
              <Link to="/contact/" onClick={() => mobileMenu.current?.close()} className="mt-6 flex min-h-12 items-center justify-center rounded-sm bg-moss text-sm font-semibold text-navy">Choose an appointment</Link>
              <Link to="/locations/hamilton/" onClick={() => mobileMenu.current?.close()} className="flex min-h-14 items-center justify-center font-body text-sm underline underline-offset-4">Hamilton office &amp; directions</Link>
            </nav>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default SiteNavigation;
