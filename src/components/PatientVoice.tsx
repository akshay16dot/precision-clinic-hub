import { Link } from "react-router-dom";
import { excerpts } from "@/data/publicReviews";

export default function PatientVoice({ id }: { id: string }) {
  const review = excerpts.find(r => r.id === id && r.location === "Hamilton");
  if (!review) return null;
  return (
    <aside aria-label="A patient’s experience with Dr. Parmar" className="patient-voice mx-auto max-w-2xl px-5 py-9 text-center text-navy md:py-12">
      <p className="font-body text-xs uppercase tracking-[0.12em]">Care with Dr. Parmar</p>
      <blockquote className="my-4 font-display text-2xl italic leading-snug md:text-3xl">“{review.quote}”</blockquote>
      <p className="font-body text-sm text-charcoal-light">{review.name} · <a className="underline underline-offset-4" href={review.url} target="_blank" rel="noopener noreferrer">Google, Hamilton</a></p>
      <Link to="/testimonials/" className="mt-2 inline-block py-3 font-body text-sm underline underline-offset-4">Read more patient reviews</Link>
    </aside>
  );
}
