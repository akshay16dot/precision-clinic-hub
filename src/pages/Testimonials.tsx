import GoogleReviewSection from "@/components/GoogleReviewSection";
import SiteNavigation from "@/components/SiteNavigation";
import PageFooter from "@/components/PageFooter";
import { usePageSEO } from "@/hooks/usePageSEO";
import { Link } from "react-router-dom";
import { hamiltonReviewLinks } from "@/data/reviewLinks";

export default function Testimonials() {
  usePageSEO({
    title: "Dr. Akshay Parmar Patient Reviews | Meraki, Hamilton NJ",
    description: "Read selected Google reviews of Dr. Akshay Parmar, Prosthodontist in Hamilton, NJ. Visit the original listings or explore before and after treatment photos.",
  });
  return (
    <main className="bg-background">
      <SiteNavigation dark />
      <section className="bg-navy px-5 py-12 text-center text-primary-foreground md:py-16">
        <p className="font-body text-xs uppercase tracking-[0.14em] text-gold">Meraki · Hamilton, NJ</p>
        <h1 className="mx-auto mt-4 max-w-3xl font-display text-4xl leading-tight md:text-6xl">Patient reviews of <span className="inline-block italic">Dr. Akshay Parmar</span></h1>
        <p className="mx-auto mt-4 max-w-md font-body text-base leading-relaxed">Selected Google reviews from patients who saw Dr. Parmar.</p>
        <a href={hamiltonReviewLinks.read} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block py-3 font-body text-sm underline underline-offset-4">All Hamilton office reviews on Google</a>
      </section>
      <GoogleReviewSection />
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-9 font-body text-sm">
        <Link className="rounded-sm bg-navy px-6 py-4 text-primary-foreground" to="/contact/">Request a Hamilton consultation</Link>
        <a className="py-3 text-navy underline underline-offset-4" href={hamiltonReviewLinks.write} target="_blank" rel="noopener noreferrer">Leave a Google review</a>
      </div>
      <PageFooter />
    </main>
  );
}
