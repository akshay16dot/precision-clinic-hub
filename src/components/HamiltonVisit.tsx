import { Link } from "react-router-dom";

export default function HamiltonVisit({ treatment, children }: { treatment: string; children: React.ReactNode }) {
  return (
    <section className="bg-warm-gray px-5 py-10 sm:px-8 md:py-14" aria-labelledby="hamilton-visit-heading">
      <div className="luxury-container grid max-w-4xl items-center gap-5 md:grid-cols-[1fr_auto] md:gap-10">
        <div>
          <h2 id="hamilton-visit-heading" className="font-display text-3xl leading-tight text-navy">{treatment} in Hamilton Township</h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-light">{children}</p>
        </div>
        <div className="flex flex-col gap-3 font-body text-sm">
          <Link to="/contact/#consultation-request" className="rounded-sm bg-navy px-5 py-3 text-center text-primary-foreground">Request a paid consultation</Link>
          <Link to="/locations/hamilton" className="text-center text-navy underline underline-offset-4">Hamilton office and directions</Link>
        </div>
      </div>
    </section>
  );
}
