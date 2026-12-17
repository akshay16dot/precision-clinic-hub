import { Link } from "react-router-dom";

type CasePhoto = { src: string; alt: string; label: string };

const TreatmentCasePreview = ({ title, photos, caption, to }: {
  title: string;
  photos: CasePhoto[];
  caption: string;
  to: string;
}) => (
  <section className="treatment-case-preview mx-auto w-full max-w-3xl px-5 pb-9 pt-4 text-left sm:px-6 md:pb-12">
    <h2 className="mb-3 font-display text-2xl leading-tight text-navy md:text-3xl">{title}</h2>
    <div className={`grid gap-3 ${photos.length > 1 ? "grid-cols-2" : "max-w-sm"}`}>
      {photos.map(({ src, alt, label }) => (
        <figure key={src} className="min-w-0 overflow-hidden rounded-sm border border-divider bg-background">
          <img src={src} alt={alt} loading="lazy" decoding="async" className="aspect-[3/2] w-full bg-navy object-contain" />
          <figcaption className="px-2.5 py-2 font-body text-sm font-medium text-navy">{label}</figcaption>
        </figure>
      ))}
    </div>
    <p className="mt-3 font-body text-sm leading-relaxed text-charcoal-light">{caption}</p>
    <Link to={to} className="inline-flex min-h-11 items-center font-body text-sm font-medium text-navy underline underline-offset-4">
      View the full case
    </Link>
    <Link to="/testimonials/" className="ml-5 inline-flex min-h-11 items-center font-body text-sm text-navy underline underline-offset-4">Patient reviews</Link>
  </section>
);

export default TreatmentCasePreview;
