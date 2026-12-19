import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { usePageSEO } from "@/hooks/usePageSEO";
import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import { practiceLocations } from "@/data/practiceLocations";

export default function ReferPatient() {
  usePageSEO({
    path: "/refer-a-patient",
    title: "Refer a Patient | Maxillofacial Prosthetics | Hamilton, NJ",
    description: "Refer to Dr. Akshay Parmar in Hamilton, NJ for oral and facial prostheses, cancer rehabilitation or advanced implant care. Call for secure transfer instructions.",
  });
  const office = practiceLocations[0];
  return <main className="bg-background text-navy">
    <SiteNavigation />
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10 lg:py-16">
        <p className="font-body text-xs uppercase tracking-[0.16em] text-gold">Hamilton, NJ · For clinicians</p>
        <h1 className="mt-4 font-display text-5xl font-light leading-tight sm:text-7xl">Refer a <em className="text-gold">Patient</em></h1>
        <p className="mt-5 max-w-2xl font-body leading-relaxed text-white/90">Dentists, surgeons and oncology teams can call Dr. Akshay Parmar’s office to coordinate prosthodontic care. If surgery is scheduled, please mention the date when you call.</p>
        <a className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-sm bg-moss px-5 font-body font-semibold text-navy" href={office.telephone}><Phone size={17} aria-hidden />Call {office.phone}</a>
        <p className="mt-5 max-w-2xl font-body text-sm leading-relaxed text-white/85">Ask for secure instructions before sending records or scans. Please keep patient information out of website forms, ordinary email and social media messages.</p>
      </div>
    </section>
    <section className="mx-auto grid max-w-5xl gap-9 px-6 py-12 sm:px-10 md:grid-cols-2">
      <div>
        <h2 className="font-display text-3xl leading-tight">Maxillofacial prosthetics and cancer rehabilitation</h2>
        <p className="my-4 font-body leading-relaxed">Call before or after head and neck surgery to discuss an obturator, a facial prosthesis or dental rehabilitation. For an existing prosthesis, let us know if an adjustment or follow-up is needed.</p>
        <Link className="font-body text-sm underline underline-offset-4" to="/maxillofacial-rehabilitation/">Explore oral and facial prosthetics</Link>
      </div>
      <div>
        <h2 className="font-display text-3xl leading-tight">Advanced Implants and reconstruction</h2>
        <p className="my-4 font-body leading-relaxed">For an immediate implant evaluation, full-arch reconstruction or a second opinion on an existing implant, tell us what you would like assessed and which care will continue with your office.</p>
        <Link className="font-body text-sm underline underline-offset-4" to="/dental-implants-new-jersey/">Explore implant surgery and restoration</Link>
      </div>
      <div className="border-t border-divider pt-6 font-body leading-relaxed md:col-span-2">
        <p>Dr. Akshay Parmar · Board-certified prosthodontist</p>
        <p>{office.address}, {office.locality}</p>
        <p className="mt-3 text-sm">Specialist consultations are paid visits. Please call to confirm fees and availability.</p>
      </div>
    </section>
    <PageFooter />
  </main>;
}
