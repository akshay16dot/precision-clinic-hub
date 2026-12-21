import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import InquiryForm from "@/components/InquiryForm";
import LocationCards from "@/components/LocationCards";
import { usePageSEO } from "@/hooks/usePageSEO";

export default function Contact() {
  usePageSEO({
    title: "Meraki Prosthodontics | Hamilton, NJ Dental Appointments",
    description: "Request an appointment with Dr. Akshay Parmar in Hamilton, NJ. By appointment. Paid specialist visit. Confirm fees before booking. Call (609) 585-1616.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />
      <section className="px-5 pb-14 pt-8 sm:px-6 md:pb-24 md:pt-14">
        <div className="mx-auto max-w-5xl">
          <p className="font-body text-xs uppercase tracking-[0.16em] text-brass">Meraki Prosthodontics · Hamilton, NJ</p>
          <h1 className="mt-3 font-display text-4xl font-light text-navy md:text-5xl">Choose your visit</h1>
          <p className="mt-3 font-body leading-relaxed text-navy">Unsure which visit to choose? <a className="underline underline-offset-4" href="tel:+16095851616">Call us</a> and tell us what you need in your own words.</p>
          <div className="mt-6 grid gap-3 text-navy md:grid-cols-2 md:gap-5">
            <section aria-labelledby="checkup" className="flex flex-col items-start rounded-sm bg-[#e9ede4] p-5 sm:p-7">
              <h2 id="checkup" className="font-display text-3xl">Routine dental exam</h2>
              <p className="mb-4 mt-2 grow text-sm leading-relaxed">Call for a checkup. Looking for a <a className="underline underline-offset-4" href="/preventive-dental-care-hamilton-nj/">cleaning</a> too? We’ll check availability. You may need a separate visit.</p>
              <a className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-navy px-3 text-center text-sm font-semibold text-white hover:bg-navy/90" href="tel:+16095851616">Call (609) 585-1616 for an exam</a>
            </section>
            <section aria-labelledby="specialist" className="flex flex-col items-start rounded-sm bg-navy p-5 text-white sm:p-7">
              <h2 id="specialist" className="font-display text-3xl text-gold">Specialist consultation</h2>
              <p className="mb-4 mt-2 grow text-sm leading-relaxed">Request a paid specialist visit with Dr. Parmar for Advanced Implants, veneers, complex dental work, maxillofacial care or a second opinion.</p>
              <a className="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-moss px-3 text-center text-sm font-semibold text-navy hover:brightness-95" href="#consultation-request">Request a paid consultation</a>
            </section>
          </div>
          <details className="group mt-4 border-y border-divider py-2 text-navy">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl">Nervous about calling?<span aria-hidden="true" className="group-open:rotate-45">+</span></summary>
            <p className="mb-3 mt-1 max-w-2xl leading-relaxed">You can simply say, “It’s been a while and I’m nervous. Could we start with an exam? When could I have a cleaning?”</p>
            <a href="/dental-exams-hamilton-nj/" className="inline-flex min-h-11 items-center text-sm underline underline-offset-4">What to expect at your exam</a>
          </details>
          <div className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-navy">
            <a href="/dental-second-opinion-hamilton-nj/" className="inline-flex min-h-11 items-center underline underline-offset-4">Need existing work checked?</a>
            <a href="/refer-a-patient/" className="inline-flex min-h-11 items-center underline underline-offset-4">Refer a patient</a>
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
            <section id="consultation-request" style={{scrollMarginTop:"9rem"}} aria-labelledby="consultation-request-heading" className="mx-auto w-full max-w-xl">
              <p className="mb-2 font-body text-sm text-charcoal-light">Dr. Akshay Parmar · Hamilton, NJ</p>
              <h2 id="consultation-request-heading" className="mb-3 font-display text-3xl text-navy">Paid specialist consultation</h2>
              <p className="mb-4 text-sm leading-relaxed text-charcoal-light">Enter contact details only. The office will confirm your appointment. Ask about the consultation fee, what it includes and any separate imaging charges before booking.</p>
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
            <p className="mt-3">For a routine checkup, ask about the exam fee, X-rays and cleaning costs. For either visit, ask whether to bring previous X-rays and which payment options are available.</p>
            <p className="mt-4">For general questions only, email <a href="mailto:drparmardds@gmail.com" className="text-navy underline underline-offset-4">drparmardds@gmail.com</a>. Please keep medical details and records out of email.</p>
          </section>
        </div>
      </section>
      <PageFooter />
    </main>
  );
}
