import portrait from "@/assets/dr-parmar-hero-cutout.webp";

const QuoteBand = () => (
  <section className="bg-navy text-primary-foreground" aria-labelledby="meraki-meaning">
    <div className="mx-auto grid max-w-5xl items-end px-6 sm:grid-cols-[38%_1fr] sm:gap-8 lg:gap-16">
      <figure className="py-10 text-center sm:col-start-2 sm:py-14 sm:text-left lg:py-16">
        <h2 id="meraki-meaning" className="font-body text-xs uppercase tracking-[0.16em] text-gold">Why we are called Meraki</h2>
        <p className="mt-4 font-display text-3xl italic md:text-4xl">me·ra·ki <span className="text-xl">(may-RAH-kee)</span></p>
        <p className="mt-3 max-w-lg text-pretty font-body text-base leading-relaxed text-primary-foreground/85">
          A Greek word for doing something with your whole soul. Putting a piece of yourself into your work.
        </p>
        <blockquote className="mt-6 font-display text-2xl font-light leading-snug text-gold md:text-3xl">
          “My purpose is to improve people’s smiles and restore what they’ve lost.”
        </blockquote>
        <figcaption className="mt-4 font-body text-sm">Dr. Akshay Parmar, Prosthodontist</figcaption>
      </figure>
      <img src={portrait} alt="Dr. Akshay Parmar" width="1359" height="1240" loading="lazy"
        className="mx-auto w-full max-w-64 sm:col-start-1 sm:row-start-1 sm:max-w-none" />
    </div>
  </section>
);

export default QuoteBand;
