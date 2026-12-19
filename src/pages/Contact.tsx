import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import InquiryForm from "@/components/InquiryForm";
import LocationCards from "@/components/LocationCards";
import { usePageSEO } from "@/hooks/usePageSEO";

export default function Contact() {
  usePageSEO({
    title: "Request a Consultation | Meraki, Hamilton, NJ",
    description: "Request an appointment with Dr. Akshay Parmar in Hamilton, NJ. By appointment. Paid specialist visit. CareCredit and Cherry financing. Call (609) 585-1616.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />
      <section className="px-5 pb-14 pt-8 sm:px-6 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-body text-xs uppercase tracking-[0.16em] text-brass">Meraki · Hamilton, NJ</p>
          <h1 className="mt-3 font-display text-4xl font-light text-navy md:text-5xl">Choose your visit</h1>
          <div className="my-7 flex flex-wrap items-center justify-between gap-5 border-y border-divider py-6">
            <div className="max-w-lg">
              <h2 className="font-display text-3xl text-navy">Routine dental exam</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-light">Call to arrange a checkup. Ask separately about cleaning availability, X-rays and fees. <a className="underline" href="/dental-exams-hamilton-nj/">What to expect</a></p>
            </div>
            <a className="inline-flex min-h-12 items-center rounded-sm bg-navy px-6 text-sm text-white" href="tel:+16095851616">Call (609) 585-1616 for an exam</a>
          </div>
          <div className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-navy">
            <a href="/dental-second-opinion-hamilton-nj/" className="inline-flex min-h-11 items-center underline underline-offset-4">Need existing work checked?</a>
            <a href="/refer-a-patient/" className="inline-flex min-h-11 items-center underline underline-offset-4">Refer a patient</a>
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
            <section id="consultation-request" style={{scrollMarginTop:"9rem"}} aria-labelledby="consultation-request-heading" className="mx-auto w-full max-w-xl">
              <p className="mb-2 font-body text-sm text-charcoal-light">Dr. Akshay Parmar · Hamilton, NJ</p>
              <h2 id="consultation-request-heading" className="mb-3 font-display text-3xl text-navy">Paid specialist consultation</h2>
              <p className="mb-4 text-sm leading-relaxed text-charcoal-light">For advanced implants, aesthetic dentistry, complex restoration, maxillofacial prosthetics or a second opinion, request a specialist visit. Please confirm the fee and any imaging charges before booking. Enter contact details only.</p>
              <InquiryForm
                formType="Consultation Request"
                pageSource="Hamilton Contact"
                heading=""
                fields={["name", "email", "phone"]}
                submitLabel="Request a specialist visit"
              />
            </section>
            <LocationCards showCallFirst />
          </div>

          <section className="mx-auto mt-8 max-w-3xl border-t border-divider pt-7 font-body text-sm leading-relaxed text-charcoal-light">
            <h2 className="mb-2 font-display text-2xl text-navy md:text-3xl">What to expect at your first visit</h2>
            <p>Dr. Parmar will ask about your concerns, examine your teeth and discuss possible next steps.</p>
            <p className="mt-3">A consultation with Dr. Parmar is a paid specialist appointment. Call <a href="tel:+16095851616" className="underline">(609) 585-1616</a> to confirm the fee, what it includes and any separate imaging or planning charges before you book. Financing is available through CareCredit and Cherry. When you call, ask whether to bring records or X-rays.</p>
            <p className="mt-4">For general questions only, email <a href="mailto:drparmardds@gmail.com" className="text-navy underline underline-offset-4">drparmardds@gmail.com</a>. Please keep medical details and records out of email.</p>
          </section>
        </div>
      </section>
      <PageFooter />
    </main>
  );
}
