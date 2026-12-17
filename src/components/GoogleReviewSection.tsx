import { Link } from "react-router-dom";
import { hamiltonReviewLinks } from "@/data/reviewLinks";

const zocdoc = "https://www.zocdoc.com/dentist/akshay-parmar-dds-bds-facp-630125";
const brooklyn = "https://www.google.com/maps/place/Dr.+Richard+A.+Romano/data=!4m2!3m1!1s0x89c245434022a6bf:0x5bca3d4e2a4d24fe";

// Individual five-star reviews checked at their public sources. Never combine
// host-practice ratings or imply the former Brooklyn office is a current location.
const excerpts = [
  { name: "Margette C.", quote: "Dr. Parmar is very kind and attentive.", source: "Google", location: "Hamilton", context: "Care with Dr. Parmar", url: "https://maps.app.goo.gl/9twRVghGbw82Jruh6" },
  { name: "Priscilla R.", quote: "He made every step of the process easy and comfortable.", source: "Google", location: "Hamilton", context: "Care with Dr. Parmar", url: "https://maps.app.goo.gl/X3TmoeDe6FjruywV6" },
  { name: "Krystyna Zakoscielny", quote: "Dr Parmar is a perfectionist in his work.", source: "Google", location: "Hamilton", context: "Care with Dr. Parmar", url: hamiltonReviewLinks.read },
  { name: "carol rooney", quote: "On my first visit with Dr Parmar, he immediately made me feel comfortable", source: "Google", location: "Hamilton", context: "Dental implant care", url: hamiltonReviewLinks.read },
  { name: "Cesibel Moreno", quote: "The implant and crown look and feel great, and I’m very pleased with how everything turned out.", source: "Google", location: "Hamilton", context: "Implant and crown treatment with Dr. Parmar", url: hamiltonReviewLinks.read },
  { name: "Kara Ostwind", quote: "He has great bed side manner, listens, and displays patience and compassion.", source: "Google", location: "Former Brooklyn practice", context: "Dental work completed by Dr. Parmar", url: brooklyn },
  { name: "Big B", quote: "A beautiful masterful job.", source: "Google", location: "Former Brooklyn practice", context: "Full-mouth implants with removable teeth, treated by Dr. Parmar", url: brooklyn },
  { name: "Sally Guberman", quote: "for your caring and professionalism!", source: "Google", location: "Former Brooklyn practice", context: "Thanks to Dr. Parmar and hygienist Sherene", url: brooklyn },
];

const GoogleReviewSection = ({ limit }: { limit?: number }) => (
  <section id="google-reviews" className={limit ? "bg-warm-gray px-5 py-10 md:py-16" : "section-padding !pt-4 md:!pt-8 bg-warm-gray"} aria-labelledby="public-reviews-heading">
    <div className="luxury-container">
      {limit ? (
        <h2 id="public-reviews-heading" className="mb-6 text-center font-display text-3xl text-navy md:text-4xl">What our patients say</h2>
      ) : (
      <div className="max-w-2xl mx-auto text-center mb-10">
        <p className="font-body text-xs tracking-[0.12em] uppercase text-brass mb-4">From Google &amp; Zocdoc</p>
        <h2 id="public-reviews-heading" className="font-display text-3xl md:text-4xl font-light text-navy">“Perfectionist.” “Comfortable.” “Compassion.”</h2>
        <p className="font-body text-sm text-charcoal-light leading-relaxed mt-4">Words patients used in their own reviews of Dr. Akshay Parmar.</p>
      </div>
      )}
      <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
        {(limit ? excerpts.slice(0, limit) : excerpts).map((review) => (
          <figure key={`${review.source}-${review.name}`} className={limit ? "flex flex-col border-t border-divider py-4" : "border border-divider bg-background p-7 md:p-10 flex flex-col"}>
            <p className="text-navy tracking-[0.12em] mb-5" aria-label="Individual review: 5 out of 5 stars">★★★★★</p>
            {!limit && <p className="font-body text-xs text-charcoal-light mb-3">{review.context}</p>}
            <blockquote className="font-display text-xl md:text-2xl text-navy leading-relaxed flex-1"><p>“{review.quote}”</p></blockquote>
            <figcaption className="font-body text-xs text-charcoal-light mt-6 leading-relaxed">
              <span className="block font-medium text-navy">{review.name}</span>
              <span className="block">{review.source} · {review.location}</span>
              <a href={review.url} target="_blank" rel="noopener noreferrer" className="inline-block py-3 text-navy underline underline-offset-4" aria-label={`Read full review on ${review.source} by ${review.name}`}>Read full review on {review.source}</a>
            </figcaption>
          </figure>
        ))}
      </div>
      {limit ? (
        <div className="max-w-2xl mx-auto text-center mt-2">
          <Link to="/testimonials" className="inline-block py-3 font-body text-sm text-navy underline underline-offset-4">Read all patient reviews</Link>
        </div>
      ) : (
      <div className="max-w-2xl mx-auto text-center mt-8">
        <p className="font-body text-xs text-charcoal-light leading-relaxed">These are selected individual reviews, not an overall practice rating. Brooklyn reviews describe care at Dr. Romano’s practice when Dr. Parmar worked there.</p>
        <p className="font-body text-xs text-charcoal-light mt-4">Latest excerpt verified November 26, 2026. Excerpts are shortened; individual experiences and treatment results vary.</p>
        <Link to="/contact" className="inline-block mt-5 py-3 font-body text-xs uppercase tracking-[0.12em] text-navy underline underline-offset-4">See Dr. Parmar in Hamilton</Link>
      </div>
      )}
    </div>
  </section>
);

export default GoogleReviewSection;
