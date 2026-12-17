import { Link } from "react-router-dom";
import { excerpts } from "@/data/publicReviews";
import { hamiltonReviewLinks } from "@/data/reviewLinks";

const GoogleReviewSection = ({ limit }: { limit?: number }) => {
  const groups = limit ? [{ label: "What our patients say", reviews: excerpts.filter(r => r.location === "Hamilton").slice(0, limit) }] :
    ["Hamilton", "Former Brooklyn practice"].map(location => ({
      label: location === "Hamilton" ? "Hamilton, NJ" : "Earlier care in Brooklyn, NY",
      reviews: excerpts.filter(r => r.location === location),
    }));
  return (
    <section id="google-reviews" aria-label="Google reviews of Dr. Parmar" className="bg-warm-gray px-5 py-10 md:py-14">
      <div className="mx-auto max-w-4xl">
        {groups.map(({label, reviews}) => (
          <div key={label} className="mb-3 last:mb-0">
            <h2 className="text-center font-display text-3xl text-navy md:text-4xl">{label}</h2>
            {label === "Hamilton, NJ" && <p className="mx-auto mt-2 max-w-md text-center font-body text-sm leading-relaxed text-charcoal-light">The Google listing includes other clinicians. Search for “Parmar” in the reviews to find his patients’ comments.</p>}
            {label.includes("Brooklyn") && <p className="mt-2 text-center font-body text-sm text-charcoal-light">These reviews are from Dr. Parmar’s time at Dr. Romano’s office. Meraki is in Hamilton.</p>}
            <div className="mt-5 grid gap-x-10 sm:grid-cols-2">
              {reviews.map(r => (
                <figure key={r.id} className="flex flex-col border-t border-divider py-5">
                  <blockquote className="flex-1 font-display text-2xl leading-snug text-navy">“{r.quote}”</blockquote>
                  <figcaption className="mt-3 font-body text-sm leading-relaxed text-charcoal-light">
                    <span className="block font-medium text-navy">{r.name}</span>
                    <a className="inline-flex min-h-11 items-center text-navy underline underline-offset-4" href={r.url} target="_blank" rel="noopener noreferrer">
                      {r.url.includes("maps.app.goo.gl") ? "Read review on Google" : "View practice on Google Maps"}
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>
            {!limit && label === "Hamilton, NJ" && <div className="mb-12 text-center">
              <Link to="/clinical-cases/#featured-cases" className="inline-block rounded-sm bg-navy px-6 py-4 font-body text-sm text-primary-foreground">See before and after photos</Link>

            </div>}
          </div>
        ))}
        <div className="text-center">
          {limit ? <Link to="/testimonials/" className="inline-block py-3 font-body text-sm text-navy underline underline-offset-4">More reviews of Dr. Parmar</Link>
            : <p className="font-body text-sm text-charcoal-light">Excerpts are shortened. Individual experiences and results vary.</p>}
        </div>
      </div>
    </section>
  );
};
export default GoogleReviewSection;
