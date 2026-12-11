import MerakiMark from "@/components/MerakiMark";

const QuoteBand = () => (
  <section className="bg-warm-gray px-6 py-16 md:py-24" aria-label="Why we are called Meraki">
    <figure className="mx-auto flex max-w-3xl flex-col items-center text-center">
      <MerakiMark animate className="mb-6 h-20 w-auto" />
      <p className="font-body text-xs uppercase tracking-[0.16em] text-brass">Why we are called Meraki</p>
      <p className="mt-4 font-display text-2xl italic text-brass">me·ra·ki (may-RAH-kee)</p>
      <p className="mt-3 max-w-xl font-body text-base leading-relaxed text-charcoal-light">A Greek word for doing something with your whole soul. Putting a piece of yourself into your work.</p>
      <span aria-hidden="true" className="my-8 block h-px w-12 bg-gold" />
      <blockquote className="font-display text-2xl font-light leading-snug text-navy md:text-4xl">
        <p>“My purpose is to improve people’s smiles and restore what they’ve lost. <span className="italic">I feel most satisfied when my patients leave happy and confident.</span>”</p>
      </blockquote>
      <figcaption className="mt-8 font-body text-xs uppercase tracking-[0.12em] text-charcoal-light">Dr. Akshay Parmar, Founder</figcaption>
    </figure>
  </section>
);

export default QuoteBand;
