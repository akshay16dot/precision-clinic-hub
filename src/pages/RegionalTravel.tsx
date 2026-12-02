import { Link } from "react-router-dom";
import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import LocationCards from "@/components/LocationCards";
import { usePageSEO } from "@/hooks/usePageSEO";

export default function RegionalTravel() {
  usePageSEO({
    title: "Prosthodontic Care for NJ, NYC, PA & MD Patients | Dr. Parmar",
    description: "Considering travel for prosthodontic, implant or maxillofacial care? Plan visits with Dr. Akshay Parmar in Hamilton or Jersey City from NJ, NYC, Philadelphia or Maryland.",
  });
  return (
    <main className="bg-background">
      <SiteNavigation />
      <section className="px-6 pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="luxury-container max-w-5xl">
          <p className="font-body text-xs uppercase tracking-[0.22em] text-charcoal-light mb-5">New Jersey · New York City · Pennsylvania · Maryland</p>
          <h1 className="font-display text-4xl md:text-6xl font-light text-navy leading-tight">Prosthodontic care in New Jersey.<br /><span className="italic">Plan your visit from across the region.</span></h1>
          <p className="font-body text-base text-charcoal-light leading-relaxed max-w-3xl mt-7 mb-10">Traveling for dental implants, reconstruction, or maxillofacial care? Dr. Akshay Parmar sees patients as an associate at practices in Hamilton and Jersey City.</p>
          <LocationCards />
          <div className="grid gap-8 md:grid-cols-2 mt-12 font-body text-sm text-charcoal-light leading-relaxed">
            <section><h2 className="font-display text-2xl text-navy mb-2">Across New Jersey</h2><p>Compare Jersey City if you’re coming from Hudson, Bergen, or Essex County. Consider Hamilton from Mercer County and central or southern New Jersey. The offices schedule and bill separately.</p></section>
            <section><h2 className="font-display text-2xl text-navy mb-2">From New York City</h2><p>Compare your route to Jersey City from Manhattan’s Upper East Side, Brooklyn, Queens, the Bronx, or Staten Island. Dr. Parmar sees patients there Tuesdays and Wednesdays by appointment.</p></section>
            <section><h2 className="font-display text-2xl text-navy mb-2">From Philadelphia</h2><p>Consider Hamilton from Philadelphia, Bucks County, or Montgomery County. Dr. Parmar sees patients there Mondays and Fridays by appointment.</p></section>
            <section><h2 className="font-display text-2xl text-navy mb-2">From Maryland</h2><p>From Baltimore, Annapolis, Rockville, or elsewhere in Maryland, ask how many visits to plan for and how follow-up would work after you return home.</p></section>
          </div>
          <section className="mt-14" aria-label="Explore treatment options">
            <h2 className="font-display text-3xl md:text-4xl text-navy mb-7">Explore the care you are looking for</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Dental implants", "Single or multiple missing teeth and planning the final restoration.", "/dental-implants-new-jersey"],
                ["All-on-4 and full-arch implants", "Compare full-arch options, treatment stages and maintenance.", "/full-arch-implants-new-jersey"],
                ["Immediate implant rehabilitation", "Learn what immediate treatment means and why suitability matters.", "/immediate-implant-rehabilitation"],
                ["Veneers and aesthetic reconstruction", "Explore options for tooth appearance within a complete restorative plan.", "/veneers-aesthetic-reconstruction"],
                ["Full-mouth reconstruction", "Planning for worn, broken, missing or failing teeth.", "/full-mouth-reconstruction-new-jersey"],
                ["Maxillofacial prosthetics", "Explore facial and oral prosthetic rehabilitation and coordination with your care team.", "/maxillofacial-rehabilitation"],
              ].map(([title, text, to]) => (
                <Link key={to} to={to} className="border border-divider p-6 hover:bg-warm-gray transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-navy">
                  <h3 className="font-display text-2xl text-navy mb-3">{title}</h3>
                  <p className="font-body text-sm text-charcoal-light leading-relaxed">{text}</p>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap gap-5 mt-6 font-body text-sm text-navy underline underline-offset-4">
              <Link to="/all-on-4-cost-new-jersey">What affects full-arch treatment cost?</Link>
              <Link to="/clinical-cases">Explore clinical work</Link>
              <Link to="/about">Meet Dr. Parmar and check his credentials</Link>
            </div>
          </section>
          <section className="max-w-3xl mt-14 font-body text-sm text-charcoal-light leading-relaxed space-y-5">
            <h2 className="font-display text-3xl md:text-4xl text-navy">Before you make the trip</h2>
            <ol className="list-decimal pl-5 space-y-4">
              <li>Ask your chosen office for an appointment with Dr. Parmar and how to send records securely.</li>
              <li>Confirm the consultation fee, expected visits, and whether you’ll need someone to accompany you.</li>
              <li>Ask who handles follow-up and how care will be coordinated with your local dentist or surgical team.</li>
            </ol>
            <div className="flex flex-wrap gap-5 text-navy underline underline-offset-4"><Link to="/full-mouth-reconstruction-new-jersey">Full-mouth reconstruction</Link><Link to="/failed-dental-implant-revision">Implant second opinions</Link><Link to="/maxillofacial-rehabilitation">Maxillofacial care</Link></div>
          </section>
          <section className="mt-14 bg-warm-gray p-7 md:p-10">
            <h2 className="font-display text-3xl text-navy mb-4">Ask about seeing Dr. Parmar</h2>
            <p className="font-body text-sm text-charcoal-light leading-relaxed max-w-3xl mb-6">Call either office above and ask to book specifically with Dr. Akshay Parmar. If you are unsure which location to choose, email Dr. Parmar with your preferred office and a general reason for the consultation. The treating office confirms availability and fees.</p>
            <a href="mailto:drparmardds@gmail.com?subject=Appointment%20with%20Dr.%20Parmar" className="inline-block bg-navy text-white px-6 py-4 font-body text-sm">Email Dr. Parmar</a>
          </section>
        </div>
      </section>
      <PageFooter />
    </main>
  );
}
