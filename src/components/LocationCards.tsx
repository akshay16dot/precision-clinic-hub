import { Link } from "react-router-dom";
import { practiceLocations } from "@/data/practiceLocations";

const CallOffice = ({ location, className }: { location: typeof practiceLocations[number]; className: string }) => (
  <a href={location.telephone} className={`inline-flex min-h-12 items-center justify-center rounded-sm bg-navy px-3 py-3 text-center font-body text-sm font-medium text-primary-foreground hover:bg-navy/90 ${className}`}>
    Call {location.city} · {location.phone}
  </a>
);

export default function LocationCards({ showCallFirst = false }: { showCallFirst?: boolean }) {
  return <div className="grid gap-5 md:grid-cols-2">
    {practiceLocations.map(location => <article key={location.slug} className="flex flex-col rounded-sm border border-divider bg-card p-4 text-left sm:p-8">
      <h2 className="font-display text-3xl sm:text-4xl font-light text-navy">{location.city}</h2>
      <p className="mt-2 font-body text-sm text-charcoal">{location.practice}</p>
      {showCallFirst && <CallOffice location={location} className="mt-3" />}
      <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-light">{location.address}<br />{location.locality}</p>
      <p className="mb-4 mt-3 font-body text-sm text-navy">{location.days}<br /><span className="text-charcoal-light">By appointment only</span></p>
      {!showCallFirst && <CallOffice location={location} className="mt-auto" />}
      <Link to={`/locations/${location.slug}`} className="mt-4 text-center font-body text-sm text-navy underline underline-offset-4">{location.city} location &amp; appointments</Link>
    </article>)}
  </div>;
}
