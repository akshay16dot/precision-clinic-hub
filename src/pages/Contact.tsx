import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import LocationCards from "@/components/LocationCards";
import { usePageSEO } from "@/hooks/usePageSEO";

export default function Contact() {
  usePageSEO({
    title: "Book with Dr. Akshay Parmar | Hamilton & Jersey City",
    description: "Choose Hamilton or Jersey City to request an appointment with Dr. Akshay Parmar. Contact the practice directly for availability, consultation fees and directions.",
  });

  return (
    <main className="bg-background">
      <SiteNavigation />
      <section className="px-5 pb-14 pt-8 sm:px-6 md:pb-24 md:pt-14">
        <div className="luxury-container max-w-5xl">
          <div className="mx-auto mb-6 max-w-2xl md:mb-9 md:text-center">
            <p className="mb-3 font-body text-sm text-charcoal-light">Hamilton &amp; Jersey City, New Jersey</p>
            <h1 className="font-display text-4xl font-light leading-tight text-navy md:text-5xl">Request a Consultation</h1>
            <p className="mt-3 font-body text-base leading-relaxed text-charcoal-light">
              Choose an office and call to request an appointment with Dr. Akshay Parmar.
            </p>
          </div>

          <LocationCards showCallFirst />

          <section className="mx-auto mt-8 max-w-3xl border-t border-divider pt-7 font-body text-sm leading-relaxed text-charcoal-light">
            <h2 className="mb-2 font-display text-2xl text-navy md:text-3xl">What to expect at your first visit</h2>
            <p>Dr. Parmar will ask about your concerns, examine your teeth and discuss possible next steps.</p>
            <p className="mt-3">Dr. Parmar sees patients as an associate prosthodontist at both practices. Each office handles its own scheduling and billing. When you call, ask about availability, the consultation fee, and whether to bring records or X-rays.</p>
            <p className="mt-4">For general questions, email <a href="mailto:drparmardds@gmail.com" className="text-navy underline underline-offset-4">drparmardds@gmail.com</a>.</p>
          </section>
        </div>
      </section>
      <PageFooter />
    </main>
  );
}
