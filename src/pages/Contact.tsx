import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import InquiryForm from "@/components/InquiryForm";
import LocationCards from "@/components/LocationCards";
import { usePageSEO } from "@/hooks/usePageSEO";

export default function Contact() {
  usePageSEO({
    title: "Book with Dr. Akshay Parmar | Hamilton, NJ",
    description: "Request an appointment with Dr. Akshay Parmar in Hamilton, NJ. Monday to Friday, by appointment. Consultation $250, credited toward treatment. CareCredit and Cherry financing. Call (609) 585-1616.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />
      <section className="px-5 pb-14 pt-8 sm:px-6 md:pb-24 md:pt-14">
        <div className="luxury-container max-w-5xl">
          <div className="mx-auto mb-6 max-w-2xl md:mb-9 md:text-center">
            <p className="mb-3 font-body text-sm text-charcoal-light">Hamilton, New Jersey</p>
            <h1 className="font-display text-4xl font-light leading-tight text-navy md:text-5xl">Request a Consultation</h1>
            <p className="mt-3 font-body text-base leading-relaxed text-charcoal-light">
              Call the Hamilton office or send a request to arrange a visit with Dr. Akshay Parmar.
            </p>
          </div>

          <LocationCards showCallFirst />

          <section id="consultation-request" aria-labelledby="consultation-request-heading" className="mx-auto mt-8 max-w-xl border border-divider bg-card p-5 sm:p-8">
            <h2 id="consultation-request-heading" className="mb-3 font-display text-3xl leading-tight text-navy">Request an appointment online</h2>
            <InquiryForm
              formType="Consultation Request"
              pageSource="Hamilton Contact"
              heading=""
              fields={["name", "email", "phone"]}
              submitLabel="Send consultation request"
            />
          </section>

          <section className="mx-auto mt-8 max-w-3xl border-t border-divider pt-7 font-body text-sm leading-relaxed text-charcoal-light">
            <h2 className="mb-2 font-display text-2xl text-navy md:text-3xl">What to expect at your first visit</h2>
            <p>Dr. Parmar will ask about your concerns, examine your teeth and discuss possible next steps.</p>
            <p className="mt-3">The consultation is $250, and it is credited toward your treatment if you go ahead. Financing is available through CareCredit and Cherry. When you call, ask whether to bring records or X-rays.</p>
            <p className="mt-4">For general questions, email <a href="mailto:drparmardds@gmail.com" className="text-navy underline underline-offset-4">drparmardds@gmail.com</a>.</p>
          </section>
        </div>
      </section>
      <PageFooter />
    </main>
  );
}
