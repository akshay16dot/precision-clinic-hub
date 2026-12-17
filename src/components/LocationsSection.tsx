import { Link } from "react-router-dom";
import ConsultationLink from "@/components/ConsultationLink";
import { consultInfo, practiceLocations } from "@/data/practiceLocations";

const office = practiceLocations[0];

export default function LocationsSection() {
  return (
    <section className="bg-background px-5 py-12 md:py-16" id="locations">
      <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="font-display text-4xl text-navy">Your first visit</h2>
          <p className="mt-4 font-body text-base leading-relaxed text-charcoal-light">
            Dr. Parmar will listen to your concerns, examine you and explain your options.
          </p>
          <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-light">{consultInfo.short}</p>
          <ConsultationLink className="mt-5" />
        </div>
        <div className="border-t border-divider pt-6 font-body leading-relaxed text-charcoal-light md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <h2 className="font-display text-3xl text-navy">Meraki in Hamilton</h2>
          <p className="mt-4">{office.address}<br />{office.locality}</p>
          <p className="mt-2">{office.days} by appointment</p>
          <a href={office.telephone} className="mt-3 block text-navy underline underline-offset-4">{office.phone}</a>
          <Link to="/locations/hamilton/" className="inline-block py-3 text-navy underline underline-offset-4">Directions and visit details</Link>
        </div>
      </div>
    </section>
  );
}
