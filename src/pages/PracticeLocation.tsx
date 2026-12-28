import { Link } from "react-router-dom";
import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import { practiceLocations, type LocationSlug } from "@/data/practiceLocations";
import { usePageSEO } from "@/hooks/usePageSEO";
const treatments = [
  { name: "All-on-4 and All-on-X", to: "/full-arch-implants-new-jersey", description: "Explore fixed teeth for an entire upper or lower arch.", caseTo: "/clinical-case/full-arch-implant-reconstruction", caseLabel: "See a full-arch case" },
  { name: "Advanced Implants", to: "/dental-implants-new-jersey", description: "Replace a missing tooth or use implants to stabilize a denture.", caseTo: "/clinical-case/implant-overdenture", caseLabel: "See an implant denture case" },
  { name: "Porcelain veneers", to: "/veneers-aesthetic-reconstruction", description: "Discuss options for changing the shape or color of your front teeth.", caseTo: "/clinical-cases#veneers-crowns-intrinsic-staining", caseLabel: "See a veneers and crowns case" },
];

export default function PracticeLocation({ slug }: { slug: LocationSlug }) {
 const location = practiceLocations.find(item => item.slug === slug)!;
 usePageSEO({ title: `Dental Exams & Prosthodontics in ${location.city}, NJ | Meraki`, description: `Call ${location.phone} for a dental exam or a paid specialist visit with Dr. Akshay Parmar at ${location.address}, ${location.city}, NJ. Ask about cleaning availability.` });
 return <main className="bg-background"><SiteNavigation />
  <section className="px-6 pt-10 pb-16 md:pt-16 md:pb-24"><div className="luxury-container max-w-5xl">
   <Link to="/contact/" className="font-body text-xs text-navy underline underline-offset-4">Choose an appointment</Link>
   <p className="font-body text-xs uppercase tracking-[0.12em] text-brass mt-8 mb-5">Board-certified prosthodontist · {location.city}, NJ</p>
   <h1 className="font-display text-4xl md:text-6xl font-light text-navy leading-tight">Dr. Akshay Parmar<br /><span className="italic">in {location.city}.</span></h1>
   <div className="grid gap-10 md:grid-cols-2 mt-8">
    <div className="font-body text-sm leading-relaxed text-charcoal-light space-y-6">
     <p>Meraki Prosthodontics is in Hamilton, near Mercerville and Hamilton Square. If you’re coming from Robbinsville, Lawrenceville, West Windsor or Princeton, confirm the appointment type before traveling. <Link className="underline" to="/new-patients-hamilton-nj/">Plan a first visit</Link>.</p>
     <p>Dr. Parmar’s clinical work includes advanced implants, full-arch rehabilitation, veneers, full-mouth reconstruction and maxillofacial prosthetics. An evaluation establishes the appropriate treatment, setting and sequence for your individual needs.</p>
     <h2 className="font-display text-3xl text-navy">Planning your visit</h2>
     <p>Visits are by appointment. For a <Link to="/dental-exams-hamilton-nj/" className="underline">routine dental exam</Link>, call and ask about available times. Check cleaning availability separately.</p>
     <p>Coming in for a chipped tooth or an old filling? Explore <Link className="underline" to="/tooth-colored-fillings-hamilton-nj/">tooth-colored fillings</Link> and <Link className="underline" to="/dental-crowns-bridges-hamilton-nj/">crowns and bridges</Link>.</p>
     <p>For a specialist opinion, ask for Dr. Akshay Parmar. The practice will confirm his next available appointment and any records to bring. This is a paid specialist visit. Please confirm the fee and what it includes before booking. Please ask which payment options are currently available.</p>
     <div className="flex flex-wrap gap-5 text-navy underline underline-offset-4"><Link to="/about">About Dr. Parmar</Link><Link to="/clinical-cases">Explore clinical work</Link><Link to="/patient-questions">Patient questions</Link></div>
    </div>
    <aside className="border border-divider bg-card p-7 sm:p-9 self-start order-first md:order-last">
     <h2 className="font-display text-3xl font-light text-navy">{location.city}, New Jersey</h2>
     <p className="font-body text-sm text-charcoal-light leading-relaxed my-5">{location.address}<br />{location.locality}</p>
     <a href={location.telephone} className="block bg-navy text-primary-foreground text-center py-4 px-4 font-body text-sm hover:bg-navy/90">Call {location.phone}</a>
     <p className="font-body text-xs text-charcoal-light my-4">Ask for a routine exam or a paid specialist visit. Please confirm cleaning availability separately.</p>
     <div className="flex flex-wrap gap-5 font-body text-sm text-navy underline underline-offset-4"><Link to="/dental-exams-hamilton-nj/" className="inline-flex min-h-11 items-center">Exam details</Link><Link to="/contact/#consultation-request" className="inline-flex min-h-11 items-center">Paid specialist visit</Link><a className="inline-flex min-h-11 items-center" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.address}, ${location.locality}`)}`} target="_blank" rel="noopener noreferrer">Directions</a></div>
    </aside>
   </div>
  </div></section>
  <section className="border-t border-divider bg-warm-gray px-5 py-10 sm:px-6 md:py-14" aria-labelledby="hamilton-treatments">
   <div className="luxury-container max-w-5xl">
    <h2 id="hamilton-treatments" className="font-display text-3xl text-navy md:text-4xl">Advanced implants and veneers in Hamilton Township</h2>
    <div className="mt-6 grid gap-4 md:grid-cols-3">
     {treatments.map(treatment => (
      <article key={treatment.to} className="flex flex-col gap-3 border border-divider bg-card p-5">
       <h3 className="font-display text-2xl leading-tight text-navy"><Link to={treatment.to} className="underline decoration-1 underline-offset-4">{treatment.name}</Link></h3>
       <p className="font-body text-sm leading-relaxed text-charcoal-light">{treatment.description}</p>
       <Link to={treatment.caseTo} className="mt-auto py-1 font-body text-sm text-navy underline underline-offset-4">{treatment.caseLabel}</Link>
      </article>
     ))}
    </div>
   </div>
  </section>
  <section className="mx-auto max-w-5xl px-6 py-12 text-navy">
    <h2 className="font-display text-3xl">Coming to our Hamilton office</h2>
    <p className="mt-4 max-w-3xl font-body leading-relaxed">Look for Suite C3 at 1544 Kuser Road. If you’re traveling for a specialist visit, call ahead to ask which records to transfer securely before you come.</p>
    <div className="mt-4 flex flex-wrap gap-x-6 text-sm underline-offset-4">
      <Link className="inline-flex min-h-11 items-center underline" to="/dental-exams-hamilton-nj/">Plan a dental exam</Link>
      <Link className="inline-flex min-h-11 items-center underline" to="/implant-restoration-hamilton-nj/">Have an implant bridge checked</Link>
      <Link className="inline-flex min-h-11 items-center underline" to="/maxillofacial-rehabilitation/">Maxillofacial prosthetics</Link>
      <Link className="inline-flex min-h-11 items-center underline" to="/prosthodontist-mercer-county-nj/">Specialist care in Mercer County</Link>
      <Link className="inline-flex min-h-11 items-center underline" to="/refer-a-patient/">Refer a patient</Link>
    </div>
  </section>
  <PageFooter />
 </main>;
}
